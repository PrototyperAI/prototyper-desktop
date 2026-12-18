import AppKit
import CanopyCore
import SwiftUI

/// The agent's steps on a sticky note in the corner of the screen, ticked off as it works.
/// Kept out of screenshots like the companion, so the model sees only the apps. It can be
/// dragged anywhere; it fades out a little after the task ends.
@MainActor
final class StickyPlan {
    private let model = StickyModel()
    private var panel: StickyPanel?
    private var hideTask: Task<Void, Never>?
    /// Where the user dragged it to, kept for the next task.
    private var userOrigin: NSPoint?

    /// Where the note is on screen (AppKit coordinates), while it shows.
    var frame: NSRect? { panel.flatMap { $0.isVisible ? $0.frame : nil } }

    func show(_ plan: TaskPlan?) {
        hideTask?.cancel()
        guard let plan, !plan.steps.isEmpty else { hide(); return }
        model.plan = plan
        let panel = self.panel ?? makePanel()
        let size = StickyPlanView.size(for: plan)
        if !panel.isVisible {
            panel.setContentSize(size)
            panel.setFrameOrigin(userOrigin.map { clamp($0, size) } ?? defaultOrigin(size))
            panel.alphaValue = 0
            panel.orderFrontRegardless()
            NSAnimationContext.runAnimationGroup { $0.duration = 0.25; panel.animator().alphaValue = 1 }
        } else if panel.frame.size != size {
            // Grow downwards: keep the top edge where it is.
            let top = panel.frame.maxY
            panel.setFrame(NSRect(x: panel.frame.minX, y: top - size.height, width: size.width, height: size.height),
                           display: true, animate: true)
        }
    }

    /// Fade out after `seconds` (the task is over).
    func hide(after seconds: Double = 0) {
        hideTask?.cancel()
        hideTask = Task { @MainActor [weak self] in
            if seconds > 0 { try? await Task.sleep(nanoseconds: UInt64(seconds * 1e9)) }
            guard let self, !Task.isCancelled, let panel = self.panel, panel.isVisible else { return }
            await NSAnimationContext.runAnimationGroup { $0.duration = 0.4; panel.animator().alphaValue = 0 }
            guard !Task.isCancelled else { return }
            panel.orderOut(nil)
            self.model.plan = nil
        }
    }

    private func makePanel() -> StickyPanel {
        let p = StickyPanel()
        p.contentView = NSHostingView(rootView: StickyPlanView(model: model))
        p.onMoved = { [weak self, weak p] in if let p { self?.userOrigin = p.frame.origin } }
        panel = p
        return p
    }

    /// Top right of the screen the pointer is on, under the menu bar.
    private func defaultOrigin(_ size: NSSize) -> NSPoint {
        let mouse = NSEvent.mouseLocation
        let screen = NSScreen.screens.first { $0.frame.contains(mouse) } ?? NSScreen.main
        let v = screen?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        return NSPoint(x: v.maxX - size.width - 28, y: v.maxY - size.height - 28)
    }

    private func clamp(_ p: NSPoint, _ size: NSSize) -> NSPoint {
        guard let v = (NSScreen.screens.first { $0.visibleFrame.contains(p) } ?? NSScreen.main)?.visibleFrame else { return p }
        return NSPoint(x: min(max(p.x, v.minX), v.maxX - size.width), y: min(max(p.y, v.minY), v.maxY - size.height))
    }
}

final class StickyPanel: NSPanel {
    var onMoved: (() -> Void)?

    init() {
        super.init(contentRect: NSRect(x: 0, y: 0, width: 260, height: 200),
                   styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false  // the view draws its own, softer one
        isFloatingPanel = true
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        isMovableByWindowBackground = true
        level = .floating
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .ignoresCycle]
        sharingType = OverlaySharing.type   // the AI's pictures are of one window, so never include it
        setAccessibilityElement(false)
        NotificationCenter.default.addObserver(forName: NSWindow.didMoveNotification, object: self, queue: .main) { [weak self] _ in
            MainActor.assumeIsolated { self?.onMoved?() }
        }
    }

    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }
}

@MainActor
final class StickyModel: ObservableObject {
    @Published var plan: TaskPlan?
}

/// The note: a square of sticky yellow, a handwritten title, and one line per step.
struct StickyPlanView: View {
    @ObservedObject var model: StickyModel
    @Environment(\.colorScheme) private var scheme

    static let width: CGFloat = 264
    static let margin: CGFloat = 18  // room for the shadow and the tilt

    /// Roughly how tall the note is for a plan, so the panel fits it.
    static func size(for plan: TaskPlan) -> NSSize {
        let lines = plan.steps.reduce(0) { $0 + max(1, Int(ceil(Double($1.count) / 30))) }
        return NSSize(width: width + margin * 2, height: CGFloat(64 + lines * 21 + plan.steps.count * 7) + margin * 2)
    }

    var body: some View {
        if let plan = model.plan {
            note(plan)
                .padding(Self.margin)
                .frame(width: Self.width + Self.margin * 2, alignment: .top)
                .frame(maxHeight: .infinity, alignment: .top)
        }
    }

    // Sticky colours from Canopy's palette (yellow: sticky, ink, solid).
    private var paper: Color { scheme == .dark ? Color(hex: 0x4C4224) : Color(hex: 0xFFF1C6) }
    private var ink: Color { scheme == .dark ? Color(hex: 0xFFDF81) : Color(hex: 0x5C4A00) }
    private var accent: Color { scheme == .dark ? Color(hex: 0xFFD32B) : Color(hex: 0xAE8E00) }

    private func note(_ plan: TaskPlan) -> some View {
        VStack(alignment: .leading, spacing: 7) {
            HStack(alignment: .firstTextBaseline) {
                Text(plan.finished ? "All done" : "To do")
                    .font(StickyFont.hand(24))
                Spacer()
                Text("\(plan.done.count)/\(plan.steps.count)")
                    .font(.system(size: 11, weight: .semibold, design: .rounded))
                    .monospacedDigit()
                    .opacity(0.6)
            }
            .padding(.bottom, 2)
            ForEach(Array(plan.steps.enumerated()), id: \.offset) { i, step in
                row(step, done: plan.done.contains(i), current: plan.current == i)
            }
        }
        .foregroundStyle(ink)
        .padding(EdgeInsets(top: 12, leading: 16, bottom: 16, trailing: 16))
        .frame(width: Self.width, alignment: .leading)
        .background {
            RoundedRectangle(cornerRadius: 4, style: .continuous).fill(paper)
                .shadow(color: .black.opacity(0.10), radius: 1, y: 1)
                .shadow(color: .black.opacity(0.16), radius: 12, y: 8)
        }
        .overlay(alignment: .top) {
            // A strip of tape holding it up.
            Rectangle().fill(Color.white.opacity(scheme == .dark ? 0.12 : 0.45))
                .frame(width: 64, height: 16)
                .rotationEffect(.degrees(-3))
                .offset(y: -8)
        }
        .rotationEffect(.degrees(-1.2))
        .animation(.spring(duration: 0.35), value: plan)
    }

    private func row(_ text: String, done: Bool, current: Bool) -> some View {
        HStack(alignment: .firstTextBaseline, spacing: 9) {
            ZStack {
                RoundedRectangle(cornerRadius: 3, style: .continuous)
                    .strokeBorder(ink.opacity(done ? 0 : 0.55), lineWidth: 1.4)
                    .background(RoundedRectangle(cornerRadius: 3, style: .continuous).fill(done ? accent : .clear))
                if done {
                    Image(systemName: "checkmark")
                        .font(.system(size: 9, weight: .heavy))
                        .foregroundStyle(scheme == .dark ? Color(hex: 0x09090B) : .white)
                        .transition(.scale.combined(with: .opacity))
                }
            }
            .frame(width: 14, height: 14)
            .alignmentGuide(.firstTextBaseline) { $0[.bottom] - 2 }
            Text(text)
                .font(.system(size: 13, weight: current ? .semibold : .regular, design: .rounded))
                .strikethrough(done, color: ink.opacity(0.5))
                .opacity(done ? 0.5 : 1)
                .fixedSize(horizontal: false, vertical: true)
            if current { WorkingDot(color: accent) }
        }
    }
}

/// A small pulsing dot after the step being worked on.
private struct WorkingDot: View {
    let color: Color
    @State private var on = false
    var body: some View {
        Circle().fill(color).frame(width: 6, height: 6)
            .opacity(on ? 1 : 0.25)
            .onAppear { withAnimation(.easeInOut(duration: 0.7).repeatForever()) { on = true } }
    }
}

/// Caveat (OFL, shipped with the drawing stage) for the title; the rounded system font if it's missing.
enum StickyFont {
    private static let registered: Bool = {
        guard let url = DrawStage.folder?.appendingPathComponent("fonts/caveat-variable.woff2") else { return false }
        var error: Unmanaged<CFError>?
        return CTFontManagerRegisterFontsForURL(url as CFURL, .process, &error) || NSFont(name: "Caveat", size: 12) != nil
    }()

    static func hand(_ size: CGFloat) -> Font {
        if registered, NSFont(name: "Caveat", size: size) != nil {
            return .custom("Caveat", size: size).weight(.semibold)
        }
        return .system(size: size * 0.72, weight: .semibold, design: .rounded)
    }
}

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255,
                  blue: Double(hex & 0xFF) / 255, opacity: 1)
    }
}
