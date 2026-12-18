import Foundation

/// Keeps one `claude` process running between requests, so a request doesn't wait ~3 s for
/// Claude Code to start and connect its MCP servers. The process reads requests as stream-json
/// on stdin; one process is one conversation (a Claude Code session).
/// - It starts early (when the user presses ⌃Space) and is used by the next request.
/// - It is replaced when the settings change or the conversation starts over, stopped with
///   Stop, and quits by itself after a quiet spell (or when the app quits: its stdin closes).
@MainActor
public final class ClaudeKeeper {
    final class Live {
        let process: Process
        let stdin: FileHandle
        var lines: AsyncStream<String>.AsyncIterator
        let stderr: StderrBuffer
        let signature: String
        /// The Claude Code session it holds; nil until its first request starts one.
        var sessionID: String?
        var busy = false

        init(process: Process, stdin: FileHandle, lines: AsyncStream<String>, stderr: StderrBuffer, signature: String, sessionID: String?) {
            self.process = process
            self.stdin = stdin
            self.lines = lines.makeAsyncIterator()
            self.stderr = stderr
            self.signature = signature
            self.sessionID = sessionID
        }

        var isRunning: Bool { process.isRunning }
    }

    public struct Launch {
        public let cli: URL
        public let args: [String]
        public let environment: [String: String]
        public let folder: URL
        public init(cli: URL, args: [String], environment: [String: String], folder: URL) {
            self.cli = cli
            self.args = args
            self.environment = environment
            self.folder = folder
        }
        /// Two launches that would make the same process.
        var signature: String { ([cli.path, folder.path] + args + environment.keys.sorted().filter { $0 == "ANTHROPIC_API_KEY" }).joined(separator: "\u{1}") }
    }

    /// Quit an unused process after this long (the conversation itself ends after 15 minutes).
    static let idleLimit: TimeInterval = Conversation.idleLimit
    private var live: Live?
    private var idle: Task<Void, Never>?

    nonisolated public init() {
        signal(SIGPIPE, SIG_IGN)  // writing to a process that just quit must not end the app
    }

    /// Start a process ahead of time for this launch and session, unless one is ready.
    public func prewarm(_ launch: Launch, session: String?) {
        _ = try? take(launch, session: session, reserve: false)
    }

    /// The process for this launch and session: the waiting one when it fits, else a new one.
    /// `warm` says whether it was already running.
    func take(_ launch: Launch, session: String?, reserve: Bool = true) throws -> (Live, warm: Bool) {
        if let l = live, l.isRunning, !l.busy, l.signature == launch.signature, l.sessionID == session {
            if reserve { l.busy = true; idle?.cancel() }
            return (l, true)
        }
        if let l = live, l.busy, l.isRunning { throw KeeperBusy() }
        stop()
        let l = try spawn(launch, session: session)
        live = l
        if reserve { l.busy = true } else { scheduleIdle(l) }
        return (l, false)
    }

    struct KeeperBusy: Error {}

    /// A request finished on this process: keep it for the next one.
    func release(_ l: Live, sessionID: String?) {
        l.busy = false
        if let sessionID { l.sessionID = sessionID }
        guard l.isRunning, live === l else { return }
        scheduleIdle(l)
    }

    /// End the process (Stop, a new conversation, the settings changed).
    public func stop() {
        idle?.cancel()
        idle = nil
        if let l = live {
            try? l.stdin.close()
            if l.isRunning { l.process.terminate() }
        }
        live = nil
    }

    private func scheduleIdle(_ l: Live) {
        idle?.cancel()
        idle = Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: UInt64(Self.idleLimit * 1e9))
            guard let self, !Task.isCancelled, self.live === l, !l.busy else { return }
            self.stop()
        }
    }

    private func spawn(_ launch: Launch, session: String?) throws -> Live {
        let process = Process()
        process.executableURL = launch.cli
        var args = ["-p", "--input-format", "stream-json"] + launch.args
        if let session { args += ["--resume", session] }
        process.arguments = args
        process.environment = launch.environment
        process.currentDirectoryURL = launch.folder
        let input = Pipe(), out = Pipe(), err = Pipe()
        process.standardInput = input
        process.standardOutput = out
        process.standardError = err

        let stderr = StderrBuffer()
        err.fileHandleForReading.readabilityHandler = { h in
            let d = h.availableData
            if d.isEmpty { h.readabilityHandler = nil } else { stderr.append(d) }
        }
        let (stream, continuation) = AsyncStream<String>.makeStream()
        let splitter = LineSplitter()
        out.fileHandleForReading.readabilityHandler = { h in
            let d = h.availableData
            if d.isEmpty {
                h.readabilityHandler = nil
                if let rest = splitter.flush() { continuation.yield(rest) }
                continuation.finish()
                return
            }
            for line in splitter.feed(d) { continuation.yield(line) }
        }
        try process.run()
        return Live(process: process, stdin: input.fileHandleForWriting, lines: stream, stderr: stderr,
                    signature: launch.signature, sessionID: session)
    }
}

/// Splits a byte stream into lines (stream-json is one event per line).
final class LineSplitter: @unchecked Sendable {
    private let lock = NSLock()
    private var buffer = Data()

    func feed(_ d: Data) -> [String] {
        lock.lock(); defer { lock.unlock() }
        buffer.append(d)
        var lines: [String] = []
        while let i = buffer.firstIndex(of: 0x0A) {
            lines.append(String(decoding: buffer[buffer.startIndex..<i], as: UTF8.self))
            buffer.removeSubrange(buffer.startIndex...i)
        }
        return lines
    }

    func flush() -> String? {
        lock.lock(); defer { lock.unlock() }
        defer { buffer.removeAll() }
        return buffer.isEmpty ? nil : String(decoding: buffer, as: UTF8.self)
    }
}
