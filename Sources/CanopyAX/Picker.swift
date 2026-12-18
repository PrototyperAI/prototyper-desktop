import AppKit
import ApplicationServices
import CanopyCore

/// What the user clicked while picking: the element under the point, promoted to the thing they
/// most likely mean (the whole message row rather than the word clicked in it).
public enum Picker {
    public struct Found: Equatable {
        public let pid: pid_t
        public let appName: String
        public let role: String
        public let text: String?
        public let frame: Rect
    }

    /// Roles that are a thing on their own; anything else is promoted to its nearest one.
    static let things: Set<String> = [
        "AXRow", "AXCell", "AXButton", "AXLink", "AXImage", "AXTextField", "AXTextArea", "AXCheckBox",
        "AXRadioButton", "AXPopUpButton", "AXMenuButton", "AXMenuItem", "AXTab", "AXSlider", "AXComboBox",
        "AXDisclosureTriangle", "AXHeading", "AXStaticText",
    ]

    /// `point` in global screen coordinates, top-left origin.
    public static func element(at point: CGPoint) -> Found? {
        var hit: AXUIElement?
        guard AXUIElementCopyElementAtPosition(AXUIElementCreateSystemWide(), Float(point.x), Float(point.y), &hit) == .success,
              let start = hit else { return nil }
        var pid: pid_t = 0
        AXUIElementGetPid(start, &pid)
        guard pid != getpid(), let app = NSRunningApplication(processIdentifier: pid) else { return nil }

        // Walk up: a row wins (a message, a file); else the first thing of its own.
        var chain: [AXUIElement] = []
        var e: AXUIElement? = start
        while let cur = e, chain.count < 10 {
            chain.append(cur)
            let role = AX.string(cur, kAXRoleAttribute) ?? ""
            if role == "AXWindow" || role == "AXApplication" { break }
            e = AX.element(cur, kAXParentAttribute)
        }
        let roles = chain.map { AX.string($0, kAXRoleAttribute) ?? "" }
        let chosen = roles.firstIndex(of: "AXRow").map { chain[$0] }
            ?? zip(chain, roles).first { things.contains($0.1) && $0.1 != "AXStaticText" }?.0
            ?? chain.first!
        let role = AX.string(chosen, kAXRoleAttribute) ?? "AXUnknown"
        let frame = AX.frame(chosen)
        guard frame.width > 0, frame.height > 0 else { return nil }
        return Found(pid: pid, appName: app.localizedName ?? app.bundleIdentifier ?? "App", role: role,
                     text: words(chosen), frame: frame)
    }

    /// The words on an element: its own title or value, else the first texts inside it.
    static func words(_ e: AXUIElement) -> String? {
        if AX.string(e, kAXSubroleAttribute) == "AXSecureTextField" { return nil }
        for name in [kAXTitleAttribute, kAXDescriptionAttribute, kAXValueAttribute] {
            if let s = AX.string(e, name)?.trimmingCharacters(in: .whitespacesAndNewlines), !s.isEmpty { return s }
        }
        var found: [String] = []
        func walk(_ x: AXUIElement, depth: Int) {
            guard found.count < 4, depth < 5 else { return }
            for c in AX.attr(x, kAXChildrenAttribute) as? [AXUIElement] ?? [] {
                if AX.string(c, kAXRoleAttribute) == "AXStaticText",
                   let v = AX.string(c, kAXValueAttribute)?.trimmingCharacters(in: .whitespacesAndNewlines), !v.isEmpty {
                    found.append(v)
                } else {
                    walk(c, depth: depth + 1)
                }
                if found.count >= 4 { return }
            }
        }
        walk(e, depth: 0)
        return found.isEmpty ? nil : found.joined(separator: " · ")
    }
}

extension AXSnapshotter {
    /// The same tree with the user's picks marked on their elements.
    public static func marking(_ tree: AXTree, _ picks: [Pick]) -> AXTree {
        guard picks.contains(where: { $0.pid == tree.snapshot.pid }) else { return tree }
        var s = tree.snapshot
        Pick.mark(&s, picks: picks)
        return AXTree(snapshot: s, refs: tree.refs, appElement: tree.appElement)
    }
}

extension AXSnapshotter {
    /// The same tree with numbers carried over from an earlier look at the app (see StateDiff).
    public static func renumbered(_ tree: AXTree, like old: AppSnapshot) -> AXTree {
        let numbers = StateDiff.renumber(tree.snapshot.elements, like: old.elements)
        var s = tree.snapshot
        var refs: [Int: AXUIElement] = [:]
        for (pos, n) in numbers.enumerated() {
            let before = s.elements[pos].index
            s.elements[pos].index = n
            if let r = tree.refs[before] { refs[n] = r }
        }
        return AXTree(snapshot: s, refs: refs, appElement: tree.appElement)
    }
}
