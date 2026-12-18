import CanopyModels
import Foundation

/// What carries over from one request to the next, so "now do the same in Mail" works:
/// the built-in engine's message history, or the Claude Code session to resume. Starts
/// over after a quiet spell or when the user asks for a new conversation.
@MainActor
public final class Conversation {
    public static let idleLimit: TimeInterval = 15 * 60

    /// Built-in engine: every turn so far, replayed as it was (never edited, so the
    /// model's preserved thinking stays valid).
    public internal(set) var messages: [ChatMessage] = []
    /// Claude Code engine: the session to pass to --resume.
    public internal(set) var claudeSessionID: String?
    /// The job folder this conversation works in (Claude Code engine).
    public internal(set) var jobFolder: URL?
    public private(set) var requests = 0
    private var lastUsed = Date.distantPast

    nonisolated public init() {}

    public var isEmpty: Bool { messages.isEmpty && claudeSessionID == nil }

    public func reset() {
        messages = []
        claudeSessionID = nil
        jobFolder = nil
        requests = 0
    }

    /// Forget a conversation left alone too long.
    public func expireIfIdle() {
        if requests > 0, Date().timeIntervalSince(lastUsed) > Self.idleLimit { reset() }
    }

    /// Call at the start of a request: forgets a conversation left alone too long.
    func begin() {
        expireIfIdle()
        requests += 1
        lastUsed = Date()
    }

    func touch() { lastUsed = Date() }
}
