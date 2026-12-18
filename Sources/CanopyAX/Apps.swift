import AppKit
import ApplicationServices
import CanopyCore
import ScreenCaptureKit

public enum Permissions {
    /// Accessibility: read trees, press elements, post input.
    public static func accessibility(prompt: Bool = false) -> Bool {
        let options = [kAXTrustedCheckOptionPrompt.takeUnretainedValue() as String: prompt] as CFDictionary
        return AXIsProcessTrustedWithOptions(options)
    }

    /// Screen Recording: window screenshots for the model.
    public static func screenRecording(prompt: Bool = false) -> Bool {
        if CGPreflightScreenCaptureAccess() { return true }
        return prompt ? CGRequestScreenCaptureAccess() : false
    }

    /// Put the app in the Screen Recording list by trying a real capture: macOS then shows its own
    /// prompt and lists the app, so the user only flips its switch (CGRequestScreenCaptureAccess
    /// alone asks once per app and often lists nothing).
    public static func registerScreenRecording() async {
        guard !CGPreflightScreenCaptureAccess() else { return }
        _ = try? await SCShareableContent.excludingDesktopWindows(false, onScreenWindowsOnly: true)
    }

    public static func openAccessibilitySettings() {
        NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Accessibility")!)
    }

    public static func openScreenRecordingSettings() {
        NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_ScreenCapture")!)
    }
}

public struct RunningApp: Sendable, Equatable {
    public let name: String
    public let bundleID: String?
    public let pid: pid_t
    public let isFrontmost: Bool
}

@MainActor
public enum Apps {
    /// The app the user last had in front, other than this one. A request that arrives through a link or
    /// the menu brings this app forward for a moment; the task is about the app the user was using.
    nonisolated(unsafe) private static var lastUserApp: NSRunningApplication?
    nonisolated(unsafe) private static var watching: NSObjectProtocol?

    /// Starts following which app the user brings to the front (call once at launch).
    public static func followFront() {
        guard watching == nil else { return }
        remember(NSWorkspace.shared.frontmostApplication)
        watching = NSWorkspace.shared.notificationCenter.addObserver(
            forName: NSWorkspace.didActivateApplicationNotification, object: nil, queue: .main
        ) { note in
            remember(note.userInfo?[NSWorkspace.applicationUserInfoKey] as? NSRunningApplication)
        }
    }

    private static func remember(_ app: NSRunningApplication?) {
        guard let app, app.processIdentifier != ProcessInfo.processInfo.processIdentifier, app.activationPolicy == .regular else { return }
        lastUserApp = app
    }

    /// The name of the app the user is working in: the frontmost one, unless that is this app.
    public static var userFrontName: String {
        let front = NSWorkspace.shared.frontmostApplication
        if let front, front.processIdentifier != ProcessInfo.processInfo.processIdentifier { return front.localizedName ?? "unknown" }
        if let last = lastUserApp, !last.isTerminated { return last.localizedName ?? "unknown" }
        return front?.localizedName ?? "unknown"
    }
    /// Put an app in front (and its window, if given, on top), unless it already is.
    /// Keyboard shortcuts and synthetic clicks only work reliably in the frontmost app:
    /// many apps ignore key equivalents posted to them while in the background.
    /// Returns true when it had to switch.
    @discardableResult
    /// Put the app in front with the window Canopy is working in as its focused window, the way a
    /// click into it would. Being the frontmost app is not enough: with its window not focused, Mail
    /// keeps menu commands (Archive) disabled for a selection it got while in the background.
    /// Returns true when anything had to change, so the caller can let it settle.
    /// Wait until the app is really in front (it takes a few frames), at most `max` seconds.
    public static func waitFront(pid: pid_t, max: Double = 0.4) async {
        let start = Date()
        while NSWorkspace.shared.frontmostApplication?.processIdentifier != pid, Date().timeIntervalSince(start) < max {
            try? await Task.sleep(nanoseconds: 20_000_000)
        }
        try? await Task.sleep(nanoseconds: 40_000_000)  // its key window takes the keys a beat later
    }

    public static func bringForward(pid: pid_t, window: AXUIElement? = nil) -> Bool {
        guard let app = NSRunningApplication(processIdentifier: pid) else { return false }
        var changed = false
        if NSWorkspace.shared.frontmostApplication?.processIdentifier != pid {
            app.activate()
            changed = true
        }
        let appElement = AXUIElementCreateApplication(pid)
        let target = window ?? AX.element(appElement, kAXFocusedWindowAttribute) ?? AX.element(appElement, kAXMainWindowAttribute)
        if let target {
            let isMain = AX.bool(target, kAXMainAttribute) == true
            let focusedWindow = AX.element(appElement, kAXFocusedWindowAttribute)
            if !isMain || focusedWindow.map({ !CFEqual($0, target) }) ?? true || changed {
                AXUIElementPerformAction(target, kAXRaiseAction as CFString)
                AXUIElementSetAttributeValue(target, kAXMainAttribute as CFString, kCFBooleanTrue)
                AXUIElementSetAttributeValue(target, kAXFocusedAttribute as CFString, kCFBooleanTrue)
                changed = true
            }
        }
        // Canopy's own panel may still hold the keyboard (after the ask field): hand it back.
        if NSApp.keyWindow != nil, NSApp.keyWindow?.isKind(of: NSPanel.self) == true { NSApp.keyWindow?.resignKey() }
        return changed
    }

    public static func running() -> [RunningApp] {
        let front = NSWorkspace.shared.frontmostApplication?.processIdentifier
        return NSWorkspace.shared.runningApplications
            .filter { $0.activationPolicy == .regular && $0.processIdentifier != getpid() }
            .map { RunningApp(name: $0.localizedName ?? $0.bundleIdentifier ?? "pid \($0.processIdentifier)",
                              bundleID: $0.bundleIdentifier, pid: $0.processIdentifier,
                              isFrontmost: $0.processIdentifier == front) }
            .sorted { ($0.isFrontmost ? 0 : 1, $0.name.lowercased()) < ($1.isFrontmost ? 0 : 1, $1.name.lowercased()) }
    }

    /// Find an app by name or bundle identifier. Exact matches win; a unique partial
    /// name match is accepted.
    public static func resolve(_ query: String) throws -> RunningApp {
        let q = query.trimmingCharacters(in: .whitespaces).lowercased()
        let apps = running()
        if let exact = apps.first(where: { $0.bundleID?.lowercased() == q || $0.name.lowercased() == q }) {
            return exact
        }
        let partial = apps.filter { $0.name.lowercased().contains(q) }
        if partial.count == 1 { return partial[0] }
        if partial.count > 1 {
            throw ActionError("\"\(query)\" matches several apps: \(partial.map(\.name).joined(separator: ", ")). Use the exact name.")
        }
        throw ActionError("No running app called \"\(query)\". Call list_apps to see what is running.")
    }

    public static func describe(_ apps: [RunningApp]) -> String {
        apps.map { "\($0.name)\($0.bundleID.map { " (\($0))" } ?? "")\($0.isFrontmost ? " [frontmost]" : "")" }
            .joined(separator: "\n")
    }
}
