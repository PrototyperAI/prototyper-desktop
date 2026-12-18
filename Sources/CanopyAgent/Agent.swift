import CanopyAX
import AppKit
import CanopyCore
import CanopyModels
import Foundation

public enum Outcome: Equatable, Sendable {
    case done(String)
    case stopped
    case failed(String)
}

/// Anything that can carry out a task with Canopy's tools.
@MainActor
public protocol Engine: AnyObject {
    func run(task: String) async -> Outcome
}

/// The built-in loop: any `ChatModel` (Claude, OpenAI-compatible, local) calling
/// Canopy's tools directly.
@MainActor
public final class Agent: Engine {
    let model: ChatModel
    let tools: ToolExecutor
    weak var driver: CompanionDriver?
    let maxSteps: Int
    let conversation: Conversation

    public init(model: ChatModel, tools: ToolExecutor, driver: CompanionDriver, conversation: Conversation = Conversation(),
                maxSteps: Int = 60) {
        self.conversation = conversation
        self.model = model
        self.tools = tools
        self.driver = driver
        self.maxSteps = maxSteps
    }

    public func run(task: String) async -> Outcome {
        defer { tools.endTask() }
        tools.clock.begin()
        defer { tools.clock.record(engine: "built-in", request: task, outcome: "ended") }
        let front = Apps.userFrontName
        conversation.begin()
        // A follow-up goes on from the earlier turns; only complete turns are kept.
        let opening = conversation.messages.isEmpty ? "Task: \(task)" : "Next request (earlier requests and what you did are above): \(task)"
        var messages = conversation.messages + [.user([.text("\(opening)\n\nThe frontmost app is \(front).")])]
        var clean = messages.count
        defer {
            conversation.messages = Array(messages.prefix(clean))
            conversation.touch()
        }

        // Canopy's tools, plus those of the servers the user connected (Prototyper, …).
        let toolList = CanopyTools.all.filter { $0.name != "permission_check" } + (await tools.hub?.allTools() ?? [])
        // How to use each connected server well (Prototyper, …).
        let system = SystemPrompt.text() + (tools.hub?.connections.filter(\.enabled).map(\.name) ?? [])
            .compactMap { AppNotes.connectionNotes($0).map { "\n\n" + $0 } }.joined()
        do {
            for _ in 0..<maxSteps {
                try Task.checkCancellation()
                driver?.setPhase(.thinking, glyph: nil)
                let reply = try await model.reply(system: system, messages: messages, tools: toolList)
                try Task.checkCancellation()
                messages.append(reply.asMessage)
                if reply.toolCalls.isEmpty { clean = messages.count }

                if case .refusal(let why) = reply.stop {
                    return .failed(why ?? "The model declined this task.")
                }
                if reply.toolCalls.isEmpty {
                    return .done(reply.text ?? "Done.")
                }
                if let t = reply.text, !t.isEmpty { driver?.say(t) }

                var results: [ToolResult] = []
                var finished: String?
                for call in reply.toolCalls {
                    try Task.checkCancellation()
                    let (result, summary) = await tools.call(name: call.name, arguments: call.arguments, id: call.id)
                    results.append(result)
                    if let s = summary { finished = s }
                }
                messages.append(.toolResults(results))
                clean = messages.count
                if let s = finished { return .done(s.isEmpty ? "Done." : s) }
            }
            return .failed("Stopped after \(maxSteps) steps without finishing.")
        } catch is CancellationError {
            return .stopped
        } catch {
            return .failed(String(describing: error))
        }
    }
}
