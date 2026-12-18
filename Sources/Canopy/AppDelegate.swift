import AppKit
import CanopyAX
import CanopyAgent
import CanopyCore
import CanopyModels
import Combine
import SwiftUI

@MainActor
final class AppDelegate: NSObject, NSApplicationDelegate {
    let companion = CompanionController()
    private let settings = Settings.shared
    private var statusItem: NSStatusItem?
    private var hotkey: GlobalHotkey?
    /// Push to talk: ⌃Space held past `holdDelay` listens; a tap opens the ask field.
    private let voice = Voice()
    private var hotkeyDown = false
    private var holdTimer: Task<Void, Never>?
    private static let holdDelay: Duration = .milliseconds(250)
    private var killSwitch: KillSwitch?
    private(set) var task: Task<Void, Never>? {
        // A marker while a task runs, so a rebuild knows not to restart the app mid-task.
        didSet {
            let marker = Jobs.root.appendingPathComponent(".running")
            if task != nil { try? Data().write(to: marker) } else { try? FileManager.default.removeItem(at: marker) }
        }
    }
    /// The demo playing now, if any (Record Demo…).
    var demo: DemoRunner?
    /// Earlier requests, so a follow-up knows what "it" and "the same" mean.
    lazy var hub = ConnectionHub(callbackURL: "http://127.0.0.1:\(Settings.shared.mcpPort)/oauth/callback",
                                 secretGet: { KeyStore.get($0) }, secretSet: { KeyStore.set($0, $1) })
    lazy var views = AppViews(hub: hub)
    lazy var notch = NotchIsland(companion: companion.model)
    let conversation = Conversation()
    /// Why the current task was stopped, when Canopy (not the engine) stopped it.
    private var stopReason: String?
    private lazy var takeover = TakeoverWatch(tools: tools)
    private var settingsWindow: NSWindow?
    private var welcomeWindow: NSWindow?
    private var welcome: WelcomeModel?
    private var subscriptions: Set<AnyCancellable> = []
    /// One executor for every caller: the built-in loop, Claude Code and outside agents.
    private lazy var tools = ToolExecutor(approvals: settings.approvals, driver: companion)
    private var server: MCPServer?
    /// Returns the companion to the pointer once an outside agent goes quiet.
    private var idleReset: Task<Void, Never>?

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.setActivationPolicy(.accessory)
        buildMenu()
        buildEditMenu()
        UpdateNotice.shared.start(settings)

        companion.model.look = settings.look
        companion.followStyle = settings.followStyle
        settings.$body.combineLatest(settings.$tone)
            .sink { [weak self] b, t in self?.companion.model.look = BotConfig(body: b, tone: t) }
            .store(in: &subscriptions)
        // Another engine can't pick up this one's conversation.
        settings.$engine.dropFirst().removeDuplicates().sink { [weak self] _ in self?.conversation.reset(); self?.claudeKeeper.stop() }.store(in: &subscriptions)
        settings.$realClicks.sink { [weak self] in self?.tools.realClicks = $0 }.store(in: &subscriptions)
        settings.$pickModifier.sink { [weak self] in self?.companion.picking.modifier = $0 }.store(in: &subscriptions)
        settings.$followStyle.sink { [weak self] in self?.companion.followStyle = $0 }.store(in: &subscriptions)

        companion.onSubmit = { [weak self] text in self?.start(text) }
        notch.onSubmit = { [weak self] text in self?.start(text) }
        notch.onStop = { [weak self] in self?.stop() }
        hub.connections = settings.connections
        settings.$connections.sink { [weak self] in self?.hub.connections = $0 }.store(in: &subscriptions)
        tools.hub = hub
        hub.onView = { [weak self] view in self?.views.show(view) }
        views.onMessage = { [weak self] text in self?.start(text) }
        settings.$narrate.sink { on in Narrator.shared.enabled = on; if !on { Narrator.shared.stop() } }.store(in: &subscriptions)
        settings.$notch.sink { [weak self] on in
            self?.notch.setEnabled(on)
            self?.companion.model.wordsInNotch = on  // the bot points, the notch talks
        }.store(in: &subscriptions)
        companion.onCancelAsk = { [weak self] in self?.companion.endAsking() }  // picks stay; a shake drops them
        companion.onShake = { [weak self] event in self?.shaken(event) }
        companion.start()

        settings.$shortcut.removeDuplicates().sink { [weak self] s in
            self?.hotkey = nil   // let the old keys go first
            self?.hotkey = GlobalHotkey(modifiers: s.modifiers, action: { [weak self] in self?.hotkeyPressed() },
                                        release: { [weak self] in self?.hotkeyReleased() })
        }.store(in: &subscriptions)
        voice.onPartial = { [weak self] in self?.companion.heard($0) }
        settings.$voiceLanguage.sink { [weak self] in self?.voice.localeID = $0 }.store(in: &subscriptions)
        killSwitch = KillSwitch { [weak self] in
            if self?.voice.isListening == true { self?.voice.cancel(); self?.companion.endListening(); return }
            self?.demo?.cancel(); self?.companion.clearDrawing(); self?.stop()
        }
        companion.onStop = { [weak self] in self?.stop() }
        takeover.onTakeover = { [weak self] pid in self?.tools.userActed(in: pid) }
        takeover.start()
        Apps.followFront()

        tools.onApprovalsChanged = { [weak self] in self?.settings.approvals = $0 }
        startServer()

        // Someone new gets the setup, which asks for each permission when they reach it.
        if WelcomeModel.isNeeded() { showWelcome(); return }

        // Asking puts Canopy in the Accessibility and Screen Recording lists, ready to switch on.
        if !Permissions.screenRecording() { Task { await Permissions.registerScreenRecording() } }
        watchPermissions()
        if !Permissions.accessibility(prompt: true) {
            companion.say("Hi! I need Accessibility access to help. Open Settings from the menu bar.")
            showSettings()
        } else {
            companion.say(settings.voiceEnabled ? "Hold \(settings.shortcut.title) and talk, or tap it to type." : "Press \(settings.shortcut.title) to ask me something.")
        }
    }

    /// While a permission is still off, look every 2 s. Accessibility works the moment it's on;
    /// Screen Recording needs a restart, so offer one (the bot asks, and restarts itself).
    private func watchPermissions() {
        let startedWithScreen = Permissions.screenRecording()
        guard !startedWithScreen || !Permissions.accessibility() else { return }
        var axWasOK = Permissions.accessibility()
        Task { @MainActor [weak self] in
            while let self {
                try? await Task.sleep(nanoseconds: 2_000_000_000)
                let ax = Permissions.accessibility()
                if ax && !axWasOK {
                    axWasOK = true
                    self.companion.say("Accessibility is on. Thanks!")
                }
                if !startedWithScreen && Permissions.screenRecording() {
                    guard self.task == nil else { continue }
                    let choice = await self.companion.ask("Screen Recording is on. Restart \(Brand.name) so it can see windows?",
                                                          options: ["Restart now", "Later"])
                    if choice == 0 { self.relaunch() }
                    return
                }
                if ax && startedWithScreen { return }
            }
        }
    }

    /// Start a fresh copy of the app, then quit this one.
    private func relaunch() {
        let path = Bundle.main.bundlePath
        let p = Process()
        p.executableURL = URL(fileURLWithPath: "/bin/sh")
        p.arguments = ["-c", "sleep 1; /usr/bin/open \"$0\"", path]
        try? p.run()
        NSApp.terminate(nil)
    }

    // MARK: - Tasks

    // MARK: - ⌃Space: tap to type, hold to talk

    private func hotkeyPressed() {
        guard !hotkeyDown else { return }   // key repeat
        if task != nil { companion.say("Busy. Press Esc twice to stop."); return }
        if case .asking = companion.model.phase { companion.endAsking(); return }
        welcome?.shortcutActive = true
        lookAhead()
        guard settings.voiceEnabled else { companion.beginAsking(); return }
        hotkeyDown = true
        holdTimer = Task { @MainActor [weak self] in
            try? await Task.sleep(for: Self.holdDelay)
            guard let self, !Task.isCancelled, self.hotkeyDown else { return }
            self.holdTimer = nil
            await self.startListening()
        }
    }

    private func hotkeyReleased() {
        guard hotkeyDown else { return }
        hotkeyDown = false
        welcome?.shortcutActive = false
        if let t = holdTimer {               // let go before the hold delay: a tap
            t.cancel(); holdTimer = nil
            companion.beginAsking()
            return
        }
        guard voice.isListening else { return }
        Task { @MainActor [weak self] in
            guard let self else { return }
            let words = await self.voice.stop()
            self.companion.endListening()
            if words.isEmpty { self.companion.say("I didn't catch that. Hold \(settings.shortcut.title) while you talk.") }
            else { self.start(words) }
        }
    }

    private func startListening() async {
        if !(Voice.microphoneOK && Voice.speechOK) {
            // The first time, macOS asks; by then the key is usually let go, so just get ready.
            if let failure = await Voice.requestPermissions() {
                companion.say(failure.description); showSettings()
            } else {
                companion.say("Ready. Hold \(settings.shortcut.title) and talk.")
            }
            return
        }
        guard hotkeyDown else { return }
        do {
            try voice.start()
            companion.beginListening()
        } catch {
            companion.say(String(describing: error))
        }
    }

    private func toggleAsk() {
        if task != nil { companion.say("Busy. Press Esc twice to stop."); return }
        if case .asking = companion.model.phase { companion.endAsking() } else { lookAhead(); companion.beginAsking() }
    }

    /// While the user types or talks: start Claude Code and read the front app, so the
    /// request finds both ready.
    private func lookAhead() {
        tools.lookAhead()
        if let engine = try? makeEngine() as? ClaudeCodeEngine { engine.prewarm() }
        Narrator.shared.prepare()   // load the voice now, so an explainer can start speaking at once
    }

    func start(_ text: String) {
        companion.endAsking()
        welcome?.shortcutActive = false
        // The setup's hello: the first time the shortcut is used, it only answers.
        if let w = welcome, welcomeWindow?.isVisible == true, w.step == .sayHi {
            w.greeted(text)
            companion.say(w.greeting.map { "“\($0)”" } ?? "Hi!")
            return
        }
        guard Permissions.accessibility() else {
            companion.finish(.failed("Needs Accessibility access"))
            showWelcome(at: .permissions)
            return
        }
        let engine: Engine
        do { engine = try makeEngine() }
        catch {
            companion.finish(.failed("Not set up"), linger: 6)
            companion.say(FriendlyError.explain(String(describing: error)) ?? String(describing: error))
            showWelcome(at: .ai)
            return
        }

        if let w = welcomeWindow, w.isVisible { if welcome?.step == .ready { welcome?.done = true }; w.orderOut(nil) }
        idleReset?.cancel()
        stopReason = nil
        companion.clearDrawing()
        companion.sticky.hide()
        companion.model.plan = nil
        notch.clearResult()
        tools.endTask()
        tools.jobFolder = nil
        tools.stopReason = nil
        companion.model.resultFiles = []
        companion.model.nextSteps = []
        companion.dismissResult()   // a suggestion was picked on it
        companion.drew = false
        let picks = companion.picking.take()
        tools.picks = picks
        let request = [text, Pick.describe(picks)].compactMap { $0 }.joined(separator: "\n\n")
        tools.reloadApprovals(settings.approvals)  // pick up a reset from Settings
        updateMenuState(running: true)
        let started = Date().addingTimeInterval(-1)
        task = Task { @MainActor [weak self] in
            let outcome = await engine.run(task: request)
            guard let self else { return }
            self.task = nil
            self.updateMenuState(running: false)
            self.companion.sticky.hide(after: 6)  // long enough to see the last tick
            self.tools.endTask()  // the take-over watch only runs during a task
            // Stopped by us: whatever the engine reports (a killed claude says
            // "no result"), say why it stopped.
            if let reason = self.stopReason {
                self.stopReason = nil
                self.companion.finish(.failed(reason), linger: 4)
                if self.notch.enabled { self.notch.showResult(reason, files: [], failed: true) }
                return
            }
            // What the job made (its output folder) goes under the answer.
            let made = (self.conversation.jobFolder.map { Jobs.outputs(in: $0) } ?? []).filter {
                ((try? $0.resourceValues(forKeys: [.contentModificationDateKey]).contentModificationDate) ?? .distantPast) >= started
            }
            // With the notch on, longer answers drop down from it; otherwise they sit by the bot.
            let inNotch = self.notch.enabled
            switch outcome {
            // Short answers fit the pill; anything longer (or with files) gets the result card, whole.
            case .done(let summary):
                let next = NextSteps().suggest(after: text, drew: self.companion.drew)
                if inNotch {
                    self.companion.finish(.done("Done"), linger: 3)
                    self.notch.showResult(summary, files: made, failed: false, next: next)
                } else if summary.count <= 60 && made.isEmpty && next.isEmpty {
                    self.companion.finish(.done(summary), linger: 5)
                } else {
                    self.companion.model.resultFiles = made
                    self.companion.model.nextSteps = next
                    self.companion.finish(.done("Done"), linger: 5)
                    self.companion.showResult(summary)
                }
            case .stopped:
                self.companion.finish(.failed("Stopped"), linger: 2)
                if inNotch { self.notch.showResult("Stopped.", files: [], failed: true) }
            case .failed(let why):
                self.companion.finish(.failed("Couldn't finish"), linger: 6)
                if inNotch { self.notch.showResult(FriendlyError.card(why), files: [], failed: true) }
                else { self.companion.showResult(FriendlyError.card(why)) }
            }
        }
    }

    private func makeEngine() throws -> Engine {
        switch settings.engine {
        case .builtin:
            let model = try ModelSpec.make(settings.modelSpec, effort: settings.speed.effort, key: KeyStore.lookup)
            return Agent(model: model, tools: tools, driver: companion, conversation: conversation)
        case .claudeCode:
            guard let server else { throw ModelError("Prototyper Desktop's tool server isn't running (port \(settings.mcpPort) busy?).") }
            var key: String?
            if !settings.claudeCodeUsesLogin {
                guard let k = KeyStore.lookup("ANTHROPIC_API_KEY"), !k.isEmpty else {
                    throw ModelError("The Claude Code engine needs ANTHROPIC_API_KEY, or turn on \"Use Claude Code's own sign-in\" in Settings.")
                }
                key = k
            }
            let spec = settings.modelSpec
            let model = spec.hasPrefix("anthropic:") ? String(spec.dropFirst("anthropic:".count)) : nil
            let engine = ClaudeCodeEngine(mcpURL: server.url, mcpToken: settings.mcpToken, apiKey: key, model: model, effort: settings.speed.effort,
                                          tools: tools, driver: companion, conversation: conversation, keeper: claudeKeeper)
            // Connected servers reach Claude Code through Canopy, which holds their sign-in and shows their views.
            for c in settings.connections where c.enabled {
                engine.connected[c.name] = .object([
                    "type": .string("http"), "url": .string("http://127.0.0.1:\(settings.mcpPort)/connect/\(c.name)"),
                    "headers": .object(["Authorization": .string("Bearer \(settings.mcpToken)")]),
                ])
            }
            return engine
        }
    }

    /// Serve Canopy's tools on localhost. The Claude Code engine needs it, and any
    /// other agent on this Mac can connect with the token from Settings.
    private func startServer() {
        let s = MCPServer(port: settings.mcpPort, token: settings.mcpToken, tools: tools)
        s.hub = hub
        s.onCallStarted = { [weak self] _ in self?.idleReset?.cancel() }
        s.onCallFinished = { [weak self] in
            guard let self, self.task == nil else { return }
            // An outside agent is driving: after a quiet spell, go back to the pointer,
            // and after a longer one, forget its once-approvals and read state.
            self.idleReset?.cancel()
            self.idleReset = Task { @MainActor [weak self] in
                try? await Task.sleep(nanoseconds: 4_000_000_000)
                guard let self, !Task.isCancelled else { return }
                self.companion.finish(.idle, linger: 0.1)
                try? await Task.sleep(nanoseconds: 120_000_000_000)
                guard !Task.isCancelled else { return }
                self.companion.sticky.hide()
                self.tools.endTask()
            }
        }
        do {
            try s.start()
            server = s
        } catch {
            companion.say("Couldn't start the tool server on port \(settings.mcpPort).")
        }
    }

    /// A shake of the pointer: the first puts away what's on screen; shaking on stops a task.
    private func shaken(_ event: Shake.Event) {
        switch event {
        case .none: return
        case .first:
            companion.shakeClear()
            if task != nil { companion.say("Shake again to stop.") }
            else if companion.sticky.frame != nil { companion.sticky.hide() }
        case .more:
            if task != nil { stop(reason: "You shook me off, so I stopped") }
            else { companion.sticky.hide() }
        }
    }

    private func stop(reason: String = "Stopped") {
        guard let task else { return }
        stopReason = reason
        tools.stopReason = reason
        task.cancel()
        companion.abort()
    }

    // MARK: - Menu bar

    /// The running `claude`, kept between requests (ClaudeKeeper).
    let claudeKeeper = ClaudeKeeper()

    private var stopItem: NSMenuItem?

    private func buildMenu() {
        let item = NSStatusBar.system.statusItem(withLength: NSStatusItem.variableLength)
        item.button?.image = Self.menuBarIcon(running: false)
        let menu = NSMenu()
        // "A new version is out", at the top while there is one.
        let update = menu.addItem(withTitle: "", action: #selector(menuUpdate), keyEquivalent: "")
        update.target = self
        let updateLine = NSMenuItem.separator()
        menu.addItem(updateLine)
        UpdateNotice.shared.$release.sink { release in
            update.title = release.map { "Version \($0.version) is out: Download…" } ?? ""
            update.isHidden = release == nil
            updateLine.isHidden = release == nil
        }.store(in: &subscriptions)
        let ask = menu.addItem(withTitle: "", action: #selector(menuAsk), keyEquivalent: "")
        ask.target = self
        settings.$shortcut.sink { ask.title = "Ask \(Brand.short)…  \($0.title)" }.store(in: &subscriptions)
        let stop = menu.addItem(withTitle: "Stop  (Esc Esc)", action: #selector(menuStop), keyEquivalent: "")
        stop.target = self
        stop.isEnabled = false
        stopItem = stop
        menu.addItem(withTitle: "New Conversation", action: #selector(menuNewConversation), keyEquivalent: "").target = self
        menu.addItem(withTitle: "Clear Drawing", action: #selector(menuClearDrawing), keyEquivalent: "").target = self
        menu.addItem(.separator())
        menu.addItem(withTitle: "Record Demo…", action: #selector(menuRecordDemo), keyEquivalent: "").target = self
        menu.addItem(withTitle: "Rehearse Demo…", action: #selector(menuRehearseDemo), keyEquivalent: "").target = self
        menu.addItem(.separator())
        menu.addItem(withTitle: "Set Up…", action: #selector(menuWelcome), keyEquivalent: "").target = self
        menu.addItem(withTitle: "Settings…", action: #selector(showSettings), keyEquivalent: ",").target = self
        menu.addItem(.separator())
        menu.addItem(withTitle: "Quit Prototyper Desktop", action: #selector(NSApplication.terminate(_:)), keyEquivalent: "q")
        menu.autoenablesItems = false
        item.menu = menu
        statusItem = item
    }

    @objc private func menuUpdate() { UpdateNotice.shared.openRelease() }

    private func updateMenuState(running: Bool) {
        stopItem?.isEnabled = running
        companion.model.canStop = running
        statusItem?.button?.image = Self.menuBarIcon(running: running)
    }

    /// Prototyper's P (Resources/Icons/menubar.svg), as a template that takes the colour of its place.
    static let prototyperMark: NSImage? = {
        let inApp = Bundle.main.resourceURL?.appendingPathComponent("Icons/menubar.svg")
        let repo = Brand.sourceTree?.appendingPathComponent("Resources/Icons/menubar.svg")
        let mark = [inApp, repo].compactMap { $0 }.first { FileManager.default.fileExists(atPath: $0.path) }.flatMap { NSImage(contentsOf: $0) }
        mark?.isTemplate = true
        return mark
    }()

    /// The P for the menu bar; while a task runs, a dot beside it.
    static func menuBarIcon(running: Bool) -> NSImage {
        guard let mark = prototyperMark else {
            return NSImage(systemSymbolName: running ? "sparkles" : "sparkle", accessibilityDescription: Brand.name) ?? NSImage()
        }
        let height: CGFloat = 15, width = height * 70 / 64
        let size = NSSize(width: running ? width + 6 : width, height: 18)
        let image = NSImage(size: size, flipped: false) { _ in
            mark.draw(in: NSRect(x: 0, y: (18 - height) / 2, width: width, height: height))
            if running {
                NSColor.black.setFill()
                NSBezierPath(ovalIn: NSRect(x: width + 1.5, y: 2.5, width: 4.5, height: 4.5)).fill()
            }
            return true
        }
        image.isTemplate = true
        image.accessibilityDescription = running ? "\(Brand.name), working" : Brand.name
        return image
    }

    /// prototyper-desktop://ask?q=… starts a request, as if typed after ⌃Space (for demos, Shortcuts and testing).
    func application(_ application: NSApplication, open urls: [URL]) {
        // prototyper-desktop://setup?step=after-practice: back from the practice room.
        for url in urls where url.scheme == "prototyper-desktop" && url.host == "setup" {
            let step = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems?.first { $0.name == "step" }?.value
            if step == "after-practice" {
                showWelcome(hosted: false)
                welcome?.practiced = true
                welcome?.go(to: .prototyper)
                host(.prototyper)
            } else {
                showWelcome()
            }
        }
        for url in urls where url.scheme == "prototyper-desktop" && url.host == "ask" {
            let q = URLComponents(url: url, resolvingAgainstBaseURL: false)?.queryItems?.first { $0.name == "q" }?.value ?? ""
            let text = q.trimmingCharacters(in: .whitespacesAndNewlines)
            guard !text.isEmpty else { continue }
            if task != nil { companion.say("Busy. Press Esc twice to stop."); return }
            lookAhead()
            start(text)
        }
    }

    func applicationWillTerminate(_ notification: Notification) {
        claudeKeeper.stop()
        Narrator.shared.shutdown()
    }

    @objc private func menuAsk() { toggleAsk() }
    @objc private func menuNewConversation() {
        guard task == nil else { companion.say("Stop the current task first."); return }
        conversation.reset()
        claudeKeeper.stop()  // its process holds the old conversation
        companion.say("New conversation: I've forgotten the earlier requests.")
    }
    @objc private func menuClearDrawing() { companion.clearDrawing() }
    @objc private func menuStop() { demo?.cancel(); stop() }  // "Stopped"
    @objc private func menuRecordDemo() { chooseDemo(record: true) }
    @objc private func menuRehearseDemo() { chooseDemo(record: false) }

    @objc private func menuWelcome() { showWelcome(at: .hello) }

    private func showWelcome(at step: WelcomeStep? = nil, hosted: Bool = true) {
        let m = welcome ?? WelcomeModel(claudeCode: ClaudeCodeEngine.findCLI() != nil)
        if welcome == nil {
            welcome = m
            m.hub = hub
            m.onRestart = { [weak self] in self?.relaunch() }
            m.onAsk = { [weak self] text in self?.lookAhead(); self?.start(text) }
            m.onFinish = { [weak self] in
                guard let self else { return }
                self.welcomeWindow?.orderOut(nil)
                self.companion.say("All set. Press \(self.settings.shortcut.title) whenever you need me.")
            }
            m.onStep = { [weak self] step in self?.host(step) }
            m.onPractice = { [weak self] in self?.openPractice() }
            m.onTryIn = { [weak self] app, ask in
                guard let self else { return }
                NSRunningApplication(processIdentifier: app.pid)?.activate()
                Task { @MainActor in
                    try? await Task.sleep(for: .milliseconds(600))
                    self.lookAhead(); self.start(ask)
                }
            }
            let w = NSWindow(contentViewController: NSHostingController(rootView: WelcomeView(model: m)))
            w.title = "Set Up \(Brand.name)"
            w.styleMask = [.titled, .closable, .fullSizeContentView]
            w.titleVisibility = .hidden
            w.titlebarAppearsTransparent = true
            w.isMovableByWindowBackground = true
            w.isReleasedWhenClosed = false
            w.center()
            welcomeWindow = w
        }
        if let step { m.step = step }
        m.refresh()
        NSApp.activate()
        welcomeWindow?.makeKeyAndOrderFront(nil)
        if hosted { host(m.step) }
    }

    // MARK: - The companion hosts the setup

    /// What the companion says as each step of the setup comes up.
    private func line(for step: WelcomeStep) -> String {
        let keys = settings.shortcut.title
        switch step {
        case .hello: return "Hi! I'm your companion. I'll show you around. It takes about two minutes."
        case .permissions: return "First, macOS has to let me see and click. I'll help you find the switches."
        case .ai: return "Next, my brain. If you use Claude Code, signing in is all it takes."
        case .sayHi: return "Now say hi! Hold \(keys) and talk to me, or tap it and type."
        case .practice: return "Let's practise on some made-up things. Nothing of yours gets touched."
        case .prototyper: return "Optional: connect Prototyper, and I can make boards, documents and small apps you keep and share."
        case .ready: return "That's it! Press \(keys) in any app whenever you need me."
        }
    }

    /// Says the step out loud and flies to the setup's main button for a moment, then goes back to the pointer.
    private func host(_ step: WelcomeStep) {
        let text = line(for: step)
        companion.say(text)
        if settings.narrate { Narrator.shared.say(text) }
        guard let frame = welcomeWindow?.frame, let screen = NSScreen.screens.first else { return }
        // The main button sits at the bottom right; global coordinates have their origin at the top left.
        let button = CGPoint(x: frame.maxX - 70, y: screen.frame.height - (frame.minY + 34))
        hostFlight?.cancel()
        hostFlight = Task { @MainActor [weak self] in
            await self?.companion.fly(to: button)
            try? await Task.sleep(for: .seconds(4))
            guard !Task.isCancelled else { return }
            await self?.companion.fly(to: nil)
        }
    }
    private var hostFlight: Task<Void, Never>?

    /// The practice room: its own app inside ours (Contents/Helpers), or the debug build's binary.
    private func openPractice() {
        // It may be used without asking: everything in it is made up.
        var a = settings.approvals
        a.allowAlways(Self.practiceID)
        settings.approvals = a
        tools.reloadApprovals(a)
        let args = ["--shortcut", settings.shortcut.title, "--pick", settings.pickModifier == .off ? "off" : settings.pickModifier.title]
        let bundled = Bundle.main.bundleURL.appendingPathComponent("Contents/Helpers/Prototyper Practice.app")
        if FileManager.default.fileExists(atPath: bundled.path) {
            let config = NSWorkspace.OpenConfiguration()
            config.arguments = args
            config.createsNewApplicationInstance = false
            NSWorkspace.shared.openApplication(at: bundled, configuration: config) { _, error in
                if let error { Task { @MainActor in self.companion.say("Couldn't open the practice room: \(error.localizedDescription)") } }
            }
        } else if let dir = Brand.sourceTree?.appendingPathComponent(".build/debug/Practice"),
                  FileManager.default.isExecutableFile(atPath: dir.path) {
            let p = Process(); p.executableURL = dir; p.arguments = args; try? p.run()
        } else {
            companion.say("The practice room isn't in this build.")
            return
        }
        welcomeWindow?.orderOut(nil)
        companion.say("Pick one on the left, or hold \(settings.shortcut.title) and say it yourself.")
    }
    static let practiceID = "co.prototyper.desktop.practice"

    /// A menu-bar app shows no menus, but ⌘V, ⌘C and ⌘A in its windows come from an Edit menu.
    private func buildEditMenu() {
        let edit = NSMenu(title: "Edit")
        edit.addItem(withTitle: "Undo", action: Selector(("undo:")), keyEquivalent: "z")
        edit.addItem(withTitle: "Cut", action: #selector(NSText.cut(_:)), keyEquivalent: "x")
        edit.addItem(withTitle: "Copy", action: #selector(NSText.copy(_:)), keyEquivalent: "c")
        edit.addItem(withTitle: "Paste", action: #selector(NSText.paste(_:)), keyEquivalent: "v")
        edit.addItem(withTitle: "Select All", action: #selector(NSText.selectAll(_:)), keyEquivalent: "a")
        let window = NSMenu(title: "Window")
        window.addItem(withTitle: "Close", action: #selector(NSWindow.performClose(_:)), keyEquivalent: "w")
        let main = NSMenu()
        for m in [NSMenu(title: Brand.name), edit, window] {
            let item = NSMenuItem()
            item.submenu = m
            main.addItem(item)
        }
        NSApp.mainMenu = main
    }

    @objc private func showSettings() {
        if settingsWindow == nil {
            let w = NSWindow(contentViewController: NSHostingController(rootView: SettingsView(hub: hub)))
            w.title = "Prototyper Desktop Settings"
            w.styleMask = [.titled, .closable]
            w.isReleasedWhenClosed = false
            settingsWindow = w
        }
        NSApp.activate()
        settingsWindow?.center()
        settingsWindow?.makeKeyAndOrderFront(nil)
    }
}
