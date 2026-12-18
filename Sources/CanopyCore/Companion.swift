import Foundation

/// What the companion is doing, which decides how it looks and where it goes.
///
/// The rules: it stays a small bot by the pointer
/// until asked, never takes the pointer, and stays put while it offers something.
public enum CompanionPhase: Equatable, Sendable {
    /// Trailing the pointer, small and quiet.
    case idle
    /// The ask field is open next to it.
    case asking
    /// Hearing a spoken request (⌃Space held); the words so far.
    case listening(String)
    /// Waiting on the model.
    case thinking
    /// Flying to an element, or working on it.
    case working(String)
    /// Holding still at a target until the user answers.
    case waiting(String)
    case done(String)
    case failed(String)

    /// The bot's face for this phase.
    public var botState: BotState {
        switch self {
        case .idle, .asking: return .idle
        case .listening: return .thinking
        case .thinking: return .thinking
        case .working, .waiting: return .working
        case .done: return .idle
        case .failed: return .error
        }
    }

    /// The words in the name pill next to the bot, if any.
    public var caption: String? {
        switch self {
        case .idle: return nil
        case .asking: return nil
        case .listening(let words):
            if words.isEmpty { return "Listening…" }
            return words.count > 56 ? "…" + words.suffix(55).drop { $0 != " " }.dropFirst() : words
        case .thinking: return "Thinking…"
        case .working(let s), .waiting(let s), .done(let s), .failed(let s): return s.isEmpty ? nil : s
        }
    }

    /// True while a task is under way (Stop makes sense).
    public var isBusy: Bool {
        switch self {
        case .thinking, .working, .waiting: return true
        default: return false
        }
    }

    /// True while the agent holds the companion at a target instead of the pointer.
    public var isAway: Bool {
        switch self {
        case .working, .waiting: return true
        default: return false
        }
    }
}

/// The small glyph in the name pill, from the tool being run (after Prototyper's cursor layer).
public enum ToolGlyph: String, Sendable {
    case eye, pointer, keyboard, scroll, hand, search, sparkle, check, alert, mic

    public static func forTool(_ name: String) -> ToolGlyph {
        switch name {
        case "get_app_state", "list_apps": return .eye
        case "click", "perform_secondary_action", "menu", "steps": return .pointer
        case "type_text", "set_value", "press_key", "select_text": return .keyboard
        case "scroll": return .scroll
        case "drag": return .hand
        case "done", "plan": return .check
        case "save_app_note", "draw": return .sparkle
        default: return .sparkle
        }
    }

    /// SF Symbol name.
    public var symbol: String {
        switch self {
        case .eye: return "eye"
        case .pointer: return "cursorarrow.click"
        case .keyboard: return "keyboard"
        case .scroll: return "arrow.up.and.down"
        case .hand: return "hand.draw"
        case .search: return "magnifyingglass"
        case .sparkle: return "sparkle"
        case .check: return "checkmark"
        case .alert: return "exclamationmark.triangle"
        case .mic: return "mic.fill"
        }
    }
}
