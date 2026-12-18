import Foundation

/// Whether the `claude` command on this Mac is there and signed in. Asked of the command itself;
/// the sign-in stays with it, and this app never sees or keeps it.
public enum ClaudeSignIn: Equatable, Sendable {
    case missing, signedOut, signedIn
    /// There, but too old to say (or it failed).
    case unclear

    public static func check() async -> ClaudeSignIn {
        await Task.detached(priority: .userInitiated) {
            guard let cli = ClaudeCodeEngine.findCLI() else { return .missing }
            let p = command(cli, ["auth", "status"])
            let out = Pipe()
            p.standardOutput = out
            guard (try? p.run()) != nil else { return .unclear }
            let timer = DispatchWorkItem { p.terminate() }
            DispatchQueue.global().asyncAfter(deadline: .now() + 10, execute: timer)
            let data = out.fileHandleForReading.readDataToEndOfFile()
            p.waitUntilExit()
            timer.cancel()
            return read(data)
        }.value
    }

    static func read(_ data: Data) -> ClaudeSignIn {
        guard let o = try? JSONSerialization.jsonObject(with: data) as? [String: Any], let on = o["loggedIn"] as? Bool else { return .unclear }
        return on ? .signedIn : .signedOut
    }

    /// Starts Claude Code's own sign-in, which opens the browser. The caller keeps the process and ends it when done.
    public static func begin() -> Process? {
        guard let cli = ClaudeCodeEngine.findCLI() else { return nil }
        let p = command(cli, ["auth", "login"])
        p.standardOutput = FileHandle.nullDevice
        return (try? p.run()) != nil ? p : nil
    }

    private static func command(_ cli: URL, _ args: [String]) -> Process {
        let p = Process()
        p.executableURL = cli
        p.arguments = args
        p.standardInput = FileHandle.nullDevice
        p.standardError = FileHandle.nullDevice
        p.currentDirectoryURL = FileManager.default.temporaryDirectory
        var env = ProcessInfo.processInfo.environment
        env.removeValue(forKey: "ANTHROPIC_API_KEY")   // its own sign-in, not a key that happens to be around
        let home = FileManager.default.homeDirectoryForCurrentUser.path
        env["PATH"] = (env["PATH"] ?? "/usr/bin:/bin") + ":/opt/homebrew/bin:/usr/local/bin:\(home)/.local/bin"
        p.environment = env
        return p
    }
}
