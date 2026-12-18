import AppKit
import SwiftUI

/// Marks on the screen outside the companion's own panel: an outline around what
/// the agent is about to touch, and a ripple where a click lands.
/// Click-through and kept out of screenshots, like the companion.
@MainActor
final class InkOverlay {
    private let outline = InkPanel()
    private let rippler = InkPanel()
    private let dimmer = InkPanel()
    private var target: CGRect?
    private var rippleToken = 0

    /// `rect` in global top-left coordinates; nil hides the outline.
    func highlight(_ rect: CGRect?, color: Color) {
        target = nil
        dimmer.orderOut(nil)
        guard let rect, rect.width > 0, rect.height > 0 else {
            outline.orderOut(nil)
            return
        }
        let pad: CGFloat = 5
        let r = rect.insetBy(dx: -pad, dy: -pad)
        target = r
        outline.setFrame(Self.appKitFrame(r), display: false)
        outline.contentView = NSHostingView(rootView: OutlineMark(color: color))
        outline.orderFrontRegardless()
    }

    /// While a question about the outlined control is open: the rest of its screen dims, so it's plain
    /// what is about to be touched. Nothing is dimmed when nothing is outlined.
    func spotlight(_ on: Bool) {
        guard on, let target else { dimmer.orderOut(nil); return }
        let spot = Self.appKitFrame(target)
        guard let screen = NSScreen.screens.first(where: { $0.frame.intersects(spot) }) else { return }
        let f = screen.frame
        let hole = CGRect(x: spot.minX - f.minX, y: f.maxY - spot.maxY, width: spot.width, height: spot.height)
        dimmer.level = NSWindow.Level(rawValue: NSWindow.Level.statusBar.rawValue - 1)   // under the outline and the question
        dimmer.setFrame(f, display: false)
        dimmer.contentView = NSHostingView(rootView: SpotlightMark(hole: hole))
        dimmer.orderFrontRegardless()
    }

    func ripple(at point: CGPoint, color: Color) {
        let size: CGFloat = 70
        let r = CGRect(x: point.x - size / 2, y: point.y - size / 2, width: size, height: size)
        rippler.setFrame(Self.appKitFrame(r), display: false)
        rippler.contentView = NSHostingView(rootView: RippleMark(color: color))
        rippler.orderFrontRegardless()
        rippleToken += 1
        let token = rippleToken
        Task { @MainActor [weak self] in
            try? await Task.sleep(nanoseconds: 600_000_000)
            if self?.rippleToken == token { self?.rippler.orderOut(nil) }
        }
    }

    private static func appKitFrame(_ r: CGRect) -> CGRect {
        let h = NSScreen.screens.first?.frame.maxY ?? 0
        return CGRect(x: r.minX, y: h - r.maxY, width: r.width, height: r.height)
    }
}

final class InkPanel: NSPanel {
    init() {
        super.init(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: true)
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false
        ignoresMouseEvents = true
        isFloatingPanel = true
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        animationBehavior = .none
        level = .statusBar
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle, .transient]
        sharingType = OverlaySharing.type   // the AI's pictures are of one window, so never include it
        setAccessibilityElement(false)
    }
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }
}

private struct OutlineMark: View {
    let color: Color
    @State private var shown = false
    var body: some View {
        RoundedRectangle(cornerRadius: 7, style: .continuous)
            .strokeBorder(color, lineWidth: 2.5)
            .background(RoundedRectangle(cornerRadius: 7, style: .continuous).fill(color.opacity(0.08)))
            .opacity(shown ? 1 : 0)
            .scaleEffect(shown ? 1 : 1.08)
            .onAppear { withAnimation(.easeOut(duration: 0.16)) { shown = true } }
    }
}

struct SpotlightMark: View {
    let hole: CGRect
    @State private var shown: Bool
    init(hole: CGRect, shown: Bool = false) { self.hole = hole; _shown = State(initialValue: shown) }
    var body: some View {
        Canvas { ctx, size in
            var p = Path(CGRect(origin: .zero, size: size))
            p.addRoundedRect(in: hole, cornerSize: CGSize(width: 7, height: 7), style: .continuous)
            ctx.fill(p, with: .color(.black.opacity(0.28)), style: FillStyle(eoFill: true))
        }
        .ignoresSafeArea()
        .opacity(shown ? 1 : 0)
        .onAppear { withAnimation(.easeOut(duration: 0.2)) { shown = true } }
    }
}

private struct RippleMark: View {
    let color: Color
    @State private var spread = false
    var body: some View {
        Circle()
            .stroke(color, lineWidth: 3)
            .scaleEffect(spread ? 1 : 0.15)
            .opacity(spread ? 0 : 0.9)
            .onAppear { withAnimation(.easeOut(duration: 0.5)) { spread = true } }
    }
}
