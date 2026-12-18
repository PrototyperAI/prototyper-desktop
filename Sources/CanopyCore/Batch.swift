import Foundation

/// Several small steps in one call (the `steps` tool), so the model doesn't wait for a reply between each.
/// Every step still goes through the same checks as on its own. On top of that a group is stricter: it stops,
/// before a step, at anything the user is asked about and at anything the model didn't see coming.
public enum Batch {
    public static let limit = 8
    /// What may be in a group. Dragging, drawing and finishing stay calls of their own.
    public static let tools: Set<String> = ["click", "set_value", "type_text", "press_key", "select_text", "scroll", "menu"]

    public struct Step: Equatable, Sendable {
        public let tool: String
        public let arguments: JSONValue
        public let action: Action
    }

    /// The steps of a call, all read before any is done. Errors are written for the model.
    public static func parse(_ arguments: JSONValue) throws -> [Step] {
        guard let app = arguments["app"]?.string, !app.isEmpty else { throw ActionError("Missing required argument: app") }
        guard case .array(let list)? = arguments["steps"], !list.isEmpty else { throw ActionError("steps needs a list of steps.") }
        guard list.count <= limit else { throw ActionError("At most \(limit) steps in one call; nothing was done.") }
        return try list.enumerated().map { i, item in
            guard case .object(var o) = item, let tool = o["do"]?.string else {
                throw ActionError("Step \(i + 1) needs \"do\": the name of the tool. Nothing was done.")
            }
            guard tools.contains(tool) else {
                throw ActionError("Step \(i + 1): \(tool) can't be in a group (only \(tools.sorted().joined(separator: ", "))). Nothing was done.")
            }
            o["do"] = nil
            o["app"] = .string(app)
            do {
                let action = try Action.parse(tool: tool, arguments: .object(o))
                if case .menu(_, nil) = action { throw ActionError("menu needs a path here") }
                return Step(tool: tool, arguments: .object(o), action: action)
            } catch { throw ActionError("Step \(i + 1) (\(tool)): \(error). Nothing was done.") }
        }
    }

    /// Why the group must stop before this step, or nil to go ahead. `seen` is the screen the model wrote the
    /// steps for, `now` the one after the steps so far.
    public static func hold(_ action: Action, isFirst: Bool, seen: AppSnapshot, now: AppSnapshot, gate: SafetyGate) -> String? {
        switch gate.assess(action, snapshot: now) {
        case .allow: break
        case .deny(let why): return why
        case .confirm, .countdown: return "the user is asked about this step, so it needs a call of its own"
        }
        if dialogs(now) > dialogs(seen) { return "a dialog came up" }
        if let i = action.element {
            guard let e = now.element(i) else { return "element [\(i)] is no longer there" }
            guard let was = seen.element(i) else { return "element [\(i)] is new: look at it first" }
            guard was.role == e.role, was.label == e.label else { return "element [\(i)] is something else now" }
            if !e.isEnabled && was.isEnabled { return "element [\(i)] is switched off now" }
        }
        let focused = now.elements.first(where: \.isFocused)
        switch action {
        case .click(_, nil, _, _, _, _, _):
            if !isFirst { return "x/y come from a picture that is out of date after the first step" }
        case .typeText:
            guard let f = focused, textRoles.contains(f.role) else { return "no text field has the cursor" }
        case .pressKey(_, let key):
            let k = key.lowercased().split(separator: "+").last.map { $0.trimmingCharacters(in: .whitespaces) } ?? ""
            guard ["return", "enter", "space"].contains(k), let f = focused else { break }
            // Return in a form sends it, and presses a button that has the focus.
            if f.role == "AXButton" { return "\(key) would press the button \(f.label.map { "\"\($0)\"" } ?? "that has the focus")" }
            if k != "space", f.role == "AXTextField" || f.role == "AXComboBox", !isSearch(f) { return "\(key) may send what is in this field" }
        default: break
        }
        return nil
    }

    static let textRoles: Set<String> = ["AXTextField", "AXTextArea", "AXComboBox", "AXSearchField"]

    static func dialogs(_ s: AppSnapshot) -> Int {
        s.elements.filter { $0.role == "AXSheet" || $0.subrole == "AXDialog" || $0.subrole == "AXSystemDialog" }.count
    }

    static func isSearch(_ e: UIElement) -> Bool {
        if e.subrole == "AXSearchField" { return true }
        let label = (e.label ?? "").lowercased()
        return ["search", "address", "find", "zoek", "adres"].contains(where: label.contains)
    }
}
