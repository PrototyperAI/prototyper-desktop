import AppKit
import CanopyAX
import CanopyAgent
import CanopyCore
import CanopyModels
import ServiceManagement
import SwiftUI

/// Setting up, for someone who just installed the app, hosted by the companion itself (it says each step out
/// loud and flies to what to press): a sound check, the permissions it needs, which AI it uses, a first hello with
/// the shortcut, practice on made-up things in a room of its own, Prototyper (optional), and where to go from here.
/// It opens by itself the first time, remembers where it was (Screen Recording needs a restart half way), and can be
/// opened again from the menu.
enum WelcomeStep: Int, CaseIterable {
    case hello, permissions, ai, sayHi, practice, prototyper, ready
}

@MainActor
final class WelcomeModel: ObservableObject {
    private let defaults: UserDefaults
    private let settings = Settings.shared

    @Published var step: WelcomeStep {
        didSet {
            if !done { defaults.set(step.rawValue, forKey: "welcome.step") }
            if hearing { ears.cancel(); hearing = false }
            refresh()
        }
    }
    @Published var accessibility = false
    @Published var screenRecording = false
    @Published var microphone = false
    /// Screen Recording counts from the next start of the app on.
    @Published var needsRestart = false
    private let startedWithScreen: Bool
    /// When the user was sent to System Settings for each; still off a while later, they get help.
    @Published var sentFor: [String: Date] = [:]
    func stuck(_ what: String) -> Bool { sentFor[what].map { Date().timeIntervalSince($0) > 20 } ?? false }

    // MARK: Hearing each other

    private let ears = Voice()
    @Published var hearing = false
    @Published var heard = ""
    @Published var hearingNote: String?
    @Published var soundOff = false

    func listen() {
        guard !hearing else { stopListening(); return }
        Narrator.shared.stop()   // or it would hear itself
        heard = ""; hearingNote = nil
        ears.localeID = settings.voiceLanguage
        ears.onPartial = { [weak self] in self?.heard = $0 }
        do { try ears.start(); hearing = true } catch { hearingNote = String(describing: error); return }
        // Never leave the microphone open.
        Task { try? await Task.sleep(for: .seconds(12)); if hearing { stopListening() } }
    }

    func stopListening() {
        guard hearing else { return }
        hearing = false
        Task {
            heard = await ears.stop()
            if heard.isEmpty { hearingNote = "I didn't hear anything. Check which microphone is chosen in System Settings, under Sound." }
            else { answer("Got it, I can hear you. Can you hear me too?") }
        }
    }

    func answer(_ line: String) {
        soundOff = SoundOutput.silent
        Narrator.shared.say(line)
    }

    @Published var source: ModelSource = .claude { didSet { if source != oldValue { key = ""; check = .idle; models = [] } } }
    @Published var key = ""
    enum Check: Equatable { case idle, checking, ok, failed(String) }
    @Published var check: Check = .idle
    @Published var models: [String] = []
    let claudeCodeInstalled: Bool

    var onRestart: (() -> Void)?
    var onAsk: ((String) -> Void)?
    var onFinish: (() -> Void)?
    /// A new step came up: the companion says it and shows where to press.
    var onStep: ((WelcomeStep) -> Void)?
    var onPractice: (() -> Void)?
    /// Bring this app forward, then ask this in it.
    var onTryIn: ((RunningApp, String) -> Void)?

    // MARK: Saying hi

    /// What the user said or typed the first time they used the shortcut.
    @Published var greeting: String?
    /// The shortcut is held or the ask field is open right now.
    @Published var shortcutActive = false

    func greeted(_ text: String) {
        let said = text.trimmingCharacters(in: .whitespacesAndNewlines)
        greeting = said.isEmpty ? "…" : said
        let name = Self.name(in: said)
        answer("\(name.map { "Nice to meet you, \($0)!" } ?? "Hi! Nice to meet you.") That's all it takes: hold the keys and talk, or tap them and type. Let's practise.")
    }

    /// "I'm Sam", "my name is Sam", "it's Sam here": the name, if there is one.
    static func name(in text: String) -> String? {
        let pattern = #"\b(?:I[’']?m|I am|[Mm]y name is|[Mm]y name[’']s|[Tt]his is|[Ii]t[’']?s|[Cc]all me)\s+(\p{Lu}[\p{L}’'-]+)"#
        guard let r = try? NSRegularExpression(pattern: pattern),
              let m = r.firstMatch(in: text, range: NSRange(text.startIndex..., in: text)),
              let range = Range(m.range(at: 1), in: text) else { return nil }
        let word = String(text[range])
        return ["Here", "Fine", "Good", "Ready", "Okay", "Ok", "Me", "I"].contains(word) ? nil : word
    }

    // MARK: Practice

    /// Came back from the practice room.
    @Published var practiced = false

    // MARK: Where to go from here

    /// Up to three things to ask in apps that are open now, matched to what each app is for.
    var suggestions: [(app: RunningApp, ask: String)] {
        // What an app is for first; a tour of some other app only to fill up.
        let all = Apps.running().filter { !$0.name.contains("Practice") }.compactMap { app in Self.suggestion(for: app).map { (app: app, ask: $0) } }
        let specific = all.filter { !$0.ask.hasPrefix("Show me around") }
        return Array((specific + all.filter { $0.ask.hasPrefix("Show me around") }).prefix(3))
    }

    static func suggestion(for app: RunningApp) -> String? {
        let id = (app.bundleID ?? "").lowercased(), name = app.name
        func any(_ keys: String...) -> Bool { keys.contains { id.contains($0) } }
        if any("safari", "chrome", "firefox", "arc", "edgemac", "brave", "orion", "zen") { return "Explain this page to me" }
        if any("com.apple.mail") { return "Which of these emails need an answer?" }
        if any("com.apple.notes") { return "Make a weekend packing list in Notes" }
        if any("pages", "word", "textedit", "preview", "acrobat", "pdf") { return "Put this in plain words" }
        if any("numbers", "excel") { return "Explain this spreadsheet to me" }
        if any("keynote", "powerpoint") { return "How can I make this slide clearer?" }
        if any("xcode", "vscode", "cursor", "zed", "jetbrains") { return "Explain this code to me" }
        if any("figma", "sketch") { return "What could be better in this design?" }
        if any("finder", "terminal", "iterm", "warp", "ghostty", "systempreferences", "keychain", "1password", "passwords",
               "anthropic", "openai", "chatgpt", "prototyper") { return nil }
        return "Show me around \(name)"
    }

    init(defaults: UserDefaults = .standard, claudeCode: Bool) {
        self.defaults = defaults
        claudeCodeInstalled = claudeCode
        startedWithScreen = Permissions.screenRecording()
        step = WelcomeStep(rawValue: defaults.integer(forKey: "welcome.step")) ?? .hello
        source = ModelSource(spec: Settings.shared.modelSpec) ?? .claude
        let s = Settings.shared
        let ownKey = defaults.object(forKey: "engine") != nil && !(s.engine == .claudeCode && s.claudeCodeUsesLogin)
        way = ownKey ? .other : .claudeCode
        refresh()
    }

    /// Sets the step without saying it again (back from the practice room, or after a restart).
    func go(to s: WelcomeStep) { step = s }

    var done: Bool {
        get { defaults.bool(forKey: "welcome.done") }
        set { defaults.set(newValue, forKey: "welcome.done") }
    }

    /// True for a new user, or one who stopped half way. Someone who already used the app
    /// (it has an engine, a model or app approvals saved) is never sent through it.
    static func isNeeded(_ d: UserDefaults = .standard) -> Bool {
        if d.bool(forKey: "welcome.done") { return false }
        if d.object(forKey: "welcome.step") != nil { return true }
        return ["engine", "model", "approvals"].allSatisfy { d.object(forKey: $0) == nil }
    }

    func refresh() {
        let ax = Permissions.accessibility(), screen = Permissions.screenRecording()
        let mic = Voice.microphoneOK && Voice.speechOK
        if !sentFor.isEmpty { objectWillChange.send() }   // the help appears after a while
        if soundOff, !SoundOutput.silent { soundOff = false }
        if ax != accessibility { accessibility = ax }
        if screen != screenRecording { screenRecording = screen }
        if mic != microphone { microphone = mic }
        if step == .ai && way == .claudeCode && signIn != .signedIn { checkSignIn() }   // installed or signed in meanwhile
        if (screen && !startedWithScreen) != needsRestart { needsRestart = screen && !startedWithScreen }
        // Sent to System Settings for one that's still off: the guide waits beside it.
        var waiting: String?
        if step == .permissions && !done {
            if !ax && sentFor["ax"] != nil { waiting = "Accessibility" }
            else if !screen && sentFor["screen"] != nil { waiting = "Screen Recording" }
        }
        PermissionGuide.shared.update(waitingFor: waiting)
    }

    // MARK: The AI

    /// Claude Code with its own sign-in (the first choice), or a key or local model of the user's.
    enum Way { case claudeCode, other }
    @Published var way: Way { didSet { refresh() } }
    /// nil while looking.
    @Published var signIn: ClaudeSignIn?
    @Published var signingIn = false
    private var looking = false
    private var login: Process?

    func checkSignIn() {
        guard !looking else { return }
        looking = true
        Task {
            let found = await ClaudeSignIn.check()
            looking = false
            if found != signIn { signIn = found }
            if found == .signedIn, signingIn { signingIn = false; login = nil; NSApp.activate() }
        }
    }

    func beginSignIn() {
        if login?.isRunning == true { login?.terminate() }
        login = ClaudeSignIn.begin()
        signingIn = true
    }

    /// A key for the chosen service is already in the keychain.
    var keySaved: Bool { source.keyName.map { !(KeyStore.lookup($0) ?? "").isEmpty } ?? false }

    var aiReady: Bool {
        if way == .claudeCode { return signIn == .signedIn }
        return check == .ok || (keySaved && ModelSource(spec: settings.modelSpec) == source)
    }

    /// Make the choice on the AI page the one the app uses.
    private func useChoice() {
        settings.claudeCodeUsesLogin = way == .claudeCode
        if way == .claudeCode {
            settings.engine = .claudeCode
            if ModelSource(spec: settings.modelSpec) != .claude { settings.modelSpec = ModelSpec.defaultSpec }
        } else {
            // With a Claude key, Claude Code still adds work with files and commands where it is installed.
            settings.engine = source == .claude && claudeCodeInstalled ? .claudeCode : .builtin
        }
    }

    func checkAI() {
        let typed = key.trimmingCharacters(in: .whitespacesAndNewlines)
        guard check != .checking, source.isLocal || !typed.isEmpty else { return }
        check = .checking
        let source = source
        Task {
            do {
                let found = try await ModelCheck.models(source, key: typed)
                guard self.source == source else { return }
                if let name = source.keyName { KeyStore.set(name, typed) }
                key = ""
                models = source == .claude ? [] : found
                if source == .claude {
                    if ModelSource(spec: settings.modelSpec) != .claude { settings.modelSpec = ModelSpec.defaultSpec }
                } else if ModelSource(spec: settings.modelSpec) != source || !found.contains(model) {
                    model = found[0]
                }
                check = .ok
            } catch {
                guard self.source == source else { return }
                check = .failed(String(describing: error))
            }
        }
    }

    /// The model's own name, without its vendor.
    var model: String {
        get { settings.modelSpec.split(separator: ":", maxSplits: 1).last.map(String.init) ?? "" }
        set { settings.modelSpec = "\(source.vendor):\(newValue)"; objectWillChange.send() }
    }

    // MARK: Prototyper (optional)

    /// The app's connections; nil when the pages are only drawn as pictures.
    var hub: ConnectionHub?
    static let prototyper = ConnectionsSection.suggestions[0]
    private var prototyper: Connection? { settings.connections.first { $0.url == Self.prototyper.url } }
    /// Counts the attempts, so one that was given up on can't change the page later.
    private var attempt = 0
    /// This page added the connection, so it also takes it away when the sign-in is given up on.
    private var added = false
    @Published var connecting = false
    @Published var connectProblem: String?

    var prototyperReady: Bool { prototyper.map { $0.enabled && hub?.isSignedIn($0.name) == true } ?? false }

    func connectPrototyper() {
        guard let hub else { return }
        attempt += 1
        let mine = attempt
        if prototyper == nil { added = true; settings.connections.append(Self.prototyper) }
        guard let name = prototyper?.name else { return }
        connecting = true
        connectProblem = nil
        Task {
            var problem: String?
            do { try await hub.signIn(name) } catch { problem = String(describing: error) }
            if problem == nil {
                if let i = settings.connections.firstIndex(where: { $0.name == name }) { settings.connections[i].enabled = true }
                NSApp.activate()
            } else if mine != attempt || hub.isSignedIn(name) {
                return
            } else if added {
                added = false
                settings.connections.removeAll { $0.name == name && $0.url == Self.prototyper.url }
            }
            connecting = false
            connectProblem = problem
        }
    }

    // MARK: Moving on

    /// Why the current step can't be left yet, or nil.
    var blocked: String? {
        switch step {
        case .permissions where !accessibility: "Turn on Accessibility to go on."
        case .permissions where needsRestart: "Restart to go on."
        case .ai where !aiReady: way == .claudeCode ? "Sign in to Claude Code to go on." : source.isLocal ? "Connect to \(source.title) to go on." : "Add a key to go on."
        default: nil
        }
    }

    func next() {
        guard blocked == nil else { return }
        if step == .ai { useChoice() }
        if let s = WelcomeStep(rawValue: step.rawValue + 1) { step = s; onStep?(s) } else { finish() }
    }
    func back() { if let s = WelcomeStep(rawValue: step.rawValue - 1) { step = s } }
    func finish() { done = true; PermissionGuide.shared.hide(); onFinish?() }

    // MARK: Where the app is

    /// Opened from the disk image or a quarantined copy: macOS would forget its permissions.
    static func inTemporaryPlace(_ path: String = Bundle.main.bundlePath) -> Bool {
        path.hasPrefix("/Volumes/") || path.contains("/AppTranslocation/")
    }
}

// MARK: - The window

struct WelcomeView: View {
    @ObservedObject var model: WelcomeModel
    @ObservedObject var settings = Settings.shared
    @ObservedObject var voice = VoiceDownload.shared
    var temporaryPlace = WelcomeModel.inTemporaryPlace()
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    static let size = CGSize(width: 560, height: 660)

    var body: some View {
        VStack(spacing: 0) {
            BotView(config: settings.look, state: model.step == .ready ? .working : .idle, size: 76)
                .padding(.top, model.step == .ready ? 18 : 34)
                .accessibilityHidden(true)
            VStack(spacing: 6) {
                Text(title).font(.system(size: 24, weight: .semibold)).accessibilityAddTraits(.isHeader)
                Text(subtitle).font(.system(size: 13.5)).foregroundStyle(.secondary)
                    .multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true)
            }
            .padding(.horizontal, 56).padding(.top, 2)
            VStack(spacing: 10) { content }
                .padding(.horizontal, 40).padding(.top, 22)
                .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
            footer
        }
        .frame(width: Self.size.width, height: Self.size.height)
        .animation(reduceMotion ? nil : .easeOut(duration: 0.2), value: model.step)
        .onReceive(Timer.publish(every: 1, on: .main, in: .common).autoconnect()) { _ in model.refresh() }
    }

    private var title: String {
        switch model.step {
        case .hello: "Meet your companion"
        case .permissions: "Let it see and click"
        case .ai: "Choose its brain"
        case .sayHi: "Say hi"
        case .practice: "Practice"
        case .prototyper: "Keep what it makes"
        case .ready: "You're ready"
        }
    }
    private var subtitle: String {
        switch model.step {
        case .hello: "Tell it what you want done. It works in your own apps, right where you can see it."
        case .permissions: "macOS asks you to allow this. You can turn it off again at any time in System Settings."
        case .ai: "Your requests, and what it sees in the apps it works in, go to the AI you pick here."
        case .sayHi: "This is how you ask for anything: hold \(settings.shortcut.title) and talk, or tap it and type."
        case .practice: "Try it on three made-up things: a flyer, a form and a diagram. Nothing of yours is touched."
        case .prototyper: "Optional. What it draws on your screen is for the moment. With Prototyper, it makes things you keep, edit and share."
        case .ready: "Press \(settings.shortcut.title) in any app and ask.\(settings.voiceEnabled ? " Or hold it and talk." : "")"
        }
    }

    @ViewBuilder private var content: some View {
        switch model.step {
        case .hello: hello
        case .permissions: permissions
        case .ai: ai
        case .sayHi: sayHi
        case .practice: practice
        case .prototyper: prototyper
        case .ready: ready
        }
    }

    // MARK: Steps

    @ViewBuilder private var hello: some View {
        if temporaryPlace {
            Card(symbol: "arrow.down.app", tint: .orange, title: "Move it to Applications first",
                 text: "Quit, drag \(Brand.name) into your Applications folder, and open it from there. Otherwise macOS forgets the permissions you give it.") {
                Button("Quit") { NSApp.terminate(nil) }
            }
        } else {
        Card(symbol: "cursorarrow.rays", title: "It does things for you", text: "It clicks and types in your apps, and flies to each control it uses, so you can follow along.")
        Card(symbol: "scribble.variable", title: "It shows you how", text: "It points at what's on your screen, draws diagrams and explains them out loud.")
        Card(symbol: "hand.raised", title: "You stay in charge", text: "It asks before it uses a new app, and before it sends, deletes or buys. Press Esc twice to stop it.")
        Card(symbol: model.soundOff ? "speaker.slash" : "speaker.wave.2", tint: model.soundOff ? .orange : .accentColor, title: "Turn your sound on",
             text: model.soundOff ? "Your Mac's sound is off. Turn it up and play it again." : "It talks while it shows you things. Can you hear it?") {
            Button("Play") { model.answer("Hi! I'm your companion. I'll show you around. It takes about two minutes.") }
        }
        }
    }

    @ViewBuilder private var permissions: some View {
        Card(symbol: "accessibility", title: "Accessibility", text: "To read what's in a window, and to click and type.", ok: model.accessibility) {
            Button("Turn On") { model.sentFor["ax"] = Date(); _ = Permissions.accessibility(prompt: true); Permissions.openAccessibilitySettings() }
        }
        Card(symbol: "rectangle.dashed.badge.record", title: "Screen Recording",
             text: model.needsRestart ? "It's on. \(Brand.name) has to restart once to use it." : "To see pictures of the windows it works in. It takes them only during a request.",
             ok: model.screenRecording && !model.needsRestart) {
            if model.needsRestart { Button("Restart") { model.onRestart?() }.buttonStyle(.borderedProminent) }
            else {
                Button("Turn On") {
                    model.sentFor["screen"] = Date()
                    Task { await Permissions.registerScreenRecording(); Permissions.openScreenRecordingSettings() }
                }
            }
        }
        Card(symbol: "mic", title: "Microphone and speech", text: "Optional. To hear you while you hold \(settings.shortcut.title). Your Mac turns it into text itself.", ok: model.microphone) {
            Button("Turn On") {
                Task {
                    if await Voice.requestPermissions() != nil {
                        NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone")!)
                    }
                    model.refresh()
                }
            }
        }
        if !model.accessibility && model.stuck("ax") {
            help("Is it already on in System Settings? Select \(Brand.name) in that list, remove it with the − button, and choose Turn On again.", button: nil)
        } else if !model.screenRecording && model.stuck("screen") {
            help("Is it already on in System Settings? Then restart \(Brand.name). Still not working? Remove it from that list with the − button and choose Turn On again.", button: "Restart")
        } else if model.accessibility && !model.screenRecording {
            Text("You can go on without Screen Recording, but it will miss things that are only visible as a picture.")
                .font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center)
        }
    }

    private func help(_ text: String, button: String?) -> some View {
        HStack(spacing: 10) {
            Image(systemName: "lightbulb").foregroundStyle(.orange).accessibilityHidden(true)
            Text(text).font(.caption).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            if let button { Button(button) { model.onRestart?() }.controlSize(.small) }
        }
        .padding(.horizontal, 6).padding(.top, 2)
    }

    @ViewBuilder private var ai: some View {
        Picker("AI", selection: $model.way) {
            Text("Claude Code").tag(WelcomeModel.Way.claudeCode)
            Text("API key or local model").tag(WelcomeModel.Way.other)
        }
        .pickerStyle(.segmented).labelsHidden()
        .disabled(model.check == .checking)
        if model.way == .claudeCode { claudeCode } else { other }
    }

    @ViewBuilder private var claudeCode: some View {
        Card(symbol: "asterisk", mark: Self.claudeMark, tint: Self.claudeOrange, title: "Claude Code", text: signInText, ok: model.signIn == .signedIn) {
            switch model.signIn {
            case nil: ProgressView().controlSize(.small)
            case .missing: Link("How to Install", destination: URL(string: "https://docs.claude.com/claude-code")!)
            case .signedOut: Button(model.signingIn ? "Open Again" : "Sign In") { model.beginSignIn() }.buttonStyle(.borderedProminent)
            case .unclear: Button("Check Again") { model.checkSignIn() }
            case .signedIn: EmptyView()
            }
        }
        Text(signInHint).font(.caption).foregroundStyle(.secondary)
            .multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true).textSelection(.enabled)
    }
    /// Claude's own icon when the Claude app is on this Mac (taken from the app, not shipped with ours);
    /// otherwise an asterisk in Claude's orange.
    static let claudeMark: NSImage? = {
        let ids = ["com.anthropic.claudefordesktop", "com.anthropic.claude"]
        guard let url = ids.lazy.compactMap({ NSWorkspace.shared.urlForApplication(withBundleIdentifier: $0) }).first else { return nil }
        return NSWorkspace.shared.icon(forFile: url.path)
    }()
    static let claudeOrange = Color(red: 0.85, green: 0.47, blue: 0.34)

    private var signInText: String {
        switch model.signIn {
        case nil: "Looking for it on this Mac…"
        case .missing: "It isn't on this Mac yet. Install it, then come back here: this page notices by itself."
        case .signedOut: model.signingIn ? "Finish signing in in your browser." : "It's on this Mac, but not signed in."
        case .unclear: "Couldn't tell if it's signed in. Update Claude Code and check again."
        case .signedIn: "Signed in and ready. There's nothing else to set up."
        }
    }
    private var signInHint: String {
        if model.signIn == .signedOut && model.signingIn { return "Nothing opened? Run “claude auth login” in Terminal." }
        return "Recommended. \(Brand.name) runs the Claude Code on your Mac with the account it's signed in to. Your sign-in stays with Claude Code."
    }

    private var other: some View {
        VStack(alignment: .leading, spacing: 12) {
            Picker("Use", selection: $model.source) {
                ForEach(ModelSource.allCases, id: \.self) { Text($0.title).tag($0) }
            }
            .fixedSize()
            .disabled(model.check == .checking)
            Text(about).font(.system(size: 13)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            HStack {
                if !model.source.isLocal {
                    SecureField(model.keySaved ? "A key is saved. Paste another to replace it" : "Paste your \(model.source.title) API key", text: $model.key)
                        .textFieldStyle(.roundedBorder)
                        .onSubmit { model.checkAI() }
                }
                Button(model.source.isLocal ? "Connect" : "Check Key") { model.checkAI() }
                    .disabled(model.check == .checking || (!model.source.isLocal && model.key.isEmpty))
                if model.check == .checking { ProgressView().controlSize(.small) }
            }
            switch model.check {
            case .ok: Label(model.source.isLocal ? "Connected." : "The key works. It's saved in your keychain.", systemImage: "checkmark.circle.fill").foregroundStyle(.green)
            case .failed(let why): Label(why, systemImage: "exclamationmark.triangle.fill").foregroundStyle(.orange).fixedSize(horizontal: false, vertical: true)
            default: EmptyView()
            }
            if !model.models.isEmpty {
                Picker("Model", selection: Binding(get: { model.model }, set: { model.model = $0 })) {
                    ForEach(model.models, id: \.self) { Text($0).tag($0) }
                }
            }
            if let page = model.source.keyPage { Link("Get a \(model.source.title) key…", destination: page).font(.system(size: 12.5)) }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(16)
        .background(.quaternary.opacity(0.5), in: .rect(cornerRadius: 12))
    }

    private var about: String {
        switch model.source {
        case .claude:
            "What \(Brand.name) was made and tested with. Anthropic bills you for what you use."
                + (model.claudeCodeInstalled ? " Claude Code is on this Mac, so it can work with files too." : "")
        case .openai: "OpenAI bills you for what you use. Pick a recent model that can see pictures."
        case .openrouter: "One key for many models. OpenRouter bills you for what you use."
        case .ollama, .lmstudio: "Runs on this Mac: free, and nothing leaves it. Use a model that can see pictures and use tools. Expect it to be slower and make more mistakes."
        }
    }

    /// The natural voice, offered at the end: by then it has talked to you a few times in the Mac's own voice.
    @ViewBuilder private var naturalVoice: some View {
        if voice.state != .ready && settings.narrate {
            Card(symbol: "waveform", title: "A more natural voice", text: narratorText, ok: false) {
                switch voice.state {
                case .missing, .failed: Button("Download") { voice.start() }
                case .downloading: Button("Cancel") { voice.cancel() }
                case .checking: ProgressView().controlSize(.small)
                case .ready: EmptyView()
                }
            }
            if case .downloading(let share) = voice.state {
                ProgressView(value: share) { Text("\(Int(share * 100))% of \(VoiceDownload.sizeText)").font(.caption).monospacedDigit().foregroundStyle(.secondary) }
                    .padding(.horizontal, 4)
            }
        }
    }

    @ViewBuilder private var sayHi: some View {
        Keycaps(keys: settings.shortcut.keys, lit: model.shortcutActive)
            .padding(.vertical, 8)
        if let said = model.greeting {
            Card(symbol: "bubble.left.and.text.bubble.right", title: "It heard you", text: "“\(said)”", ok: true) { EmptyView() }
        } else {
            Card(symbol: "hand.wave", title: "Hold \(settings.shortcut.title), say hi, let go",
                 text: "Tell it your name if you like. Rather not talk? Tap \(settings.shortcut.title) and type.")
        }
        if !model.microphone && settings.voiceEnabled {
            Card(symbol: "mic", title: "To talk, turn on the microphone", text: "Your Mac turns what you say into text itself.") {
                Button("Turn On") {
                    Task {
                        if await Voice.requestPermissions() != nil {
                            NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone")!)
                        }
                        model.refresh()
                    }
                }
            }
        }
    }

    @ViewBuilder private var practice: some View {
        Card(symbol: "pencil.and.scribble", title: "Mark up a flyer", text: "It points at each mistake and explains it.")
        Card(symbol: "list.bullet.rectangle", title: "Fill in a form", text: "It types and clicks for you. Click or type in the app to take over.")
        Card(symbol: "point.3.connected.trianglepath.dotted", title: "Explain a diagram", text: "It draws on it and talks you through it.")
        Card(symbol: "cursorarrow.click.2", title: settings.pickModifier == .off ? "Point at something" : "\(settings.pickModifier.title) to point at something",
             text: "Mark one thing or several, in any app, then ask about them.")
        Button(model.practiced ? "Open the Practice Room Again" : "Open the Practice Room") { model.onPractice?() }
            .buttonStyle(.borderedProminent).controlSize(.large).padding(.top, 6)
    }

    private var hearingText: String {
        if model.hearing { return model.heard.isEmpty ? "Listening… say anything." : "“\(model.heard)”" }
        if let note = model.hearingNote { return note }
        return model.heard.isEmpty ? "Say something and see it appear here." : "It heard “\(model.heard)”"
    }
    private var narratorText: String {
        if case .failed(let why) = voice.state { return why }
        if voice.state == .ready { return "Installed. It speaks on your Mac, without the internet." }
        return "An English voice that runs on your Mac. One download of \(VoiceDownload.sizeText) from Hugging Face."
    }

    @ViewBuilder private var prototyper: some View {
        Card(symbol: "rectangle.on.rectangle.angled", mark: AppDelegate.prototyperMark, tint: .primary, title: "Connect Prototyper", text: prototyperText, ok: model.prototyperReady) {
            Button(model.connecting ? "Open Again" : "Connect") { model.connectPrototyper() }.buttonStyle(.borderedProminent)
        }
        Card(symbol: "rectangle.3.group", title: "Boards", text: "Explainers, diagrams, slides and screen designs, from what you're looking at.")
        Card(symbol: "doc.text", title: "Documents", text: "Specs, plans, notes and one-pagers you can keep writing in.")
        Card(symbol: "macwindow", title: "Apps and pages", text: "Small working apps and web pages: artifacts you can open, try and share.")
        if let why = model.connectProblem {
            Label(why, systemImage: "exclamationmark.triangle.fill").font(.caption).foregroundStyle(.orange).fixedSize(horizontal: false, vertical: true)
        }
        Text("It opens on your desktop; ask for the link to share it. Everything else works without Prototyper. What it makes there is sent to Prototyper. Connect or sign out later in Settings.")
            .font(.caption).foregroundStyle(.secondary).multilineTextAlignment(.center).fixedSize(horizontal: false, vertical: true)
    }
    private var prototyperText: String {
        if model.prototyperReady { return "Connected. Your sign-in is kept in your keychain." }
        return model.connecting ? "Finish signing in in your browser." : "Sign in with your Prototyper account in your browser."
    }

    @ViewBuilder private var ready: some View {
        naturalVoice
        let open = model.suggestions
        VStack(spacing: 8) {
            if open.isEmpty {
                ForEach(Self.examples, id: \.ask) { e in
                    Card(symbol: e.symbol, title: e.ask, text: e.text) { Button("Try") { model.onAsk?(e.ask) } }
                }
            } else {
                ForEach(open, id: \.app.pid) { s in
                    Card(symbol: "app", mark: NSRunningApplication(processIdentifier: s.app.pid)?.icon, tint: .primary,
                         title: s.ask, text: "In \(s.app.name), which is open now.") { Button("Try") { model.onTryIn?(s.app, s.ask) } }
                }
            }
        }
        VStack(alignment: .leading, spacing: 8) {
            Picker("Shortcut", selection: $settings.shortcut) {
                ForEach(AskShortcut.allCases, id: \.self) { Text($0.title).tag($0) }
            }
            if settings.shortcut.taken {
                Label("macOS uses \(settings.shortcut.title) to switch keyboard language, so pick another one here.", systemImage: "exclamationmark.triangle.fill")
                    .font(.caption).foregroundStyle(.orange).fixedSize(horizontal: false, vertical: true)
            }
            LoginItemToggle()
        }
        .padding(.top, 8).padding(.horizontal, 4)
    }

    /// When no app it knows is open: mostly about what is on the person's own screen.
    static let examples: [(symbol: String, ask: String, text: String)] = [
        ("text.magnifyingglass", "Explain this page to me", "Open an article or document first."),
        ("text.bubble", "Put this in plain words", "For something that's hard to read."),
        ("arrow.turn.down.right", "Show me around this app", "It points out what everything is for."),
        ("note.text", "Make a weekend packing list in Notes", "It does the work, you watch."),
    ]

    private var nextTitle: String {
        switch model.step {
        case .hello: "Get Started"
        case .sayHi where model.greeting == nil: "Skip"
        case .practice where !model.practiced: "Skip"
        case .prototyper where !model.prototyperReady: "Skip"
        case .ready: "Done"
        default: "Continue"
        }
    }

    private var footer: some View {
        HStack {
            Button("Back") { model.back() }.opacity(model.step == .hello ? 0 : 1).disabled(model.step == .hello)
            Spacer()
            HStack(spacing: 7) {
                ForEach(WelcomeStep.allCases, id: \.self) { s in
                    Circle().fill(s == model.step ? Color.accentColor : Color.secondary.opacity(0.3)).frame(width: 7, height: 7)
                }
            }
            .accessibilityElement()
            .accessibilityLabel("Step \(model.step.rawValue + 1) of \(WelcomeStep.allCases.count)")
            Spacer()
            Button(nextTitle) { model.next() }
                .keyboardShortcut(.defaultAction)
                .disabled(model.blocked != nil || (model.step == .hello && temporaryPlace))
                .help(model.blocked ?? "")
        }
        .controlSize(.large)
        .padding(.horizontal, 24).padding(.vertical, 18)
    }
}

/// The shortcut as keys on a keyboard, lit while it is held.
private struct Keycaps: View {
    var keys: [String]
    var lit: Bool
    var body: some View {
        HStack(spacing: 10) {
            ForEach(Array(keys.enumerated()), id: \.offset) { _, k in
                Text(k).font(.system(size: 22, weight: .medium, design: .rounded))
                    .frame(minWidth: 58, minHeight: 54).padding(.horizontal, 8)
                    .background(lit ? Color.accentColor.opacity(0.25) : Color.secondary.opacity(0.1), in: .rect(cornerRadius: 10))
                    .overlay(RoundedRectangle(cornerRadius: 10).stroke(lit ? Color.accentColor : Color.secondary.opacity(0.35), lineWidth: 1.5))
                    .shadow(color: .black.opacity(lit ? 0 : 0.12), radius: 0, y: lit ? 0 : 2)
                    .offset(y: lit ? 2 : 0)
            }
        }
        .animation(.easeOut(duration: 0.12), value: lit)
        .accessibilityElement().accessibilityLabel(keys.joined(separator: " ")).accessibilityValue(lit ? "held" : "")
    }
}

/// One line of the setup: what it is, why, and its button or a tick.
private struct Card<Action: View>: View {
    var symbol: String
    /// A logo in place of the symbol.
    var mark: NSImage?
    var tint: Color = .accentColor
    var title: String
    var text: String
    var ok = false
    @ViewBuilder var action: Action

    var body: some View {
        HStack(spacing: 14) {
            Group {
                if let mark { Image(nsImage: mark).resizable().scaledToFit().frame(width: 22, height: 20) }
                else { Image(systemName: symbol).font(.system(size: 19)) }
            }
            .foregroundStyle(tint).frame(width: 28).accessibilityHidden(true)
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: 14, weight: .medium))
                Text(text).font(.system(size: 12.5)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 8)
            if ok { Image(systemName: "checkmark.circle.fill").font(.system(size: 18)).foregroundStyle(.green).accessibilityLabel("On") }
            else { action }
        }
        .padding(.horizontal, 16).padding(.vertical, 13)
        .background(.quaternary.opacity(0.5), in: .rect(cornerRadius: 12))
        .accessibilityElement(children: .contain)
    }
}
extension Card where Action == EmptyView {
    init(symbol: String, title: String, text: String) { self.init(symbol: symbol, title: title, text: text, action: { EmptyView() }) }
}

/// Starts the app when you log in; macOS keeps the setting itself.
struct LoginItemToggle: View {
    @State private var on = SMAppService.mainApp.status == .enabled
    var body: some View {
        Toggle("Open \(Brand.name) when I log in", isOn: Binding(get: { on }, set: { want in
            if want { try? SMAppService.mainApp.register() } else { try? SMAppService.mainApp.unregister() }
            on = SMAppService.mainApp.status == .enabled
        }))
    }
}
