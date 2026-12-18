import AppKit
import ApplicationServices
import CanopyCore

/// Finds words on screen through Accessibility, so a drawing can mark exactly that sentence or number
/// instead of a box guessed from a screenshot. Reads the text runs of an app's window in reading order
/// (a web page's static texts, a document's text area), matches loosely (case, curly quotes, spacing),
/// and returns the screen rectangles of the matched span, one per text run it covers.
public enum TextFinder {
    public struct Found: Sendable {
        /// Screen points, top-left origin.
        public var rects: [Rect]
        /// The window's frame when it was read.
        public var window: Rect
        /// True when part of the match lies outside the window (scrolled away).
        public var offscreen: Bool { rects.contains { $0.y < window.y + 40 || $0.y + $0.height > window.y + window.height - 10 } }
    }

    /// One run of text and where it came from.
    public struct Run { public let element: AXUIElement; public let text: String }

    /// Every text run in the window, in reading order. Bounded in count and time.
    nonisolated public static func runs(pid: pid_t, budget: TimeInterval = 2, limit: Int = 6000) -> (runs: [Run], window: AXUIElement?) {
        AXUIElementSetMessagingTimeout(AXUIElementCreateSystemWide(), 0.4)
        let app = AXUIElementCreateApplication(pid)
        AXUIElementSetAttributeValue(app, "AXManualAccessibility" as CFString, kCFBooleanTrue)
        AXUIElementSetAttributeValue(app, "AXEnhancedUserInterface" as CFString, kCFBooleanTrue)
        guard let window = AX.element(app, kAXFocusedWindowAttribute) ?? AX.element(app, kAXMainWindowAttribute)
            ?? (AX.attr(app, kAXWindowsAttribute) as? [AXUIElement])?.first else { return ([], nil) }
        if AX.string(window, kAXRoleAttribute) == kAXApplicationRole { return ([], nil) }
        let started = Date()
        var runs: [Run] = []
        var seen = 0
        func visit(_ e: AXUIElement, depth: Int) {
            guard seen < limit, depth < 60, Date().timeIntervalSince(started) < budget else { return }
            seen += 1
            let role = AX.string(e, kAXRoleAttribute) ?? ""
            if role == kAXStaticTextRole || role == kAXTextAreaRole || role == kAXTextFieldRole {
                if let v = AX.string(e, kAXValueAttribute), !v.isEmpty { runs.append(Run(element: e, text: v)); return }
            }
            if role == "AXImage" || role == kAXMenuBarRole || (role == kAXApplicationRole && depth > 0) { return }
            for c in AX.children(e) { visit(c, depth: depth + 1) }
        }
        visit(window, depth: 0)
        return (runs, window)
    }

    /// Lower case, straight quotes and dashes, single spaces, no space before closing punctuation.
    /// Returns the normalised text and, for each of its UTF-16 units, the source position.
    nonisolated static func normalise(_ s: String) -> (text: [UInt16], from: [Int]) {
        var out: [UInt16] = [], from: [Int] = []
        let units = Array(s.lowercased().utf16)
        var i = 0
        func push(_ u: UInt16, _ at: Int) { out.append(u); from.append(at) }
        while i < units.count {
            var u = units[i]
            switch u {
            case 0x2018, 0x2019, 0x201B, 0x2032: u = 0x27     // ’ → '
            case 0x201C, 0x201D, 0x2033: u = 0x22             // ” → "
            case 0x2013, 0x2014, 0x2212: u = 0x2D             // – — − → -
            case 0x00A0, 0x2009, 0x202F, 0x09, 0x0A, 0x0D: u = 0x20
            default: break
            }
            if u == 0x20 {
                if out.last == 0x20 || out.isEmpty { i += 1; continue }
            } else if [0x2C, 0x2E, 0x3B, 0x3A, 0x21, 0x3F, 0x29, 0x25].contains(u), out.last == 0x20 {
                out.removeLast(); from.removeLast()
            }
            push(u, i)
            i += 1
        }
        if out.last == 0x20 { out.removeLast(); from.removeLast() }
        return (out, from)
    }

    /// Where `needle` is, as screen rectangles of each run it covers. `nth` picks among several matches (0 = first on the page).
    nonisolated public static func find(_ needle: String, pid: pid_t, nth: Int = 0) -> Found? { locate(needle, pid: pid, nth: nth)?.found }

    nonisolated static func locate(_ needle: String, pid: pid_t, nth: Int) -> (found: Found, element: AXUIElement)? {
        let (runs, window) = runs(pid: pid)
        guard let window, !runs.isEmpty else { return nil }
        let win = AX.frame(window)
        // one long text: the runs joined by spaces, remembering where each run starts
        var hay: [UInt16] = [], owner: [(run: Int, at: Int)] = []
        for (k, r) in runs.enumerated() {
            let n = normalise(r.text)
            if n.text.isEmpty { continue }
            if !hay.isEmpty {
                // no space before punctuation that continues the sentence (a link followed by its comma)
                if let first = n.text.first, ![0x2C, 0x2E, 0x3B, 0x3A, 0x21, 0x3F, 0x29, 0x25].contains(first) { hay.append(0x20); owner.append((k, -1)) }
            }
            for (j, u) in n.text.enumerated() { hay.append(u); owner.append((k, n.from[j])) }
        }
        let pin = normalise(needle).text
        guard !pin.isEmpty, pin.count <= hay.count else { return nil }
        var starts: [Int] = []
        var i = 0
        while i + pin.count <= hay.count {
            if hay[i] == pin[0], Array(hay[i..<(i + pin.count)]) == pin { starts.append(i); i += pin.count } else { i += 1 }
        }
        guard !starts.isEmpty else { return nil }
        let start = starts[min(max(0, nth), starts.count - 1)], end = start + pin.count - 1
        // per run: the first and last source unit the match covers
        var spans: [Int: (lo: Int, hi: Int)] = [:]
        for p in start...end where owner[p].at >= 0 {
            let (k, at) = owner[p]
            spans[k] = (min(spans[k]?.lo ?? at, at), max(spans[k]?.hi ?? at, at))
        }
        var rects: [Rect] = []
        let first = runs[spans.keys.min()!].element
        for k in spans.keys.sorted() {
            let (lo, hi) = spans[k]!
            let e = runs[k].element
            if let r = bounds(e, location: lo, length: hi - lo + 1), r.width > 1, r.height > 1 { rects.append(r) }
            else { let f = AX.frame(e); if !f.isEmpty { rects.append(f) } }
        }
        return rects.isEmpty ? nil : (Found(rects: rects, window: win), first)
    }

    /// The screen box of a range of an element's text, where the app can tell.
    nonisolated static func bounds(_ e: AXUIElement, location: Int, length: Int) -> Rect? {
        var range = CFRange(location: location, length: length)
        guard let value = AXValueCreate(.cfRange, &range) else { return nil }
        var out: CFTypeRef?
        guard AXUIElementCopyParameterizedAttributeValue(e, kAXBoundsForRangeParameterizedAttribute as CFString, value, &out) == .success,
              let out, CFGetTypeID(out) == AXValueGetTypeID() else { return nil }
        var r = CGRect.zero
        AXValueGetValue(out as! AXValue, .cgRect, &r)
        return Rect(x: r.origin.x, y: r.origin.y, width: r.width, height: r.height)
    }

    /// Scroll so that `needle` sits in the upper middle of the window, then find it again.
    /// Asks the element to scroll itself into view first; wheel steps (posted to the app, never the
    /// user's pointer) do the rest.
    nonisolated public static func reveal(_ needle: String, pid: pid_t, nth: Int = 0) async -> Found? {
        guard let hit = locate(needle, pid: pid, nth: nth) else { return nil }
        var found = hit.found
        if found.offscreen {
            AXUIElementPerformAction(hit.element, "AXScrollToVisible" as CFString)
            try? await Task.sleep(for: .milliseconds(350))
            found = find(needle, pid: pid, nth: nth) ?? found
        }
        // centre it: wheel steps toward the spot a third of the way down
        for _ in 0..<4 {
            let top = found.rects.map(\.y).min() ?? 0, w = found.window
            let target = w.y + w.height * 0.33
            let delta = top - target
            guard abs(delta) > w.height * 0.12 else { break }
            let p = CGPoint(x: w.x + w.width / 2, y: w.y + w.height / 2)
            Input.scroll(at: p, direction: delta > 0 ? .down : .up, distance: min(abs(delta), w.height * 0.8), pid: pid)
            try? await Task.sleep(for: .milliseconds(300))
            guard let again = find(needle, pid: pid, nth: nth) else { break }
            if abs((again.rects.map(\.y).min() ?? 0) - top) < 2 { found = again; break }   // it won't move further
            found = again
        }
        return found
    }
}
