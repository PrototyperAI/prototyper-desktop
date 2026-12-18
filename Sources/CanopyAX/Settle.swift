import AppKit
import ApplicationServices

/// Waits until an app stops changing after an action, instead of a fixed pause: it listens to the
/// app's accessibility notifications and returns once they have been quiet for a moment.
/// Fast apps are read sooner; slow ones (a page loading, a sheet sliding in) get the time they need.
@MainActor
public enum Settle {
    public struct Result: Sendable {
        public let seconds: Double
        /// Still sending changes when the wait ran out (loading, an animation that keeps going).
        public let stillChanging: Bool
    }

    static let notifications = [
        kAXFocusedUIElementChangedNotification, kAXFocusedWindowChangedNotification, kAXMainWindowChangedNotification,
        kAXWindowCreatedNotification, kAXUIElementDestroyedNotification, kAXCreatedNotification,
        kAXValueChangedNotification, kAXTitleChangedNotification, kAXLayoutChangedNotification,
        kAXSelectedChildrenChangedNotification, kAXSelectedRowsChangedNotification, kAXSelectedTextChangedNotification,
        kAXRowCountChangedNotification, kAXMenuOpenedNotification, kAXMenuClosedNotification, kAXResizedNotification,
        kAXMovedNotification, kAXSheetCreatedNotification, kAXDrawerCreatedNotification,
    ]

    /// - quiet: how long without a change counts as settled.
    /// - min: always wait at least this long (an app may take a moment to start reacting).
    /// - max: give up waiting after this long.
    public static func wait(pid: pid_t, quiet: Double = 0.15, min: Double = 0.1, max: Double = 1.5) async -> Result {
        let start = Date()
        let watch = Watch()
        var observer: AXObserver?
        let made = AXObserverCreate(pid, { _, _, _, refcon in
            guard let refcon else { return }
            Unmanaged<Watch>.fromOpaque(refcon).takeUnretainedValue().last = Date()
        }, &observer)
        let app = AXUIElementCreateApplication(pid)
        let refcon = Unmanaged.passUnretained(watch).toOpaque()
        if made == .success, let observer {
            for n in notifications { AXObserverAddNotification(observer, app, n as CFString, refcon) }
            CFRunLoopAddSource(CFRunLoopGetMain(), AXObserverGetRunLoopSource(observer), .commonModes)
        }
        defer {
            if let observer {
                for n in notifications { AXObserverRemoveNotification(observer, app, n as CFString) }
                CFRunLoopRemoveSource(CFRunLoopGetMain(), AXObserverGetRunLoopSource(observer), .commonModes)
            }
            withExtendedLifetime(watch) {}
        }
        // Without an observer there is nothing to listen to: a plain pause, as before.
        guard observer != nil else {
            try? await Task.sleep(nanoseconds: UInt64(0.3 * 1e9))
            return Result(seconds: 0.3, stillChanging: false)
        }
        while true {
            try? await Task.sleep(nanoseconds: 25_000_000)
            let now = Date(), waited = now.timeIntervalSince(start)
            if waited >= min && now.timeIntervalSince(watch.last ?? start) >= quiet {
                return Result(seconds: waited, stillChanging: false)
            }
            if waited >= max { return Result(seconds: waited, stillChanging: true) }
        }
    }

    final class Watch: @unchecked Sendable { var last: Date? }
}
