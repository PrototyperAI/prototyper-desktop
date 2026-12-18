import AppKit
import CanopyAX
import CanopyCore
import SwiftUI

/// How to pick things outside of asking.
enum PickModifier: String, CaseIterable {
    case option, controlOption, off
    var title: String {
        switch self {
        case .option: return "⌥-click"
        case .controlOption: return "⌃⌥-click"
        case .off: return "Only while asking"
        }
    }
    var flags: CGEventFlags? {
        switch self {
        case .option: return .maskAlternate
        case .controlOption: return [.maskAlternate, .maskControl]
        case .off: return nil
        }
    }
}

/// Pointing at things: pick first, ask after. At any time, a click with the
/// pick modifier (⌥ by default) picks the thing under it; while the ask field is open or ⌃Space
/// is held, a plain click does. A numbered outline shows each pick, a second click lets it go,
/// and the companion carries them until the next request (or a shake).
///
/// Only those clicks are caught: every other click goes to the app untouched.
@MainActor
final class Picking {
    /// The modifier that picks at any time; `.off` picks only while asking.
    var modifier: PickModifier = .option { didSet { updateTap() } }
    /// Asking or listening: a plain click picks.
    private var armed = false
    private(set) var picks: [Pick] = []
    var onChange: (([Pick]) -> Void)?

    private var tap: CFMachPort?
    private var source: CFRunLoopSource?
    /// The mouse-up of a swallowed click must be swallowed too.
    fileprivate var swallowNextUp = false
    private let overlay = PickOverlay()

    var isOn: Bool { tap != nil }

    /// Asking or listening started: plain clicks pick until `end()`.
    func begin() {
        armed = true
        updateTap()
    }

    /// Asking or listening ended. The picks stay until `take()` or `clear()`.
    func end() {
        armed = false
        swallowNextUp = false
        updateTap()
    }

    /// Should this mouse-down pick? (Called from the click catcher.)
    fileprivate func wants(_ flags: CGEventFlags) -> Bool {
        if armed { return true }
        guard let needed = modifier.flags else { return false }
        let held = flags.intersection([.maskAlternate, .maskControl, .maskCommand, .maskShift])
        return held == needed
    }

    /// The click catcher runs while anything can pick: always with a modifier set, else only while asking.
    private func updateTap() {
        if armed || modifier != .off { install() } else { remove() }
    }

    private func install() {
        guard tap == nil else { return }
        let mask = (1 << CGEventType.leftMouseDown.rawValue) | (1 << CGEventType.leftMouseUp.rawValue)
        guard let port = CGEvent.tapCreate(tap: .cgSessionEventTap, place: .headInsertEventTap, options: .defaultTap,
                                           eventsOfInterest: CGEventMask(mask), callback: pickTapCallback,
                                           userInfo: Unmanaged.passUnretained(self).toOpaque()) else { return }
        tap = port
        source = CFMachPortCreateRunLoopSource(nil, port, 0)
        CFRunLoopAddSource(CFRunLoopGetMain(), source, .commonModes)
        CGEvent.tapEnable(tap: port, enable: true)
    }

    private func remove() {
        if let port = tap { CGEvent.tapEnable(tap: port, enable: false); CFMachPortInvalidate(port) }
        if let source { CFRunLoopRemoveSource(CFRunLoopGetMain(), source, .commonModes) }
        tap = nil
        source = nil
    }

    /// Hand the picks over with a request; the outlines fade a moment later.
    func take() -> [Pick] {
        let taken = picks
        picks = []
        overlay.show([], fadeAfter: 0)
        onChange?(picks)
        return taken
    }

    func clear() {
        guard !picks.isEmpty else { return }
        picks = []
        overlay.show([])
        onChange?(picks)
    }

    fileprivate func reenable() {
        if let tap { CGEvent.tapEnable(tap: tap, enable: true) }
    }

    /// A click landed at `point` (global, top-left): pick what is there, or let it go.
    fileprivate func clicked(at point: CGPoint) {
        guard let found = Picker.element(at: point) else { NSSound.beep(); return }
        if let i = picks.firstIndex(where: { $0.pid == found.pid && $0.frame == found.frame }) {
            picks.remove(at: i)
            for j in picks.indices { picks[j].number = j + 1 }
        } else {
            guard picks.count < 20 else { NSSound.beep(); return }
            picks.append(Pick(number: picks.count + 1, appName: found.appName, pid: found.pid,
                              role: found.role, text: found.text, frame: found.frame))
            NSSound(named: "Pop")?.play()
        }
        overlay.show(picks)
        onChange?(picks)
    }

    /// Canopy's own controls (the ask field, the sticky note): clicks there work as usual.
    var isOwnUI: (CGPoint) -> Bool = { _ in false }
}

private func pickTapCallback(proxy: CGEventTapProxy, type: CGEventType, event: CGEvent, info: UnsafeMutableRawPointer?) -> Unmanaged<CGEvent>? {
    guard let info else { return Unmanaged.passUnretained(event) }
    let picking = Unmanaged<Picking>.fromOpaque(info).takeUnretainedValue()
    switch type {
    case .tapDisabledByTimeout, .tapDisabledByUserInput:
        MainActor.assumeIsolated { picking.reenable() }
        return Unmanaged.passUnretained(event)
    case .leftMouseDown:
        let point = event.location
        let flags = event.flags
        // Only picking clicks; and clicks on Canopy's own windows (the ask field, the sticky) work as usual.
        let pick = MainActor.assumeIsolated { picking.wants(flags) && !picking.isOwnUI(point) }
        if !pick { return Unmanaged.passUnretained(event) }
        MainActor.assumeIsolated { picking.swallowNextUp = true }
        // Look the element up after this returns: a slow app must not stall every click.
        DispatchQueue.main.async { MainActor.assumeIsolated { picking.clicked(at: point) } }
        return nil
    case .leftMouseUp:
        let swallow = MainActor.assumeIsolated { () -> Bool in
            defer { picking.swallowNextUp = false }
            return picking.swallowNextUp
        }
        return swallow ? nil : Unmanaged.passUnretained(event)
    default:
        return Unmanaged.passUnretained(event)
    }
}

/// Numbered outlines over the picked things, one clear click-through panel per screen. Kept out
/// of screenshots: the model reads the marks from the element list instead.
@MainActor
final class PickOverlay {
    private var panels: [NSScreen: (NSPanel, PickOverlayModel)] = [:]
    private var fade: Task<Void, Never>?

    func show(_ picks: [Pick], fadeAfter: Double? = nil) {
        fade?.cancel()
        if picks.isEmpty, let fadeAfter {
            fade = Task { @MainActor [weak self] in
                try? await Task.sleep(nanoseconds: UInt64((fadeAfter + 0.8) * 1e9))
                guard !Task.isCancelled else { return }
                self?.update([])
            }
            return
        }
        update(picks)
    }

    private func update(_ picks: [Pick]) {
        for screen in NSScreen.screens {
            let (panel, model) = panels[screen] ?? make(screen)
            let top = NSScreen.screens.first?.frame.maxY ?? screen.frame.maxY
            // Global top-left points to this screen's view coordinates (top-left).
            model.marks = picks.compactMap { p in
                let r = CGRect(x: p.frame.x - screen.frame.minX, y: p.frame.y - (top - screen.frame.maxY),
                               width: p.frame.width, height: p.frame.height)
                return r.intersects(CGRect(origin: .zero, size: screen.frame.size)) ? .init(number: p.number, rect: r) : nil
            }
            if model.marks.isEmpty { panel.orderOut(nil) } else { panel.orderFrontRegardless() }
        }
    }

    private func make(_ screen: NSScreen) -> (NSPanel, PickOverlayModel) {
        let panel = NSPanel(contentRect: screen.frame, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: false)
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.ignoresMouseEvents = true
        panel.level = .statusBar  // under the companion, which sits two levels up
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
        panel.sharingType = OverlaySharing.type   // the AI's pictures are of one window, so never include it
        panel.setFrame(screen.frame, display: false)
        let model = PickOverlayModel()
        panel.contentView = NSHostingView(rootView: PickOverlayView(model: model))
        panels[screen] = (panel, model)
        return (panel, model)
    }
}

@MainActor
final class PickOverlayModel: ObservableObject {
    struct Mark: Equatable, Identifiable { var number: Int; var rect: CGRect; var id: Int { number } }
    @Published var marks: [Mark] = []
}

struct PickOverlayView: View {
    @ObservedObject var model: PickOverlayModel
    private let tint = Color(hex: 0x2F6BFF)

    var body: some View {
        ZStack(alignment: .topLeading) {
            ForEach(model.marks) { m in
                RoundedRectangle(cornerRadius: 6, style: .continuous)
                    .fill(tint.opacity(0.10))
                    .strokeBorder(tint, lineWidth: 2)
                    .frame(width: m.rect.width + 6, height: m.rect.height + 6)
                    .offset(x: m.rect.minX - 3, y: m.rect.minY - 3)
                Text("\(m.number)")
                    .font(.system(size: 11, weight: .bold, design: .rounded))
                    .foregroundStyle(.white)
                    .frame(minWidth: 18, minHeight: 18)
                    .background(Circle().fill(tint))
                    .offset(x: m.rect.minX - 11, y: m.rect.minY - 11)
                    .transition(.scale.combined(with: .opacity))
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .animation(.spring(duration: 0.25), value: model.marks)
    }
}
