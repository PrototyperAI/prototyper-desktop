import AppKit
import CanopyAX
import CanopyCore

/// `Canopy --follow-check`: do drawings stay on the page when it scrolls? Opens a window of its own with a page of
/// numbered lines, takes the screenshot a model would draw from, scrolls the page (in code: no input to any other
/// app), draws a box around line 12 by the screenshot's pixels and checks the box is on line 12 now; then scrolls
/// again while it is up and checks it followed. Prints what it measured; exits 0 when both hold.
@MainActor
enum FollowCheck {
    static let lineHeight: CGFloat = 28

    static func run() async -> Bool {
        let size = NSSize(width: 720, height: 480)
        let window = NSWindow(contentRect: NSRect(x: 200, y: 200, width: size.width, height: size.height),
                              styleMask: [.borderless], backing: .buffered, defer: false)   // the content is the whole window
        window.title = "Follow check"
        let scroll = NSScrollView(frame: NSRect(origin: .zero, size: size))
        scroll.hasVerticalScroller = true
        let page = PageView(frame: NSRect(x: 0, y: 0, width: size.width, height: lineHeight * 120))
        scroll.documentView = page
        window.contentView = scroll
        window.makeKeyAndOrderFront(nil)
        NSApp.activate(ignoringOtherApps: true)
        defer { window.orderOut(nil) }
        func scrollTo(_ y: CGFloat) async {
            scroll.contentView.scroll(to: NSPoint(x: 0, y: y))
            scroll.reflectScrolledClipView(scroll.contentView)
            try? await Task.sleep(for: .milliseconds(400))
        }
        await scrollTo(lineHeight * 5)

        // Pictures of the window's content as the window draws it (no Screen Recording permission needed),
        // standing in for screenshots: the one the model draws from, and the ones the stage follows the page by.
        let screenTop = NSScreen.screens.first?.frame.maxY ?? 0
        let content = window.convertToScreen(scroll.frame)
        let frame = Rect(x: content.minX, y: screenTop - content.maxY, width: content.width, height: content.height)
        func picture(_ maxPixels: Int) -> WindowShot? {
            guard let rep = scroll.bitmapImageRepForCachingDisplay(in: scroll.bounds) else { return nil }
            scroll.cacheDisplay(in: scroll.bounds, to: rep)
            let scale = min(Double(maxPixels) / max(content.width, content.height), 2)
            let w = Int((content.width * scale).rounded()), h = Int((content.height * scale).rounded())
            guard let cg = rep.cgImage, let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                                                        space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)
            else { return nil }
            ctx.draw(cg, in: CGRect(x: 0, y: 0, width: w, height: h))
            guard let out = ctx.makeImage(), let png = NSBitmapImageRep(cgImage: out).representation(using: .png, properties: [:]) else { return nil }
            return WindowShot(png: png, width: w, height: h, frame: frame)
        }
        DrawingStage.captureForTesting = { picture($0) }
        defer { DrawingStage.captureForTesting = nil }
        let pid = ProcessInfo.processInfo.processIdentifier
        guard let shot = picture(1280) else { print("no picture of the window"); return false }
        let k = Double(shot.width) / shot.frame.width
        let lineTop = { (n: Int, scrolledTo: CGFloat) -> Double in   // in window points, from the window's top
            Double(CGFloat(n) * lineHeight - scrolledTo)
        }
        let y12 = lineTop(12, lineHeight * 5) * k
        let snapshot = AppSnapshot(appName: "Follow check", bundleID: nil, pid: pid, windowTitle: "Follow check",
                                   windowFrame: shot.frame, elements: [], screenshotPNG: shot.png,
                                   screenshotWidth: shot.width, screenshotHeight: shot.height)

        // the user scrolls while the model is still thinking
        await scrollTo(lineHeight * 5 + 57)
        if let dir = ProcessInfo.processInfo.environment["FOLLOW_CHECK_DIR"] {
            try? shot.png.write(to: URL(fileURLWithPath: dir + "/then.png"))
            try? picture(1280)?.png.write(to: URL(fileURLWithPath: dir + "/now.png"))
        }
        let stage = DrawingStage()
        stage.tracksTheWindow = false
        let code = "select(20, \(Int(y12)), 300, \(Int(Double(lineHeight) * k)), \"line 12\");"
        let report = await stage.draw(code: code, on: snapshot) ?? "no report"
        print("draw:", report.prefix(160))
        try? await Task.sleep(for: .milliseconds(600))
        let first = await moved(stage)
        let want1 = -57.0
        print(String(format: "after a scroll before drawing: box moved %.1f pt, want %.1f", first ?? .nan, want1))

        // and again while it is up
        await scrollTo(lineHeight * 5 + 57 + 90)
        if let dir = ProcessInfo.processInfo.environment["FOLLOW_CHECK_DIR"] {
            try? picture(1280)?.png.write(to: URL(fileURLWithPath: dir + "/later.png"))
        }
        try? await Task.sleep(for: .milliseconds(3000))
        let second = await moved(stage)
        let want2 = -(57.0 + 90)
        print(String(format: "after a scroll while drawn: box moved %.1f pt, want %.1f", second ?? .nan, want2))

        // a different page altogether: a new drawing is refused
        page.offset = 1000
        page.needsDisplay = true
        try? await Task.sleep(for: .milliseconds(300))
        if let dir = ProcessInfo.processInfo.environment["FOLLOW_CHECK_DIR"] {
            try? picture(1280)?.png.write(to: URL(fileURLWithPath: dir + "/other.png"))
        }
        let refused = await stage.draw(code: code, on: snapshot) ?? ""
        print("over another page:", refused.prefix(140))
        stage.clear()

        let ok1 = first.map { abs($0 - want1) <= 3 } ?? false
        let ok2 = second.map { abs($0 - want2) <= 3 } ?? false
        return ok1 && ok2 && refused.contains("get_app_state")
    }

    /// How far the stage moved its select box, in window points.
    private static func moved(_ stage: DrawingStage) async -> Double? {
        let js = "(() => { const n = document.querySelector('[data-mark]'); if (!n) return null; const t = (n.style.translate || '0px 0px').split(' '); return parseFloat(t[1] ?? t[0] ?? '0') || 0; })()"
        guard let points = try? await stage.webViewForTesting?.evaluateJavaScript(js) as? Double else { return nil }
        return points
    }

    /// A page of numbered lines with some words on each, so a scroll can be told from another page.
    final class PageView: NSView {
        var offset = 0
        override var isFlipped: Bool { true }
        override func draw(_ dirty: NSRect) {
            NSColor.white.setFill(); dirty.fill()
            let font = NSFont.systemFont(ofSize: 15)
            let first = max(0, Int(dirty.minY / FollowCheck.lineHeight)), last = Int(dirty.maxY / FollowCheck.lineHeight) + 1
            for n in first...last {
                var h = UInt64(n &* 2654435761) ^ UInt64(offset &* 40503)
                func next(_ m: Int) -> Int { h = h &* 6364136223846793005 &+ 1442695040888963407; return Int((h >> 33) % UInt64(m)) }
                let words = (0..<(next(9) + 3)).map { _ in String(repeating: "m", count: next(7) + 2) }
                let text = "Line \(n + offset)   " + words.joined(separator: " ")
                (text as NSString).draw(at: NSPoint(x: 24, y: CGFloat(n) * FollowCheck.lineHeight + 5),
                                        withAttributes: [.font: font, .foregroundColor: NSColor.black])
            }
        }
    }
}
