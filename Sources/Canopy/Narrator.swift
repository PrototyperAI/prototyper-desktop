import AVFoundation
import CanopyCore
import Foundation

/// Reads an explainer's captions aloud. With the Kokoro voice installed (Voices/kokoro in Application Support)
/// it speaks through the prototyper-voice helper, a natural voice run on this Mac; otherwise it uses macOS's
/// own speech in the best voice installed. Lines play in order; each reports when it has been heard, so
/// drawings can move on with the voice rather than with a guess.
@MainActor
final class Narrator: NSObject, AVSpeechSynthesizerDelegate {
    static let shared = Narrator()
    /// CANOPY_MUTE=1 (test renders): nothing is said, and lines count as heard at once.
    var enabled = ProcessInfo.processInfo.environment["CANOPY_MUTE"] != "1"

    private static let began = ProcessInfo.processInfo.systemUptime
    private let synth = AVSpeechSynthesizer()
    private lazy var appleVoice: AVSpeechSynthesisVoice? = Self.bestVoice()
    private var helper: Process?
    private var input: FileHandle?
    private var helperFailed = false
    private var lineID = 0
    private var idleTimer: Timer?
    /// Lines not yet heard: id → what to call when they have been.
    private var waiting: [Int: () -> Void] = [:]
    private var appleLines: [ObjectIdentifier: Int] = [:]

    override init() {
        super.init()
        _ = Self.began
        synth.delegate = self
    }

    /// True while something is still being said or waits to be.
    var isSpeaking: Bool { !waiting.isEmpty }

    /// The voice model: the copy packed into the app (release builds), else the one setup downloads.
    nonisolated static var kokoroFolder: URL {
        let packed = Bundle.main.bundleURL.appendingPathComponent("Contents/Resources/Voices/kokoro")
        return VoiceDownload.complete(packed) ? packed : downloadFolder
    }
    /// Where a downloaded voice goes, for builds without one packed in.
    nonisolated static var downloadFolder: URL { Brand.support("Voices/kokoro") }

    /// The helper program: inside the app bundle, or the developer build next to the sources.
    static var helperURL: URL? {
        let fm = FileManager.default
        var candidates = [Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/prototyper-voice")]
        if let repo = Brand.sourceTree { candidates.append(repo.appendingPathComponent("Voice/.build/release/PrototyperVoice")) }
        return candidates.first { fm.isExecutableFile(atPath: $0.path) }
    }

    /// True when the natural voice can be used: the helper exists and the model is downloaded.
    static var kokoroAvailable: Bool {
        helperURL != nil && VoiceDownload.complete(kokoroFolder)
    }

    /// Says a line after the ones before it; `heard` runs once it has been said (at once when narration is off).
    func say(_ shown: String, heard: (() -> Void)? = nil) {
        let text = SpeechText.clean(shown)   // symbols, emoji and links as words; the caption keeps them
        guard enabled, !text.isEmpty else {
            if !enabled { print(String(format: "%.1f s  says: %@", ProcessInfo.processInfo.systemUptime - Self.began, text)) }
            heard?()
            return
        }
        lineID += 1
        let id = lineID
        if let heard { waiting[id] = heard } else { waiting[id] = {} }
        if !helperFailed, Self.kokoroAvailable, let input = startHelper() {
            send(["say": text, "id": id], to: input)
            keepAlive()
            return
        }
        let u = AVSpeechUtterance(string: text)
        u.voice = appleVoice
        u.rate = AVSpeechUtteranceDefaultSpeechRate * 1.02
        u.preUtteranceDelay = 0.05
        appleLines[ObjectIdentifier(u)] = id
        synth.speak(u)
    }

    /// Stops at once and drops what was queued; everyone waiting is told.
    func stop() {
        synth.stopSpeaking(at: .immediate)
        if let input { send(["stop": true], to: input) }
        appleLines.removeAll()
        finishAll()
    }

    /// Starts the voice early and makes these lines ahead, so each starts the moment it is asked for.
    func prepare(_ lines: [String] = []) {
        guard enabled, !helperFailed, Self.kokoroAvailable, let input = startHelper() else { return }
        let spoken = lines.map(SpeechText.clean).filter { !$0.isEmpty }   // the same words say() sends
        if !spoken.isEmpty { send(["prepare": spoken], to: input) }
        keepAlive()
    }

    private func heard(_ id: Int) {
        waiting.removeValue(forKey: id)?()
    }

    private func finishAll() {
        let all = waiting
        waiting.removeAll()
        for (_, f) in all { f() }
    }

    nonisolated func speechSynthesizer(_ s: AVSpeechSynthesizer, didFinish u: AVSpeechUtterance) {
        let key = ObjectIdentifier(u)
        Task { @MainActor in if let id = self.appleLines.removeValue(forKey: key) { self.heard(id) } }
    }
    nonisolated func speechSynthesizer(_ s: AVSpeechSynthesizer, didCancel u: AVSpeechUtterance) {
        let key = ObjectIdentifier(u)
        Task { @MainActor in if let id = self.appleLines.removeValue(forKey: key) { self.heard(id) } }
    }

    func shutdown() {
        finishAll()
        idleTimer?.invalidate()
        helper?.terminate()
        helper = nil
        input = nil
    }

    private func startHelper() -> FileHandle? {
        if let helper, helper.isRunning, let input { return input }
        guard let url = Self.helperURL else { return nil }
        let p = Process()
        p.executableURL = url
        p.arguments = [Self.kokoroFolder.path]
        let inPipe = Pipe(), outPipe = Pipe()
        p.standardInput = inPipe
        p.standardOutput = outPipe
        p.standardError = FileHandle.nullDevice
        let splitter = LineBuffer()
        outPipe.fileHandleForReading.readabilityHandler = { h in
            let data = h.availableData
            guard !data.isEmpty else { return }
            for line in splitter.add(data) {
                guard let obj = try? JSONSerialization.jsonObject(with: Data(line.utf8)) as? [String: Any] else { continue }
                if let id = obj["done"] as? Int {
                    Task { @MainActor in Narrator.shared.heard(id) }
                } else if obj["error"] != nil {
                    if let id = obj["id"] as? Int { Task { @MainActor in Narrator.shared.heard(id) }; continue }
                    // the voice could not start (missing file, audio): use macOS speech from now on
                    Task { @MainActor in Narrator.shared.helperFailed = true; Narrator.shared.shutdown() }
                }
            }
        }
        p.terminationHandler = { _ in
            Task { @MainActor in
                if Narrator.shared.helper === p { Narrator.shared.helper = nil; Narrator.shared.input = nil; Narrator.shared.finishAll() }
            }
        }
        do { try p.run() } catch { helperFailed = true; return nil }
        signal(SIGPIPE, SIG_IGN)
        helper = p
        input = inPipe.fileHandleForWriting
        return input
    }

    private func send(_ obj: [String: Any], to handle: FileHandle) {
        guard var data = try? JSONSerialization.data(withJSONObject: obj) else { return }
        data.append(0x0A)
        try? handle.write(contentsOf: data)
    }

    /// The model holds a few hundred MB; let it go after ten quiet minutes.
    private func keepAlive() {
        idleTimer?.invalidate()
        idleTimer = Timer.scheduledTimer(withTimeInterval: 600, repeats: false) { _ in
            Task { @MainActor in Narrator.shared.shutdown() }
        }
    }

    static func bestVoice() -> AVSpeechSynthesisVoice? {
        let lang = AVSpeechSynthesisVoice.currentLanguageCode()
        let prefix = String(lang.prefix(2))
        let voices = AVSpeechSynthesisVoice.speechVoices().filter { $0.language.hasPrefix(prefix) }
        func rank(_ v: AVSpeechSynthesisVoice) -> Int {
            (v.quality == .premium ? 20 : v.quality == .enhanced ? 10 : 0) + (v.language == lang ? 2 : 0)
                + (v.voiceTraits.contains(.isNoveltyVoice) ? -50 : 0)
        }
        return voices.max { rank($0) < rank($1) } ?? AVSpeechSynthesisVoice(language: lang)
    }
}

/// Splits a byte stream into lines (output can arrive in pieces).
final class LineBuffer: @unchecked Sendable {
    private var pending = Data()
    private let lock = NSLock()
    func add(_ data: Data) -> [String] {
        lock.lock(); defer { lock.unlock() }
        pending.append(data)
        var lines: [String] = []
        while let nl = pending.firstIndex(of: 0x0A) {
            let line = pending[pending.startIndex..<nl]
            pending.removeSubrange(pending.startIndex...nl)
            if let s = String(data: line, encoding: .utf8), !s.isEmpty { lines.append(s) }
        }
        return lines
    }
}
