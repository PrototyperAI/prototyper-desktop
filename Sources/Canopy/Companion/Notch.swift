import AppKit
import CanopyCore
import SwiftUI

/// Canopy's home at the top of the screen: a black island that grows out of the notch.
/// Idle it is the notch itself (click it to ask). While a task runs it widens, with the bot on
/// the left and the progress on the right; hovering opens the steps and Stop. When the task is
/// done it drops down with the answer and the files it made. On a screen without a notch the
/// same island sits at the top centre, shown only while it has something to say.
@MainActor
final class NotchIsland {
    let state = NotchState()
    private let panel = NotchPanel()
    private weak var companion: CompanionModel?
    private var timer: Timer?
    private var collapseTask: Task<Void, Never>?

    var onSubmit: ((String) -> Void)?
    var onStop: (() -> Void)?

    init(companion: CompanionModel) {
        self.companion = companion
        let view = NotchView(state: state, companion: companion,
                             onSubmit: { [weak self] text in self?.submit(text) },
                             onStop: { [weak self] in self?.onStop?() },
                             onClose: { [weak self] in self?.close() },
                             onOpenAsk: { [weak self] in self?.openAsk() })
        let host = NSHostingView(rootView: view)
        host.wantsLayer = true
        host.layer?.backgroundColor = .clear
        panel.contentView = host
    }

    private(set) var enabled = false

    func setEnabled(_ on: Bool) {
        enabled = on
        if on { start() } else { close(); panel.orderOut(nil) }
    }

    private func start() {
        place()
        panel.orderFrontRegardless()
        guard timer == nil else { return }
        let t = Timer(timeInterval: 1.0 / 15.0, repeats: true) { [weak self] _ in
            MainActor.assumeIsolated { self?.tick() }
        }
        t.tolerance = 0.015
        RunLoop.main.add(t, forMode: .common)
        timer = t
        NotificationCenter.default.addObserver(forName: NSApplication.didChangeScreenParametersNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { self?.place() }
        }
        NSWorkspace.shared.notificationCenter.addObserver(forName: NSWorkspace.activeSpaceDidChangeNotification, object: nil, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { if self?.enabled == true { self?.panel.orderFrontRegardless() } }
        }
    }

    /// A task ended: open with the answer for a while, then fold back to the notch.
    func showResult(_ text: String, files: [URL], failed: Bool, next: [String] = []) {
        state.result = NotchState.Result(text: text, files: files, failed: failed, next: next)
        state.expanded = true
        collapseTask?.cancel()
        collapseTask = Task { @MainActor in
            // Long enough to read: a short line goes quickly, a long answer or files stay a while.
            let seconds = files.isEmpty ? min(20, (next.isEmpty ? 4 : 12) + Double(text.count) * 0.05) : 25
            try? await Task.sleep(nanoseconds: UInt64(seconds * 1_000_000_000))
            guard !Task.isCancelled, !self.state.hovering else { return }
            self.state.expanded = false
        }
    }

    func clearResult() {
        state.result = nil
        if !state.asking { state.expanded = false }
    }

    func openAsk() {
        collapseTask?.cancel()
        state.result = nil
        state.draft = ""
        state.asking = true
        state.expanded = true
        panel.takesKeys = true
        NSApp.activate()  // the text field needs the keyboard
        panel.makeKeyAndOrderFront(nil)
    }

    private func submit(_ text: String) {
        let t = text.trimmingCharacters(in: .whitespacesAndNewlines)
        close()
        if !t.isEmpty { onSubmit?(t) }
    }

    private func close() {
        state.asking = false
        state.expanded = false
        state.result = nil
        panel.takesKeys = false
        if panel.isKeyWindow { panel.resignKey() }
    }

    /// Size and place the panel over the notch (or the top centre of the main screen).
    private func place() {
        let screen = NSScreen.screens.first { $0.safeAreaInsets.top > 0 } ?? NSScreen.main ?? NSScreen.screens[0]
        let f = screen.frame
        if screen.safeAreaInsets.top > 0, let left = screen.auxiliaryTopLeftArea, let right = screen.auxiliaryTopRightArea {
            state.notch = CGSize(width: f.width - left.width - right.width, height: screen.safeAreaInsets.top)
            state.hasNotch = true
        } else {
            state.notch = CGSize(width: 190, height: max(24, f.maxY - screen.visibleFrame.maxY))
            state.hasNotch = false
        }
        let size = NotchLayout.panelSize
        panel.setFrame(NSRect(x: f.midX - size.width / 2, y: f.maxY - size.height, width: size.width, height: size.height), display: true)
    }

    /// Hover and click routing: the panel takes the mouse only over the island.
    private func tick() {
        guard enabled, let screenFrame = panel.screen?.frame ?? NSScreen.main?.frame else { return }
        let mouse = NSEvent.mouseLocation
        let p = panel.frame
        // The island's frame in panel coordinates (top-left origin), from the view.
        let island = state.islandFrame
        let local = CGPoint(x: mouse.x - p.minX, y: p.maxY - mouse.y)
        let over = island.insetBy(dx: -4, dy: -4).contains(local) && screenFrame.contains(mouse)
        if over != state.hovering {
            state.hovering = over
            if over, state.isBusy(companion) || state.result != nil { collapseTask?.cancel(); state.expanded = true }
            if !over, !state.asking, state.result == nil { state.expanded = false }
            if !over, state.result != nil {
                collapseTask?.cancel()
                collapseTask = Task { @MainActor in
                    try? await Task.sleep(nanoseconds: 2_500_000_000)
                    guard !Task.isCancelled, !self.state.hovering else { return }
                    self.state.expanded = false
                }
            }
        }
        let through = !(over || state.asking)
        if panel.ignoresMouseEvents != through { panel.ignoresMouseEvents = through }
    }
}

enum NotchLayout {
    static let panelSize = CGSize(width: 640, height: 460)
    static let wing: CGFloat = 78
    static let openWidth: CGFloat = 470
}

@MainActor
final class NotchState: ObservableObject {
    struct Result: Equatable { var text: String; var files: [URL]; var failed: Bool; var next: [String] = [] }

    @Published var notch = CGSize(width: 190, height: 32)
    @Published var hasNotch = true
    @Published var expanded = false
    @Published var hovering = false
    @Published var asking = false
    @Published var draft = ""
    @Published var result: Result?
    /// Set by the view: where the island is now, in panel coordinates (top-left origin).
    var islandFrame: CGRect = .zero

    func isBusy(_ companion: CompanionModel?) -> Bool { companion?.phase.isBusy ?? false }
}

final class NotchPanel: NSPanel {
    var takesKeys = false

    init() {
        super.init(contentRect: NSRect(origin: .zero, size: NotchLayout.panelSize),
                   styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false
        ignoresMouseEvents = true
        isFloatingPanel = true
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        animationBehavior = .none
        // Over the menu bar, under the bot (which is always on top).
        level = NSWindow.Level(rawValue: NSWindow.Level.statusBar.rawValue + 1)
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
        sharingType = OverlaySharing.type   // the AI's pictures are of one window, so never include it
    }

    override var canBecomeKey: Bool { takesKeys }
    override var canBecomeMain: Bool { false }
}

struct NotchView: View {
    @ObservedObject var state: NotchState
    @ObservedObject var companion: CompanionModel
    var onSubmit: (String) -> Void
    var onStop: () -> Void
    var onClose: () -> Void
    var onOpenAsk: () -> Void

    @FocusState private var fieldFocused: Bool

    private var busy: Bool { companion.phase.isBusy }
    /// Something to show beside the notch: a task running, or an answer waiting.
    private var wide: Bool { busy || state.result != nil || state.asking }
    private var open: Bool { state.expanded && wide }
    private var visible: Bool { state.hasNotch || wide }
    /// While a task runs and the island isn't open: a line or two under the notch.
    private var peeking: Bool { busy && !open && state.result == nil && !state.asking && (companion.phase.caption != nil || companion.bubble != nil) }

    private var width: CGFloat {
        if open { return max(NotchLayout.openWidth, state.notch.width + 2 * NotchLayout.wing) }
        if peeking { return max(380, state.notch.width + 2 * NotchLayout.wing) }
        return wide ? state.notch.width + 2 * NotchLayout.wing : state.notch.width
    }

    var body: some View {
        VStack(spacing: 0) {
            island
                .frame(width: width)
                .background(GeometryReader { g in
                    Color.clear.onChange(of: g.frame(in: .named("notchPanel")), initial: true) { _, f in state.islandFrame = f }
                })
                .opacity(visible ? 1 : 0)
            Spacer(minLength: 0)
        }
        .frame(width: NotchLayout.panelSize.width, height: NotchLayout.panelSize.height, alignment: .top)
        .coordinateSpace(name: "notchPanel")
        .animation(.spring(response: 0.42, dampingFraction: 0.8), value: open)
        .animation(.spring(response: 0.42, dampingFraction: 0.8), value: wide)
        .animation(.easeInOut(duration: 0.2), value: state.result)
        .animation(.easeInOut(duration: 0.2), value: peeking)
        .environment(\.colorScheme, .dark)
    }

    private var island: some View {
        VStack(alignment: .leading, spacing: 0) {
            topRow.frame(height: state.notch.height)
            if peeking {
                // Working: what it's doing and the last thing it said, always in view.
                peek
                    .padding(.horizontal, 16)
                    .padding(.top, 2)
                    .padding(.bottom, 10)
                    .transition(.opacity.combined(with: .move(edge: .top)))
            }
            if open {
                Group {
                    if state.asking { askField }
                    else if let r = state.result { resultView(r) }
                    else { progress }
                }
                .padding(.horizontal, 18)
                .padding(.top, 6)
                .padding(.bottom, 16)
                .transition(.opacity.combined(with: .move(edge: .top)))
            }
        }
        .background(
            UnevenRoundedRectangle(bottomLeadingRadius: open ? 24 : 12, bottomTrailingRadius: open ? 24 : 12, style: .continuous)
                .fill(.black)
        )
        // Small outward curves where the island meets the top edge, like the notch's own.
        .overlay(alignment: .topLeading) { Ear(flip: false).fill(.black).frame(width: 8, height: 8).offset(x: -8) }
        .overlay(alignment: .topTrailing) { Ear(flip: true).fill(.black).frame(width: 8, height: 8).offset(x: 8) }
        .shadow(color: .black.opacity(open ? 0.35 : 0), radius: 18, y: 8)
        .contentShape(Rectangle())
        .onTapGesture { if !wide { onOpenAsk() } }
    }

    // MARK: Pieces

    /// The strip level with the notch: the bot on the left wing, progress on the right.
    private var topRow: some View {
        HStack(spacing: 0) {
            if wide {
                BotView(config: companion.look, state: companion.botState, size: 18)
                    .frame(width: 26, height: 22)
                    .padding(.leading, 14)
                Spacer(minLength: 0)
                rightWing.padding(.trailing, 16)
            }
        }
        .frame(maxWidth: .infinity)
    }

    @ViewBuilder private var rightWing: some View {
        if let r = state.result {
            Image(systemName: r.failed ? "exclamationmark.circle.fill" : "checkmark.circle.fill")
                .foregroundStyle(r.failed ? Color.orange : Color.green)
                .font(.system(size: 14, weight: .semibold))
        } else if busy, let plan = companion.plan, !plan.steps.isEmpty {
            Text("\(min(plan.done.count + 1, plan.steps.count))/\(plan.steps.count)")
                .font(.system(size: 12, weight: .semibold, design: .rounded).monospacedDigit())
                .foregroundStyle(.white.opacity(0.85))
        } else if busy {
            Pulse()
        } else if state.asking {
            Image(systemName: "sparkle").font(.system(size: 12, weight: .semibold)).foregroundStyle(.white.opacity(0.7))
        }
    }

    private var askField: some View {
        HStack(spacing: 10) {
            TextField("Ask \(Brand.short)…", text: $state.draft, axis: .vertical)
                .textFieldStyle(.plain)
                .font(.system(size: 14))
                .foregroundStyle(.white)
                .lineLimit(1...4)
                .focused($fieldFocused)
                .onSubmit { onSubmit(state.draft) }
                .onExitCommand { onClose() }
            Button { onSubmit(state.draft) } label: {
                Image(systemName: "arrow.up.circle.fill").font(.system(size: 20))
                    .foregroundStyle(state.draft.isEmpty ? .white.opacity(0.25) : .white)
            }
            .buttonStyle(.plain)
            .disabled(state.draft.isEmpty)
        }
        .padding(.horizontal, 12).padding(.vertical, 9)
        .background(RoundedRectangle(cornerRadius: 14, style: .continuous).fill(.white.opacity(0.1)))
        .onAppear { DispatchQueue.main.async { fieldFocused = true } }
    }

    private var peek: some View {
        VStack(alignment: .leading, spacing: 3) {
            if let caption = companion.phase.caption {
                HStack(spacing: 6) {
                    if let g = companion.glyph { Image(systemName: g.symbol).font(.system(size: 10, weight: .semibold)).opacity(0.7) }
                    Text(caption).font(.system(size: 12, weight: .medium)).lineLimit(1).truncationMode(.tail)
                }
                .foregroundStyle(.white)
            }
            if let b = companion.bubble {
                Text((try? AttributedString(markdown: b, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace))) ?? AttributedString(b))
                    .font(.system(size: 11.5)).foregroundStyle(.white.opacity(0.7)).lineLimit(2)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private var progress: some View {
        VStack(alignment: .leading, spacing: 10) {
            if let caption = companion.phase.caption {
                Text(caption).font(.system(size: 13, weight: .medium)).foregroundStyle(.white).lineLimit(2)
            }
            if let b = companion.bubble {
                Text((try? AttributedString(markdown: b, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace))) ?? AttributedString(b))
                    .font(.system(size: 12)).foregroundStyle(.white.opacity(0.75)).lineLimit(6)
            }
            if let plan = companion.plan, !plan.steps.isEmpty {
                VStack(alignment: .leading, spacing: 5) {
                    ForEach(Array(plan.steps.enumerated()), id: \.offset) { i, step in
                        HStack(alignment: .firstTextBaseline, spacing: 8) {
                            Image(systemName: plan.done.contains(i) ? "checkmark.circle.fill" : (plan.current == i ? "circle.dotted" : "circle"))
                                .font(.system(size: 11))
                                .foregroundStyle(plan.done.contains(i) ? Color.green : .white.opacity(plan.current == i ? 0.9 : 0.4))
                            Text(step).font(.system(size: 12))
                                .foregroundStyle(.white.opacity(plan.done.contains(i) ? 0.5 : (plan.current == i ? 1 : 0.7)))
                                .strikethrough(plan.done.contains(i), color: .white.opacity(0.4))
                        }
                    }
                }
            }
            if companion.canStop {
                Button(action: onStop) {
                    Label("Stop", systemImage: "stop.fill").font(.system(size: 11, weight: .semibold))
                        .padding(.horizontal, 10).padding(.vertical, 5)
                        .background(Capsule().fill(.white.opacity(0.12)))
                }
                .buttonStyle(.plain).foregroundStyle(.white)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    private func resultView(_ r: NotchState.Result) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            let text = MarkdownText(source: r.text, size: 13)
                .foregroundStyle(.white)
                .textSelection(.enabled)
                .frame(maxWidth: .infinity, alignment: .leading)
            // Short answers as they are; a long one scrolls.
            ViewThatFits(in: .vertical) {
                text.fixedSize(horizontal: false, vertical: true)
                ScrollView { text }.frame(height: 220)
            }
            .frame(maxHeight: 220, alignment: .top)
            .fixedSize(horizontal: false, vertical: true)
            if !r.files.isEmpty { FileList(files: r.files) }
            if !r.next.isEmpty { NextStepButtons(steps: r.next, onPick: onSubmit).foregroundStyle(.white) }
            HStack {
                Spacer()
                Button("Done", action: onClose).buttonStyle(.plain)
                    .font(.system(size: 11, weight: .semibold)).foregroundStyle(.white.opacity(0.75))
            }
        }
    }
}

/// The small concave curve that joins the island to the top edge.
private struct Ear: Shape {
    var flip: Bool
    func path(in r: CGRect) -> Path {
        var p = Path()
        if flip {
            p.move(to: CGPoint(x: r.minX, y: r.minY))
            p.addLine(to: CGPoint(x: r.maxX, y: r.minY))
            p.addQuadCurve(to: CGPoint(x: r.minX, y: r.maxY), control: CGPoint(x: r.minX, y: r.minY))
        } else {
            p.move(to: CGPoint(x: r.maxX, y: r.minY))
            p.addLine(to: CGPoint(x: r.minX, y: r.minY))
            p.addQuadCurve(to: CGPoint(x: r.maxX, y: r.maxY), control: CGPoint(x: r.maxX, y: r.minY))
        }
        p.closeSubpath()
        return p
    }
}

/// Three dots breathing in turn: working, no plan yet.
private struct Pulse: View {
    var body: some View {
        TimelineView(.animation) { t in
            HStack(spacing: 3) {
                ForEach(0..<3) { i in
                    let phase = t.date.timeIntervalSinceReferenceDate * 3 - Double(i) * 0.6
                    Circle().fill(.white).frame(width: 4, height: 4).opacity(0.35 + 0.65 * max(0, sin(phase)))
                }
            }
        }
    }
}
