import AppKit
import ApplicationServices
import CanopyCore

/// An app's menu bar: every command with its path and shortcut, and running one by its path.
/// Menu commands work with the app in the background and don't depend on where anything is
/// on screen, so they are often the surest way to do something ("Message › Archive").
public enum Menus {
    public struct Item: Equatable, Sendable {
        public let path: [String]
        public let shortcut: String?
        public let enabled: Bool
        public let checked: Bool
    }

    /// Every command, menu by menu. The Apple menu and the app's own Services list are left out.
    public static func list(pid: pid_t) -> [Item] {
        guard let bar = AX.element(AXUIElementCreateApplication(pid), kAXMenuBarAttribute) else { return [] }
        var items: [Item] = []
        func walk(_ e: AXUIElement, _ path: [String], depth: Int) {
            for child in children(e) {
                let title = (AX.string(child, kAXTitleAttribute) ?? "").trimmingCharacters(in: .whitespaces)
                let role = AX.string(child, kAXRoleAttribute)
                if role == kAXMenuRole as String { walk(child, path, depth: depth); continue }
                guard !title.isEmpty else { continue }
                if depth == 0 && title == "Apple" { continue }
                if title == "Services" { continue }
                let here = path + [title]
                let sub = children(child).first { AX.string($0, kAXRoleAttribute) == kAXMenuRole as String }
                if let sub, depth < 4 {
                    walk(sub, here, depth: depth + 1)
                } else if depth > 0 {
                    items.append(Item(path: here, shortcut: shortcut(child),
                                      enabled: AX.bool(child, kAXEnabledAttribute) ?? true,
                                      checked: (AX.string(child, "AXMenuItemMarkChar") ?? "").isEmpty == false))
                }
            }
        }
        walk(bar, [], depth: 0)
        return items
    }

    /// The list for the model: one command per line, "File › Save  [cmd+s]", disabled ones marked.
    /// A submenu of more than `fold` items (a mailbox per account in Mail's Move to) is folded
    /// into one line; menu with that submenu's path lists it whole.
    public static func describe(_ items: [Item], appName: String, title: String? = nil, fold: Int = 12, limit: Int = 400) -> String {
        // Fold by submenu ("Message › Move to"), counting everything under it, however deep.
        var counts: [[String]: Int] = [:]
        for i in items where i.path.count >= 3 { counts[Array(i.path.prefix(2)), default: 0] += 1 }
        var folded = Set<[String]>()
        var lines: [String] = []
        for i in items {
            let parent = Array(i.path.prefix(2))
            if i.path.count >= 3, let n = counts[parent], n > fold {
                if folded.insert(parent).inserted {
                    let first = items.filter { $0.path.count >= 3 && Array($0.path.prefix(2)) == parent }
                        .prefix(4).map { $0.path.dropFirst(2).joined(separator: " › ") }
                    lines.append(parent.joined(separator: " › ") + " › …  (\(n) items: \(first.joined(separator: ", ")), …)")
                }
                continue
            }
            var line = i.path.joined(separator: " › ")
            if let k = i.shortcut { line += "  [\(k)]" }
            if i.checked { line += "  (on)" }
            if !i.enabled { line += "  (disabled)" }
            lines.append(line)
        }
        if lines.isEmpty { return "\(appName) has no menu commands Prototyper Desktop can read." }
        if lines.count > limit {
            let more = lines.count - limit
            lines = Array(lines.prefix(limit)) + ["(\(more) more not shown: give a menu's name as the path to list just that menu)"]
        }
        let head = title ?? "Menu commands in \(appName) (run one with menu and its path; a path ending in a menu lists it):"
        return head + "\n" + lines.joined(separator: "\n")
    }

    /// The commands under a menu or submenu ("Message › Move to"), for listing just that part.
    public static func under(_ query: String, in items: [Item]) -> [Item] {
        let parts = query.components(separatedBy: CharacterSet(charactersIn: ">›/")).map(normalize).filter { !$0.isEmpty }
        guard !parts.isEmpty else { return [] }
        let full = items.filter { $0.path.count > parts.count && Array($0.path.prefix(parts.count)).map(normalize) == parts }
        if !full.isEmpty { return full }
        // A submenu named without its menu ("Move to"): only when it is one submenu.
        let hits = items.filter { item in
            let p = item.path.map(normalize)
            return p.count > parts.count && (0...(p.count - parts.count - 1)).contains { Array(p[$0..<$0 + parts.count]) == parts }
        }
        let parents = Set(hits.map { item -> [String] in
            let p = item.path.map(normalize)
            let start = (0...(p.count - parts.count - 1)).first { Array(p[$0..<$0 + parts.count]) == parts }!
            return Array(item.path.prefix(start + parts.count))
        })
        return parents.count == 1 ? hits : []
    }

    /// Find a command by its path ("Message › Archive", "Message > Archive", or just "Archive" when that
    /// name is unique). Case, "…" and "..." are ignored.
    public static func find(_ query: String, in items: [Item]) throws -> Item {
        let parts = query.components(separatedBy: CharacterSet(charactersIn: ">›/"))
            .map(normalize).filter { !$0.isEmpty }
        guard !parts.isEmpty else { throw ActionError("Give the menu command's path, like \"File › Save\".") }
        let matches = items.filter { item in
            let p = item.path.map(normalize)
            return p.count >= parts.count && Array(p.suffix(parts.count)) == parts
        }
        // A full path from the top wins over a partial one.
        if let exact = matches.first(where: { $0.path.map(normalize) == parts }) { return exact }
        if matches.count == 1 { return matches[0] }
        if matches.isEmpty {
            throw ActionError("No menu command \"\(query)\". Call menu without a path to list them.")
        }
        let options = matches.prefix(5).map { $0.path.joined(separator: " › ") }.joined(separator: "; ")
        throw ActionError("\"\(query)\" matches several commands: \(options). Give the full path.")
    }

    /// Run a command. Returns a short note for the model.
    public static func press(pid: pid_t, path: [String]) throws -> String {
        guard let bar = AX.element(AXUIElementCreateApplication(pid), kAXMenuBarAttribute) else {
            throw ActionError("This app has no menu bar Prototyper Desktop can read.")
        }
        var current = bar
        for (n, title) in path.enumerated() {
            let wanted = normalize(title)
            var found: AXUIElement?
            func search(_ e: AXUIElement) {
                for c in children(e) where found == nil {
                    if AX.string(c, kAXRoleAttribute) == kAXMenuRole as String { search(c); continue }
                    if normalize(AX.string(c, kAXTitleAttribute) ?? "") == wanted { found = c }
                }
            }
            search(current)
            guard let item = found else { throw ActionError("The menu changed: no \"\(title)\" any more. List the menus again.") }
            if n == path.count - 1 {
                guard AX.bool(item, kAXEnabledAttribute) ?? true else {
                    throw ActionError("\(path.joined(separator: " › ")) is disabled right now (nothing suitable is selected, or the window isn't focused).")
                }
                let err = AXUIElementPerformAction(item, kAXPressAction as CFString)
                guard err == .success else { throw ActionError("The app did not run \(path.joined(separator: " › ")) (\(err.rawValue)).") }
                return "Ran \(path.joined(separator: " › "))."
            }
            current = item
        }
        throw ActionError("Empty menu path.")
    }

    static func normalize(_ s: String) -> String {
        s.replacingOccurrences(of: "…", with: "").replacingOccurrences(of: "...", with: "")
            .trimmingCharacters(in: .whitespaces).lowercased()
    }

    static func children(_ e: AXUIElement) -> [AXUIElement] {
        AX.attr(e, kAXChildrenAttribute) as? [AXUIElement] ?? []
    }

    /// "ctrl+cmd+a" from an item's shortcut attributes; nil when it has none.
    static func shortcut(_ e: AXUIElement) -> String? {
        let char = AX.string(e, "AXMenuItemCmdChar") ?? ""
        let glyph = (AX.attr(e, "AXMenuItemCmdGlyph") as? Int) ?? 0
        var key = char.lowercased()
        if key.isEmpty || key.unicodeScalars.first.map({ $0.value >= 0xF700 || $0.value < 0x20 }) == true {
            key = glyphNames[glyph] ?? (char.isEmpty ? "" : "?")
        }
        if key == " " { key = "space" }
        guard !key.isEmpty, key != "?" else { return nil }
        let m = (AX.attr(e, "AXMenuItemCmdModifiers") as? Int) ?? 0
        var out = ""
        if m & 4 != 0 { out += "ctrl+" }
        if m & 2 != 0 { out += "option+" }
        if m & 1 != 0 { out += "shift+" }
        if m & 8 == 0 { out += "cmd+" }
        return out + key
    }

    /// Menu glyph codes (kMenu…Glyph) for keys that have no character.
    static let glyphNames: [Int: String] = [
        2: "tab", 4: "return", 11: "return", 23: "delete", 10: "forward_delete", 27: "escape", 9: "space",
        100: "left", 101: "right", 104: "up", 106: "down", 98: "page_up", 107: "page_down", 102: "home", 105: "end",
        111: "f1", 112: "f2", 113: "f3", 114: "f4", 115: "f5", 116: "f6", 117: "f7", 118: "f8", 119: "f9",
        120: "f10", 121: "f11", 122: "f12",
    ]
}
