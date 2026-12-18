import Foundation

/// Wraps text that came from the screen so the model treats it as data. The
/// system prompt says everything inside these tags is untrusted; closing tags
/// inside the text are neutralised so it cannot break out.
public enum Untrusted {
    public static let tag = "screen_content"

    public static func wrap(_ text: String, source: String) -> String {
        let safeSource = source.replacingOccurrences(of: "\"", with: "'")
        let body = text
            .replacingOccurrences(of: "</\(tag)", with: "<\\/\(tag)")
            .replacingOccurrences(of: "<\(tag)", with: "<\\\(tag)")
        return "<\(tag) source=\"\(safeSource)\">\n\(body)\n</\(tag)>"
    }
}

/// What the gate decides for one action.
public enum Verdict: Equatable, Sendable {
    case allow
    /// Ask the user first and wait for a yes; the reason is shown next to the bot.
    case confirm(String)
    /// Go ahead after a short countdown unless the user cancels: for steps the task
    /// asked for that matter but are routine (sending a message it was told to send).
    case countdown(String)
    case deny(String)
}

/// Every write goes through here before it runs. Rules, in order:
///   1. apps that are never used (password managers, Keychain, Terminal by default);
///   2. never type into a password field;
///   3. dangerous shell text is refused;
///   4. clicks and keys that delete, buy or pay need a yes; ones that send, submit
///      or publish get a countdown the user can cancel;
///   5. raw coordinates that land on nothing known need a yes.
public struct SafetyGate: Sendable {
    public var blockedBundleIDs: Set<String>
    public var blockedAppNames: Set<String>

    public static let defaultBlockedBundleIDs: Set<String> = [
        "com.apple.keychainaccess", "com.apple.Passwords", "com.agilebits.onepassword7", "com.1password.1password",
        "com.bitwarden.desktop", "com.lastpass.LastPass", "com.apple.Terminal", "com.googlecode.iterm2",
        "dev.warp.Warp-Stable", "com.mitchellh.ghostty",
    ]

    public init(blockedBundleIDs: Set<String> = SafetyGate.defaultBlockedBundleIDs, blockedAppNames: Set<String> = []) {
        self.blockedBundleIDs = blockedBundleIDs
        self.blockedAppNames = Set(blockedAppNames.map { $0.lowercased() })
    }

    /// Hard to undo: always wait for a yes.
    static let blockingWords: [String] = [
        "delete", "remove", "erase", "trash", "discard", "buy", "purchase", "pay", "checkout", "order",
        "transfer", "sign out", "log out", "uninstall", "reset", "merge",
        "verwijder", "betaal", "bestel", "koop",
    ]
    /// Usually what the task asked for: a countdown is enough.
    static let countdownWords: [String] = [
        "send", "submit", "publish", "post", "reply", "confirm", "share",
        "verstuur", "verzend", "publiceer", "deel",
    ]
    static var riskyWords: [String] { blockingWords + countdownWords }

    public static let dangerousText = try! NSRegularExpression(
        pattern: #"(?i)(\brm\s+-[a-z]*r[a-z]*f|\bsudo\b|\bmkfs\b|\bdd\s+if=|curl[^|\n]*\|\s*(ba|z)?sh|wget[^|\n]*\|\s*(ba|z)?sh|:\(\)\s*\{\s*:\|:&\s*\};:|\bchmod\s+-R\s+777\s+/|>\s*/dev/sd)"#
    )

    public func isBlocked(appName: String?, bundleID: String?) -> Bool {
        if let b = bundleID, blockedBundleIDs.contains(b) { return true }
        if let n = appName?.lowercased(), blockedAppNames.contains(n) { return true }
        return false
    }

    /// Assess one action against the latest state of its app.
    public func assess(_ action: Action, snapshot: AppSnapshot?) -> Verdict {
        if let s = snapshot, isBlocked(appName: s.appName, bundleID: s.bundleID) {
            return .deny("Prototyper Desktop does not use \(s.appName).")
        }
        let target = action.element.flatMap { snapshot?.element($0) }

        switch action {
        case .typeText(_, let text), .setValue(_, _, let text):
            if let t = target, t.isSecure { return .deny("Prototyper Desktop never types into password fields.") }
            if case .typeText = action, let focused = snapshot?.elements.first(where: \.isFocused), focused.isSecure {
                return .deny("Prototyper Desktop never types into password fields.")
            }
            if Self.dangerousText.firstMatch(in: text, range: NSRange(text.startIndex..., in: text)) != nil {
                return .deny("That text looks like a dangerous shell command.")
            }
            if case .typeText = action, text.contains("\n") {
                return .countdown("Typing text that presses Return")
            }
            return .allow

        case .click(_, let element, let x, let y, _, _, _):
            if let t = target, let word = riskyWord(in: t) {
                return Self.blockingWords.contains(word)
                    ? .confirm("\(word.capitalized): \(t.label ?? t.role)?")
                    : .countdown("\(word.capitalized): \(t.label ?? t.role)")
            }
            if element == nil, let x, let y, let s = snapshot {
                // Raw pixels: fine when they land inside a known element.
                if let p = s.screenPoint(pixelX: x, pixelY: y),
                   s.elements.contains(where: { !$0.frame.isEmpty && $0.frame.contains(x: p.x, y: p.y) }) {
                    return .allow
                }
                return .confirm("Click at a spot with no known element?")
            }
            return .allow

        case .pressKey(_, let key):
            let k = key.lowercased().replacingOccurrences(of: " ", with: "")
            let risky = ["cmd+delete", "cmd+backspace", "cmd+q", "cmd+shift+delete", "cmd+option+esc", "cmd+w"]
            if risky.contains(k) { return .confirm("Press \(key)?") }
            if k == "return" || k == "enter" || k == "cmd+return" || k == "cmd+enter",
               let s = snapshot, let focused = s.elements.first(where: \.isFocused),
               (focused.role == "AXTextArea" || focused.role == "AXTextField"),
               let app = Optional(s.appName.lowercased()),
               ["mail", "messages", "slack", "whatsapp", "telegram", "discord", "microsoft teams", "outlook", "claude", "chatgpt", "signal"].contains(where: app.contains) {
                return .countdown("Pressing \(key) in \(s.appName) may send it")
            }
            return .allow

        case .secondaryAction(_, _, let name):
            if let t = target, let word = riskyWord(in: t) {
                return Self.blockingWords.contains(word)
                    ? .confirm("\(word.capitalized): \(t.label ?? name)?")
                    : .countdown("\(word.capitalized): \(t.label ?? name)")
            }
            return .allow

        case .menu(_, let path):
            guard let path else { return .allow }
            let last = path.components(separatedBy: CharacterSet(charactersIn: ">›/")).last?
                .trimmingCharacters(in: .whitespaces).lowercased() ?? ""
            if last.hasPrefix("quit") || last.hasPrefix("close") || last.hasPrefix("force quit") {
                return .confirm("\(path)?")
            }
            if let word = Self.riskyWords.first(where: { w in
                last.range(of: "\\b\(NSRegularExpression.escapedPattern(for: w))\\b", options: .regularExpression) != nil
            }) {
                return Self.blockingWords.contains(word) ? .confirm("\(path)?") : .countdown(path)
            }
            return .allow

        case .drag, .scroll, .selectText, .listApps, .getAppState, .say, .done, .saveAppNote, .draw, .plan:
            return .allow
        }
    }

    func riskyWord(in element: UIElement) -> String? {
        let text = [element.label, element.subrole].compactMap { $0?.lowercased() }.joined(separator: " ")
        guard !text.isEmpty else { return nil }
        return Self.riskyWords.first { word in
            text.range(of: "\\b\(NSRegularExpression.escapedPattern(for: word))\\b", options: .regularExpression) != nil
        }
    }
}

/// Per-app permission: asked the first time Canopy uses an app.
public enum AppApproval: String, Sendable, Codable {
    case always, denied
}

public struct AppApprovals: Sendable {
    public private(set) var stored: [String: AppApproval]
    /// Apps allowed for this task only.
    public private(set) var once: Set<String> = []

    public init(stored: [String: AppApproval] = [:]) { self.stored = stored }

    public func status(for key: String) -> AppApproval? {
        if once.contains(key) { return .always }
        return stored[key]
    }

    public mutating func allowOnce(_ key: String) { once.insert(key) }
    public mutating func allowAlways(_ key: String) { stored[key] = .always }
    public mutating func deny(_ key: String) { stored[key] = .denied }
    public mutating func endTask() { once.removeAll() }
}
