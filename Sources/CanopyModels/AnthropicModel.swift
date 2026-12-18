import CanopyCore
import Foundation

/// Claude over the Messages API (raw HTTP: there is no official Swift SDK).
public struct AnthropicModel: ChatModel {
    public let model: String
    let apiKey: String
    let effort: String
    let baseURL: URL

    public var displayName: String { "anthropic:\(model)" }

    public init(model: String = "claude-opus-5-5", apiKey: String, effort: String = "medium",
                baseURL: URL = URL(string: "https://api.anthropic.com")!) {
        self.model = model
        self.apiKey = apiKey
        self.effort = effort
        self.baseURL = baseURL
    }

    public func reply(system: String, messages: [ChatMessage], tools: [ToolSpec]) async throws -> ModelReply {
        var body: [String: Any] = [
            "model": model,
            "max_tokens": 16000,
            "system": system,
            "messages": messages.map(Self.encode),
            "tools": tools.map { ["name": $0.name, "description": $0.description, "input_schema": $0.parameters.foundation] },
            // Thinking is adaptive by default on current models; effort sets how deep it goes.
            "output_config": ["effort": effort],
            // On a policy refusal, the API re-runs the turn on a fallback model it picks.
            "fallbacks": "default",
            // Cache the growing prefix: each step re-reads the conversation so far.
            "cache_control": ["type": "ephemeral"],
        ]
        // Old screenshots and element lists are cleared server-side. Trimming them here
        // would edit earlier turns, which invalidates preserved thinking (a 400 on newer
        // accounts) and the cache.
        if ContextEditing.enabled {
            body["context_management"] = ["edits": [[
                "type": "clear_tool_uses_20250919",
                "trigger": ["type": "input_tokens", "value": 40000],
                "keep": ["type": "tool_uses", "value": 2],
                "clear_at_least": ["type": "input_tokens", "value": 10000],
            ]]]
        }
        if tools.isEmpty { body.removeValue(forKey: "tools") }

        func send(_ body: [String: Any]) async throws -> [String: Any] {
            var betas = ["server-side-fallback-2026-07-01"]
            if body["context_management"] != nil { betas.append("context-management-2025-06-27") }
            return try await HTTP.postJSON(
                baseURL.appendingPathComponent("v1/messages"),
                headers: [
                    "x-api-key": apiKey,
                    "anthropic-version": "2026-10-21",
                    "anthropic-beta": betas.joined(separator: ","),
                ],
                body: body
            )
        }
        let json: [String: Any]
        do {
            json = try await send(body)
        } catch let e as ModelError where body["context_management"] != nil && e.description.contains("context_management") {
            // This account or model doesn't take context editing: carry on without it.
            ContextEditing.enabled = false
            body.removeValue(forKey: "context_management")
            json = try await send(body)
        }

        let content = json["content"] as? [[String: Any]] ?? []
        var text: [String] = []
        var calls: [ToolCall] = []
        for block in content {
            switch block["type"] as? String {
            case "text":
                if let t = block["text"] as? String { text.append(t) }
            case "tool_use":
                calls.append(ToolCall(id: block["id"] as? String ?? UUID().uuidString,
                                      name: block["name"] as? String ?? "",
                                      arguments: JSONValue(foundation: block["input"] ?? [:])))
            default:
                break  // thinking, fallback and other blocks are kept in `raw` and replayed as they are.
            }
        }

        let stop: StopReason
        switch json["stop_reason"] as? String {
        case "end_turn": stop = .endTurn
        case "tool_use": stop = .toolUse
        case "max_tokens": stop = .maxTokens
        case "refusal":
            stop = .refusal((json["stop_details"] as? [String: Any])?["explanation"] as? String)
        case let other: stop = .other(other ?? "unknown")
        }

        let joined = text.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
        return ModelReply(text: joined.isEmpty ? nil : joined, toolCalls: calls, stop: stop,
                          raw: JSONValue(foundation: content))
    }

    static func encode(_ m: ChatMessage) -> [String: Any] {
        switch m {
        case .user(let parts):
            return ["role": "user", "content": parts.map(part)]
        case .assistant(let text, let calls, let raw):
            if let raw { return ["role": "assistant", "content": raw.foundation] }
            var content: [[String: Any]] = []
            if let t = text { content.append(["type": "text", "text": t]) }
            for c in calls { content.append(["type": "tool_use", "id": c.id, "name": c.name, "input": c.arguments.foundation]) }
            return ["role": "assistant", "content": content]
        case .toolResults(let results):
            return ["role": "user", "content": results.map { r in
                ["type": "tool_result", "tool_use_id": r.callID, "content": r.parts.map(part), "is_error": r.isError]
            }]
        }
    }

    static func part(_ p: ContentPart) -> [String: Any] {
        switch p {
        case .text(let t): return ["type": "text", "text": t]
        case .imagePNG(let d):
            return ["type": "image", "source": ["type": "base64", "media_type": "image/png", "data": d.base64EncodedString()]]
        }
    }
}

/// Whether to ask for server-side context editing; switched off for the session
/// the first time the API turns it down.
enum ContextEditing {
    nonisolated(unsafe) static var enabled = true
}
