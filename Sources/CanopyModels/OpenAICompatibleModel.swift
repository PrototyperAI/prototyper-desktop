import CanopyCore
import Foundation

/// Any server that speaks OpenAI's chat completions: OpenAI, OpenRouter, Ollama,
/// LM Studio, vLLM. Tool results cannot carry images there, so a screenshot is
/// sent as a user message right after the tool results.
public struct OpenAICompatibleModel: ChatModel {
    public let model: String
    public let label: String
    let baseURL: URL
    let apiKey: String?
    let extraHeaders: [String: String]

    public var displayName: String { "\(label):\(model)" }

    public init(model: String, baseURL: URL, apiKey: String?, label: String = "openai", extraHeaders: [String: String] = [:]) {
        self.model = model
        self.baseURL = baseURL
        self.apiKey = apiKey
        self.label = label
        self.extraHeaders = extraHeaders
    }

    public func reply(system: String, messages: [ChatMessage], tools: [ToolSpec]) async throws -> ModelReply {
        var wire: [[String: Any]] = [["role": "system", "content": system]]
        for m in messages { wire.append(contentsOf: Self.encode(m)) }

        var body: [String: Any] = ["model": model, "messages": wire]
        if !tools.isEmpty {
            body["tools"] = tools.map {
                ["type": "function", "function": ["name": $0.name, "description": $0.description, "parameters": $0.parameters.foundation]]
            }
        }
        var headers = extraHeaders
        if let k = apiKey, !k.isEmpty { headers["authorization"] = "Bearer \(k)" }

        let json = try await HTTP.postJSON(baseURL.appendingPathComponent("chat/completions"), headers: headers, body: body)
        guard let choice = (json["choices"] as? [[String: Any]])?.first,
              let message = choice["message"] as? [String: Any] else {
            throw ModelError("The model returned no choices.")
        }
        let text = (message["content"] as? String)?.trimmingCharacters(in: .whitespacesAndNewlines)
        let calls: [ToolCall] = (message["tool_calls"] as? [[String: Any]] ?? []).compactMap { c in
            guard let f = c["function"] as? [String: Any], let name = f["name"] as? String else { return nil }
            let args = (f["arguments"] as? String).flatMap { try? JSONValue.parse($0) } ?? .object([:])
            return ToolCall(id: c["id"] as? String ?? UUID().uuidString, name: name, arguments: args)
        }
        let stop: StopReason
        switch choice["finish_reason"] as? String {
        case "stop": stop = .endTurn
        case "tool_calls": stop = .toolUse
        case "length": stop = .maxTokens
        case "content_filter": stop = .refusal(nil)
        case let other: stop = calls.isEmpty ? .other(other ?? "unknown") : .toolUse
        }
        return ModelReply(text: (text?.isEmpty ?? true) ? nil : text, toolCalls: calls, stop: stop, raw: nil)
    }

    static func encode(_ m: ChatMessage) -> [[String: Any]] {
        switch m {
        case .user(let parts):
            return [["role": "user", "content": parts.map(part)]]
        case .assistant(let text, let calls, _):
            var msg: [String: Any] = ["role": "assistant", "content": text ?? NSNull()]
            if !calls.isEmpty {
                msg["tool_calls"] = calls.map { c -> [String: Any] in
                    let args = (try? JSONSerialization.data(withJSONObject: c.arguments.foundation))
                        .flatMap { String(data: $0, encoding: .utf8) } ?? "{}"
                    return ["id": c.id, "type": "function", "function": ["name": c.name, "arguments": args]]
                }
            }
            return [msg]
        case .toolResults(let results):
            var out: [[String: Any]] = []
            var images: [[String: Any]] = []
            for r in results {
                let text = r.parts.compactMap { if case .text(let t) = $0 { return t } else { return nil } }.joined(separator: "\n")
                out.append(["role": "tool", "tool_call_id": r.callID, "content": (r.isError ? "Error: " : "") + text])
                for p in r.parts where { if case .imagePNG = p { return true } else { return false } }() {
                    images.append(part(p))
                }
            }
            if !images.isEmpty {
                out.append(["role": "user", "content": [["type": "text", "text": "Screenshot from the last get_app_state:"]] + images])
            }
            return out
        }
    }

    static func part(_ p: ContentPart) -> [String: Any] {
        switch p {
        case .text(let t): return ["type": "text", "text": t]
        case .imagePNG(let d):
            return ["type": "image_url", "image_url": ["url": "data:image/png;base64,\(d.base64EncodedString())"]]
        }
    }
}
