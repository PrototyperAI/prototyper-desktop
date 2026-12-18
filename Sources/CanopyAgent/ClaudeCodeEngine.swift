import CryptoKit
import CanopyAX
import AppKit
import CanopyCore
import Foundation

/// Runs a task on Claude Code's agent loop (the one the Agent SDK wraps) by
/// starting the `claude` CLI headless, in the conversation's job folder. It gets Canopy's
/// tools over the local MCP server, plus files, shell and web for work that isn't on screen;
/// Canopy approves those calls (CommandCheck) and asks the user about anything risky.
/// The stream of events drives the companion.
@MainActor
public final class ClaudeCodeEngine: Engine {
    let mcpURL: String
    let mcpToken: String
    /// nil: let `claude` sign in as it normally does (the user's own Claude Code login).
    let apiKey: String?
    let model: String?
    let effort: String
    let tools: ToolExecutor
    weak var driver: CompanionDriver?

    let conversation: Conversation

    /// Holds the running `claude` between requests (the app keeps one for all engines it makes).
    let keeper: ClaudeKeeper

    public init(mcpURL: String, mcpToken: String, apiKey: String?, model: String?, effort: String = "low", tools: ToolExecutor,
                driver: CompanionDriver, conversation: Conversation = Conversation(), keeper: ClaudeKeeper = ClaudeKeeper()) {
        self.conversation = conversation
        self.keeper = keeper
        self.mcpURL = mcpURL
        self.mcpToken = mcpToken
        self.apiKey = apiKey
        self.model = model
        self.effort = effort
        self.tools = tools
        self.driver = driver
    }

    /// The `claude` executable, from the usual install places or the login shell's PATH.
    nonisolated public static func findCLI() -> URL? {
        let home = FileManager.default.homeDirectoryForCurrentUser.path
        let candidates = ["\(home)/.local/bin/claude", "\(home)/.claude/local/claude", "/opt/homebrew/bin/claude", "/usr/local/bin/claude"]
        for path in candidates where FileManager.default.isExecutableFile(atPath: path) {
            return URL(fileURLWithPath: path)
        }
        let shell = Process()
        shell.executableURL = URL(fileURLWithPath: "/bin/zsh")
        shell.arguments = ["-lc", "command -v claude"]
        let out = Pipe()
        shell.standardOutput = out
        shell.standardError = FileHandle.nullDevice
        guard (try? shell.run()) != nil else { return nil }
        shell.waitUntilExit()
        let path = String(decoding: out.fileHandleForReading.readDataToEndOfFile(), as: UTF8.self)
            .trimmingCharacters(in: .whitespacesAndNewlines)
        return path.isEmpty ? nil : URL(fileURLWithPath: path)
    }

    /// Extra MCP servers the user connected (Prototyper, …): name → config, passed as they are.
    public var connected: [String: JSONValue] = [:]
    private var processStarted: Date?

    public func run(task: String) async -> Outcome {
        reader.reset()
        defer { reader.reset(); tools.dropDraft(); tools.endTask() }
        tools.clock.begin()
        conversation.begin()
        let folder = conversation.jobFolder ?? Jobs.make(for: task)
        conversation.jobFolder = folder
        tools.jobFolder = folder
        let outcome = await attempt(task: task)
        let timing = tools.clock.summary()
        switch outcome {
        case .done(let summary):
            Jobs.record(folder: folder, request: task, result: summary, timing: timing)
            tools.clock.record(engine: "claude-code", request: task, outcome: "done")
        case .failed(let why):
            Jobs.record(folder: folder, request: task, result: "Didn't finish: \(why)", timing: timing)
            tools.clock.record(engine: "claude-code", request: task, outcome: "failed")
        case .stopped:
            Jobs.record(folder: folder, request: task, result: tools.stopReason.map { "\($0)." } ?? "Stopped.", timing: timing)
            tools.clock.record(engine: "claude-code", request: task, outcome: "stopped")
        }
        return outcome
    }

    private func attempt(task: String) async -> Outcome {
        let outcome = await runOnce(task: task)
        // The session it tried to resume is gone (cleared, or another machine's): start over once.
        if case .failed(let why) = outcome, conversation.claudeSessionID != nil,
           why.lowercased().contains("session") || why.lowercased().contains("no conversation found") {
            conversation.reset()
            return await runOnce(task: task)
        }
        return outcome
    }

    /// How to start `claude` for this engine's settings. The same settings give the same
    /// process, so the keeper can hand over one that is already running.
    func launch() -> ClaudeKeeper.Launch? {
        guard let cli = Self.findCLI() else { return nil }
        var servers: [String: JSONValue] = connected
        servers[Brand.mcpName] = .object([
            "type": .string("http"), "url": .string(mcpURL),
            "alwaysLoad": .bool(true),   // ours are there from the start; a connected server's load when one is needed
            "headers": .object(["Authorization": .string("Bearer \(mcpToken)")]),
        ])
        let mcpConfig: JSONValue = .object(["mcpServers": .object(servers)])
        // In a file only this user can read: a command line is visible to every process on the Mac, and this
        // holds the server's key.
        guard let configFile = Self.writePrivately(mcpConfig) else { return nil }
        let prompt = SystemPrompt.text() + """


        Your own tools come from \(Brand.name)'s MCP server and are named mcp__\(Brand.mcpName)__<tool> (get_app_state, click, set_value, …).\(connected.isEmpty ? "" : " The user also connected: " + connected.keys.sorted().map { "\($0) (mcp__\($0)__…)" }.joined(separator: ", ") + ". Use them when the request is about them.")


        Finishing: there is no done tool here. Where these instructions say to finish with done, write your final message instead, straight after the last step. After a drawing that explained something, or a task the user watched, it is one short line: never tell again what was just shown or said.
        The request usually comes with what the front app looks like now (the same as get_app_state gives): then go straight to your first step, without calling get_app_state for that app. When the request is about something else, ignore it.\(connected.isEmpty ? "" : "\nThe tools of what the user connected load on demand: find them with ToolSearch, only when the request is about them.")
        """ + Jobs.guide()
            + connected.keys.sorted().compactMap { AppNotes.connectionNotes($0).map { "\n\n" + $0 } }.joined()

        var args = [
            "--output-format", "stream-json", "--verbose",
            "--include-partial-messages",          // a drawing starts playing while its program is being written
            "--strict-mcp-config", "--mcp-config", configFile.path,
            // Files, shell and web for jobs. Reading and searching go ahead; writes and commands
            // go through the permission check, which asks the user about anything risky.
            "--tools", "Bash,Read,Write,Edit,Glob,Grep,WebFetch,WebSearch" + (connected.isEmpty ? "" : ",ToolSearch"),
            "--disallowedTools", "mcp__\(Brand.mcpName)__done",   // its last message ends the run; a done call is one more wait
            "--allowedTools", (["mcp__\(Brand.mcpName)", "Read", "Glob", "Grep", "WebSearch", "WebFetch", "ToolSearch"] + connected.keys.sorted().map { "mcp__\($0)" }).joined(separator: ","),
            "--permission-mode", "default",
            "--permission-prompt-tool", "mcp__\(Brand.mcpName)__permission_check",
            "--add-dir", Jobs.root.path,
            "--system-prompt", prompt,
        ]
        if apiKey != nil {
            args.append("--bare")                  // no hooks, plugins, memory or keychain: only what we pass
        } else {
            // Its own sign-in lives in the keychain, which --bare skips. Leave out user
            // settings instead, so personal hooks and plugins don't run inside the app.
            args += ["--setting-sources", "project"]
        }
        if let model { args += ["--model", model] }
        args += ["--effort", effort]

        var env = ProcessInfo.processInfo.environment
        if let apiKey { env["ANTHROPIC_API_KEY"] = apiKey } else { env.removeValue(forKey: "ANTHROPIC_API_KEY") }
        let home = FileManager.default.homeDirectoryForCurrentUser.path
        // a narrated drawing answers once it has been said, which can take a minute or more
        env["MCP_TOOL_TIMEOUT"] = "300000"
        if !connected.isEmpty { env["ENABLE_TOOL_SEARCH"] = "true" }
        env["PATH"] = (env["PATH"] ?? "/usr/bin:/bin") + ":/opt/homebrew/bin:/usr/local/bin:\(home)/.local/bin"
        return ClaudeKeeper.Launch(cli: cli, args: args, environment: env, folder: Self.workDirectory())
    }

    /// Start Claude Code now, while the user is still typing, so the request finds it ready.
    public func prewarm() {
        conversation.expireIfIdle()
        guard let launch = launch() else { return }
        keeper.prewarm(launch, session: conversation.claudeSessionID)
    }

    private func runOnce(task: String) async -> Outcome {
        guard let launch = launch() else {
            return .failed("Claude Code isn't installed. The Claude Code engine runs the `claude` command; install it or switch engines in Settings.")
        }
        let folder = conversation.jobFolder ?? Self.workDirectory()
        let front = Apps.userFrontName
        processStarted = Date()
        let live: ClaudeKeeper.Live
        do { live = try keeper.take(launch, session: conversation.claudeSessionID).0 } catch {
            return .failed("Couldn't start Claude Code: \(error.localizedDescription)")
        }
        driver?.setPhase(.thinking, glyph: nil)

        // A follow-up goes on in the same Claude Code session, so it remembers the earlier requests.
        let opening = conversation.claudeSessionID == nil ? "Task: " : "Next request (the earlier ones are above): "
        let text = "\(opening)\(task)\n\nThe frontmost app is \(front). This job's folder: \(folder.path)"
        // What the front app looks like, along with the request: the model need not ask for it first.
        var content: [JSONValue] = [.object(["type": .string("text"), "text": .string(text)])]
        for part in await tools.opening() {
            switch part {
            case .text(let t): content.append(.object(["type": .string("text"), "text": .string(t)]))
            case .imagePNG(let png):
                content.append(.object(["type": .string("image"), "source": .object([
                    "type": .string("base64"), "media_type": .string("image/png"), "data": .string(png.base64EncodedString())])]))
            }
        }
        guard !Task.isCancelled else { keeper.stop(); return .stopped }
        let message: JSONValue = .object(["type": .string("user"), "message": .object(["role": .string("user"), "content": .array(content)])])
        do {
            let data = try JSONEncoder().encode(message)
            try live.stdin.write(contentsOf: data + Data([0x0A]))
        } catch {
            keeper.stop()
            return .failed("Claude Code stopped before it could start (\(live.stderr.text.split(separator: "\n").suffix(2).joined(separator: " "))).")
        }

        nonisolated(unsafe) let running = live.process
        let outcome: Outcome? = await withTaskCancellationHandler {
            while let line = await live.lines.next() {
                if let o = self.handle(line) { return o }
            }
            return nil
        } onCancel: {
            running.terminate()
        }
        if Task.isCancelled { keeper.stop(); return .stopped }
        guard let outcome else {
            keeper.stop()
            let tail = live.stderr.text.split(separator: "\n").suffix(3).joined(separator: " ")
            return .failed("Claude Code stopped without a result. \(tail)")
        }
        keeper.release(live, sessionID: conversation.claudeSessionID)
        return outcome
    }

    /// The draw call that is being written now, and when its start last went to the stage.
    private var reader = DraftReader(tool: "mcp__\(Brand.mcpName)__draw")
    private var draftSent = Date.distantPast
    private var draftBusy = false

    private func handlePartial(_ event: JSONValue) {
        switch reader.read(event) {
        case .newMessage: tools.dropDraft()   // one left over: its call never reached the stage
        case .started: driver?.setPhase(.working("Drawing"), glyph: ToolGlyph.forTool("draw"))
        case .grew: sendDraft()
        case nil: break
        }
    }

    private func sendDraft() {
        guard !draftBusy, Date().timeIntervalSince(draftSent) > 0.3, let input = reader.input else { return }
        draftBusy = true
        draftSent = Date()
        Task { @MainActor in
            await tools.draftDraw(app: input.app, code: input.code)
            draftBusy = false
        }
    }

    /// One stream-json event. Returns the outcome when the run ends.
    private func handle(_ line: String) -> Outcome? {
        guard let event = try? JSONValue.parse(line) else { return nil }
        switch event["type"]?.string {
        case "system":
            if event["subtype"]?.string == "init", let id = event["session_id"]?.string { conversation.claudeSessionID = id }
            if event["subtype"]?.string == "init", let t = processStarted {
                tools.clock.add("start", Date().timeIntervalSince(t))  // process up, MCP servers connected
                processStarted = nil
            }
            if event["subtype"]?.string == "init", case .array(let servers)? = event["mcp_servers"],
               servers.contains(where: { $0["name"]?.string == Brand.mcpName && $0["status"]?.string != "connected" }) {
                driver?.say("Claude Code couldn't reach Prototyper Desktop's tool server.")
            }
        case "stream_event":
            handlePartial(event)
        case "assistant":
            guard case .array(let blocks)? = event["message"]?["content"] else { return nil }
            for b in blocks {
                switch b["type"]?.string {
                case "text":
                    if let t = b["text"]?.string?.trimmingCharacters(in: .whitespacesAndNewlines), !t.isEmpty {
                        driver?.say(SecretMasker.mask(t))
                    }
                case "thinking":
                    driver?.setPhase(.thinking, glyph: nil)
                case "tool_use":
                    // Canopy's own tools move the companion themselves; say what the others do.
                    let name = b["name"]?.string ?? ""
                    if !name.hasPrefix("mcp__\(Brand.mcpName)__"), let caption = Self.caption(name, b["input"]) {
                        driver?.setPhase(.working(caption), glyph: name.hasPrefix("Web") ? .search : .sparkle)
                    }
                default:
                    break
                }
            }
        case "user":
            driver?.setPhase(.thinking, glyph: nil)  // tool results are back; the model is up again
        case "result":
            if let id = event["session_id"]?.string { conversation.claudeSessionID = id }
            conversation.touch()
            let text = event["result"]?.string?.trimmingCharacters(in: .whitespacesAndNewlines)
            if case .bool(true)? = event["is_error"] {
                return .failed(text ?? event["subtype"]?.string ?? "Claude Code reported an error.")
            }
            if event["subtype"]?.string != "success" {
                return .failed(event["subtype"]?.string ?? "Claude Code stopped.")
            }
            return .done(text?.isEmpty == false ? text! : "Done.")
        default:
            break
        }
        return nil
    }

    /// Words for the pill while one of Claude Code's own tools (or a connected server's) runs.
    static func caption(_ tool: String, _ input: JSONValue?) -> String? {
        let file = (input?["file_path"]?.string).map { ($0 as NSString).lastPathComponent }
        switch tool {
        case "Bash": return "Running a command"
        case "Read": return file.map { "Reading \($0)" } ?? "Reading a file"
        case "Write", "Edit": return file.map { "Writing \($0)" } ?? "Writing a file"
        case "Glob", "Grep": return "Looking through files"
        case "WebSearch": return "Searching the web"
        case "WebFetch": return "Reading a page"
        default:
            if tool.hasPrefix("mcp__"), let server = tool.split(separator: "_").dropFirst(2).first {
                return "Using \(server.capitalized)"
            }
            return nil
        }
    }

    /// An empty folder to run in, so no project's CLAUDE.md or settings get picked up.
    /// Writes the MCP settings to a file readable by this user only, named by what is in it (so the same settings
    /// give the same command line, and new ones a new one), and removes the earlier ones.
    static func writePrivately(_ config: JSONValue) -> URL? {
        guard let data = try? JSONEncoder().encode(config) else { return nil }
        let dir = Brand.support("claude-code").appendingPathComponent("mcp", isDirectory: true)
        let fm = FileManager.default
        try? fm.createDirectory(at: dir, withIntermediateDirectories: true, attributes: [.posixPermissions: 0o700])
        try? fm.setAttributes([.posixPermissions: 0o700], ofItemAtPath: dir.path)
        let name = "servers-" + SHA256.hash(data: data).prefix(6).map { String(format: "%02x", $0) }.joined() + ".json"
        let file = dir.appendingPathComponent(name)
        for old in (try? fm.contentsOfDirectory(atPath: dir.path)) ?? [] where old != name { try? fm.removeItem(at: dir.appendingPathComponent(old)) }
        if !fm.fileExists(atPath: file.path) {
            guard fm.createFile(atPath: file.path, contents: data, attributes: [.posixPermissions: 0o600]) else { return nil }
        }
        return file
    }

    static func workDirectory() -> URL {
        let dir = Brand.support("claude-code")
        return dir
    }
}

final class StderrBuffer: @unchecked Sendable {
    private let lock = NSLock()
    private var data = Data()
    func append(_ d: Data) { lock.lock(); data.append(d.suffix(64 * 1024)); if data.count > 64 * 1024 { data = data.suffix(64 * 1024) }; lock.unlock() }
    var text: String { lock.lock(); defer { lock.unlock() }; return String(decoding: data, as: UTF8.self) }
}
