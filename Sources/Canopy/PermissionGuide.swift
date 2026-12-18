import AppKit
import CanopyCore
import SwiftUI

/// While setup waits for a permission, a small card sits beside System Settings: what to switch on, and the app's
/// icon to drag into the list when it isn't there. It follows the System Settings window and goes once the
/// permission is on, or System Settings is closed.
@MainActor
final class PermissionGuide {
    static let shared = PermissionGuide()
    private var panel: NSPanel?
    private var showing: String?

    /// `permission`: the name of the one being waited for ("Accessibility", "Screen Recording"), or nil to hide.
    func update(waitingFor permission: String?) {
        guard let permission, let settingsFrame = Self.systemSettingsFrame() else { hide(); return }
        if showing != permission || panel == nil { build(permission) }
        guard let panel else { return }
        // Beside the window, on the side with room; the arrow points at it.
        let size = panel.frame.size
        let screen = NSScreen.screens.first { $0.frame.intersects(settingsFrame) } ?? NSScreen.main
        let room = screen?.visibleFrame ?? .zero
        var x = settingsFrame.maxX + 12
        if x + size.width > room.maxX { x = settingsFrame.minX - size.width - 12 }
        x = min(max(x, room.minX + 8), room.maxX - size.width - 8)
        let y = min(max(settingsFrame.midY - size.height / 2, room.minY + 8), room.maxY - size.height - 8)
        let origin = CGPoint(x: x, y: y)
        if panel.frame.origin != origin { panel.setFrameOrigin(origin) }
        if !panel.isVisible { panel.orderFrontRegardless() }
    }

    func hide() {
        panel?.orderOut(nil)
        panel = nil
        showing = nil
    }

    private func build(_ permission: String) {
        panel?.orderOut(nil)
        let p = NSPanel(contentRect: NSRect(x: 0, y: 0, width: 290, height: 196),
                        styleMask: [.nonactivatingPanel, .titled, .fullSizeContentView], backing: .buffered, defer: false)
        p.titleVisibility = .hidden
        p.titlebarAppearsTransparent = true
        p.isFloatingPanel = true
        p.level = .floating
        p.hidesOnDeactivate = false
        p.isMovableByWindowBackground = true
        p.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary]
        p.contentView = NSHostingView(rootView: GuideView(permission: permission))
        panel = p
        showing = permission
    }

    /// The System Settings window, in AppKit coordinates.
    private static func systemSettingsFrame() -> CGRect? {
        guard let app = NSRunningApplication.runningApplications(withBundleIdentifier: "com.apple.systempreferences").first,
              let list = CGWindowListCopyWindowInfo([.optionOnScreenOnly, .excludeDesktopElements], kCGNullWindowID) as? [[String: Any]]
        else { return nil }
        let primary = NSScreen.screens.first?.frame.height ?? 0
        for w in list where (w[kCGWindowOwnerPID as String] as? Int32) == app.processIdentifier && (w[kCGWindowLayer as String] as? Int) == 0 {
            guard let b = w[kCGWindowBounds as String] as? [String: CGFloat], let x = b["X"], let y = b["Y"],
                  let width = b["Width"], let height = b["Height"], width > 300 else { continue }
            return CGRect(x: x, y: primary - y - height, width: width, height: height)
        }
        return nil
    }
}

private struct GuideView: View {
    var permission: String

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            Text("Switch on \(Brand.name)").font(.system(size: 14, weight: .semibold))
            Text("In \(permission), find \(Brand.name) in the list and turn it on. Not in the list? Drag this icon into it.")
                .font(.system(size: 12)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 12) {
                DraggableAppIcon().frame(width: 52, height: 52)
                    .help("Drag into the list in System Settings")
                Text("Drag me").font(.system(size: 12, weight: .medium)).foregroundStyle(.secondary)
                Spacer()
            }
            Text("Setup notices by itself when it's on.").font(.system(size: 11)).foregroundStyle(.tertiary)
        }
        .padding(.horizontal, 16).padding(.top, 26).padding(.bottom, 14)
        .frame(width: 290, alignment: .leading)
    }
}

/// The app's icon, which drags as the app itself: System Settings' lists take it like a dropped app.
private struct DraggableAppIcon: NSViewRepresentable {
    func makeNSView(context: Context) -> IconView { IconView() }
    func updateNSView(_ view: IconView, context: Context) {}

    final class IconView: NSView, NSDraggingSource {
        private let icon = NSWorkspace.shared.icon(forFile: Bundle.main.bundlePath)

        override func draw(_ dirtyRect: NSRect) { icon.draw(in: bounds) }
        override func mouseDown(with event: NSEvent) {
            let item = NSDraggingItem(pasteboardWriter: Bundle.main.bundleURL as NSURL)
            item.setDraggingFrame(bounds, contents: icon)
            beginDraggingSession(with: [item], event: event, source: self)
        }
        func draggingSession(_ session: NSDraggingSession, sourceOperationMaskFor context: NSDraggingContext) -> NSDragOperation { .copy }
        override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
    }
}
