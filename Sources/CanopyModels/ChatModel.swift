import CanopyCore
import Foundation

public enum ContentPart: Sendable, Equatable {
    case text(String)
    case imagePNG(Data)
}

public struct ToolCall: Sendable, Equatable {
    public let id: String
    public let name: String
    public let arguments: JSONValue
    public init(id: String, name: String, arguments: JSONValue) {
        self.id = id; self.name = name; self.arguments = arguments
    }
}

public struct ToolResult: Sendable, Equatable {
    public let callID: String
    public let parts: [ContentPart]
    public let isError: Bool
    public init(callID: String, parts: [ContentPart], isError: Bool = false) {
        self.callID = callID; self.parts = parts; self.isError = isError
    }
}

public enum ChatMessage: Sendable, Equatable {
    case user([ContentPart])
    /// `raw` is the provider's own content for this turn, replayed unchanged where the
    /// provider needs it (Anthropic thinking blocks must come back as they were).
    case assistant(text: String?, toolCalls: [ToolCall], raw: JSONValue?)
    /// All results of one assistant turn, together.
    case toolResults([ToolResult])
}

public enum StopReason: Sendable, Equatable {
    case endTurn, toolUse, maxTokens, refusal(String?), other(String)
}

public struct ModelReply: Sendable {
    public let text: String?
    public let toolCalls: [ToolCall]
    public let stop: StopReason
    public let raw: JSONValue?

    public var asMessage: ChatMessage { .assistant(text: text, toolCalls: toolCalls, raw: raw) }
}

public protocol ChatModel: Sendable {
    var displayName: String { get }
    func reply(system: String, messages: [ChatMessage], tools: [ToolSpec]) async throws -> ModelReply
}

public struct ModelError: Error, CustomStringConvertible {
    public let description: String
    public init(_ d: String) { description = d }
}

enum HTTP {
    static let session: URLSession = {
        let c = URLSessionConfiguration.ephemeral
        c.timeoutIntervalForRequest = 300
        c.timeoutIntervalForResource = 600
        return URLSession(configuration: c)
    }()

    static func postJSON(_ url: URL, headers: [String: String], body: [String: Any]) async throws -> [String: Any] {
        var req = URLRequest(url: url)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "content-type")
        for (k, v) in headers { req.setValue(v, forHTTPHeaderField: k) }
        req.httpBody = try JSONSerialization.data(withJSONObject: body)

        var attempt = 0
        while true {
            let (data, response) = try await session.data(for: req)
            let status = (response as? HTTPURLResponse)?.statusCode ?? 0
            // Retry rate limits and server errors a couple of times, honouring retry-after.
            if (status == 429 || status >= 500) && attempt < 2 {
                attempt += 1
                let after = (response as? HTTPURLResponse)?.value(forHTTPHeaderField: "retry-after").flatMap(Double.init) ?? Double(attempt * 2)
                try await Task.sleep(nanoseconds: UInt64(min(after, 20) * 1_000_000_000))
                continue
            }
            let json = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
            guard (200..<300).contains(status), let json else {
                let detail = (json?["error"] as? [String: Any])?["message"] as? String
                    ?? String(data: data.prefix(400), encoding: .utf8) ?? ""
                throw ModelError("Model request failed (\(status)): \(detail)")
            }
            return json
        }
    }
}
