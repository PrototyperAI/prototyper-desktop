@testable import CanopyAgent
import AppKit
import CanopyAX
import CanopyCore
import Testing

/// A window picture as PNG: a light page with a dark box at `box`.
private func picture(box: CGRect?, caret: Bool = false) -> Data {
    let img = NSImage(size: NSSize(width: 400, height: 300), flipped: true) { r in
        NSColor(white: 0.97, alpha: 1).setFill(); r.fill()
        if let box { NSColor(white: 0.2, alpha: 1).setFill(); box.fill() }
        if caret { NSColor.black.setFill(); CGRect(x: 100, y: 100, width: 2, height: 16).fill() }
        return true
    }
    let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
    return rep.representation(using: .png, properties: [:])!
}

@Test func screenChangeSeesRealChangesOnly() {
    let page = picture(box: nil)
    #expect(ScreenChange.share(page, page) == 0)
    #expect((ScreenChange.share(page, picture(box: nil, caret: true)) ?? 1) < 0.01)           // a caret blink
    #expect((ScreenChange.share(page, picture(box: CGRect(x: 40, y: 40, width: 200, height: 80))) ?? 0) > 0.05)  // a selection
}

@MainActor @Test func aClickThatChangedNothingIsCaught() {
    let frame = Rect(x: 0, y: 0, width: 400, height: 300)
    let row = UIElement(index: 0, depth: 0, role: "AXRow", frame: frame)
    let before = AppSnapshot(appName: "Mail", bundleID: nil, pid: 1, windowTitle: "Inbox", windowFrame: frame,
                             elements: [row], screenshotPNG: picture(box: nil), screenshotWidth: 400, screenshotHeight: 300)
    var same = before
    same.screenshotPNG = picture(box: nil, caret: true)
    #expect(ToolExecutor.unchanged(before, same))
    var selected = before
    selected.elements = [UIElement(index: 0, depth: 0, role: "AXRow", frame: frame, isSelected: true)]
    #expect(!ToolExecutor.unchanged(before, selected))
    var noPicture = before
    noPicture.screenshotPNG = nil
    #expect(!ToolExecutor.unchanged(before, noPicture))   // can't tell: don't click again
}
