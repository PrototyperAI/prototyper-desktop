import AppKit
import CanopyCore
import ScreenCaptureKit
import UniformTypeIdentifiers

/// Demo mode: plays a script of real requests through the app, the same way every take, and records
/// the whole screen (companion, drawings and notch included) to a movie. For promo videos.
///
/// A script is JSON:
///   { "title": "…", "steps": [
///       {"open": "Notes"},                     bring an app to the front (launching it if needed)
///       {"say": "Hi! Watch this."},            a line in the companion's bubble
///       {"ask": "Make a checklist for …"},     typed into the ask field, then run for real; waits until done
///       {"wait": 2},                           seconds
///       {"clear": true}                        put away drawings and answers
///   ] }
/// Esc twice stops the demo and the recording.
@MainActor
final class DemoRunner {
    struct Step: Decodable {
        var open: String?
        var say: String?
        var ask: String?
        var wait: Double?
        var clear: Bool?
        /// Seconds per typed character for `ask` (default 0.035).
        var typing: Double?
    }
    struct Script: Decodable {
        var title: String?
        var steps: [Step]
    }

    private unowned let app: AppDelegate
    private let script: Script
    private let record: Bool
    private var recorder: ScreenRecorder?
    private var cancelled = false
    private var savedSharing: [ObjectIdentifier: NSWindow.SharingType] = [:]

    init(app: AppDelegate, script: Script, record: Bool) {
        self.app = app
        self.script = script
        self.record = record
    }

    static func load(_ url: URL) throws -> Script {
        try JSONDecoder().decode(Script.self, from: Data(contentsOf: url))
    }

    func cancel() { cancelled = true }

    func run() async {
        let companion = app.companion
        showOurWindows(true)
        defer { showOurWindows(false) }
        if record {
            for n in [3, 2, 1] {
                companion.say("Recording in \(n)…")
                try? await Task.sleep(for: .seconds(1))
                if cancelled { return }
            }
            companion.say("")
            do {
                let url = Self.outputURL(title: script.title)
                let r = ScreenRecorder()
                try await r.start(to: url)
                recorder = r
            } catch {
                companion.say("Couldn't record: \(error.localizedDescription)")
                return
            }
            try? await Task.sleep(for: .seconds(0.6))   // a calm first frame
        }

        for step in script.steps {
            if cancelled { break }
            if let name = step.open { await open(name) }
            if let line = step.say { companion.say(line) }
            if let request = step.ask { await ask(request, typing: step.typing ?? 0.035) }
            if let secs = step.wait { await pause(secs) }
            if step.clear == true { companion.clearDrawing(); companion.dismissResult() }
        }

        guard let recorder else { return }
        await pause(1.2)   // let the last frame breathe
        do {
            let url = try await recorder.stop()
            companion.model.resultFiles = [url]
            companion.showResult(cancelled ? "Demo stopped. The recording so far is saved." : "Demo recorded.")
        } catch {
            companion.say("The recording didn't save: \(error.localizedDescription)")
        }
    }

    /// Types the request into the ask field the way a person would, then submits it and waits for the task.
    private func ask(_ text: String, typing: Double) async {
        let companion = app.companion
        companion.beginAsking()
        companion.model.draft = ""
        for ch in text {
            if cancelled { companion.endAsking(); return }
            companion.model.draft.append(ch)
            try? await Task.sleep(for: .seconds(typing * (ch == " " ? 1.6 : Double.random(in: 0.6...1.4))))
        }
        try? await Task.sleep(for: .seconds(0.45))
        companion.model.draft = ""
        app.start(text)
        // wait for the task to end (Esc Esc stops both)
        while app.task != nil {
            try? await Task.sleep(for: .milliseconds(150))
        }
    }

    private func open(_ name: String) async {
        let ws = NSWorkspace.shared
        if let running = ws.runningApplications.first(where: { $0.localizedName == name || $0.bundleIdentifier == name }) {
            running.activate()
        } else if let url = ws.urlForApplication(withBundleIdentifier: name)
                    ?? ["/Applications", "/System/Applications", "/System/Applications/Utilities"]
                        .map({ URL(fileURLWithPath: "\($0)/\(name).app") })
                        .first(where: { FileManager.default.fileExists(atPath: $0.path) }) {
            _ = try? await ws.openApplication(at: url, configuration: NSWorkspace.OpenConfiguration())
        }
        await pause(0.8)
    }

    private func pause(_ secs: Double) async {
        let end = Date().addingTimeInterval(secs)
        while Date() < end, !cancelled { try? await Task.sleep(for: .milliseconds(100)) }
    }

    /// Our panels are normally hidden from screen capture (so recordings and screen shares stay clean).
    /// The model's screenshots are of single app windows, so showing them to the recorder changes nothing for it.
    private func showOurWindows(_ show: Bool) {
        for w in NSApp.windows {
            let id = ObjectIdentifier(w)
            if show {
                savedSharing[id] = w.sharingType
                w.sharingType = .readOnly
            } else if let old = savedSharing[id] {
                w.sharingType = old
            }
        }
        if !show { savedSharing.removeAll() }
    }

    static func outputURL(title: String?) -> URL {
        let movies = FileManager.default.urls(for: .moviesDirectory, in: .userDomainMask).first!
            .appendingPathComponent(Brand.name, isDirectory: true)
        try? FileManager.default.createDirectory(at: movies, withIntermediateDirectories: true)
        let f = DateFormatter()
        f.dateFormat = "yyyy-MM-dd HH.mm.ss"
        let name = (title?.isEmpty == false ? title! : "Demo") + " " + f.string(from: Date())
        return movies.appendingPathComponent(name.replacingOccurrences(of: "/", with: "-") + ".mov")
    }
}

/// Records the main display at its full pixel size, with the pointer, to a movie file.
final class ScreenRecorder: NSObject, SCStreamDelegate, SCRecordingOutputDelegate, @unchecked Sendable {
    private var stream: SCStream?
    private var output: SCRecordingOutput?
    private var url: URL?
    private var finished: CheckedContinuation<Void, Error>?

    func start(to url: URL) async throws {
        let content = try await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: true)
        let mainID = CGMainDisplayID()
        guard let display = content.displays.first(where: { $0.displayID == mainID }) ?? content.displays.first else {
            throw NSError(domain: "Demo", code: 1, userInfo: [NSLocalizedDescriptionKey: "No display to record"])
        }
        let filter = SCContentFilter(display: display, excludingWindows: [])
        let config = SCStreamConfiguration()
        let scale = Int(NSScreen.main?.backingScaleFactor ?? 2)
        config.width = display.width * scale
        config.height = display.height * scale
        config.minimumFrameInterval = CMTime(value: 1, timescale: 60)
        config.showsCursor = true
        config.capturesAudio = true          // the narrator and app sounds
        config.excludesCurrentProcessAudio = false
        config.queueDepth = 8

        let rc = SCRecordingOutputConfiguration()
        rc.outputURL = url
        rc.outputFileType = .mov
        rc.videoCodecType = .hevc
        let out = SCRecordingOutput(configuration: rc, delegate: self)
        let s = SCStream(filter: filter, configuration: config, delegate: self)
        try s.addRecordingOutput(out)
        try await s.startCapture()
        stream = s
        output = out
        self.url = url
    }

    func stop() async throws -> URL {
        guard let stream, let url else { throw NSError(domain: "Demo", code: 2) }
        try await withCheckedThrowingContinuation { (c: CheckedContinuation<Void, Error>) in
            finished = c
            Task {
                do { try await stream.stopCapture() } catch { self.finish(error) }
            }
        }
        self.stream = nil
        return url
    }

    private func finish(_ error: Error?) {
        guard let c = finished else { return }
        finished = nil
        if let error { c.resume(throwing: error) } else { c.resume() }
    }

    func recordingOutputDidFinishRecording(_ recordingOutput: SCRecordingOutput) { finish(nil) }
    func recordingOutput(_ recordingOutput: SCRecordingOutput, didFailWithError error: Error) { finish(error) }
    func stream(_ stream: SCStream, didStopWithError error: Error) { finish(error) }
}

extension AppDelegate {
    /// Record Demo… / Rehearse Demo…: pick a script, then play it (recording or not).
    func chooseDemo(record: Bool) {
        guard demo == nil, task == nil else { companion.say("Busy. Press Esc twice to stop."); return }
        let panel = NSOpenPanel()
        panel.title = record ? "Record a demo" : "Rehearse a demo"
        panel.message = "Choose a demo script (.json)."
        panel.allowedContentTypes = [.json]
        panel.directoryURL = DemoRunner.scriptsFolder
        NSApp.activate()
        guard panel.runModal() == .OK, let url = panel.url else { return }
        let script: DemoRunner.Script
        do { script = try DemoRunner.load(url) }
        catch { companion.say("That script doesn't read: \(error.localizedDescription)"); return }
        let runner = DemoRunner(app: self, script: script, record: record)
        demo = runner
        Task { @MainActor in
            await runner.run()
            self.demo = nil
        }
    }
}

extension DemoRunner {
    /// Bundled example scripts, copied to the user's folder so they can be edited.
    static var scriptsFolder: URL {
        let mine = Brand.support("Demos")
        let fm = FileManager.default
        try? fm.createDirectory(at: mine, withIntermediateDirectories: true)
        let shipped = [Bundle.main.resourceURL?.appendingPathComponent("Demos"),
                       Brand.sourceTree?.appendingPathComponent("Resources/Demos")].compactMap { $0 }
            .first { fm.fileExists(atPath: $0.path) }
        if let shipped, let files = try? fm.contentsOfDirectory(atPath: shipped.path) {
            for f in files where !fm.fileExists(atPath: mine.appendingPathComponent(f).path) {
                try? fm.copyItem(at: shipped.appendingPathComponent(f), to: mine.appendingPathComponent(f))
            }
        }
        return mine
    }
}
