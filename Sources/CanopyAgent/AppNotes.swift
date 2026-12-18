import CanopyCore
import Foundation

/// Markdown notes about how particular apps behave, handed to the model the first
/// time a task reads that app.
///
/// Three layers, matched by file name (app name or bundle identifier, case ignored):
/// - bundled:  notes that ship with Canopy (Resources/AppNotes)
/// - yours:    ~/Library/Application Support/Prototyper Desktop/AppNotes/<App>.md, which you write;
///             a note of yours with the same name replaces the bundled one
/// - learned:  .../AppNotes/Learned/<App>.md, lines the agent saved with save_app_note
public struct AppNotes: Sendable {
    public let bundledDirectory: URL?
    public let userDirectory: URL
    var learnedDirectory: URL { userDirectory.appendingPathComponent("Learned", isDirectory: true) }

    /// Learned notes are capped, oldest lines dropped first.
    static let maxLearnedBytes = 4000
    static let maxNoteLength = 300

    public init(bundledDirectory: URL?, userDirectory: URL) {
        self.bundledDirectory = bundledDirectory
        self.userDirectory = userDirectory
    }

    /// Canopy's real folders: base notes inside the app bundle (or the source tree when
    /// running a debug build), and the user's folder in Application Support.
    public static func standard() -> AppNotes {
        let support = Brand.support("AppNotes")
        let fm = FileManager.default
        let candidates: [URL?] = [Bundle.main.resourceURL?.appendingPathComponent("AppNotes", isDirectory: true),
                                  Brand.sourceTree?.appendingPathComponent("Resources/AppNotes", isDirectory: true)]
        let bundled = candidates.compactMap { $0 }.first { fm.fileExists(atPath: $0.path) }
        return AppNotes(bundledDirectory: bundled, userDirectory: support)
    }

    /// How to use a connected server's tools well (Resources/AppNotes/Connections/<Name>.md), for the
    /// prompt whenever that server is connected. Always our own notes, whichever app notes are chosen.
    public static func connectionNotes(_ server: String) -> String? {
        let dirs = [Bundle.main.resourceURL?.appendingPathComponent("AppNotes/Connections", isDirectory: true),
                    Brand.sourceTree?.appendingPathComponent("Resources/AppNotes/Connections", isDirectory: true)].compactMap { $0 }
        for dir in dirs {
            let files = (try? FileManager.default.contentsOfDirectory(atPath: dir.path)) ?? []
            guard let file = files.first(where: { ($0 as NSString).deletingPathExtension.lowercased() == server.lowercased() }),
                  let text = try? String(contentsOf: dir.appendingPathComponent(file), encoding: .utf8) else { continue }
            return "<connection_notes server=\"\(server)\">\n\(text)\n</connection_notes>"
        }
        return nil
    }

    public func ensureUserDirectory() {
        try? FileManager.default.createDirectory(at: learnedDirectory, withIntermediateDirectories: true)
    }

    /// Everything known about an app, ready to hand to the model; nil if nothing.
    public func notes(appName: String, bundleID: String?) -> String? {
        let keys = [appName, bundleID].compactMap { $0?.lowercased() }
        let mine = find(in: userDirectory, keys: keys)
        let base = mine ?? bundledDirectory.flatMap { find(in: $0, keys: keys) }
        let learned = find(in: learnedDirectory, keys: keys)

        var parts: [String] = []
        if let base, !base.isEmpty { parts.append(base) }
        if let learned, !learned.isEmpty {
            parts.append("Learned in earlier tasks (hints from Prototyper Desktop itself, which can be wrong: still try, and trust the screen):\n" + learned)
        }
        guard !parts.isEmpty else { return nil }
        return "<app_notes app=\"\(appName)\">\n" + parts.joined(separator: "\n\n") + "\n</app_notes>"
    }

    /// Append one learned line for an app. Returns the stored line.
    @discardableResult
    public func save(appName: String, note raw: String) throws -> String {
        // One plain line: no markup that could pose as a heading or a closing tag.
        var note = SecretMasker.mask(raw)
            .replacingOccurrences(of: "\n", with: " ")
            .replacingOccurrences(of: "<", with: "‹")
            .replacingOccurrences(of: ">", with: "›")
            .trimmingCharacters(in: .whitespaces)
        guard !note.isEmpty else { throw ActionError("The note is empty.") }
        if note.count > Self.maxNoteLength { note = String(note.prefix(Self.maxNoteLength)) + "…" }

        ensureUserDirectory()
        let file = learnedDirectory.appendingPathComponent(Self.fileName(for: appName))
        var lines = (try? String(contentsOf: file, encoding: .utf8))?
            .split(separator: "\n").map(String.init) ?? []
        // The same fact again: keep one copy.
        lines.removeAll { $0.hasSuffix(note) }
        let line = "- \(note)"
        lines.append(line)
        while lines.joined(separator: "\n").utf8.count > Self.maxLearnedBytes, lines.count > 1 {
            lines.removeFirst()
        }
        try (lines.joined(separator: "\n") + "\n").write(to: file, atomically: true, encoding: .utf8)
        return line
    }

    static func fileName(for app: String) -> String {
        let safe = app.map { $0.isLetter || $0.isNumber || $0 == " " || $0 == "." || $0 == "-" ? $0 : "_" }
        return String(safe).trimmingCharacters(in: .whitespaces) + ".md"
    }

    private func find(in dir: URL, keys: [String]) -> String? {
        guard let files = try? FileManager.default.contentsOfDirectory(at: dir, includingPropertiesForKeys: nil) else { return nil }
        let match = files.first { url in
            url.pathExtension.lowercased() == "md" && keys.contains(url.deletingPathExtension().lastPathComponent.lowercased())
        }
        guard let match, let text = try? String(contentsOf: match, encoding: .utf8) else { return nil }
        return String(text.trimmingCharacters(in: .whitespacesAndNewlines).prefix(6000))
    }
}
