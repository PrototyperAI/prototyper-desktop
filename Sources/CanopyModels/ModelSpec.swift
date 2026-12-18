import Foundation

/// One `vendor:model` string picks the model.
///
///   anthropic:claude-opus-5-5     Claude (ANTHROPIC_API_KEY)
///   openai:<model>                OpenAI (OPENAI_API_KEY)
///   openrouter:<vendor/model>     OpenRouter (OPENROUTER_API_KEY)
///   ollama:<model>                local Ollama, no key
///   lmstudio:<model>              local LM Studio, no key
///   compatible:<model>@<base url> any OpenAI-compatible server (PROTOTYPER_API_KEY optional)
public enum ModelSpec {
    public static let defaultSpec = "anthropic:claude-opus-5-5"

    /// Which key a spec needs, if any.
    public static func keyName(for spec: String) -> String? {
        switch vendor(spec) {
        case "anthropic": return "ANTHROPIC_API_KEY"
        case "openai": return "OPENAI_API_KEY"
        case "openrouter": return "OPENROUTER_API_KEY"
        case "compatible": return "PROTOTYPER_API_KEY"
        default: return nil
        }
    }

    static func vendor(_ spec: String) -> String {
        String(spec.split(separator: ":", maxSplits: 1).first ?? "").lowercased()
    }

    /// Build a model. `key` looks a key up by name (Keychain, then environment).
    public static func make(_ spec: String, effort: String = "low", key: (String) -> String?) throws -> ChatModel {
        let parts = spec.split(separator: ":", maxSplits: 1).map(String.init)
        guard parts.count == 2, !parts[1].isEmpty else {
            throw ModelError("Model must look like vendor:model, e.g. \(defaultSpec)")
        }
        let vendor = parts[0].lowercased(), model = parts[1]
        func required(_ name: String) throws -> String {
            guard let k = key(name), !k.isEmpty else { throw ModelError("Set \(name) in Prototyper Desktop's settings to use \(vendor).") }
            return k
        }
        switch vendor {
        case "anthropic":
            return AnthropicModel(model: model, apiKey: try required("ANTHROPIC_API_KEY"), effort: effort)
        case "openai":
            return OpenAICompatibleModel(model: model, baseURL: URL(string: "https://api.openai.com/v1")!,
                                         apiKey: try required("OPENAI_API_KEY"), label: "openai")
        case "openrouter":
            return OpenAICompatibleModel(model: model, baseURL: URL(string: "https://openrouter.ai/api/v1")!,
                                         apiKey: try required("OPENROUTER_API_KEY"), label: "openrouter",
                                         extraHeaders: ["X-Title": "Prototyper Desktop"])
        case "ollama":
            return OpenAICompatibleModel(model: model, baseURL: URL(string: "http://localhost:11434/v1")!, apiKey: nil, label: "ollama")
        case "lmstudio":
            return OpenAICompatibleModel(model: model, baseURL: URL(string: "http://localhost:1234/v1")!, apiKey: nil, label: "lmstudio")
        case "compatible":
            let pieces = model.split(separator: "@", maxSplits: 1).map(String.init)
            guard pieces.count == 2, let url = URL(string: pieces[1]) else {
                throw ModelError("Use compatible:<model>@<base url>, e.g. compatible:qwen3@http://localhost:8000/v1")
            }
            return OpenAICompatibleModel(model: pieces[0], baseURL: url, apiKey: key("PROTOTYPER_API_KEY") ?? key("CANOPY_API_KEY"), label: "compatible")
        default:
            throw ModelError("Unknown model vendor \(vendor). Use anthropic, openai, openrouter, ollama, lmstudio or compatible.")
        }
    }
}
