import AppKit
import CanopyCore
import ImageIO
import ScreenCaptureKit
import UniformTypeIdentifiers

public struct WindowShot: Sendable {
    public let png: Data
    public let width: Int
    public let height: Int
    /// The window's frame in screen points, top-left origin.
    public let frame: Rect

    public init(png: Data, width: Int, height: Int, frame: Rect) {
        self.png = png; self.width = width; self.height = height; self.frame = frame
    }
}

/// Captures one app's frontmost window with ScreenCaptureKit, downscaled so the
/// long side is at most `maxPixels`. Canopy's own windows are excluded from capture
/// by their sharingType, so the companion never appears in what the model sees.
public enum WindowCapture {
    public static func capture(pid: pid_t, near frame: Rect?, maxPixels: Int = 1280, timeout: Double = 4) async throws -> WindowShot {
        // Without permission ScreenCaptureKit may sit on a system prompt indefinitely.
        guard CGPreflightScreenCaptureAccess() else {
            throw ActionError("Screen Recording permission is off.")
        }
        return try await Deadline.race(timeout, "The screenshot") {
            try await captureNow(pid: pid, near: frame, maxPixels: maxPixels)
        }
    }

    static func captureNow(pid: pid_t, near frame: Rect?, maxPixels: Int) async throws -> WindowShot {
        let content = try await SCShareableContent.excludingDesktopWindows(true, onScreenWindowsOnly: true)
        let candidates = content.windows.filter {
            $0.owningApplication?.processID == pid && $0.windowLayer == 0 && $0.frame.width > 40 && $0.frame.height > 40
        }
        guard !candidates.isEmpty else { throw ActionError("None of this app's windows is on the screen right now (it may be minimised, hidden or on another Space). Permissions are fine.") }

        // Prefer the window that matches the accessibility window's frame; else the largest.
        let window: SCWindow
        if let f = frame, let match = candidates.min(by: { distance($0.frame, f) < distance($1.frame, f) }),
           distance(match.frame, f) < 40 {
            window = match
        } else {
            window = candidates.max(by: { $0.frame.width * $0.frame.height < $1.frame.width * $1.frame.height })!
        }

        // The part of the screen the window covers, with only this window in it: its pixels then line up with the
        // window's frame exactly. (A capture of the window alone can come out scaled and shifted, as a full-screen
        // window does, and then everything drawn from it lands off.)
        let config = SCStreamConfiguration()
        let scale = min(1.0, Double(maxPixels) / max(window.frame.width, window.frame.height))
        config.width = max(1, Int((window.frame.width * scale).rounded()))
        config.height = max(1, Int((window.frame.height * scale).rounded()))
        config.showsCursor = false
        let filter: SCContentFilter
        if let display = content.displays.first(where: { $0.frame.contains(CGPoint(x: window.frame.midX, y: window.frame.midY)) }) {
            filter = SCContentFilter(display: display, including: [window])
            config.sourceRect = window.frame.offsetBy(dx: -display.frame.minX, dy: -display.frame.minY)
        } else {
            filter = SCContentFilter(desktopIndependentWindow: window)
            config.ignoreShadowsSingleWindow = true
        }

        let image = try await SCScreenshotManager.captureImage(contentFilter: filter, configuration: config)
        guard let png = encodePNG(image) else { throw ActionError("Could not encode the screenshot.") }
        let f = window.frame
        return WindowShot(png: png, width: image.width, height: image.height,
                          frame: Rect(x: f.origin.x, y: f.origin.y, width: f.width, height: f.height))
    }

    static func distance(_ a: CGRect, _ b: Rect) -> Double {
        abs(a.origin.x - b.x) + abs(a.origin.y - b.y) + abs(a.width - b.width) + abs(a.height - b.height)
    }

    static func encodePNG(_ image: CGImage) -> Data? {
        let data = NSMutableData()
        guard let dest = CGImageDestinationCreateWithData(data, UTType.png.identifier as CFString, 1, nil) else { return nil }
        CGImageDestinationAddImage(dest, image, nil)
        return CGImageDestinationFinalize(dest) ? data as Data : nil
    }
}
