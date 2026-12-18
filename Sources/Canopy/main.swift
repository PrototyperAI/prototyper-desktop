import CanopyAX
import CanopyAgent
import AppKit
import CanopyCore
import SwiftUI

MainActor.assumeIsolated {
    // `Canopy --render-bots out.png` draws every body and state to a PNG and exits.
    let args = CommandLine.arguments
    if let i = args.firstIndex(of: "--render-bots") {
        let path = i + 1 < args.count ? args[i + 1] : "bots.png"
        exit(BotSheet.write(to: URL(fileURLWithPath: path)) ? 0 : 1)
    }

    // `Canopy --find-text "words" "Google Chrome"`: read-only check of TextFinder: where those words are in the app's window.
    if let i = args.firstIndex(of: "--find-text"), i + 2 < args.count {
        let name = args[i + 2]
        guard let app = NSWorkspace.shared.runningApplications.first(where: { $0.activationPolicy == .regular && ($0.localizedName == name || $0.bundleIdentifier == name) }) else { print("no app \(name)"); exit(1) }
        let t0 = Date()
        let (runs, _) = TextFinder.runs(pid: app.processIdentifier)
        print("runs: \(runs.count) in \(String(format: "%.2f", Date().timeIntervalSince(t0))) s")
        if let f = TextFinder.find(args[i + 1], pid: app.processIdentifier) {
            print("window \(f.window)\noffscreen \(f.offscreen)"); for r in f.rects { print(r) }
        } else { print("not found") }
        exit(0)
    }

    // `Canopy --record-screen out.mov 2`: checks the demo recorder: records the main display for that many seconds.
    if let i = args.firstIndex(of: "--record-screen") {
        let url = URL(fileURLWithPath: i + 1 < args.count ? args[i + 1] : "screen.mov")
        let secs = i + 2 < args.count ? Double(args[i + 2]) ?? 2 : 2
        Task {
            let r = ScreenRecorder()
            do {
                try await r.start(to: url)
                try await Task.sleep(for: .seconds(secs))
                let out = try await r.stop()
                print("recorded \(out.path)")
                exit(0)
            } catch { print("record failed: \(error)"); exit(1) }
        }
        NSApplication.shared.run()
    }

    // `Canopy --print-tools` writes the tools it offers as JSON (names, descriptions, schemas) and exits.
    if args.contains("--print-tools") {
        let list = JSONValue.array(CanopyTools.all.map { .object(["name": .string($0.name), "description": .string($0.description), "inputSchema": $0.parameters]) })
        print(String(decoding: (try? JSONEncoder().encode(list)) ?? Data(), as: UTF8.self))
        exit(0)
    }
    // `Canopy --render-sticky out.png`: the task list's sticky note, part way through, light and dark.
    if let i = args.firstIndex(of: "--render-sticky") {
        let path = i + 1 < args.count ? args[i + 1] : "sticky.png"
        let plan = TaskPlan(steps: ["Open Mail's Promotions tab", "Select this week's promotional emails",
                                    "Check the selection", "Archive them", "Tell you how many went"], done: [0, 1])
        let model = StickyModel(); model.plan = plan
        let sheet = HStack(spacing: 0) {
            StickyPlanView(model: model).environment(\.colorScheme, .light).background(Color(white: 0.93))
            StickyPlanView(model: model).environment(\.colorScheme, .dark).background(Color(white: 0.16))
        }.frame(height: StickyPlanView.size(for: plan).height)
        exit(BotSheet.save(sheet, to: URL(fileURLWithPath: path)) ? 0 : 1)
    }

    // `Canopy --render-notch out.png`: the notch island idle-wide, open on a running task, and with an answer.
    if let i = args.firstIndex(of: "--render-notch") {
        let path = i + 1 < args.count ? args[i + 1] : "notch.png"
        @MainActor func frame(_ build: (NotchState, CompanionModel) -> Void) -> some View {
            let s = NotchState(); s.notch = CGSize(width: 200, height: 34)
            let c = CompanionModel(); c.canStop = true
            build(s, c)
            return NotchView(state: s, companion: c, onSubmit: { _ in }, onStop: {}, onClose: {}, onOpenAsk: {})
                .frame(width: NotchLayout.panelSize.width, height: 330, alignment: .top)
                .background(LinearGradient(colors: [Color(red: 0.55, green: 0.62, blue: 0.78), Color(red: 0.85, green: 0.78, blue: 0.7)],
                                           startPoint: .top, endPoint: .bottom))
                .overlay(alignment: .top) { Rectangle().fill(.black.opacity(0.0)).frame(height: 34) }
        }
        let plan = TaskPlan(steps: ["Find this month's receipts", "Total them per category", "Make a one-page PDF"], done: [0])
        let file = URL(fileURLWithPath: NSTemporaryDirectory()).appendingPathComponent("December expenses.pdf")
        FileManager.default.createFile(atPath: file.path, contents: Data("%PDF-1.4".utf8))
        let sheet = VStack(spacing: 2) {
            frame { _, c in c.phase = .working("Totting up receipts"); c.glyph = .search; c.plan = plan
                c.bubble = "Found 23 receipts in Mail and Downloads; two are in dollars, so I'm converting those." }
            frame { s, c in c.phase = .working("Totting up receipts"); c.plan = plan; s.expanded = true }
            frame { s, _ in
                s.result = .init(text: "Made **December expenses.pdf**: €1,284 over 23 receipts, most of it travel (€610).", files: [file], failed: false, next: NextSteps.afterDrawing)
                s.expanded = true
            }
        }
        exit(BotSheet.save(sheet, to: URL(fileURLWithPath: path)) ? 0 : 1)
    }

    // `Canopy --render-welcome folder`: every setup step, light and dark, without showing a window.
    if let i = args.firstIndex(of: "--render-welcome"), i + 1 < args.count {
        exit(BotSheet.writeWelcome(to: URL(fileURLWithPath: args[i + 1])) ? 0 : 1)
    }
    // `Canopy --render-app-view page.html out.png [dark]`: the MCP app viewer's window around a test page.
    if let i = args.firstIndex(of: "--render-app-view"), i + 2 < args.count {
        exit(AppViewWindow.render(page: URL(fileURLWithPath: args[i + 1]), to: URL(fileURLWithPath: args[i + 2]), dark: args.contains("dark")) ? 0 : 1)
    }
    // `Canopy --download-voice folder [base url]`: checks the narrator voice's download.
    if let i = args.firstIndex(of: "--download-voice"), i + 1 < args.count {
        let d = VoiceDownload(folder: URL(fileURLWithPath: args[i + 1]), base: i + 2 < args.count ? URL(string: args[i + 2])! : VoiceDownload.source)
        var last = ""
        d.start()
        while true {
            RunLoop.main.run(until: Date().addingTimeInterval(0.02))
            let now = "\(d.state)"
            if now != last { print(now); last = now }
            switch d.state { case .ready: exit(0); case .failed, .missing: exit(1); default: break }
        }
    }

    // `Canopy --render-motion out.png` draws the bot's movement as film strips.
    if let i = args.firstIndex(of: "--render-motion") {
        exit(MotionSheet.write(to: URL(fileURLWithPath: i + 1 < args.count ? args[i + 1] : "motion.png")) ? 0 : 1)
    }

    // `Canopy --render-assets folder`: see AssetPack and scripts/assets.sh.
    if let i = args.firstIndex(of: "--render-assets"), i + 1 < args.count {
        exit(AssetPack.write(to: URL(fileURLWithPath: args[i + 1])) ? 0 : 1)
    }

    // `Canopy --render-companion out.png` draws the companion holding a long answer.
    if let i = args.firstIndex(of: "--render-companion") {
        let path = i + 1 < args.count ? args[i + 1] : "companion.png"
        exit(BotSheet.writeCompanion(to: URL(fileURLWithPath: path)) ? 0 : 1)
    }

    // `open -n Canopy.app --args --menus App out.txt`: an app's menu commands and their shortcuts, for writing
    // app notes. Run through `open` so it is Canopy (which has Accessibility) that reads them.
    if let i = args.firstIndex(of: "--menus"), i + 2 < args.count {
        let name = args[i + 1]
        var out = ""
        if let app = NSWorkspace.shared.runningApplications.first(where: { $0.activationPolicy == .regular && ($0.localizedName == name || $0.bundleIdentifier == name) }) {
            let ax = AXUIElementCreateApplication(app.processIdentifier)
            func attr(_ e: AXUIElement, _ a: String) -> AnyObject? {
                var v: AnyObject?; return AXUIElementCopyAttributeValue(e, a as CFString, &v) == .success ? v : nil
            }
            func kids(_ e: AXUIElement) -> [AXUIElement] { attr(e, "AXChildren") as? [AXUIElement] ?? [] }
            func walk(_ e: AXUIElement, _ path: String, depth: Int) {
                for item in kids(e) {
                    let title = attr(item, "AXTitle") as? String ?? ""
                    let here = title.isEmpty ? path : (path.isEmpty ? title : path + " > " + title)
                    if let ch = attr(item, "AXMenuItemCmdChar") as? String, !ch.isEmpty, !title.isEmpty {
                        let m = attr(item, "AXMenuItemCmdModifiers") as? Int ?? 0
                        // bit 0 shift, bit 1 option, bit 2 control, bit 3 no command
                        var keys = ""
                        if m & 4 != 0 { keys += "ctrl+" }
                        if m & 2 != 0 { keys += "option+" }
                        if m & 1 != 0 { keys += "shift+" }
                        if m & 8 == 0 { keys += "cmd+" }
                        out += "\(here)  [\(keys)\(ch.lowercased())]\n"
                    }
                    if depth < 4 { walk(item, here, depth: depth + 1) }
                }
            }
            if let bar = attr(ax, "AXMenuBar") { walk(bar as! AXUIElement, "", depth: 0) }
        } else { out = "not running\n" }
        try? out.write(toFile: args[i + 2], atomically: true, encoding: .utf8)
        exit(0)
    }

    // `Canopy --change-share a.png b.png`: how much the drawing's screen watcher sees changed between two captures.
    if let i = args.firstIndex(of: "--change-share"), i + 2 < args.count {
        let read = { (p: String) in
            (try? Data(contentsOf: URL(fileURLWithPath: p))).flatMap { DrawingStage.luminance($0) }?["values"] as? [Double]
        }
        if let a = read(args[i + 1]), let b = read(args[i + 2]) {
            let share = DrawingStage.changed(a, b)
            print(String(format: "changed %.3f (threshold %.2f): %@", share, DrawingStage.changedShare,
                         share > DrawingStage.changedShare ? "pointing marks erased" : "kept"))
        }
        exit(0)
    }

    // `Canopy --page-move a.png b.png`: how a drawing's page moved between two pictures of a window.
    if let i = args.firstIndex(of: "--page-move"), i + 2 < args.count {
        ScrollMatch.debug = true
        let read = { (p: String) -> Gray? in
            guard let d = try? Data(contentsOf: URL(fileURLWithPath: p)), let src = CGImageSourceCreateWithData(d as CFData, nil),
                  let im = CGImageSourceCreateImageAtIndex(src, 0, nil) else { return nil }
            let w = min(im.width, DrawingStage.followWidth)
            return DrawingStage.gray(d, width: w, height: Int((Double(im.height) * Double(w) / Double(im.width)).rounded()))
        }
        if let a = read(args[i + 1]), let b = read(args[i + 2]) { print(ScrollMatch.compare(a, b)) }
        exit(0)
    }

    // `Prototyper Desktop --capture-window <app> <out.png>`: the screenshot the agent would get of an app's window.
    if let i = args.firstIndex(of: "--capture-window"), i + 2 < args.count {
        let name = args[i + 1], out = args[i + 2]
        Task {
            guard let app = NSWorkspace.shared.runningApplications.first(where: { $0.localizedName == name || $0.bundleIdentifier == name }) else {
                print("no app \(name)"); exit(1)
            }
            do {
                let shot = try await WindowCapture.capture(pid: app.processIdentifier, near: nil)
                try shot.png.write(to: URL(fileURLWithPath: out))
                print("\(shot.width) x \(shot.height), window \(shot.frame)")
                exit(0)
            } catch { print("capture failed: \(error)"); exit(1) }
        }
        NSApplication.shared.run()
    }

    if args.contains("--follow-check") {
        NSApplication.shared.setActivationPolicy(.regular)
        Task { @MainActor in exit(await FollowCheck.run() ? 0 : 1) }
        NSApplication.shared.run()
    }

    if let i = args.firstIndex(of: "--render-drawing") {
        let path = i + 1 < args.count ? args[i + 1] : "drawing.png"
        let code = (i + 2 < args.count ? try? String(contentsOfFile: args[i + 2], encoding: .utf8) : nil) ?? ""
        // A real run loop: WebKit treats a page in an app that never ran as hidden and freezes its animations.
        NSApplication.shared.setActivationPolicy(.accessory)
        Task { @MainActor in exit(await DrawingSheet.write(to: URL(fileURLWithPath: path), code: code) ? 0 : 1) }
        NSApplication.shared.run()
    }

    Migration.run()
    try? FileManager.default.removeItem(at: Jobs.root.appendingPathComponent(".running"))  // left by a crash  // once: settings, keys and folders from when the app was called Canopy
    let app = NSApplication.shared
    let delegate = AppDelegate()
    app.delegate = delegate
    withExtendedLifetime(delegate) { app.run() }
}

/// A contact sheet of the bot library, for checking the native renderer against the web one.
@MainActor
enum BotSheet {
    static func write(to url: URL) -> Bool {
        let states: [BotState] = [.idle, .working, .thinking, .sleeping, .error]
        let tones = BotTone.allCases
        let sheet = VStack(alignment: .leading, spacing: 18) {
            Text("The default ghost in five moods").font(.headline)
            HStack(spacing: 18) {
                ForEach(states, id: \.self) { s in
                    VStack { BotView(config: .prototyperGhost, state: s, size: 64); Text(String(describing: s)).font(.caption) }
                }
            }
            Text("Bodies").font(.headline)
            LazyVGrid(columns: Array(repeating: GridItem(.fixed(86)), count: 9), spacing: 10) {
                ForEach(Array(BotBody.allCases.enumerated()), id: \.offset) { i, body in
                    VStack(spacing: 2) {
                        BotView(config: BotConfig(body: body, tone: tones[i % tones.count]), state: .idle, size: 52)
                        Text(body.rawValue).font(.caption2)
                    }
                }
            }
        }
        .padding(24)
        .background(Color(white: 0.96))
        .environment(\.colorScheme, .light)

        return save(sheet, to: url)
    }

    static func writeCompanion(to url: URL) -> Bool {
        let model = CompanionModel()
        // CANOPY_SIDE=left,above puts the pill and card on those sides of the bot.
        let side = ProcessInfo.processInfo.environment["CANOPY_SIDE"] ?? ""
        model.side = .init(left: side.contains("left"), above: side.contains("above"))
        // CANOPY_RENDER=working|countdown draws those states instead of a long answer.
        switch ProcessInfo.processInfo.environment["CANOPY_RENDER"] {
        case "working":
            model.phase = .working("Clicking “Compose”")
            model.glyph = .pointer
            model.canStop = true
            return render(model, to: url)
        case "question":
            model.phase = .waiting("Send the reply?")
            model.glyph = .alert
            model.question = "Send the reply to Anna?"
            model.options = ["Do it", "Skip"]
            return render(model, to: url)
        case "spotlight":
            return save(ZStack { Color.white; SpotlightMark(hole: CGRect(x: 220, y: 90, width: 120, height: 36), shown: true) }.frame(width: 480, height: 240), to: url)
        case "countdown":
            model.phase = .waiting("Send: Reply")
            model.countdown = .init(summary: "Send: Reply to Anna", total: 5, start: CACurrentMediaTime() - 1.8)
            return render(model, to: url)
        default: break
        }
        model.phase = .done("Done")
        model.glyph = .check
        model.result = """
        ## November invoices
        I found **three invoices** in Mail and added them to the *Expenses* note:
        - Hetzner, €42.10, due 1 December
        - Figma, €15.00, `paid`
        - KPN, €39.50, due 28 November

        1. The KPN one is due soonest.
        > Amounts are from the PDFs.
        
         I didn't pay anything; open the note to check the amounts \
        against your bank statement before you book them.
        """
        return render(model, to: url)
    }

    static func writeWelcome(to folder: URL) -> Bool {
        try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let defaults = UserDefaults(suiteName: "welcome-render")!
        var ok = true
        for dark in [false, true] {
            for step in WelcomeStep.allCases {
                let m = WelcomeModel(defaults: defaults, claudeCode: true)
                m.step = step
                m.way = ProcessInfo.processInfo.environment["CANOPY_WAY"] == "other" ? .other : .claudeCode
                if ProcessInfo.processInfo.environment["CANOPY_STUCK"] == "1" { m.sentFor = ["screen": .distantPast]; m.microphone = true; m.heard = "Hello there"; m.soundOff = true }
                m.signIn = ["missing": .missing, "out": .signedOut][ProcessInfo.processInfo.environment["CANOPY_SIGNIN"] ?? ""]
                let look = NSAppearance(named: dark ? .darkAqua : .aqua)!
                let host = NSHostingView(rootView: WelcomeView(model: m, temporaryPlace: ProcessInfo.processInfo.environment["CANOPY_DMG"] == "1").background(Color(nsColor: .windowBackgroundColor)))
                host.frame = NSRect(origin: .zero, size: WelcomeView.size)
                let window = NSWindow(contentRect: host.frame, styleMask: .borderless, backing: .buffered, defer: false)
                window.appearance = look
                window.contentView = host
                host.layoutSubtreeIfNeeded()
                RunLoop.main.run(until: Date().addingTimeInterval(Double(ProcessInfo.processInfo.environment["CANOPY_WAIT"] ?? "") ?? 0.3))
                guard let rep = host.bitmapImageRepForCachingDisplay(in: host.bounds) else { return false }
                host.cacheDisplay(in: host.bounds, to: rep)
                let out = folder.appendingPathComponent("\(step.rawValue + 1)-\(step)-\(dark ? "dark" : "light").png")
                ok = (try? rep.representation(using: .png, properties: [:])?.write(to: out)) != nil && ok
            }
        }
        defaults.removePersistentDomain(forName: "welcome-render")
        return ok
    }

    static func render(_ model: CompanionModel, to url: URL) -> Bool {
        let view = CompanionView(model: model, onSubmit: { _ in }, onCancelAsk: {}, onAnswer: { _ in })
            .background(Color(white: 0.82))
        // A real hosting view, because ImageRenderer skips AppKit-backed views (scroll views, glass).
        let host = NSHostingView(rootView: view)
        host.frame = NSRect(origin: .zero, size: CompanionLayout.panelSize)
        let window = NSWindow(contentRect: host.frame, styleMask: .borderless, backing: .buffered, defer: false)
        window.contentView = host
        host.layoutSubtreeIfNeeded()
        RunLoop.main.run(until: Date().addingTimeInterval(0.3))
        guard let rep = host.bitmapImageRepForCachingDisplay(in: host.bounds) else { return false }
        host.cacheDisplay(in: host.bounds, to: rep)
        guard let png = rep.representation(using: .png, properties: [:]) else { return false }
        return (try? png.write(to: url)) != nil
    }

    static func save(_ view: some View, to url: URL, scale: CGFloat = 2) -> Bool {
        let renderer = ImageRenderer(content: view)
        renderer.scale = scale
        guard let image = renderer.cgImage else { return false }
        let rep = NSBitmapImageRep(cgImage: image)
        guard let png = rep.representation(using: .png, properties: [:]) else { return false }
        return (try? png.write(to: url)) != nil
    }
}

/// `CANOPY_RENDER=drawing Canopy --render-drawing out.png`: runs a drawing program over a
/// plain window-sized canvas and saves what the stage shows after the pen has finished.
@MainActor
enum DrawingSheet {
    static func write(to url: URL, code: String) async -> Bool {
        let w = 1280, h = 800
        // a light "app window" to draw on: a sidebar and a toolbar button
        let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
                                   hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        NSColor(white: 0.97, alpha: 1).setFill(); NSRect(x: 0, y: 0, width: w, height: h).fill()
        NSColor(white: 0.90, alpha: 1).setFill(); NSRect(x: 0, y: 0, width: 260, height: h).fill()
        NSColor(white: 0.85, alpha: 1).setFill(); NSRect(x: 0, y: h - 70, width: w, height: 70).fill()
        NSColor.systemBlue.setFill(); NSBezierPath(roundedRect: NSRect(x: 1080, y: h - 55, width: 150, height: 40), xRadius: 8, yRadius: 8).fill()
        NSGraphicsContext.restoreGraphicsState()
        let png = rep.representation(using: .png, properties: [:])!
        let snapshot = AppSnapshot(appName: "Demo", bundleID: nil, pid: 0, windowTitle: "Demo",
                                   windowFrame: Rect(x: 60, y: 60, width: 1280, height: 800), elements: [],   // 1 point per pixel, like a real window
                                   screenshotPNG: png, screenshotWidth: w, screenshotHeight: h)
        let stage = DrawingStage()
        DrawingStage.watchesScreen = false
        // CANOPY_WRITE=400: as if the model were writing the program, that many characters a second.
        if let speed = Double(ProcessInfo.processInfo.environment["CANOPY_WRITE"] ?? ""), speed > 0 {
            let started = Date()
            while true {
                let n = Int(Date().timeIntervalSince(started) * speed)
                guard n < code.count else { break }
                await stage.draft(code: String(code.prefix(n)), on: snapshot)
                try? await Task.sleep(nanoseconds: 300_000_000)
                // CANOPY_STOP=close|drop: 5 s in, the user closes it, or the model never finishes it.
                if let stop = ProcessInfo.processInfo.environment["CANOPY_STOP"], Date().timeIntervalSince(started) > 5 {
                    if stop == "close" { stage.clear(); continue }
                    stage.dropDraft()
                    break
                }
            }
            if ProcessInfo.processInfo.environment["CANOPY_STOP"] == "drop", let web = stage.webViewForTesting {
                print("marks left:", (try? await web.evaluateJavaScript("document.querySelectorAll('[data-mark]').length")) ?? "?")
            }
            print(String(format: "written after %.1f s", Date().timeIntervalSince(started)))
        }
        let report = await stage.draw(code: code, on: snapshot)
        print(report ?? "no report (engine missing?)")
        let wait = Double(ProcessInfo.processInfo.environment["CANOPY_WAIT"] ?? "") ?? 12
        try? await Task.sleep(nanoseconds: UInt64(wait * 1e9))   // let the marks and the 3D figure settle
        // CANOPY_THEN=more.js: a second program after the first (one that starts with keep() goes on with it).
        if let then = ProcessInfo.processInfo.environment["CANOPY_THEN"], let more = try? String(contentsOfFile: then, encoding: .utf8) {
            print(await stage.draw(code: more, on: snapshot) ?? "no report")
            try? await Task.sleep(nanoseconds: UInt64(wait * 1e9))
        }
        // CANOPY_DROP=1: as if the screen changed (pointing marks go). CANOPY_POINTER=x,y: hover there (close button).
        let env = ProcessInfo.processInfo.environment
        if env["CANOPY_DROP"] == "1", let web = stage.webViewForTesting {
            print("cards left:", (try? await web.evaluateJavaScript("canopyStage.dropPointing()")) ?? "?")
            try? await Task.sleep(nanoseconds: 500_000_000)
        }
        if let p = env["CANOPY_POINTER"], let web = stage.webViewForTesting {
            print("pointer:", (try? await web.evaluateJavaScript("canopyStage.pointer(\(p))")) ?? "?")
            try? await Task.sleep(nanoseconds: 400_000_000)
        }
        guard let web = stage.webViewForTesting else { return false }
        let image = try? await web.takeSnapshot(configuration: nil)
        guard let tiff = image?.tiffRepresentation, let bits = NSBitmapImageRep(data: tiff),
              let out = bits.representation(using: .png, properties: [:]) else { return false }
        return (try? out.write(to: url)) != nil
    }
}
