import Foundation

/// Where a new user's model comes from, as setup offers it.
public enum ModelSource: String, CaseIterable, Sendable {
    case claude, openai, openrouter, ollama, lmstudio

    public var title: String {
        switch self {
        case .claude: "Claude"
        case .openai: "OpenAI"
        case .openrouter: "OpenRouter"
        case .ollama: "Ollama"
        case .lmstudio: "LM Studio"
        }
    }
    /// The vendor part of a `vendor:model` string.
    public var vendor: String { self == .claude ? "anthropic" : rawValue }
    public var keyName: String? { ModelSpec.keyName(for: vendor + ":") }
    /// Runs on this Mac: no key, and nothing leaves it.
    public var isLocal: Bool { keyName == nil }
    /// Where to make a key.
    public var keyPage: URL? {
        switch self {
        case .claude: URL(string: "https://platform.claude.com/settings/keys")
        case .openai: URL(string: "https://platform.openai.com/api-keys")
        case .openrouter: URL(string: "https://openrouter.ai/settings/keys")
        case .ollama, .lmstudio: nil
        }
    }

    public init?(spec: String) {
        let vendor = ModelSpec.vendor(spec)
        guard let s = Self.allCases.first(where: { $0.vendor == vendor }) else { return nil }
        self = s
    }
}

/// Tries a key before it is saved, with a request that costs nothing: the vendor's list of models.
public enum ModelCheck {
    public enum Failure: Error, Equatable, CustomStringConvertible {
        case keyRefused, notRunning(String), unreachable, server(Int), noModels(String)
        public var description: String {
            switch self {
            case .keyRefused: "That key wasn't accepted. Check that you copied all of it."
            case .notRunning(let app): "\(app) isn't answering. Open it, start its server, and try again."
            case .unreachable: "Couldn't reach the service. Check your internet connection."
            case .server(let code): "The service had a problem (\(code)). Try again in a moment."
            case .noModels(let app): "\(app) has no models yet. Download one there first."
            }
        }
    }

    /// The models this key (or local server) offers.
    public static func models(_ source: ModelSource, key: String = "", session: URLSession = .shared) async throws -> [String] {
        // OpenRouter lists its models to anyone, so the key needs a question of its own.
        if source == .openrouter { _ = try await get("https://openrouter.ai/api/v1/key", source, key, session) }
        let url = switch source {
        case .claude: "https://api.anthropic.com/v1/models?limit=100"
        case .openai: "https://api.openai.com/v1/models"
        case .openrouter: "https://openrouter.ai/api/v1/models"
        case .ollama: "http://localhost:11434/v1/models"
        case .lmstudio: "http://localhost:1234/v1/models"
        }
        let found = names(try await get(url, source, key, session), source)
        if found.isEmpty { throw Failure.noModels(source.title) }
        return found
    }

    private static func get(_ url: String, _ source: ModelSource, _ key: String, _ session: URLSession) async throws -> Data {
        var r = URLRequest(url: URL(string: url)!, timeoutInterval: 15)
        if source == .claude {
            r.setValue(key, forHTTPHeaderField: "x-api-key")
            r.setValue("2026-10-21", forHTTPHeaderField: "anthropic-version")
        } else if !source.isLocal {
            r.setValue("Bearer \(key)", forHTTPHeaderField: "Authorization")
        }
        let data: Data, response: URLResponse
        do { (data, response) = try await session.data(for: r) }
        catch { throw source.isLocal ? Failure.notRunning(source.title) : Failure.unreachable }
        let code = (response as? HTTPURLResponse)?.statusCode ?? 0
        if code == 401 || code == 403 { throw Failure.keyRefused }
        guard code == 200 else { throw Failure.server(code) }
        return data
    }

    /// The ids in a vendor's list. OpenRouter says what each model can do, so only those that can see
    /// and use tools are kept; OpenAI's list also holds speech, image and search models, which are dropped.
    static func names(_ data: Data, _ source: ModelSource) -> [String] {
        guard let root = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
              let list = root["data"] as? [[String: Any]] else { return [] }
        let ids = list.compactMap { m -> String? in
            guard let id = m["id"] as? String else { return nil }
            switch source {
            case .openrouter:
                let sees = ((m["architecture"] as? [String: Any])?["input_modalities"] as? [String])?.contains("image") ?? false
                let acts = (m["supported_parameters"] as? [String])?.contains("tools") ?? false
                return sees && acts ? id : nil
            case .openai:
                let other = ["audio", "realtime", "image", "embedding", "tts", "transcribe", "whisper", "dall-e", "moderation", "sora", "search", "instruct", "babbage", "davinci"]
                return other.contains(where: id.contains) ? nil : id
            case .ollama, .lmstudio:
                return id.contains("embed") ? nil : id
            case .claude:
                return id
            }
        }
        return source == .claude ? ids : ids.sorted()
    }
}
