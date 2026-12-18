import CanopyCore
import Foundation

/// Where Canopy's work lives: one folder per conversation, with what it made (`output/`), scratch
/// files (`tmp/`) and `report.md`, saying what each request asked and how it ended. `WORK.md` in
/// the root lists every job in a line, so later requests can find earlier work ("like last time").
public enum Jobs {
    public static var root: URL {
        Brand.support("Jobs")
    }

    /// A new job folder named after its date and first request: "2026-12-15 1432 archive promotions".
    public static func make(for request: String, at date: Date = Date()) -> URL {
        let stamp = DateFormatter()
        stamp.locale = Locale(identifier: "en_US_POSIX")
        stamp.dateFormat = "yyyy-MM-dd HHmm"
        var name = "\(stamp.string(from: date)) \(slug(request))"
        var url = root.appendingPathComponent(name, isDirectory: true)
        var n = 2
        while FileManager.default.fileExists(atPath: url.path) {
            name = "\(stamp.string(from: date)) \(slug(request)) \(n)"
            url = root.appendingPathComponent(name, isDirectory: true)
            n += 1
        }
        for sub in ["output", "tmp"] {
            try? FileManager.default.createDirectory(at: url.appendingPathComponent(sub), withIntermediateDirectories: true)
        }
        return url
    }

    /// A few plain words from the request, safe for a folder name.
    static func slug(_ text: String) -> String {
        let words = text.lowercased()
            .components(separatedBy: CharacterSet.alphanumerics.inverted)
            .filter { !$0.isEmpty && !["the", "a", "an", "my", "can", "you", "please", "for", "me", "to"].contains($0) }
        let s = words.prefix(5).joined(separator: " ")
        return s.isEmpty ? "job" : String(s.prefix(48))
    }

    /// Record a request and how it ended in the job's report.md and the root's WORK.md.
    public static func record(folder: URL, request: String, result: String, timing: String? = nil, at date: Date = Date()) {
        let time = DateFormatter()
        time.locale = Locale(identifier: "en_US_POSIX")
        time.dateFormat = "yyyy-MM-dd HH:mm"
        let made = outputs(in: folder).map(\.lastPathComponent)
        var entry = "## \(time.string(from: date))\n\n**Asked:** \(request)\n\n\(result)\n"
        if !made.isEmpty { entry += "\n**Made:** " + made.joined(separator: ", ") + "\n" }
        if let timing { entry += "\n*\(timing)*\n" }
        append(entry + "\n", to: folder.appendingPathComponent("report.md"))
        let line = "- \(time.string(from: date)) · \(oneLine(request, 100)) · \(folder.lastPathComponent) · \(oneLine(result, 120))\n"
        append(line, to: root.appendingPathComponent("WORK.md"))
    }

    /// What the job made for the user (its output folder), newest first.
    public static func outputs(in folder: URL) -> [URL] {
        let dir = folder.appendingPathComponent("output")
        let files = (try? FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: [.contentModificationDateKey],
                                                                  options: [.skipsHiddenFiles])) ?? []
        return files.sorted {
            let a = (try? $0.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
            let b = (try? $1.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast
            return a > b
        }
    }

    static func oneLine(_ s: String, _ max: Int) -> String {
        let flat = s.replacingOccurrences(of: "\n", with: " ").trimmingCharacters(in: .whitespaces)
        return flat.count > max ? String(flat.prefix(max - 1)) + "…" : flat
    }

    static func append(_ text: String, to url: URL) {
        if let h = try? FileHandle(forWritingTo: url) {
            h.seekToEndOfFile()
            h.write(Data(text.utf8))
            try? h.close()
        } else {
            try? Data(text.utf8).write(to: url)
        }
    }

    /// Instructions for a job, added to the system prompt (Claude Code engine).
    static func guide() -> String {
        """

        # Jobs: work that isn't on screen
        Besides apps (your own tools, mcp__\(Brand.mcpName)__…), you can work with files, the shell and the web. Use whichever is most direct: the shell for files, web search or fetch for public facts, an app's window only for what can't be done otherwise. Never script clicks or keystrokes (System Events, cliclick, osascript UI scripting): use Prototyper Desktop's tools for anything on screen.
        - Each request names its job folder: work there (cd into it before shell work; it has output/ and tmp/). Put what the user asked for in output/ (only that, when you finish) and scratch files in tmp/. A missing Python library goes in tmp/ (`pip install --target tmp/pylib …`, then PYTHONPATH=tmp/pylib).
        - To find the user's files, use `mdfind -name …` or `mdfind 'kMDItemTextContent == "*word*"cd'` (Spotlight, the whole Mac) or `rg` inside a folder you know. Don't crawl Desktop, Documents or Downloads looking around; work in one of them only when the request is about it.
        - Earlier jobs are next to this one: ../WORK.md lists them in a line each, and each folder's report.md says what was asked and done. Look there when the request builds on earlier work ("like last time"), not otherwise.
        - The request is the approval for the writes it asks for. Ask first only before deleting or archiving the user's things, replacing files the request never mentioned, sending anything to other people, or spending money. \(Brand.short) asks the user itself before commands that change things outside this folder; if they say no, find another way or stop.
        - Keep to the length and file type that were asked for. Look at the finished file yourself before you report: open or render it, and add the numbers up again. Only say you made, sent or changed something when a result shows it happened.
        - Your final message leads with the result, in plain words and only as long as it needs. Name files by their name; \(Brand.short) shows the files in output/ to the user with an Open button.
        """
    }
}
