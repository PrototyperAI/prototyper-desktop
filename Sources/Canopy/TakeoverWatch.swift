import AppKit
import CanopyAgent

/// Notices the user using the app a task is working in. The task then gives way: it waits until they are
/// done and looks again before its next step (ToolExecutor.giveWay). Apps it only read or explained don't
/// count. Canopy's own input goes straight to
/// the app (postToPid) and is not seen here; the drag that moves the real pointer
/// is covered by ignoring input for a moment after each action.
@MainActor
final class TakeoverWatch {
    private var monitor: Any?
    private let tools: ToolExecutor
    var onTakeover: ((pid_t) -> Void)?

    init(tools: ToolExecutor) { self.tools = tools }

    func start() {
        guard monitor == nil else { return }
        monitor = NSEvent.addGlobalMonitorForEvents(matching: [.leftMouseDown, .rightMouseDown, .keyDown, .scrollWheel]) { [weak self] event in
            let location = NSEvent.mouseLocation
            let type = event.type
            if type == .scrollWheel, !event.momentumPhase.isEmpty { return }   // a trackpad gliding on by itself
            let keyCode = type == .keyDown ? event.keyCode : 0
            MainActor.assumeIsolated { self?.check(type: type, keyCode: keyCode, at: location) }
        }
    }

    func stop() {
        if let monitor { NSEvent.removeMonitor(monitor) }
        monitor = nil
    }

    private func check(type: NSEvent.EventType, keyCode: UInt16, at location: NSPoint) {
        // a scroll or click in an app makes a first look at it taken while the user was asking out of date
        if type != .keyDown, let owner = Self.windowOwner(at: location), owner != ProcessInfo.processInfo.processIdentifier {
            tools.userTouched(owner)
        }
        guard let pid = tools.activePID, Date().timeIntervalSince(tools.lastActedAt) > 0.8 else { return }
        if type == .keyDown && keyCode == 53 { return }  // Escape belongs to the kill switch
        let target: pid_t?
        if type == .keyDown {
            if NSApp.keyWindow != nil { return }   // typing into our own panel (ask field, approval)
            target = NSWorkspace.shared.frontmostApplication?.processIdentifier
        } else {
            target = Self.windowOwner(at: location)
        }
        if target == pid { onTakeover?(pid) }   // our own windows answer as this app's pid, never the target
    }

    /// True when one of our windows that takes mouse clicks is under this point.
    static func ourWindowTakesClicks(at p: NSPoint) -> Bool {
        MainActor.assumeIsolated {
            NSApp.windows.contains { $0.isVisible && !$0.ignoresMouseEvents && $0.frame.contains(p) }
        }
    }

    /// The app that owns the frontmost normal window under an AppKit screen point.
    static func windowOwner(at p: NSPoint) -> pid_t? {
        let h = NSScreen.screens.first?.frame.maxY ?? 0
        let q = CGPoint(x: p.x, y: h - p.y)
        let me = ProcessInfo.processInfo.processIdentifier
        guard let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]] else { return nil }
        // Front to back: a click on one of our own panels (an approval, the ask field, a card) is ours, not
        // the user taking over the app underneath it.
        for w in list {
            guard let owner = w[kCGWindowOwnerPID as String] as? pid_t,
                  let b = w[kCGWindowBounds as String] as? [String: CGFloat],
                  CGRect(x: b["X"] ?? 0, y: b["Y"] ?? 0, width: b["Width"] ?? 0, height: b["Height"] ?? 0).contains(q)
            else { continue }
            let layer = w[kCGWindowLayer as String] as? Int ?? 0
            let alpha = w[kCGWindowAlpha as String] as? Double ?? 1
            if owner == me {
                if alpha > 0.01, Self.ourWindowTakesClicks(at: p) { return me }
                continue   // a click-through overlay of ours (the companion, drawings): look below
            }
            if layer == 0 { return owner }
        }
        return nil
    }
}
