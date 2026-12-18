import Foundation

public enum ScrollDirection: String, Sendable, CaseIterable { case up, down, left, right }
public enum MouseButton: String, Sendable, CaseIterable { case left, right, middle }
/// Keys held during a click: cmd-click adds to a selection, shift-click extends it.
public enum Modifier: String, Sendable, CaseIterable { case cmd, shift, option, ctrl }
public enum TextSelection: String, Sendable, CaseIterable { case text, before, after }

/// One thing the model asked for, parsed and validated from a tool call.
public enum Action: Equatable, Sendable {
    case listApps
    case getAppState(app: String)
    /// Click an element by its index in the last state, or at screenshot pixels.
    case click(app: String, element: Int?, x: Double?, y: Double?, button: MouseButton, count: Int, modifiers: [Modifier] = [])
    case setValue(app: String, element: Int, value: String)
    case selectText(app: String, element: Int, text: String, prefix: String?, suffix: String?, mode: TextSelection)
    case typeText(app: String, text: String)
    case pressKey(app: String, key: String)
    case scroll(app: String, element: Int, direction: ScrollDirection, pages: Double)
    case drag(app: String, fromX: Double, fromY: Double, toX: Double, toY: Double)
    case secondaryAction(app: String, element: Int, name: String)
    /// List an app's menu commands (no path), or run one by its path ("Message › Archive").
    case menu(app: String, path: String?)
    /// Show a short line in the companion's bubble.
    case say(text: String)
    /// Set the task's steps (when given) and which are done (1-based), for the sticky note.
    case plan(steps: [String]?, done: [Int])
    /// Draw on the screen over an app's window: a program for Canopy's canvas engine
    /// (empty code clears the drawing).
    case draw(app: String, code: String)
    /// Remember something about an app for later tasks.
    case saveAppNote(app: String, note: String)
    /// The task is finished; the summary goes in the bubble.
    case done(summary: String)

    /// The app an action works in, if any.
    public var app: String? {
        switch self {
        case .listApps, .say, .done, .plan: return nil
        case .getAppState(let a), .typeText(let a, _), .pressKey(let a, _), .saveAppNote(let a, _), .draw(let a, _), .menu(let a, _): return a
        case .click(let a, _, _, _, _, _, _), .setValue(let a, _, _), .selectText(let a, _, _, _, _, _),
             .scroll(let a, _, _, _), .drag(let a, _, _, _, _), .secondaryAction(let a, _, _):
            return a
        }
    }

    /// The element an action targets, if it names one.
    public var element: Int? {
        switch self {
        case .click(_, let e, _, _, _, _, _): return e
        case .setValue(_, let e, _), .selectText(_, let e, _, _, _, _), .scroll(_, let e, _, _), .secondaryAction(_, let e, _):
            return e
        default: return nil
        }
    }

    /// True for actions that change something in an app (and so need fresh state first).
    public var writes: Bool {
        switch self {
        case .listApps, .getAppState, .say, .done, .saveAppNote, .draw, .plan: return false
        case .menu(_, let path): return !(path ?? "").isEmpty
        default: return true
        }
    }
}

public struct ActionError: Error, Equatable, CustomStringConvertible {
    public let description: String
    public init(_ description: String) { self.description = description }
}

extension Action {
    /// Parse a tool call. Errors are written for the model to read and correct.
    public static func parse(tool: String, arguments: JSONValue) throws -> Action {
        func str(_ k: String) throws -> String {
            guard let v = arguments[k]?.string, !v.isEmpty else { throw ActionError("Missing required argument: \(k)") }
            return v
        }
        func optStr(_ k: String) -> String? { arguments[k]?.string }
        func num(_ k: String) throws -> Double {
            guard let v = arguments[k]?.double else { throw ActionError("Missing required number: \(k)") }
            return v
        }
        func optNum(_ k: String) -> Double? { arguments[k]?.double }
        func index(_ k: String = "element_index") throws -> Int {
            guard let v = arguments[k]?.int, v >= 0 else { throw ActionError("Missing or invalid \(k)") }
            return v
        }

        switch tool {
        case "list_apps": return .listApps
        case "get_app_state": return .getAppState(app: try str("app"))
        case "click":
            let app = try str("app")
            let element = arguments["element_index"]?.int
            let x = optNum("x"), y = optNum("y")
            if element == nil && (x == nil || y == nil) {
                throw ActionError("click needs element_index, or both x and y")
            }
            let button = optStr("button").flatMap(MouseButton.init(rawValue:)) ?? .left
            let count = max(1, min(3, arguments["click_count"]?.int ?? 1))
            // "modifiers": ["cmd"] or "cmd,shift"
            var raw: [String] = []
            switch arguments["modifiers"] {
            case .array(let list)?: raw = list.compactMap(\.string)
            case .string(let text)?: raw = text.split(separator: ",").map { $0.trimmingCharacters(in: .whitespaces) }
            default: break
            }
            var modifiers: [Modifier] = []
            for r in raw {
                let name = ["command": "cmd", "control": "ctrl", "alt": "option", "opt": "option"][r.lowercased()] ?? r.lowercased()
                guard let m = Modifier(rawValue: name) else { throw ActionError("Unknown modifier \"\(r)\": use cmd, shift, option or ctrl.") }
                if !modifiers.contains(m) { modifiers.append(m) }
            }
            return .click(app: app, element: element, x: x, y: y, button: button, count: count, modifiers: modifiers)
        case "set_value":
            return .setValue(app: try str("app"), element: try index(), value: arguments["value"]?.string ?? "")
        case "select_text":
            let mode = optStr("mode").flatMap(TextSelection.init(rawValue:)) ?? .text
            return .selectText(app: try str("app"), element: try index(), text: try str("text"),
                               prefix: optStr("prefix"), suffix: optStr("suffix"), mode: mode)
        case "type_text":
            return .typeText(app: try str("app"), text: try str("text"))
        case "press_key":
            return .pressKey(app: try str("app"), key: try str("key"))
        case "scroll":
            guard let dir = optStr("direction").flatMap(ScrollDirection.init(rawValue:)) else {
                throw ActionError("scroll direction must be up, down, left or right")
            }
            let pages = max(0.1, min(10, optNum("pages") ?? 1))
            return .scroll(app: try str("app"), element: try index(), direction: dir, pages: pages)
        case "drag":
            return .drag(app: try str("app"), fromX: try num("from_x"), fromY: try num("from_y"),
                         toX: try num("to_x"), toY: try num("to_y"))
        case "perform_secondary_action":
            return .secondaryAction(app: try str("app"), element: try index(), name: try str("action"))
        case "menu":
            let path = optStr("path")?.trimmingCharacters(in: .whitespaces)
            return .menu(app: try str("app"), path: (path ?? "").isEmpty ? nil : path)
        case "say": return .say(text: try str("text"))
        case "plan":
            var steps: [String]?
            switch arguments["steps"] {
            case .array(let list)?: steps = list.compactMap(\.string).filter { !$0.trimmingCharacters(in: .whitespaces).isEmpty }
            case .string(let text)?: steps = text.split(separator: "\n").map(String.init).filter { !$0.trimmingCharacters(in: .whitespaces).isEmpty }
            default: break
            }
            if let s = steps, s.isEmpty { steps = nil }
            var done: [Int] = []
            switch arguments["done"] {
            case .array(let list)?: done = list.compactMap { $0.double.map { Int($0) } }
            case .number(let n)? where n >= 1: done = Array(1...Int(n))  // "done: 3" means the first three
            default: break
            }
            if steps == nil && arguments["done"] == nil { throw ActionError("plan needs steps (a list of short lines) or done (the step numbers finished).") }
            return .plan(steps: steps, done: done)
        case "draw": return .draw(app: try str("app"), code: optStr("code") ?? "")
        case "save_app_note": return .saveAppNote(app: try str("app"), note: try str("note"))
        case "done": return .done(summary: optStr("summary") ?? "")
        default:
            throw ActionError("Unknown tool \(tool)")
        }
    }
}
