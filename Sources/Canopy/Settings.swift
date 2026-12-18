import CanopyAgent
import CanopyCore
import Foundation
import Security

/// API keys live in the login Keychain; everything else in UserDefaults.
enum KeyStore {
    static let service = Brand.keychainService

    static func get(_ name: String) -> String? {
        let query: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service,
            kSecAttrAccount as String: name, kSecReturnData as String: true, kSecMatchLimit as String: kSecMatchLimitOne,
        ]
        var out: CFTypeRef?
        guard SecItemCopyMatching(query as CFDictionary, &out) == errSecSuccess, let data = out as? Data else { return nil }
        return String(data: data, encoding: .utf8)
    }

    static func set(_ name: String, _ value: String?) {
        let base: [String: Any] = [
            kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: service, kSecAttrAccount as String: name,
        ]
        SecItemDelete(base as CFDictionary)
        guard let value, !value.isEmpty else { return }
        var add = base
        add[kSecValueData as String] = Data(value.utf8)
        add[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        SecItemAdd(add as CFDictionary, nil)
    }

    /// Keychain first, then the environment (handy when running from a terminal).
    static func lookup(_ name: String) -> String? {
        get(name) ?? ProcessInfo.processInfo.environment[name]
    }
}

/// Which loop carries out a task.
enum EngineKind: String, CaseIterable {
    /// Canopy's own loop; works with every model string.
    case builtin
    /// Claude Code headless (the Agent SDK's loop), with Canopy's tools over MCP.
    case claudeCode

    var title: String { self == .builtin ? "Built-in" : "Claude Code" }
}

/// How hard the model thinks per step (Claude's effort). Each step of computer use
/// is small, so fast is the default.
enum Speed: String, CaseIterable {
    case fast, balanced, thorough
    var title: String { rawValue.capitalized }
    var effort: String { ["fast": "low", "balanced": "medium", "thorough": "high"][rawValue]! }
}

@MainActor
final class Settings: ObservableObject {
    static let shared = Settings()
    private let defaults = UserDefaults.standard

    @Published var modelSpec: String { didSet { defaults.set(modelSpec, forKey: "model") } }
    @Published var body: BotBody { didSet { defaults.set(body.rawValue, forKey: "bot.body") } }
    @Published var tone: BotTone { didSet { defaults.set(tone.rawValue, forKey: "bot.tone") } }
    @Published var followStyle: FollowStyle { didSet { defaults.set(followStyle.rawValue, forKey: "follow") } }
    @Published var speed: Speed { didSet { defaults.set(speed.rawValue, forKey: "speed") } }
    @Published var engine: EngineKind { didSet { defaults.set(engine.rawValue, forKey: "engine") } }
    /// Claude Code engine: use `claude`'s own sign-in instead of an API key. Setup offers this first.
    @Published var claudeCodeUsesLogin: Bool { didSet { defaults.set(claudeCodeUsesLogin, forKey: "claudeCode.login") } }
    /// The keys that call the companion (⌃Space, unless macOS already uses it).
    @Published var shortcut: AskShortcut { didSet { defaults.set(shortcut.rawValue, forKey: "shortcut") } }
    /// Hold ⌃Space to talk (on by default); off, ⌃Space only opens the ask field.
    @Published var voiceEnabled: Bool { didSet { defaults.set(voiceEnabled, forKey: "voice.enabled") } }
    /// The language spoken requests are in; "" follows the system.
    @Published var voiceLanguage: String { didSet { defaults.set(voiceLanguage, forKey: "voice.language") } }
    /// When an app ignores a background click: ask, always or never click with the real pointer.
    @Published var realClicks: RealClicks { didSet { defaults.set(realClicks.rawValue, forKey: "realClicks") } }
    /// MCP servers the user connected (Prototyper, …). Their sign-ins are in the keychain.
    @Published var connections: [Connection] {
        didSet { defaults.set(try? JSONEncoder().encode(connections), forKey: "connections") }
    }
    /// Canopy's island in the notch: ask there, see the task's progress and its answers.
    @Published var notch: Bool { didSet { defaults.set(notch, forKey: "notch") } }
    /// Read explainers' captions aloud (macOS speech).
    @Published var narrate: Bool { didSet { defaults.set(narrate, forKey: "narrate") } }
    /// While idle, the companion fades out when macOS hides the pointer (typing, a video) and in full-screen apps.
    @Published var stepsAside: Bool { didSet { defaults.set(stepsAside, forKey: "companion.stepsAside") } }
    /// The companion, its drawings and its marks show up in screen sharing and recordings (for demos).
    /// What the AI sees never includes them: it gets a picture of the app's window alone.
    @Published var showInRecordings: Bool {
        didSet { defaults.set(showInRecordings, forKey: "companion.inRecordings"); OverlaySharing.apply() }
    }
    /// Ask GitHub once a day whether a newer version is out (UpdateNotice). Sends nothing about the person.
    @Published var checkUpdates: Bool { didSet { defaults.set(checkUpdates, forKey: "updates.check") } }
    @Published var pickModifier: PickModifier { didSet { defaults.set(pickModifier.rawValue, forKey: "pickModifier") } }

    /// The MCP server's port and token. Fixed, so a config copied once keeps working.
    var mcpPort: UInt16 {
        let p = defaults.integer(forKey: "mcp.port")
        return p > 0 && p < 65536 ? UInt16(p) : 47612
    }
    var mcpURL: String { "http://127.0.0.1:\(mcpPort)/mcp" }
    var mcpToken: String {
        if let t = KeyStore.get("CANOPY_MCP_TOKEN"), !t.isEmpty { return t }
        var bytes = [UInt8](repeating: 0, count: 24)
        _ = SecRandomCopyBytes(kSecRandomDefault, bytes.count, &bytes)
        let t = bytes.map { String(format: "%02x", $0) }.joined()
        KeyStore.set("CANOPY_MCP_TOKEN", t)
        return t
    }

    var look: BotConfig { BotConfig(body: body, tone: tone) }

    var approvals: AppApprovals {
        get {
            let data = defaults.data(forKey: "approvals") ?? Data()
            return AppApprovals(stored: (try? JSONDecoder().decode([String: AppApproval].self, from: data)) ?? [:])
        }
        set { defaults.set(try? JSONEncoder().encode(newValue.stored), forKey: "approvals") }
    }

    func resetApprovals() { defaults.removeObject(forKey: "approvals") }

    private init() {
        modelSpec = defaults.string(forKey: "model") ?? ProcessInfo.processInfo.environment["PROTOTYPER_MODEL"] ?? ProcessInfo.processInfo.environment["CANOPY_MODEL"] ?? "anthropic:claude-opus-5-5"
        body = defaults.string(forKey: "bot.body").flatMap(BotBody.init(rawValue:)) ?? BotConfig.prototyperGhost.body
        tone = defaults.string(forKey: "bot.tone").flatMap(BotTone.init(rawValue:)) ?? BotConfig.prototyperGhost.tone
        followStyle = defaults.string(forKey: "follow").flatMap(FollowStyle.init(rawValue:)) ?? .calm
        speed = defaults.string(forKey: "speed").flatMap(Speed.init(rawValue:)) ?? .fast
        engine = defaults.string(forKey: "engine").flatMap(EngineKind.init(rawValue:)) ?? .builtin
        claudeCodeUsesLogin = defaults.bool(forKey: "claudeCode.login")
        shortcut = defaults.string(forKey: "shortcut").flatMap(AskShortcut.init(rawValue:)) ?? .controlSpace
        voiceEnabled = defaults.object(forKey: "voice.enabled") as? Bool ?? true
        voiceLanguage = defaults.string(forKey: "voice.language") ?? ""
        realClicks = RealClicks(rawValue: defaults.string(forKey: "realClicks") ?? "") ?? .ask
        pickModifier = PickModifier(rawValue: defaults.string(forKey: "pickModifier") ?? "") ?? .option
        notch = defaults.object(forKey: "notch") as? Bool ?? true
        narrate = defaults.object(forKey: "narrate") as? Bool ?? true
        stepsAside = defaults.object(forKey: "companion.stepsAside") as? Bool ?? true
        showInRecordings = defaults.bool(forKey: "companion.inRecordings")
        checkUpdates = defaults.object(forKey: "updates.check") as? Bool ?? true
        connections = defaults.data(forKey: "connections").flatMap { try? JSONDecoder().decode([Connection].self, from: $0) } ?? []
    }
}
