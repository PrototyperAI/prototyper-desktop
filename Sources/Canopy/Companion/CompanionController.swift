import AppKit
import CanopyAgent
import CanopyCore
import SwiftUI

/// Transparent, always-on-top panel for the companion. Click-through while it only
/// trails the pointer; it takes clicks and keys while it asks something. It is kept
/// out of screenshots so the model never sees it.
final class CompanionPanel: NSPanel {
    var acceptsInput = false {
        didSet { ignoresMouseEvents = !(acceptsInput || hoverClickable) }
    }
    /// The pointer is over the pill's buttons (Stop, Cancel, Now): take clicks there only.
    var hoverClickable = false {
        didSet { if hoverClickable != oldValue { ignoresMouseEvents = !(acceptsInput || hoverClickable) } }
    }

    init() {
        super.init(contentRect: NSRect(origin: .zero, size: CompanionLayout.panelSize),
                   styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false
        ignoresMouseEvents = true
        isFloatingPanel = true
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        animationBehavior = .none
        // Above everything else Canopy shows (drawings, outlines, picks): the bot is always on top.
        level = NSWindow.Level(rawValue: NSWindow.Level.statusBar.rawValue + 2)
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle, .transient]
        sharingType = OverlaySharing.type   // the AI's pictures are of one window, so never include it
        setAccessibilityElement(false)
    }

    override var canBecomeKey: Bool { acceptsInput }
    override var canBecomeMain: Bool { false }
}

/// Moves and drives the companion. Idle, it trails the pointer (calm); working, it
/// flies to the element it is about to act on (lively) and stays there; asking, it
/// holds still so its buttons can be clicked.
@MainActor
final class CompanionController: CompanionDriver {
    let model = CompanionModel()
    private let panel = CompanionPanel()
    private var timer: Timer?
    private var motion = FollowMotion(style: .calm)
    private var lastTick = CACurrentMediaTime()
    private var started = false

    /// Where to be, in global top-left coordinates; nil follows the pointer.
    private var flightTarget: CGPoint?
    /// Where the panel was pinned while interactive.
    private var pinned: CGPoint?
    /// The app that was in front when the panel took the keyboard.
    private var previousApp: NSRunningApplication?
    var followStyle: FollowStyle = .calm

    private var lastMouse = CGPoint.zero
    private var stillSince = CACurrentMediaTime()
    private var answer: CheckedContinuation<Int?, Never>?
    private var askToken: UUID?
    static let answerTimeout: TimeInterval = 90

    var onSubmit: ((String) -> Void)?
    var onCancelAsk: (() -> Void)?
    var onStop: (() -> Void)?
    private let ink = InkOverlay()
    private let stage = DrawingStage()
    let sticky = StickyPlan()
    let picking = Picking()
    private var shake = Shake()
    /// A shake of the pointer: `.first` clears, `.more` (shaking on) stops a running task.
    var onShake: ((Shake.Event) -> Void)?
    private var countdownDone: CheckedContinuation<Bool, Never>?

    init() {
        let view = CompanionView(
            model: model,
            onSubmit: { [weak self] in self?.onSubmit?($0) },
            onCancelAsk: { [weak self] in self?.onCancelAsk?() },
            onAnswer: { [weak self] in self?.answered($0) },
            onDismissResult: { [weak self] in self?.dismissResult() },
            onStop: { [weak self] in self?.onStop?() },
            onCountdown: { [weak self] go in self?.resolveCountdown(go) },
            onCountdownHover: { [weak self] inside in self?.hoverCountdown(inside) }
        )
        let host = NSHostingView(rootView: view)
        host.wantsLayer = true
        host.layer?.backgroundColor = .clear
        panel.contentView = host
    }

    func start() {
        guard timer == nil else { return }
        picking.isOwnUI = { [weak self] p in self?.isOwnUI(p) ?? false }
        picking.onChange = { [weak self] picks in
            guard let self else { return }
            self.model.pickCount = picks.count
            if case .listening = self.model.phase {
                self.model.bubble = picks.isEmpty ? nil : "\(picks.count) picked · click again to let go"
            }
        }
        run(at: 120)
        NotificationCenter.default.addObserver(forName: NSApplication.didChangeScreenParametersNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { self?.panel.orderFrontRegardless() }
        }
        NSWorkspace.shared.notificationCenter.addObserver(forName: NSWorkspace.activeSpaceDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { self?.panel.orderFrontRegardless() }
        }
    }

    private var rate = 0.0

    /// Ticks `rate` times a second from now on.
    private func run(at rate: Double) {
        guard rate != self.rate else { return }
        self.rate = rate
        timer?.invalidate()
        let t = Timer(timeInterval: 1 / rate, repeats: true) { [weak self] _ in
            MainActor.assumeIsolated { self?.tick() }
        }
        t.tolerance = rate < 60 ? 0.2 / rate : 0   // lets the Mac group wake-ups while nothing moves
        RunLoop.main.add(t, forMode: .common)
        timer = t
    }

    // MARK: - Asking (opened by the hotkey)

    func beginAsking() {
        picking.begin()
        model.result = nil
        model.draft = ""
        model.question = nil
        model.phase = .asking
        setInteractive(true)
    }

    // MARK: - Listening (⌃Space held)

    func beginListening() {
        picking.begin()
        model.result = nil
        model.question = nil
        model.bubble = nil
        model.glyph = .mic
        model.phase = .listening("")
    }

    func heard(_ words: String) {
        if case .listening = model.phase { model.phase = .listening(words) }
    }

    func endListening() {
        picking.end()
        if case .listening = model.phase { model.phase = .idle; model.glyph = nil; model.bubble = nil }
    }

    func endAsking() {
        picking.end()
        if case .asking = model.phase { model.phase = .idle }
        setInteractive(false)
    }

    /// `takeKeys`: also take the keyboard (the ask field, questions). A result card
    /// only needs the mouse, so the app you were in keeps focus.
    private func setInteractive(_ on: Bool, takeKeys: Bool = true) {
        if on {
            pinned = currentAnchor()
            panel.acceptsInput = true
            if takeKeys {
                // Like Spotlight: the panel takes the keyboard without making Canopy the
                // active app, so the app you were in stays in front and keeps its menus,
                // shortcuts and focus.
                let front = NSWorkspace.shared.frontmostApplication
                if front?.processIdentifier != ProcessInfo.processInfo.processIdentifier { previousApp = front }
                panel.makeKeyAndOrderFront(nil)
            }
        } else {
            pinned = nil
            panel.acceptsInput = false
            if panel.isKeyWindow { panel.resignKey() }
            // Hand the keyboard back to the app you were in.
            if NSApp.isActive, let app = previousApp, !app.isTerminated { app.activate() }
            previousApp = nil
        }
    }

    // MARK: - CompanionDriver

    func setPhase(_ phase: CompanionPhase, glyph: ToolGlyph?) {
        // Between steps (thinking) it stays where the last action was.
        model.phase = phase
        model.glyph = glyph
    }

    func fly(to point: CGPoint?) async {
        guard let point else {
            flightTarget = nil
            return
        }
        flightTarget = point
        motion.style = .lively
        let deadline = CACurrentMediaTime() + 1.2
        while CACurrentMediaTime() < deadline {
            let target = panelOrigin(forAnchor: point)
            if motion.distance(toX: target.x, y: target.y) < 3 && motion.speed < 60 { break }
            try? await Task.sleep(nanoseconds: 16_000_000)
        }
    }

    func say(_ text: String) {
        model.flash(text)
    }

    /// Hold the bot still with the whole answer next to it until it is closed.
    func showPlan(_ plan: TaskPlan?) {
        sticky.show(plan)
        model.plan = plan
    }

    func showResult(_ text: String) {
        model.bubble = nil
        model.result = text
        setInteractive(true, takeKeys: false)
    }

    func dismissResult() {
        guard model.result != nil else { return }
        model.result = nil
        setInteractive(false)
        if !model.phase.isAway { model.phase = .idle; model.glyph = nil }
    }

    func ask(_ question: String, options: [String]) async -> Int? {
        resolve(nil)  // only one question at a time
        model.question = question
        model.options = options
        askedAt = CACurrentMediaTime()
        ink.spotlight(true)
        setInteractive(true)
        NSSound(named: "Tink")?.play()
        // Nobody answering must not hang the task (or an MCP caller) forever.
        let token = UUID()
        askToken = token
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: UInt64(Self.answerTimeout * 1_000_000_000))
            guard let self, self.askToken == token, self.answer != nil else { return }
            self.resolve(nil)
            self.say("No answer, so I skipped that step.")
        }
        return await withCheckedContinuation { continuation in
            answer = continuation
        }
    }

    private var askedAt = 0.0
    /// A question takes the keyboard as it appears, so a Return meant for the app could say yes to it:
    /// a yes counts only once the question has been there long enough to see. A no always counts.
    static let tooSoonToAgree = 0.8
    private func answered(_ choice: Int?) {
        if let choice, choice < model.options.count - 1, CACurrentMediaTime() - askedAt < Self.tooSoonToAgree { return }
        resolve(choice)
    }

    private func resolve(_ choice: Int?) {
        guard let c = answer else { return }
        answer = nil
        ink.spotlight(false)
        model.question = nil
        model.options = []
        setInteractive(false)
        c.resume(returning: choice)
    }

    // MARK: - Countdown, highlight, ripple

    func countdown(_ summary: String, seconds: Double) async -> Bool {
        resolveCountdown(false)  // one at a time
        model.countdown = .init(summary: summary, total: seconds, start: CACurrentMediaTime())
        model.phase = .waiting(summary)
        NSSound(named: "Pop")?.play()
        NSAccessibility.post(element: NSApp as Any, notification: .announcementRequested,
                             userInfo: [.announcement: "Prototyper Desktop: \(summary) in \(Int(seconds)) seconds", .priority: NSAccessibilityPriorityLevel.high.rawValue])
        return await withCheckedContinuation { countdownDone = $0 }
    }

    func resolveCountdown(_ go: Bool) {
        guard let c = countdownDone else { return }
        countdownDone = nil
        model.countdown = nil
        panel.hoverClickable = false
        c.resume(returning: go)
    }

    private func hoverCountdown(_ inside: Bool) {
        guard var c = model.countdown else { return }
        let t = CACurrentMediaTime()
        if inside, c.hoverStart == nil { c.hoverStart = t }
        if !inside, let h = c.hoverStart { c.pausedFor += t - h; c.hoverStart = nil }
        model.countdown = c
    }

    func highlight(_ rect: CGRect?) {
        ink.highlight(rect, color: Color(hex: BotPaint.of(model.look.tone).base))
    }

    /// Something was drawn during this request.
    var drew = false

    func draw(code: String, on snapshot: AppSnapshot) async -> String? {
        drew = true
        return await stage.draw(code: code, on: snapshot)
    }

    func draftDrawing(code: String, on snapshot: AppSnapshot) async { await stage.draft(code: code, on: snapshot) }
    func dropDraft() { stage.dropDraft() }
    func clearDrawing() { stage.clear() }

    /// A point (global, top-left) on Canopy's own controls: the companion's pill, field or card,
    /// or the sticky note. Clicks there aren't picks.
    private func isOwnUI(_ p: CGPoint) -> Bool {
        let appKit = CGPoint(x: p.x, y: Self.primaryHeight - p.y)
        if let s = sticky.frame, s.contains(appKit) { return true }
        let f = panel.frame
        let local = CGPoint(x: appKit.x - f.minX, y: f.maxY - appKit.y)
        return model.contentFrame.insetBy(dx: -6, dy: -6).contains(local)
    }

    /// Shaken: put away what's on screen (picks, drawing, answer card, bubble).
    func shakeClear() {
        picking.clear()
        stage.clear()
        model.bubble = nil
        dismissResult()
    }

    func ripple(at point: CGPoint) {
        ink.ripple(at: point, color: Color(hex: BotPaint.of(model.look.tone).base))
    }

    /// The task finished or was stopped: show how, then go back to the pointer.
    func finish(_ phase: CompanionPhase, linger: TimeInterval = 3.5) {
        resolve(nil)
        resolveCountdown(false)
        ink.highlight(nil, color: .clear)
        switch phase {
        case .idle: model.glyph = nil
        case .failed: model.glyph = .alert
        default: model.glyph = .check
        }
        model.phase = phase
        Task { @MainActor in
            try? await Task.sleep(nanoseconds: UInt64(linger * 1_000_000_000))
            if self.model.phase == phase {
                self.model.phase = .idle
                self.model.glyph = nil
                self.flightTarget = nil
            }
        }
    }

    /// Stop everything at once (kill switch).
    func abort() {
        resolve(nil)
        resolveCountdown(false)
        ink.highlight(nil, color: .clear)
        flightTarget = nil
        setInteractive(false)
    }

    // MARK: - Motion

    // MARK: Stepping aside

    private var asideCheckedAt = 0.0
    private var aside = false

    /// Idle, it fades out while macOS hides the pointer (you're typing, or a video plays) and while a full-screen
    /// app is in front, and fades back in with the pointer. Working, asking or talking, it always shows.
    private func stepAside(now: Double, dt: Double) {
        if now - asideCheckedAt > 0.25 {
            asideCheckedAt = now
            var idle = false
            if case .idle = model.phase { idle = model.bubble == nil }
            let want = Settings.shared.stepsAside && idle && pinned == nil && flightTarget == nil
                && (Self.pointerHidden() || Self.fullScreenInFront())
            if want != aside { aside = want; run(at: 60) }
        }
        let goal: CGFloat = aside ? 0 : 1
        let alpha = panel.alphaValue
        guard abs(alpha - goal) > 0.004 else { if alpha != goal { panel.alphaValue = goal }; return }
        // A fade, never a pop: about a third of a second either way.
        panel.alphaValue = alpha + (goal - alpha) * CGFloat(min(1, dt * 9))
        run(at: 60)
    }

    /// macOS hides the pointer while you type and while a video plays. CGCursorIsVisible still answers that,
    /// but Swift no longer lets it be called by name, so it is looked up once.
    private static let cursorIsVisible: (@convention(c) () -> Int32)? = {
        guard let f = dlsym(UnsafeMutableRawPointer(bitPattern: -2), "CGCursorIsVisible") else { return nil }
        return unsafeBitCast(f, to: (@convention(c) () -> Int32).self)
    }()
    private static func pointerHidden() -> Bool { cursorIsVisible.map { $0() == 0 } ?? false }

    /// The front app shows a window that covers its whole screen (full screen, or a video or slideshow filling it).
    private static func fullScreenInFront() -> Bool {
        guard let front = NSWorkspace.shared.frontmostApplication, front.processIdentifier != getpid(),
              let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]]
        else { return false }
        let screens = NSScreen.screens.map { s -> CGRect in
            let primary = NSScreen.screens.first?.frame.height ?? s.frame.height
            return CGRect(x: s.frame.minX, y: primary - s.frame.maxY, width: s.frame.width, height: s.frame.height)
        }
        for w in list {
            guard (w[kCGWindowOwnerPID as String] as? Int32) == front.processIdentifier,
                  (w[kCGWindowLayer as String] as? Int) == 0,
                  let b = w[kCGWindowBounds as String] as? [String: CGFloat],
                  let x = b["X"], let y = b["Y"], let width = b["Width"], let height = b["Height"] else { continue }
            let r = CGRect(x: x, y: y, width: width, height: height)
            if screens.contains(where: { abs($0.minX - r.minX) < 1 && abs($0.minY - r.minY) < 1 && abs($0.width - r.width) < 1 && abs($0.height - r.height) < 1 }) { return true }
        }
        return false
    }

    /// The point (global, top-left origin) the bot's centre should be at now.
    private func currentAnchor() -> CGPoint {
        if let p = pinned { return p }
        if let f = flightTarget { return f }
        let mouse = Self.topLeft(NSEvent.mouseLocation)
        return CGPoint(x: mouse.x + 22, y: mouse.y + 24)
    }

    private func tick() {
        let now = CACurrentMediaTime()
        let dt = min(now - lastTick, 0.05)
        lastTick = now

        // Doze after the pointer has been still for a while; wake on the first move.
        let mouse = NSEvent.mouseLocation
        let shook = shake.feed(x: mouse.x, y: mouse.y, at: now)
        if shook != .none { onShake?(shook) }
        if hypot(mouse.x - lastMouse.x, mouse.y - lastMouse.y) > 1 {
            lastMouse = mouse
            stillSince = now
            if model.dozing { model.dozing = false }
            run(at: 120)
        } else if !model.dozing, case .idle = model.phase, now - stillSince > 25 {
            model.dozing = true
        }

        if flightTarget == nil && pinned == nil { motion.style = followStyle }
        let target = panelOrigin(forAnchor: currentAnchor())
        if !started {
            motion.jump(toX: target.x, y: target.y)
            started = true
            panel.setFrameOrigin(Self.appKitOrigin(target))
            panel.orderFrontRegardless()
            return
        }
        if !panel.isVisible { panel.orderFrontRegardless() }
        stepAside(now: now, dt: dt)
        motion.step(towardX: target.x, y: target.y, dt: dt)
        model.flight.set(motion.vx, motion.vy)
        let origin = Self.appKitOrigin(CGPoint(x: motion.x, y: motion.y))
        if abs(origin.x - panel.frame.origin.x) > 0.05 || abs(origin.y - panel.frame.origin.y) > 0.05 {
            panel.setFrameOrigin(origin)
        }
        // Full speed while it or the pointer moves; otherwise only often enough to notice that they do.
        let arrived = motion.speed < 1 && motion.distance(toX: target.x, y: target.y) < 0.3
        run(at: !arrived || now - stillSince < 0.5 ? 120 : model.dozing ? 12 : 30)
        // Clicks go through the panel except over the pill's buttons.
        let tl = Self.topLeft(mouse)
        let local = CGPoint(x: tl.x - motion.x, y: tl.y - motion.y)
        panel.hoverClickable = model.controlsClickable && model.controlsFrame.insetBy(dx: -4, dy: -4).contains(local)
        // The undo window runs out: go ahead.
        if let c = model.countdown, c.remaining(at: now) <= 0 { resolveCountdown(true) }
    }

    /// Panel top-left (global, top-left origin) that puts the bot's centre on `anchor`,
    /// nudged so the bot and everything beside it stay on the anchor's screen.
    private func panelOrigin(forAnchor anchor: CGPoint) -> CGPoint {
        guard let screen = Self.screen(containingTopLeft: anchor) else {
            let a = CompanionLayout.anchor(model.side)
            return CGPoint(x: anchor.x - a.x, y: anchor.y - a.y)
        }
        let f = Self.topLeftFrame(screen.visibleFrame)
        // While it holds still for a click (asking, a question, an answer) the side stays put,
        // so nothing jumps away from under the pointer.
        if pinned == nil { chooseSide(anchor: anchor, screen: f) }
        let a = CompanionLayout.anchor(model.side)
        var x = anchor.x - a.x
        var y = anchor.y - a.y
        // Then keep the bot and everything beside it wholly on screen, so buttons can be clicked.
        let bot = CGRect(x: a.x - 18, y: a.y - 18, width: 36, height: 36)
        let box = model.contentFrame.isEmpty ? bot : bot.union(model.contentFrame)
        let m: CGFloat = 8
        if x + box.maxX > f.maxX - m { x = f.maxX - m - box.maxX }
        if x + box.minX < f.minX + m { x = f.minX + m - box.minX }
        if y + box.maxY > f.maxY - m { y = f.maxY - m - box.maxY }
        if y + box.minY < f.minY + m { y = f.minY + m - box.minY }
        return CGPoint(x: x, y: y)
    }

    /// Put the pill and cards on the side of the bot with room for them: left near the right edge,
    /// above near the bottom. A margin keeps it from flipping back and forth along a border.
    private func chooseSide(anchor: CGPoint, screen f: CGRect) {
        let size = model.contentFrame.isEmpty ? CGSize(width: 300, height: 140) : model.contentFrame.size
        let needX = size.width + 40
        let needY = size.height + 24
        var side = model.side
        let right = f.maxX - anchor.x, below = f.maxY - anchor.y
        if !side.left && right < needX { side.left = true }
        else if side.left && right > needX + 80 { side.left = false }
        if !side.above && below < needY { side.above = true }
        else if side.above && below > needY + 80 { side.above = false }
        if side != model.side { model.side = side }
    }

    // MARK: - Coordinates (AppKit is bottom-left; accessibility and events are top-left)

    private static var primaryHeight: CGFloat { NSScreen.screens.first?.frame.maxY ?? 0 }

    static func topLeft(_ p: CGPoint) -> CGPoint { CGPoint(x: p.x, y: primaryHeight - p.y) }

    static func topLeftFrame(_ r: CGRect) -> CGRect {
        CGRect(x: r.minX, y: primaryHeight - r.maxY, width: r.width, height: r.height)
    }

    /// AppKit frame origin (bottom-left of the panel) for a top-left panel position.
    static func appKitOrigin(_ topLeft: CGPoint) -> CGPoint {
        CGPoint(x: topLeft.x, y: primaryHeight - topLeft.y - CompanionLayout.panelSize.height)
    }

    static func screen(containingTopLeft p: CGPoint) -> NSScreen? {
        NSScreen.screens.first { topLeftFrame($0.frame).contains(p) } ?? NSScreen.main
    }
}
