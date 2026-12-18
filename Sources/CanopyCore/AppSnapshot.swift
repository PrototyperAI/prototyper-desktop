import Foundation

public struct Rect: Equatable, Sendable {
    public var x: Double, y: Double, width: Double, height: Double
    public init(x: Double, y: Double, width: Double, height: Double) {
        self.x = x; self.y = y; self.width = width; self.height = height
    }
    public var midX: Double { x + width / 2 }
    public var midY: Double { y + height / 2 }
    public var isEmpty: Bool { width <= 0 || height <= 0 }
    public func contains(x px: Double, y py: Double) -> Bool {
        px >= x && px <= x + width && py >= y && py <= y + height
    }
}

/// One accessibility element, as the model sees it.
public struct UIElement: Equatable, Sendable {
    public var index: Int
    public var depth: Int
    public var role: String
    public var subrole: String?
    public var label: String?
    public var value: String?
    /// Global screen frame in points, top-left origin.
    public var frame: Rect
    public var actions: [String]
    public var isSecure: Bool
    public var isEnabled: Bool
    public var isFocused: Bool
    public var isSettable: Bool
    /// A selected row or cell (a message picked in Mail's list).
    public var isSelected: Bool
    /// The user pointed at it while asking: its number in their list.
    public var pick: Int?

    public init(index: Int, depth: Int, role: String, subrole: String? = nil, label: String? = nil, value: String? = nil,
                frame: Rect, actions: [String] = [], isSecure: Bool = false, isEnabled: Bool = true,
                isFocused: Bool = false, isSettable: Bool = false, isSelected: Bool = false) {
        self.index = index; self.depth = depth; self.role = role; self.subrole = subrole
        self.label = label; self.value = value; self.frame = frame; self.actions = actions
        self.isSecure = isSecure; self.isEnabled = isEnabled; self.isFocused = isFocused; self.isSettable = isSettable
        self.isSelected = isSelected
    }
}

/// An app's window at one moment: its elements and, optionally, a screenshot.
public struct AppSnapshot: Sendable {
    public var appName: String
    public var bundleID: String?
    public var pid: Int32
    public var windowTitle: String?
    /// The captured window's screen frame, in points, top-left origin.
    public var windowFrame: Rect
    public var elements: [UIElement]
    /// PNG of the window, downscaled. Coordinates the model gives are pixels in this image.
    public var screenshotPNG: Data?
    public var screenshotWidth: Int
    public var screenshotHeight: Int
    /// True when the tree was cut off at the element limit.
    public var truncated: Bool

    public init(appName: String, bundleID: String?, pid: Int32, windowTitle: String?, windowFrame: Rect,
                elements: [UIElement], screenshotPNG: Data? = nil, screenshotWidth: Int = 0, screenshotHeight: Int = 0,
                truncated: Bool = false) {
        self.appName = appName; self.bundleID = bundleID; self.pid = pid; self.windowTitle = windowTitle
        self.windowFrame = windowFrame; self.elements = elements; self.screenshotPNG = screenshotPNG
        self.screenshotWidth = screenshotWidth; self.screenshotHeight = screenshotHeight; self.truncated = truncated
    }

    public func element(_ index: Int) -> UIElement? {
        elements.first { $0.index == index }
    }

    /// Screenshot pixels to screen points.
    public func screenPoint(pixelX: Double, pixelY: Double) -> (x: Double, y: Double)? {
        guard screenshotWidth > 0, screenshotHeight > 0 else { return nil }
        return (windowFrame.x + pixelX * windowFrame.width / Double(screenshotWidth),
                windowFrame.y + pixelY * windowFrame.height / Double(screenshotHeight))
    }

    /// Screen points to screenshot pixels, for showing the model where elements are.
    public func pixel(screenX: Double, screenY: Double) -> (x: Int, y: Int)? {
        guard windowFrame.width > 0, windowFrame.height > 0, screenshotWidth > 0 else { return nil }
        let x = ((screenX - windowFrame.x) * Double(screenshotWidth) / windowFrame.width).rounded()
        let y = ((screenY - windowFrame.y) * Double(screenshotHeight) / windowFrame.height).rounded()
        // Apps sometimes report nonsense frames (infinite, NaN, huge): no pixel rather than a crash.
        guard x.isFinite, y.isFinite, abs(x) < 1e7, abs(y) < 1e7 else { return nil }
        return (Int(x), Int(y))
    }

    /// The tree as compact text for the model. Secure fields never show a value, and
    /// all other text passes the secret masker first.
    public func render(maxValueLength: Int = 160) -> String {
        var lines = header()
        for e in elements { lines.append(line(e, maxValueLength: maxValueLength)) }
        if truncated { lines.append("(tree cut off; scroll or use the screenshot for the rest)") }
        return lines.joined(separator: "\n")
    }

    /// The header lines: app, window, screenshot size.
    public func header() -> [String] {
        var lines: [String] = []
        lines.append("App: \(appName)\(bundleID.map { " (\($0))" } ?? "")")
        if let t = windowTitle, !t.isEmpty { lines.append("Window: \(SecretMasker.mask(t))") }
        if screenshotWidth > 0 { lines.append("Screenshot: \(screenshotWidth)x\(screenshotHeight) px") }
        return lines
    }

    /// One element as a line. `indent` and `position` can be left off to compare two looks.
    public func line(_ e: UIElement, maxValueLength: Int = 160, indent: Bool = true, position: Bool = true) -> String {
            var line = indent ? String(repeating: "  ", count: min(e.depth, 12)) : ""
            line += "[\(e.index)] \(e.role.hasPrefix("AX") ? String(e.role.dropFirst(2)) : e.role)"
            if let l = e.label, !l.isEmpty { line += " \"\(clip(SecretMasker.mask(l), 80))\"" }
            if e.isSecure {
                line += " value=<hidden secure field>"
            } else if let v = e.value, !v.isEmpty {
                line += " value=\"\(clip(SecretMasker.mask(v), maxValueLength))\""
            }
            var flags: [String] = []
            if e.isFocused { flags.append("focused") }
            if e.isSelected { flags.append("selected") }
            if let n = e.pick { flags.append("picked \(n)") }
            if !e.isEnabled { flags.append("disabled") }
            if e.isSettable { flags.append("settable") }
            if !flags.isEmpty { line += " (\(flags.joined(separator: ", ")))" }
            var extra: [String] = []
            for a in e.actions where a != "AXPress" {
                let name = AXActionName.display(a)
                if !extra.contains(name) { extra.append(name) }
            }
            if !extra.isEmpty { line += " actions: \(extra.joined(separator: ","))" }
            if position, let p = pixel(screenX: e.frame.midX, screenY: e.frame.midY) { line += " @\(p.x),\(p.y)" }
            return line
    }

    private func clip(_ s: String, _ n: Int) -> String {
        let flat = s.replacingOccurrences(of: "\n", with: " ⏎ ")
        return flat.count > n ? String(flat.prefix(n - 1)) + "…" : flat
    }
}

/// Apps' own actions come as "Name:Pin List\nTarget:0x0\nSelector:(null)". Show and accept
/// just the name; standard actions (AXShowMenu) pass through.
public enum AXActionName {
    public static func display(_ raw: String) -> String {
        guard raw.hasPrefix("Name:") else { return raw }
        let rest = raw.dropFirst("Name:".count)
        let name = rest.split(separator: "\n", maxSplits: 1).first.map(String.init) ?? String(rest)
        return name.trimmingCharacters(in: .whitespaces)
    }

    /// The raw action an element offers for a name the model gave (either form).
    public static func resolve(_ name: String, in actions: [String]) -> String? {
        if actions.contains(name) { return name }
        let wanted = display(name).lowercased()
        return actions.first { display($0).lowercased() == wanted }
    }
}
