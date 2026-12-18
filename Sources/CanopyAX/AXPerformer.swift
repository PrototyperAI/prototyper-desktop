import AppKit
import ApplicationServices
import CanopyCore

/// Carries out actions on an app. Accessibility first (press, set value, select
/// text), which works while the app stays in the background and the pointer stays
/// where the user left it. Events posted to the app's process are the fallback.
@MainActor
public enum AXPerformer {
    /// Where an action will happen on screen, for the companion to fly to (top-left origin).
    public static func target(of action: Action, in tree: AXTree?) -> CGPoint? {
        guard let s = tree?.snapshot else { return nil }
        if let i = action.element, let e = s.element(i), !e.frame.isEmpty {
            return CGPoint(x: e.frame.midX, y: e.frame.midY)
        }
        switch action {
        case .click(_, nil, let x?, let y?, _, _, _):
            return s.screenPoint(pixelX: x, pixelY: y).map { CGPoint(x: $0.x, y: $0.y) }
        case .drag(_, let fx, let fy, _, _):
            return s.screenPoint(pixelX: fx, pixelY: fy).map { CGPoint(x: $0.x, y: $0.y) }
        case .typeText, .pressKey:
            if let f = s.elements.first(where: \.isFocused), !f.frame.isEmpty {
                return CGPoint(x: f.frame.midX, y: f.frame.midY)
            }
            return CGPoint(x: s.windowFrame.midX, y: s.windowFrame.midY)
        default:
            return nil
        }
    }

    /// A click the last perform sent as a background (posted) mouse event, which some apps ignore:
    /// the executor checks whether anything changed and may repeat it with the real pointer.
    public struct PostedClick: Sendable {
        public let point: CGPoint
        public let button: MouseButton
        public let count: Int
        public let modifiers: [Modifier]
    }
    public private(set) static var lastPostedClick: PostedClick?

    /// Run one write action. Returns a short note for the model.
    public static func perform(_ action: Action, tree: AXTree) throws -> String {
        lastPostedClick = nil
        let pid = tree.snapshot.pid
        switch action {
        case .click(_, let element?, _, _, let button, let count, let modifiers):
            let ref = try tree.ref(element)
            if button == .left && count == 1 && modifiers.isEmpty, AX.actions(ref).contains(kAXPressAction as String),
               AXUIElementPerformAction(ref, kAXPressAction as CFString) == .success {
                return "Pressed element \(element)."
            }
            // A row in a table or list (a message in Mail, a file in Finder): select it through
            // accessibility. Apps ignore background clicks in many lists, and this works with the app
            // behind. Only a plain click: a selection of several rows made this way shows, but Mail
            // doesn't take it in (Archive stays disabled), so cmd and shift clicks go as real clicks.
            if button == .left && count == 1 && Set(modifiers).isSubset(of: [.cmd, .shift]),
               let note = selectRow(containing: ref, adding: !modifiers.isEmpty) {
                return note.replacingOccurrences(of: "ROW", with: "element \(element)")
            }
            if button == .right && modifiers.isEmpty, AXUIElementPerformAction(ref, "AXShowMenu" as CFString) == .success {
                return "Opened the menu of element \(element)."
            }
            let f = AX.frame(ref)
            guard !f.isEmpty else { throw ActionError("Element \(element) has no position to click.") }
            Input.click(at: CGPoint(x: f.midX, y: f.midY), button: button, count: count, flags: Input.flags(modifiers), pid: pid)
            lastPostedClick = PostedClick(point: CGPoint(x: f.midX, y: f.midY), button: button, count: count, modifiers: modifiers)
            return modifiers.isEmpty ? "Clicked element \(element)." : "\(Input.name(modifiers))-clicked element \(element)."

        case .click(_, nil, let x?, let y?, let button, let count, let modifiers):
            guard let p = tree.snapshot.screenPoint(pixelX: x, pixelY: y) else {
                throw ActionError("No screenshot to map pixels from. Call get_app_state first.")
            }
            Input.click(at: CGPoint(x: p.x, y: p.y), button: button, count: count, flags: Input.flags(modifiers), pid: pid)
            lastPostedClick = PostedClick(point: CGPoint(x: p.x, y: p.y), button: button, count: count, modifiers: modifiers)
            return "Clicked at \(Int(x)),\(Int(y))."

        case .setValue(_, let element, let value):
            let ref = try tree.ref(element)
            AXUIElementSetAttributeValue(ref, kAXFocusedAttribute as CFString, kCFBooleanTrue)
            let err = AXUIElementSetAttributeValue(ref, kAXValueAttribute as CFString, value as CFString)
            guard err == .success else {
                throw ActionError("Element \(element) does not accept a value (\(err.rawValue)). Try clicking it and type_text.")
            }
            return "Set the value of element \(element)."

        case .selectText(_, let element, let text, let prefix, let suffix, let mode):
            let ref = try tree.ref(element)
            guard let full = AX.string(ref, kAXValueAttribute) else { throw ActionError("Element \(element) has no text.") }
            guard let range = find(text, in: full, prefix: prefix, suffix: suffix) else {
                throw ActionError("Could not find that text in element \(element), or it occurs more than once; add prefix or suffix.")
            }
            var cf: CFRange
            switch mode {
            case .text: cf = range
            case .before: cf = CFRange(location: range.location, length: 0)
            case .after: cf = CFRange(location: range.location + range.length, length: 0)
            }
            AXUIElementSetAttributeValue(ref, kAXFocusedAttribute as CFString, kCFBooleanTrue)
            guard let value = AXValueCreate(.cfRange, &cf),
                  AXUIElementSetAttributeValue(ref, kAXSelectedTextRangeAttribute as CFString, value) == .success else {
                throw ActionError("Element \(element) does not allow selecting text.")
            }
            return mode == .text ? "Selected the text." : "Placed the caret \(mode.rawValue) the text."

        case .typeText(_, let text):
            Input.type(text, pid: pid)
            return "Typed \(text.count) characters."

        case .pressKey(_, let key):
            let combo = try Keys.parse(key)
            Input.key(combo, pid: pid)
            return "Pressed \(key)."

        case .scroll(_, let element, let direction, let pages):
            let ref = try tree.ref(element)
            let f = AX.frame(ref)
            guard !f.isEmpty else { throw ActionError("Element \(element) has no position to scroll.") }
            let distance = (direction == .up || direction == .down ? f.height : f.width) * 0.85 * pages
            Input.scroll(at: CGPoint(x: f.midX, y: f.midY), direction: direction, distance: distance, pid: pid)
            return "Scrolled element \(element) \(direction.rawValue)."

        case .drag(_, let fx, let fy, let tx, let ty):
            guard let a = tree.snapshot.screenPoint(pixelX: fx, pixelY: fy),
                  let b = tree.snapshot.screenPoint(pixelX: tx, pixelY: ty) else {
                throw ActionError("No screenshot to map pixels from. Call get_app_state first.")
            }
            Input.drag(from: CGPoint(x: a.x, y: a.y), to: CGPoint(x: b.x, y: b.y))
            return "Dragged."

        case .secondaryAction(_, let element, let name):
            let ref = try tree.ref(element)
            let offered = AX.actions(ref)
            guard let raw = AXActionName.resolve(name, in: offered) else {
                let names = offered.map(AXActionName.display).joined(separator: ", ")
                throw ActionError("Element \(element) has no action \(name). It offers: \(names.isEmpty ? "none" : names).")
            }
            let err = AXUIElementPerformAction(ref, raw as CFString)
            guard err == .success else { throw ActionError("Element \(element) did not accept \(name).") }
            return "Ran \(name) on element \(element)."

        default:
            throw ActionError("Not an app action.")
        }
    }

    /// Select the row `e` is (or sits in) in its table, outline or list. nil when `e` is not in a row
    /// or the container won't take the selection, so the caller clicks instead.
    static func selectRow(containing e: AXUIElement, adding: Bool) -> String? {
        var row: AXUIElement? = e
        for _ in 0..<3 {
            guard let r = row else { return nil }
            if AX.string(r, kAXRoleAttribute) == kAXRowRole as String { break }
            row = AX.element(r, kAXParentAttribute)
        }
        guard let row, AX.string(row, kAXRoleAttribute) == kAXRowRole as String,
              let table = AX.element(row, kAXParentAttribute) else { return nil }
        func selectedRows() -> [AXUIElement] {
            var v: AnyObject?
            AXUIElementCopyAttributeValue(table, kAXSelectedRowsAttribute as CFString, &v)
            return v as? [AXUIElement] ?? []
        }
        let before = selectedRows()
        // 1. The table's selection, as a whole.
        if AX.settable(table, kAXSelectedRowsAttribute) {
            var rows = adding ? before : []
            if !rows.contains(where: { CFEqual($0, row) }) { rows.append(row) }
            AXUIElementSetAttributeValue(table, kAXSelectedRowsAttribute as CFString, rows as CFArray)
        }
        // 2. Some lists take one row at a time instead: mark the row itself selected.
        if AX.bool(row, kAXSelectedAttribute) != true, AX.settable(row, kAXSelectedAttribute) {
            AXUIElementSetAttributeValue(row, kAXSelectedAttribute as CFString, kCFBooleanTrue)
        }
        // Check it took, and that adding kept the rows already picked: some lists accept the call and ignore it.
        let after = selectedRows()
        let isOn = after.contains(where: { CFEqual($0, row) }) || AX.bool(row, kAXSelectedAttribute) == true
        guard isOn, !adding || after.count > before.count || before.contains(where: { CFEqual($0, row) }) else { return nil }
        return adding ? "Added ROW's row to the selection (\(after.count) rows selected)." : "Selected ROW's row."
    }

    /// The UTF-16 range of `text` in `full`, disambiguated by prefix/suffix.
    static func find(_ text: String, in full: String, prefix: String?, suffix: String?) -> CFRange? {
        let ns = full as NSString
        var matches: [NSRange] = []
        var search = NSRange(location: 0, length: ns.length)
        while true {
            let r = ns.range(of: text, options: [], range: search)
            if r.location == NSNotFound { break }
            matches.append(r)
            let next = r.location + max(1, r.length)
            if next >= ns.length { break }
            search = NSRange(location: next, length: ns.length - next)
        }
        let filtered = matches.filter { r in
            let before = ns.substring(to: r.location)
            let after = ns.substring(from: r.location + r.length)
            return (prefix.map { before.hasSuffix($0) } ?? true) && (suffix.map { after.hasPrefix($0) } ?? true)
        }
        guard filtered.count == 1, let r = filtered.first else { return nil }
        return CFRange(location: r.location, length: r.length)
    }
}

/// Synthetic input. Keys and text go to the target process only; clicks too where the
/// app accepts that, so the user's pointer is not moved.
enum Input {
    static let source = CGEventSource(stateID: .hidSystemState)

    static func key(_ combo: Keys.Combo, pid: pid_t) {
        let down = CGEvent(keyboardEventSource: source, virtualKey: combo.code, keyDown: true)
        let up = CGEvent(keyboardEventSource: source, virtualKey: combo.code, keyDown: false)
        down?.flags = combo.flags
        up?.flags = combo.flags
        down?.postToPid(pid)
        usleep(8_000)
        up?.postToPid(pid)
    }

    static func type(_ text: String, pid: pid_t) {
        // Newlines are Return presses; everything else goes as Unicode strings in small chunks.
        let lines = text.components(separatedBy: "\n")
        for (i, line) in lines.enumerated() {
            var units = Array(line.utf16)
            while !units.isEmpty {
                let chunk = Array(units.prefix(16))
                units.removeFirst(chunk.count)
                let down = CGEvent(keyboardEventSource: source, virtualKey: 0, keyDown: true)
                let up = CGEvent(keyboardEventSource: source, virtualKey: 0, keyDown: false)
                down?.keyboardSetUnicodeString(stringLength: chunk.count, unicodeString: chunk)
                up?.keyboardSetUnicodeString(stringLength: chunk.count, unicodeString: chunk)
                down?.postToPid(pid)
                up?.postToPid(pid)
                usleep(6_000)
            }
            if i < lines.count - 1 { key(Keys.Combo(code: 36, flags: []), pid: pid) }
        }
    }

    static func flags(_ modifiers: [Modifier]) -> CGEventFlags {
        var f: CGEventFlags = []
        for m in modifiers {
            switch m {
            case .cmd: f.insert(.maskCommand)
            case .shift: f.insert(.maskShift)
            case .option: f.insert(.maskAlternate)
            case .ctrl: f.insert(.maskControl)
            }
        }
        return f
    }

    static func name(_ modifiers: [Modifier]) -> String { modifiers.map(\.rawValue).joined(separator: "+") }

    /// The window of `pid` under a point (global, top-left), so a posted click says which window it is for.
    /// Without it AppKit drops posted clicks on some controls, such as toolbar items.
    static func window(at p: CGPoint, pid: pid_t) -> Int64? {
        guard let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] else { return nil }
        for w in list where (w[kCGWindowOwnerPID as String] as? pid_t) == pid && (w[kCGWindowLayer as String] as? Int ?? 0) == 0 {
            guard let b = w[kCGWindowBounds as String] as? [String: CGFloat],
                  CGRect(x: b["X"] ?? 0, y: b["Y"] ?? 0, width: b["Width"] ?? 0, height: b["Height"] ?? 0).contains(p),
                  let n = w[kCGWindowNumber as String] as? Int64 else { continue }
            return n
        }
        return nil
    }

    static func click(at p: CGPoint, button: MouseButton, count: Int, flags: CGEventFlags = [], pid: pid_t) {
        let window = Self.window(at: p, pid: pid)
        let (downType, upType, cgButton): (CGEventType, CGEventType, CGMouseButton) = {
            switch button {
            case .left: return (.leftMouseDown, .leftMouseUp, .left)
            case .right: return (.rightMouseDown, .rightMouseUp, .right)
            case .middle: return (.otherMouseDown, .otherMouseUp, .center)
            }
        }()
        for n in 1...count {
            let down = CGEvent(mouseEventSource: source, mouseType: downType, mouseCursorPosition: p, mouseButton: cgButton)
            let up = CGEvent(mouseEventSource: source, mouseType: upType, mouseCursorPosition: p, mouseButton: cgButton)
            for e in [down, up] {
                e?.setIntegerValueField(.mouseEventClickState, value: Int64(n))
                if !flags.isEmpty { e?.flags = flags }
                if let window {
                    e?.setIntegerValueField(.mouseEventWindowUnderMousePointer, value: window)
                    e?.setIntegerValueField(.mouseEventWindowUnderMousePointerThatCanHandleThisEvent, value: window)
                }
            }
            down?.postToPid(pid)
            usleep(12_000)
            up?.postToPid(pid)
            usleep(40_000)
        }
    }

    static func scroll(at p: CGPoint, direction: ScrollDirection, distance: Double, pid: pid_t) {
        // Several small steps read as a smooth scroll to most apps.
        let steps = 8
        let per = Int32((distance / Double(steps)).rounded())
        for _ in 0..<steps {
            let dy: Int32 = direction == .up ? per : direction == .down ? -per : 0
            let dx: Int32 = direction == .left ? per : direction == .right ? -per : 0
            let e = CGEvent(scrollWheelEvent2Source: source, units: .pixel, wheelCount: 2, wheel1: dy, wheel2: dx, wheel3: 0)
            e?.location = p
            e?.postToPid(pid)
            usleep(10_000)
        }
    }

    /// Drags need the real pointer: it is moved, then put back where it was.
    static func drag(from a: CGPoint, to b: CGPoint) {
        let original = CGEvent(source: nil)?.location
        let down = CGEvent(mouseEventSource: source, mouseType: .leftMouseDown, mouseCursorPosition: a, mouseButton: .left)
        down?.post(tap: .cghidEventTap)
        let steps = 20
        for i in 1...steps {
            let t = Double(i) / Double(steps)
            let p = CGPoint(x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t)
            CGEvent(mouseEventSource: source, mouseType: .leftMouseDragged, mouseCursorPosition: p, mouseButton: .left)?
                .post(tap: .cghidEventTap)
            usleep(12_000)
        }
        CGEvent(mouseEventSource: source, mouseType: .leftMouseUp, mouseCursorPosition: b, mouseButton: .left)?
            .post(tap: .cghidEventTap)
        if let o = original { CGWarpMouseCursorPosition(o) }
    }
}

// MARK: - The real pointer, for one click

public enum RealPointer {
    /// The app whose normal window is frontmost at a point (global, top-left), Canopy's own windows skipped.
    public static func owner(at p: CGPoint) -> pid_t? {
        let me = ProcessInfo.processInfo.processIdentifier
        guard let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] else { return nil }
        for w in list {
            guard (w[kCGWindowLayer as String] as? Int) == 0,
                  let owner = w[kCGWindowOwnerPID as String] as? pid_t, owner != me,
                  let b = w[kCGWindowBounds as String] as? [String: CGFloat],
                  CGRect(x: b["X"] ?? 0, y: b["Y"] ?? 0, width: b["Width"] ?? 0, height: b["Height"] ?? 0).contains(p)
            else { continue }
            return owner
        }
        return nil
    }

    /// Move the real pointer to `p`, click as a person would, then put the pointer back where it was.
    /// Only call when `owner(at: p)` is the app meant: this click goes to whatever is on top there.
    public static func click(_ c: AXPerformer.PostedClick) {
        let back = CGEvent(source: nil)?.location ?? c.point
        let source = CGEventSource(stateID: .hidSystemState)
        let (downType, upType, cgButton): (CGEventType, CGEventType, CGMouseButton) = {
            switch c.button {
            case .left: return (.leftMouseDown, .leftMouseUp, .left)
            case .right: return (.rightMouseDown, .rightMouseUp, .right)
            case .middle: return (.otherMouseDown, .otherMouseUp, .center)
            }
        }()
        let flags = Input.flags(c.modifiers)
        CGEvent(mouseEventSource: source, mouseType: .mouseMoved, mouseCursorPosition: c.point, mouseButton: .left)?
            .post(tap: .cghidEventTap)
        usleep(40_000)
        for n in 1...max(1, c.count) {
            for type in [downType, upType] {
                let e = CGEvent(mouseEventSource: source, mouseType: type, mouseCursorPosition: c.point, mouseButton: cgButton)
                e?.setIntegerValueField(.mouseEventClickState, value: Int64(n))
                if !flags.isEmpty { e?.flags = flags }
                e?.post(tap: .cghidEventTap)
                usleep(type == downType ? 15_000 : 45_000)
            }
        }
        usleep(60_000)
        CGWarpMouseCursorPosition(back)
        CGAssociateMouseAndMouseCursorPosition(1)
    }
}

/// How much of a window's picture changed between two screenshots: the share of cells in a small grey
/// grid whose brightness moved noticeably. A blinking caret or a spinner stays under 1%.
public enum ScreenChange {
    public static func share(_ a: Data, _ b: Data) -> Double? {
        guard let x = grid(a), let y = grid(b), x.count == y.count, !x.isEmpty else { return nil }
        var changed = 0
        for i in 0..<x.count where abs(Int(x[i]) - Int(y[i])) > 16 { changed += 1 }
        return Double(changed) / Double(x.count)
    }

    static func grid(_ png: Data) -> [UInt8]? {
        guard let src = CGImageSourceCreateWithData(png as CFData, nil),
              let img = CGImageSourceCreateImageAtIndex(src, 0, nil), img.width > 0, img.height > 0 else { return nil }
        let w = 64, h = max(1, Int(Double(img.height) / Double(img.width) * 64))
        var px = [UInt8](repeating: 0, count: w * h)
        let ok = px.withUnsafeMutableBytes { buf -> Bool in
            guard let ctx = CGContext(data: buf.baseAddress, width: w, height: h, bitsPerComponent: 8, bytesPerRow: w,
                                      space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue) else { return false }
            ctx.interpolationQuality = .medium
            ctx.draw(img, in: CGRect(x: 0, y: 0, width: w, height: h))
            return true
        }
        return ok ? px : nil
    }
}
