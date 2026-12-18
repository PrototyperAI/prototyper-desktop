import AppKit
import OSLog
import CanopyAX
import CanopyCore
import ImageIO
import WebKit

/// Canopy's drawing stage: Resources/DrawStage (stage.html, canvas.js, fonts), bundled in
/// the app or read from the source tree in a debug build. Built by tools/drawstage.
enum DrawStage {
    static var folder: URL? {
        let inApp = Bundle.main.resourceURL?.appendingPathComponent("DrawStage", isDirectory: true)
        let repo = Brand.sourceTree?.appendingPathComponent("Resources/DrawStage", isDirectory: true)
        return [inApp, repo].compactMap { $0 }.first {
            FileManager.default.fileExists(atPath: $0.appendingPathComponent("canvas.js").path)
        }
    }
    static var isInstalled: Bool { folder != nil }
}

/// A transparent web view over an app's window that runs drawing programs: Prototyper
/// canvas shapes and chrome in SVG, 3D figures in three.js. Click-through and kept out
/// of screenshots, like the companion.
///
/// A drawing stays until the screen under it changes: then the marks
/// that point at things fade away and the cards (boards, stickies, 3D figures) stay
/// until their close button, a new drawing, or Escape twice. Cards follow their window
/// when it moves and hide while another app is in front.
@MainActor
final class DrawingStage: NSObject, WKNavigationDelegate, WKScriptMessageHandler {
    private var panel: InkPanel?
    private var web: WKWebView?
    var webViewForTesting: WKWebView? { web }
    private var ready: Task<Bool, Never>?
    private var loaded: CheckedContinuation<Void, Never>?
    private var watcher: Task<Void, Never>?
    /// Which draw is on screen, and whether its narrated playback has ended.
    private var drawNumber = 0
    private var played = true
    /// Cleared (Esc twice, closed, or the page changed): what the drawing still asks to say is dropped.
    private var silenced = false
    /// Why the drawing on screen went before its narration ended (nil: it didn't, or nothing is said).
    private var stoppedBecause: String?
    /// The app and window the drawing is over, for finding words on its page; screenshot pixels per point.
    private var pagePID: pid_t = 0
    private var pageWindow = CGRect.zero
    private var pixelsPerPoint = 1.0
    /// Words a highlight() or reveal() asked for that weren't on the page.
    private var missed: [String] = []
    /// The screenshot the program was written from, small, as the picture the page is followed by;
    /// and how far the page has moved since then (sent to the stage, which moves the marks with it).
    private var pageBase: Gray?
    private var pageShot = (width: 0, height: 0)
    private var shift: ScrollMatch.Outcome = .same

    /// A program that is playing while it is still being written: the text the stage has, and the window it is over.
    private var draft: (code: String, pid: pid_t)?
    /// The user put the draft away while it was being written: its whole program must not bring it back.
    private var draftClosed = false
    /// One draft at a time goes to the stage.
    private var drafting: Task<Void, Never>?

    /// The start of a program that is still being written. Plays the parts that are complete.
    func draft(code: String, on snapshot: AppSnapshot) async {
        guard drafting == nil, !draftClosed else { return }
        let t = Task { @MainActor in await self.playDraft(code: code, on: snapshot) }
        drafting = t
        await t.value
        drafting = nil
    }

    private func playDraft(code: String, on snapshot: AppSnapshot) async {
        guard await prepare(), let web else { return }
        func send(_ o: [String: Any]) async -> String? {
            try? await web.callAsyncJavaScript("return canopyStage.draft(o)", arguments: ["o": o], contentWorld: .page) as? String
        }
        if let d = draft, d.pid == snapshot.pid, code.hasPrefix(d.code) {
            let picture = code.contains("shot(") && !d.code.contains("shot(")
            var o = await arguments(code: code, on: snapshot, picture: picture)
            o["number"] = drawNumber
            let said = await send(o)
            if draft != nil, said == "playing" { draft?.code = code }
            return
        }
        guard draft == nil, !Self.keeps(code), code.contains("caption(") || code.contains("step(") else { return }
        // does it have a first part yet? Nothing on screen changes until it does.
        var o = await arguments(code: code, on: snapshot, picture: false)
        o["number"] = drawNumber + 1
        guard await send(o) == "ready", !Task.isCancelled, !draftClosed else { return }
        if code.contains("shot(") { o = await arguments(code: code, on: snapshot, picture: true) }
        // the page moved on since the screenshot in some other way than a scroll: the whole program will say so
        guard await align(with: snapshot) != .changed, !Task.isCancelled, !draftClosed else { return }
        setUp(over: snapshot)
        o["number"] = drawNumber
        o["shift"] = Self.payload(shift)
        o["go"] = true
        draft = (code, snapshot.pid)
        let said = await send(o)
        if draft == nil || said != "playing" {   // put away meanwhile, or it didn't start
            draft = nil
            _ = try? await web.evaluateJavaScript("canopyStage.clear()")
            panel?.orderOut(nil)
            return
        }
        watch(pid: snapshot.pid, frame: pageWindow)
    }

    /// The task ended, or the model went on without finishing the program.
    func dropDraft() {
        draftClosed = false
        guard draft != nil else { return }
        clear()
        draftClosed = false
    }

    /// Puts the window in place for a new drawing.
    private func setUp(over snapshot: AppSnapshot) {
        stopWatching()
        let f = snapshot.windowFrame
        let frame = CGRect(x: f.x, y: f.y, width: f.width, height: f.height)
        panel?.setFrame(Self.appKitFrame(frame), display: false)
        web?.frame = CGRect(origin: .zero, size: frame.size)
        panel?.ignoresMouseEvents = true
        panel?.orderFrontRegardless()
        drawNumber += 1
        played = false
        stoppedBecause = nil
        silenced = false
        pagePID = snapshot.pid
        pageWindow = frame
        pixelsPerPoint = f.width > 0 ? Double(snapshot.screenshotWidth) / f.width : 1
        missed = []
    }

    /// What the stage needs to run a program over this window.
    private func arguments(code: String, on snapshot: AppSnapshot, picture: Bool) async -> [String: Any] {
        let f = snapshot.windowFrame
        var o: [String: Any] = ["w": snapshot.screenshotWidth, "h": snapshot.screenshotHeight,
                                "width": f.width, "height": f.height, "code": code]
        // Prototyper's dark palette over a dark window, the light one over a light one.
        if let png = snapshot.screenshotPNG, let grid = Self.luminance(png),
           let values = grid["values"] as? [Double], !values.isEmpty {
            o["dark"] = values.reduce(0, +) / Double(values.count) < 0.42
        }
        if code.contains("shot(") {
            // elements by number, for sc.shot(n)
            let k = f.width > 0 ? Double(snapshot.screenshotWidth) / f.width : 1
            var els: [String: [Double]] = [:]
            for e in snapshot.elements where !e.frame.isEmpty {
                els[String(e.index)] = [(e.frame.x - f.x) * k, (e.frame.y - f.y) * k, e.frame.width * k, e.frame.height * k]
            }
            o["elements"] = els
        }
        if picture {
            // a sharp picture of the window for crops in explainers (the model's screenshot is downscaled)
            let sharp = try? await WindowCapture.capture(pid: snapshot.pid, near: snapshot.windowFrame, maxPixels: 3200)
            if let png = sharp?.png ?? snapshot.screenshotPNG { o["shot"] = "data:image/png;base64," + png.base64EncodedString() }
        }
        return o
    }

    /// A program that starts with keep() goes on with the drawing that is on screen.
    nonisolated static func keeps(_ code: String) -> Bool {
        code.range(of: #"^(\s|//[^\n]*\n)*keep\s*\(\s*\)"#, options: .regularExpression) != nil
    }

    /// Run a program over `snapshot`'s window. Returns the engine's JSON report, or nil
    /// when the engine isn't installed or wouldn't load.
    func draw(code: String, on snapshot: AppSnapshot) async -> String? {
        guard await prepare(), let web else { return nil }
        let closed = #"{"errors":[],"warnings":["the user closed this drawing while it was playing: don't draw it again unless they ask"],"played":"closed by the user before the end"}"#
        await drafting?.value
        if draftClosed { draftClosed = false; return closed }
        let goesOn = draft.map { $0.pid == snapshot.pid && code.hasPrefix($0.code) } ?? false
        let drafted = draft?.code
        var o = await arguments(code: code, on: snapshot, picture: code.contains("shot(") && !(goesOn && drafted?.contains("shot(") == true))
        if draftClosed { draftClosed = false; return closed }
        let keep = Self.keeps(code)
        if keep {
            guard let panel, panel.isVisible || isHiddenForOtherApp, pagePID == snapshot.pid else {
                return #"{"errors":["keep(): there is no drawing on screen over this app any more; draw all of it again, without keep()"],"warnings":[]}"#
            }
            o["keep"] = true
        }
        if !goesOn && !keep, await align(with: snapshot) == .changed {
            let why = "\(snapshot.appName) doesn't look like your last screenshot of it any more (another page or view, or something opened): call get_app_state for \(snapshot.appName) and draw again from what it shows now"
            return #"{"errors":["\#(why)"],"warnings":[]}"#
        }
        if !goesOn { setUp(over: snapshot) }
        draft = nil
        let frame = pageWindow
        o["number"] = drawNumber
        o["shift"] = Self.payload(shift)
        do {
            let result = try await web.callAsyncJavaScript("return canopyStage.draw(o)", arguments: ["o": o], contentWorld: .page)
            if !goesOn { watch(pid: snapshot.pid, frame: frame) }
            guard var json = result as? String else { return nil }
            // A narrated drawing (captions, explainers) answers once it has been played and said, so the agent
            // can go on from there: scroll, then explain the next part.
            if let data = json.data(using: .utf8), let v = try? JSONSerialization.jsonObject(with: data) as? [String: Any],
               let secs = v["plays"] as? Double, secs > 0 {
                let started = Date()
                let limit = min(240, secs * 2 + 30)
                while !played, !Task.isCancelled, Date().timeIntervalSince(started) < limit {
                    try? await Task.sleep(for: .milliseconds(100))
                }
                while Narrator.shared.isSpeaking, !Task.isCancelled, Date().timeIntervalSince(started) < limit {
                    try? await Task.sleep(for: .milliseconds(100))
                }
                let took = Date().timeIntervalSince(started)
                var note = played ? "played to the end and said in \(Int(took.rounded())) s" : "stopped before the end"
                if let why = stoppedBecause { note = "stopped after \(Int(took.rounded())) s, before the end: \(why). Don't say it was heard in full" }
                if !missed.isEmpty {
                    note += ". Not found on screen, so not marked: " + missed.map { "\"\($0)\"" }.joined(separator: ", ")
                        + " (use the words exactly as they appear on the page)"
                }
                note = note.replacingOccurrences(of: "\"", with: "'")
                json = json.replacingOccurrences(of: #""plays":"#, with: #""played":"\#(note)","plays":"#)
            } else {
                played = true   // nothing is said: from now on the screen is watched for changes
            }
            return json
        } catch {
            return #"{"errors":["\#(String(describing: error).replacingOccurrences(of: "\"", with: "'"))"],"warnings":[]}"#
        }
    }

    func clear() { clear(because: "it was closed") }

    private func clear(because why: String) {
        if draft != nil { draftClosed = true; draft = nil }
        if !played { stoppedBecause = why }
        played = true   // nothing left to wait for
        stopWatching()
        // Before stopping the voice: stopping tells the drawing its line was said, and it would go on to the next
        // beat and ask for the next line, which would then be spoken after all.
        silenced = true
        Narrator.shared.stop()
        guard let web, let panel, panel.isVisible || isHiddenForOtherApp else { return }
        isHiddenForOtherApp = false
        web.evaluateJavaScript("canopyStage.clear()")
        panel.ignoresMouseEvents = true
        panel.orderOut(nil)
    }

    // MARK: - Watching the screen under the drawing

    private var isHiddenForOtherApp = false
    /// Off in the follow check, which draws over a window of its own: macOS may not let it to the front, and the
    /// window list doesn't tell it from the stage's own windows.
    var tracksTheWindow = true
    /// Off in the render harness, which draws over a pretend window.
    static var watchesScreen = true
    static let log = Logger(subsystem: "dev.canopy", category: "drawing")
    static let debugLog = ProcessInfo.processInfo.environment["CANOPY_DRAW_DEBUG"] == "1" || UserDefaults.standard.bool(forKey: "drawDebug")
    /// How much of the window must change (share of a coarse brightness grid) before the
    /// pointing marks go: enough for a new page or panel, not a hover highlight or a caret.
    static let changedShare = 0.02

    private func stopWatching() {
        watcher?.cancel()
        watcher = nil
    }

    private func watch(pid: pid_t, frame: CGRect) {
        guard Self.watchesScreen else { return }
        watcher = Task { @MainActor [weak self] in
            var window = frame
            var pointing = true          // pointing marks still up
            var lastLook = Date.distantPast
            try? await Task.sleep(nanoseconds: 700_000_000)   // let the window settle under the new drawing
            while !Task.isCancelled, let self, let panel = self.panel {
                let front = NSWorkspace.shared.frontmostApplication?.processIdentifier
                let ours = front == ProcessInfo.processInfo.processIdentifier
                // Another app in front: pointing marks go; cards wait, hidden, until the app is back.
                // Another app in front: the drawing hides (a narration goes on being said) and comes back with the
                // app; the page is looked at again then, and what pointed at it goes only if the page changed.
                if self.tracksTheWindow, let front, front != pid, !ours {
                    if panel.isVisible {
                        panel.orderOut(nil); self.isHiddenForOtherApp = true
                        let name = NSRunningApplication(processIdentifier: front)?.bundleIdentifier ?? "pid \(front)"
                        Self.log.notice("drawing: hidden while another app is in front (\(name, privacy: .public))")
                    }
                    try? await Task.sleep(nanoseconds: 250_000_000)
                    continue
                }
                if self.isHiddenForOtherApp { self.isHiddenForOtherApp = false; panel.orderFrontRegardless(); lastLook = .distantPast }

                // The window moved: everything moves with it. It changed size: pointing marks go.
                if self.tracksTheWindow, let now = Self.windowFrame(pid: pid, near: window), now != window {
                    if now.size != window.size, pointing {
                        pointing = false
                        if await self.dropPointing("the window changed size") == 0 { self.clear(because: "the window changed size"); return }
                    }
                    window = now
                    var f = Self.appKitFrame(CGRect(origin: now.origin, size: panel.frame.size))
                    f.origin.y = Self.appKitFrame(now).maxY - panel.frame.height
                    panel.setFrame(f, display: true)
                }

                // The page scrolled: the marks go with it. It changed some other way (a new page, a panel opened):
                // pointing marks go, unless a narrated drawing is still playing (it scrolls the page itself, and a
                // part it can't place any more stays hidden until the page is back).
                if pointing, Date().timeIntervalSince(lastLook) > 0.8, let seen = await self.measure() {
                    lastLook = Date()
                    if Self.debugLog { Self.log.notice("drawing: page \(String(describing: seen), privacy: .public)") }
                    if seen == .changed, self.played {
                        pointing = false
                        if await self.dropPointing("the window's content changed") == 0 { self.clear(because: "the window's content changed"); return }
                    } else {
                        await self.follow(seen)
                    }
                }

                // The close button on the card under the pointer takes clicks; nothing else does.
                await self.trackPointer()
                try? await Task.sleep(nanoseconds: 100_000_000)
            }
        }
    }

    private func dropPointing(_ why: String = "the screen changed") async -> Int {
        guard let web else { return 0 }
        let left = (try? await web.evaluateJavaScript("canopyStage.dropPointing()") as? Int) ?? 0
        Self.log.notice("drawing: \(why, privacy: .public); pointing marks erased, \(left) card(s) kept")
        return left
    }

    private func trackPointer() async {
        guard let web, let panel, panel.isVisible else { return }
        let m = NSEvent.mouseLocation, f = panel.frame
        let x = m.x - f.minX, y = f.maxY - m.y
        let inside = x >= -20 && y >= -20 && x <= f.width + 20 && y <= f.height + 20
        let answer = inside ? (try? await web.evaluateJavaScript("canopyStage.pointer(\(x), \(y))") as? String) : nil
        if !inside { _ = try? await web.evaluateJavaScript("canopyStage.pointer(-9999, -9999)") }
        panel.ignoresMouseEvents = answer != "close"
    }

    nonisolated func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        MainActor.assumeIsolated {
            guard let body = message.body as? [String: Any] else { return }
            if let line = body["narrate"] as? String {
                guard !silenced else { return }   // cleared: nothing more is said until the next drawing
                let id = body["id"] as? Int
                Narrator.shared.say(line) { [weak self] in
                    guard let self, !self.silenced else { return }
                    if let id { self.web?.evaluateJavaScript("canopyStage.spoken(\(id))") }
                }
                return
            }
            if body["voice"] as? String == "prepare" { Narrator.shared.prepare(body["lines"] as? [String] ?? []); return }
            if let n = body["played"] as? Int { if n == drawNumber { played = true }; return }
            if let words = body["missed"] as? [String] { if body["number"] as? Int == drawNumber { missed = words }; return }
            if let words = body["locate"] as? String, let id = body["id"] as? Int {
                let center = body["center"] as? Bool ?? false, nth = body["nth"] as? Int ?? 0
                Task { await self.locate(words, id: id, center: center, nth: nth) }
                return
            }
            guard let left = body["cardsLeft"] as? Int else { return }
            panel?.ignoresMouseEvents = true
            if left == 0 { clear(because: "the user closed it") }
        }
    }

    /// Where `words` are on the page now, in screenshot pixels of the window, scrolled into view first when
    /// asked or when they are off screen. Answers the stage with canopyStage.located(id, {rects}).
    private func locate(_ words: String, id: Int, center: Bool, nth: Int) async {
        let pid = pagePID
        let (result, scrolled): (TextFinder.Found?, Bool) = await Task.detached(priority: .userInitiated) {
            if center { return (await TextFinder.reveal(words, pid: pid, nth: nth), true) }
            guard let first = TextFinder.find(words, pid: pid, nth: nth) else { return (nil, false) }
            return first.offscreen ? (await TextFinder.reveal(words, pid: pid, nth: nth) ?? first, true) : (first, false)
        }.value
        // The page may have moved: marks placed by pixels go with it before these words are marked.
        if scrolled, let seen = await measure() { await follow(seen) }
        var payload: [String: Any] = ["rects": []]
        if let r = result {
            let w = r.window, k = pixelsPerPoint
            payload["rects"] = r.rects.map { [($0.x - w.x) * k, ($0.y - w.y) * k, $0.width * k, $0.height * k] }
        }
        let json = (try? JSONSerialization.data(withJSONObject: payload)).flatMap { String(data: $0, encoding: .utf8) } ?? "null"
        _ = try? await web?.evaluateJavaScript("canopyStage.located(\(id), \(json))")
    }

    /// The app's window nearest `near`, in screen points with a top-left origin.
    static func windowFrame(pid: pid_t, near: CGRect) -> CGRect? {
        guard let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] else { return nil }
        let frames: [CGRect] = list.compactMap { info in
            guard (info[kCGWindowOwnerPID as String] as? Int32) == pid, (info[kCGWindowLayer as String] as? Int) == 0,
                  let b = info[kCGWindowBounds as String] as? [String: CGFloat] else { return nil }
            let r = CGRect(x: b["X"] ?? 0, y: b["Y"] ?? 0, width: b["Width"] ?? 0, height: b["Height"] ?? 0)
            return r.width > 40 && r.height > 40 ? r : nil
        }
        let d = { (r: CGRect) in abs(r.minX - near.minX) + abs(r.minY - near.minY) + abs(r.width - near.width) + abs(r.height - near.height) }
        return frames.min { d($0) < d($1) }.flatMap { d($0) < 600 ? $0 : nil }
    }

    /// A small capture of the window as a brightness grid (our marks aren't in it).
    static func look(pid: pid_t, near: CGRect) async -> [Double]? {
        let rect = Rect(x: near.minX, y: near.minY, width: near.width, height: near.height)
        guard let shot = try? await WindowCapture.capture(pid: pid, near: rect, maxPixels: 320, timeout: 2),
              let grid = luminance(shot.png) else { return nil }
        return grid["values"] as? [Double]
    }

    /// The share of grid cells whose brightness moved noticeably.
    static func changed(_ a: [Double], _ b: [Double]) -> Double {
        guard a.count == b.count, !a.isEmpty else { return 1 }
        return Double(zip(a, b).filter { abs($0 - $1) > 0.06 }.count) / Double(a.count)
    }

    // MARK: - Loading

    private func prepare() async -> Bool {
        if let ready { return await ready.value }
        let t = Task { @MainActor in await self.load() }
        ready = t
        let ok = await t.value
        if !ok { ready = nil }
        return ok
    }

    private func load() async -> Bool {
        guard let dir = DrawStage.folder else { return false }
        let config = WKWebViewConfiguration()
        config.suppressesIncrementalRendering = false
        config.userContentController.add(WeakHandler(self), name: "canopy")
        let web = StageWebView(frame: .zero, configuration: config)
        web.setValue(false, forKey: "drawsBackground")
        web.underPageBackgroundColor = .clear
        web.navigationDelegate = self
        let panel = InkPanel()
        panel.contentView = web
        self.web = web
        self.panel = panel

        await withCheckedContinuation { c in
            loaded = c
            web.loadFileURL(dir.appendingPathComponent("stage.html"), allowingReadAccessTo: dir)
        }
        do {
            // Words are measured as shapes are laid out, so the fonts must be in first.
            let ok = try await web.callAsyncJavaScript(
                "await document.fonts.ready; await Promise.all(['500 12px \\'IC Sans Runde\\'', '600 12px \\'IC Sans Runde\\'', '500 12px \\'IC Sans\\'', '400 12px \\'IC Draw\\''].map(f => document.fonts.load(f))); return typeof canopyStage === 'object'",
                contentWorld: .page) as? Bool
            return ok == true
        } catch {
            NSLog("Prototyper Desktop: drawing stage didn't load: \(error)")
            return false
        }
    }

    nonisolated func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        MainActor.assumeIsolated {
            loaded?.resume()
            loaded = nil
        }
    }

    // MARK: - Following the page

    /// Takes the snapshot's screenshot as the picture to follow the page by, and measures how far the page has
    /// moved since it was taken (the user may have scrolled while asking). nil when it can't be measured.
    /// Nothing changes when the page is no longer the one in the screenshot: the drawing on screen stays as it is.
    private func align(with snapshot: AppSnapshot) async -> ScrollMatch.Outcome? {
        let f = snapshot.windowFrame
        let window = CGRect(x: f.x, y: f.y, width: f.width, height: f.height)
        var base: Gray?
        if let png = snapshot.screenshotPNG, snapshot.screenshotWidth > 0 {
            let w = min(snapshot.screenshotWidth, Self.followWidth)
            let h = max(1, Int((Double(snapshot.screenshotHeight) * Double(w) / Double(snapshot.screenshotWidth)).rounded()))
            base = Self.gray(png, width: w, height: h)
        }
        let shotSize = (snapshot.screenshotWidth, snapshot.screenshotHeight)
        let seen = await base.asyncMap { await Self.measure(pid: snapshot.pid, window: window, base: $0, shot: shotSize) } ?? nil
        if Self.debugLog { Self.log.notice("drawing: since the screenshot, \(String(describing: seen), privacy: .public)") }
        if seen == .changed { return seen }
        pageBase = base
        pageShot = (snapshot.screenshotWidth, snapshot.screenshotHeight)
        pagePID = snapshot.pid
        pageWindow = window
        shift = seen ?? .same
        shiftLost = false
        return seen
    }

    /// How the page under the drawing has moved since the screenshot, in its pixels.
    private func measure() async -> ScrollMatch.Outcome? {
        guard let base = pageBase, pageShot.width > 0 else { return nil }
        return await Self.measure(pid: pagePID, window: pageWindow, base: base, shot: pageShot)
    }

    /// Takes the picture at the screenshot's own size and shrinks it the same way, so the two compare like for like.
    private static func measure(pid: pid_t, window: CGRect, base: Gray, shot size: (width: Int, height: Int)) async -> ScrollMatch.Outcome? {
        let rect = Rect(x: window.minX, y: window.minY, width: window.width, height: window.height)
        let shotWidth = size.width
        let maxPixels = max(size.width, size.height)
        let taken: WindowShot? = if let pretend = captureForTesting { await pretend(maxPixels) }
                                 else { try? await WindowCapture.capture(pid: pid, near: rect, maxPixels: maxPixels, timeout: 2) }
        guard let shot = taken,
              abs(shot.frame.width - rect.width) < 2, abs(shot.frame.height - rect.height) < 2 else { return nil }
        let back = Double(shotWidth) / Double(base.width)
        return await Task.detached(priority: .userInitiated) {
            guard let now = Self.gray(shot.png, width: base.width, height: base.height) else { return nil }
            switch ScrollMatch.compare(base, now) {
            case .same: return .same
            case .changed: return .changed
            case let .scrolled(dx, dy, r):
                return .scrolled(dx: dx * back, dy: dy * back,
                                 region: Rect(x: r.x * back, y: r.y * back, width: r.width * back, height: r.height * back))
            }
        }.value
    }

    /// Tells the stage where the page is now.
    private func follow(_ seen: ScrollMatch.Outcome) async {
        let lost = seen == .changed
        guard lost || seen != shift || shiftLost else { return }
        if !lost { shift = seen }
        shiftLost = lost
        var p = Self.payload(shift)
        p["lost"] = lost
        guard let data = try? JSONSerialization.data(withJSONObject: p), let json = String(data: data, encoding: .utf8) else { return }
        _ = try? await web?.evaluateJavaScript("canopyStage.follow(\(json))")
    }
    private var shiftLost = false

    static func payload(_ seen: ScrollMatch.Outcome) -> [String: Any] {
        guard case let .scrolled(dx, dy, r) = seen else { return ["dx": 0, "dy": 0] }
        return ["dx": dx, "dy": dy, "region": [r.x, r.y, r.width, r.height]]
    }

    /// Pictures of the window for the follow check, which can't take screenshots of itself without permission.
    static var captureForTesting: ((Int) async -> WindowShot?)?

    /// The width the page is followed at: enough to place marks within a point or two, quick to compare.
    static let followWidth = 640

    /// A picture as brightness, drawn at exactly this size.
    nonisolated static func gray(_ png: Data, width: Int, height: Int) -> Gray? {
        guard width > 0, height > 0, let src = CGImageSourceCreateWithData(png as CFData, nil),
              let image = CGImageSourceCreateImageAtIndex(src, 0, nil) else { return nil }
        var pixels = [UInt8](repeating: 0, count: width * height)
        let ok = pixels.withUnsafeMutableBytes { buf -> Bool in
            guard let ctx = CGContext(data: buf.baseAddress, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width,
                                      space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue) else { return false }
            ctx.interpolationQuality = .medium
            ctx.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
            return true
        }
        return ok ? Gray(width: width, height: height, values: pixels.map { Float($0) / 255 }) : nil
    }

    // MARK: - Helpers

    private static func appKitFrame(_ r: CGRect) -> CGRect {
        let h = NSScreen.screens.first?.frame.maxY ?? 0
        return CGRect(x: r.minX, y: h - r.maxY, width: r.width, height: r.height)
    }

    /// A coarse brightness map of the screenshot (0 dark .. 1 light), so words drawn on
    /// calm space come out white on dark areas and near-black on light ones.
    static func luminance(_ png: Data, cols: Int = 48) -> [String: Any]? {
        guard let src = CGImageSourceCreateWithData(png as CFData, nil),
              let image = CGImageSourceCreateImageAtIndex(src, 0, nil), image.width > 0 else { return nil }
        let rows = max(1, Int((Double(cols) * Double(image.height) / Double(image.width)).rounded()))
        var pixels = [UInt8](repeating: 0, count: cols * rows)
        guard let ctx = CGContext(data: &pixels, width: cols, height: rows, bitsPerComponent: 8, bytesPerRow: cols,
                                  space: CGColorSpaceCreateDeviceGray(), bitmapInfo: CGImageAlphaInfo.none.rawValue) else { return nil }
        ctx.interpolationQuality = .medium
        ctx.draw(image, in: CGRect(x: 0, y: 0, width: cols, height: rows))
        return ["cols": cols, "rows": rows, "values": pixels.map { Double($0) / 255 }]
    }
}

/// Takes the first click without the panel having to become key (a card's close button).
private final class StageWebView: WKWebView {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
}

/// WKUserContentController keeps its handlers strongly; this keeps the stage from leaking.
private final class WeakHandler: NSObject, WKScriptMessageHandler {
    weak var target: (any WKScriptMessageHandler)?
    init(_ target: any WKScriptMessageHandler) { self.target = target }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        target?.userContentController(c, didReceive: m)
    }
}

private extension Optional {
    func asyncMap<T>(_ f: (Wrapped) async -> T) async -> T? {
        guard let v = self else { return nil }
        return await f(v)
    }
}
