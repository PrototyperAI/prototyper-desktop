import CanopyCore
import Foundation

/// Which of Claude Code's own tool calls (shell, file writes) need the user's yes during a job.
/// Reading, searching and writing inside the job's folder go ahead; commands that may change
/// things elsewhere are asked about, and a few are never run.
public enum CommandCheck {
    public enum Verdict: Equatable { case allow, ask(String), deny(String) }

    /// Commands that only read (each part of a pipeline must be one of these).
    static let readOnly: Set<String> = [
        "ls", "cat", "head", "tail", "wc", "file", "stat", "du", "df", "mdfind", "mdls", "rg", "grep", "egrep", "fgrep",
        "find", "sort", "uniq", "cut", "tr", "jq", "date", "cal", "pwd", "echo", "printf", "which", "whoami", "basename",
        "dirname", "realpath", "diff", "cmp", "shasum", "md5", "column", "fold", "nl", "less", "more", "true", "test",
        "pdftotext", "pdfinfo", "plutil", "sw_vers", "uname", "sysctl", "defaults read", "sed -n", "awk", "xxd", "strings",
    ]

    public static func check(tool: String, input: JSONValue, jobFolder: URL?) -> Verdict {
        switch tool {
        case "Write", "Edit", "MultiEdit", "NotebookEdit":
            guard let path = input["file_path"]?.string ?? input["notebook_path"]?.string else { return .ask("Write a file?") }
            if let job = jobFolder, inside(path, job) { return .allow }
            return .ask("Write \(short(path))?")
        case "Bash":
            let command = input["command"]?.string ?? ""
            if SafetyGate.dangerousText.firstMatch(in: command, range: NSRange(command.startIndex..., in: command)) != nil {
                return .deny("That command could do serious damage, so Prototyper Desktop doesn't run it.")
            }
            return readsOnly(command, jobFolder: jobFolder) ? .allow : .ask("Run this command?\n\(clip(command))")
        default:
            return .allow
        }
    }

    /// True when every part of the command only reads (no writing redirects outside the job, no
    /// find -delete/-exec, no sed -i).
    static func readsOnly(_ command: String, jobFolder: URL?) -> Bool {
        let c = command.replacingOccurrences(of: "\\\n", with: " ")
        if c.contains("`") || c.contains("$(") { return false }
        // Redirects that write: only into the job folder (or /dev/null).
        if let re = try? NSRegularExpression(pattern: #"(?<![0-9&<])>{1,2}\s*([^\s;|&]+)"#) {
            for m in re.matches(in: c, range: NSRange(c.startIndex..., in: c)) {
                guard let r = Range(m.range(at: 1), in: c) else { return false }
                let target = String(c[r]).trimmingCharacters(in: CharacterSet(charactersIn: "\"'"))
                if target == "/dev/null" || target.hasPrefix("&") { continue }
                guard let job = jobFolder, inside(target, job) else { return false }
            }
        }
        let parts = c.components(separatedBy: CharacterSet(charactersIn: "|;&\n")).map { $0.trimmingCharacters(in: .whitespaces) }
        for part in parts where !part.isEmpty {
            var words = part.split(separator: " ").map(String.init)
            while let w = words.first, w.contains("="), !w.hasPrefix("-") { words.removeFirst() }  // VAR=value
            guard let first = words.first.map({ ($0 as NSString).lastPathComponent }) else { continue }
            let two = words.count > 1 ? first + " " + words[1] : first
            if first == "cd" { continue }
            if first == "find" && (part.contains("-delete") || part.contains("-exec") || part.contains("-ok")) { return false }
            if first == "sed" && !part.contains(" -n") { return false }
            if first == "sed" && part.contains("-i") { return false }
            if first == "awk" && (part.contains("system(") || part.contains("> \"")) { return false }
            if readOnly.contains(two) || readOnly.contains(first) { continue }
            return false
        }
        return true
    }

    static func inside(_ path: String, _ folder: URL) -> Bool {
        let expanded = (path as NSString).expandingTildeInPath
        let full = expanded.hasPrefix("/") ? expanded : folder.appendingPathComponent(expanded).path
        let standard = URL(fileURLWithPath: full).standardizedFileURL.path
        let base = folder.standardizedFileURL.path
        return standard == base || standard.hasPrefix(base + "/")
    }

    static func short(_ path: String) -> String {
        let home = FileManager.default.homeDirectoryForCurrentUser.path
        return path.hasPrefix(home) ? "~" + path.dropFirst(home.count) : path
    }

    static func clip(_ s: String) -> String { s.count > 240 ? String(s.prefix(239)) + "…" : s }
}
