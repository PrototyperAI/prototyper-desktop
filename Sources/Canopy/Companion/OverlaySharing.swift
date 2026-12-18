import AppKit

/// Whether the companion's own windows (the ghost, its drawings, marks, plan and notch) show up in screen sharing
/// and recordings. Off by default, so calls and screenshots don't show them; on for recording demos.
@MainActor
enum OverlaySharing {
    static var type: NSWindow.SharingType {
        Settings.shared.showInRecordings || ProcessInfo.processInfo.environment["CANOPY_CAPTURABLE"] == "1" ? .readOnly : .none
    }

    /// The windows it applies to: the floating ones. Setup and Settings are ordinary windows and always show.
    static func isOverlay(_ w: NSWindow) -> Bool { w is NSPanel || w.level.rawValue > NSWindow.Level.normal.rawValue }

    /// Brings every open overlay in line with the setting.
    static func apply() {
        let t = type
        for w in NSApp.windows where isOverlay(w) && w.sharingType != t { w.sharingType = t }
    }
}
