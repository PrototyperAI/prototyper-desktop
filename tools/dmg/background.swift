// swift tools/dmg/background.swift <out folder>: the disk image's window background, as background.png (640×400)
// and background@2x.png. A light canvas with a faint dot grid, the app on the left, Applications on the right, and
// a dashed arrow between them that the ghost rides along. scripts/dmg-settings.py puts the icons on these spots.
import AppKit

let W: CGFloat = 640, H: CGFloat = 400
let appSpot = CGPoint(x: 160, y: 190), appsSpot = CGPoint(x: 480, y: 190)   // icon centres, from the top left
let root = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
let assets = root.appendingPathComponent("Resources/AppIcon.icon/Assets")
let out = URL(fileURLWithPath: CommandLine.arguments.count > 1 ? CommandLine.arguments[1] : ".")

func color(_ hex: UInt32, _ alpha: CGFloat = 1) -> CGColor {
    CGColor(srgbRed: CGFloat(hex >> 16 & 255) / 255, green: CGFloat(hex >> 8 & 255) / 255, blue: CGFloat(hex & 255) / 255, alpha: alpha)
}

func draw(scale: CGFloat, to file: URL) {
    let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: Int(W * scale), pixelsHigh: Int(H * scale), bitsPerSample: 8,
                               samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
    rep.size = NSSize(width: W, height: H)
    let ns = NSGraphicsContext(bitmapImageRep: rep)!
    NSGraphicsContext.current = ns
    ns.imageInterpolation = .high
    let cg = ns.cgContext
    // rep.size is in points, so the context already draws at `scale`.
    cg.translateBy(x: 0, y: H); cg.scaleBy(x: 1, y: -1)   // top-left origin, like Finder's icon positions

    // The canvas: near-white, a touch cooler at the bottom, with Prototyper's dot grid, faint.
    let sky = CGGradient(colorsSpace: CGColorSpace(name: CGColorSpace.sRGB), colors: [color(0xFBFBFC), color(0xF1F3F6)] as CFArray, locations: [0, 1])!
    cg.drawLinearGradient(sky, start: .zero, end: CGPoint(x: 0, y: H), options: [])
    cg.setFillColor(color(0x1B1F2A, 0.10))
    for x in stride(from: CGFloat(20), to: W, by: 20) {
        for y in stride(from: CGFloat(20), to: H, by: 20) {
            cg.fillEllipse(in: CGRect(x: x - 0.75, y: y - 0.75, width: 1.5, height: 1.5))
        }
    }

    // Soft wells behind the two icons, so they sit on the canvas rather than float.
    for spot in [appSpot, appsSpot] {
        let well = CGRect(x: spot.x - 86, y: spot.y - 80, width: 172, height: 182)   // room for Finder's name under the icon
        cg.saveGState()
        cg.setShadow(offset: CGSize(width: 0, height: 1), blur: 3, color: color(0x1B1F2A, 0.06))
        cg.setFillColor(color(0xFFFFFF, 0.7))
        cg.addPath(CGPath(roundedRect: well, cornerWidth: 28, cornerHeight: 28, transform: nil)); cg.fillPath()
        cg.restoreGState()
        cg.setStrokeColor(color(0x1B1F2A, 0.07)); cg.setLineWidth(1)
        cg.addPath(CGPath(roundedRect: well.insetBy(dx: 0.5, dy: 0.5), cornerWidth: 28, cornerHeight: 28, transform: nil)); cg.strokePath()
    }

    // The arrow: a dashed curve over the gap, in the ghost's blue, with an open head.
    let blue = color(0x2E9BE6)
    let a = CGPoint(x: appSpot.x + 96, y: appSpot.y - 6), b = CGPoint(x: appsSpot.x - 98, y: appsSpot.y - 6)
    let c1 = CGPoint(x: a.x + 40, y: a.y - 46), c2 = CGPoint(x: b.x - 40, y: b.y - 46)
    cg.setStrokeColor(blue); cg.setLineWidth(2.25); cg.setLineCap(.round); cg.setLineJoin(.round)
    cg.setLineDash(phase: 0, lengths: [0.1, 7])
    cg.move(to: a); cg.addCurve(to: b, control1: c1, control2: c2); cg.strokePath()
    cg.setLineDash(phase: 0, lengths: [])
    let back = atan2(b.y - c2.y, b.x - c2.x)
    for turn in [CGFloat.pi * 0.82, -CGFloat.pi * 0.82] {
        cg.move(to: b); cg.addLine(to: CGPoint(x: b.x + 10 * cos(back + turn), y: b.y + 10 * sin(back + turn)))
    }
    cg.strokePath()

    // The ghost on top of the curve. ghost.svg centres it at (388, 572) of 1024, about 550 wide.
    let top = CGPoint(x: (a.x + b.x) / 2, y: a.y - 44), size: CGFloat = 34, k = size / 550
    let box = CGRect(x: top.x - 388 * k, y: top.y - 572 * k, width: 1024 * k, height: 1024 * k)
    cg.saveGState()
    cg.translateBy(x: 0, y: box.midY * 2); cg.scaleBy(x: 1, y: -1)   // images draw upright in a flipped context
    cg.setShadow(offset: CGSize(width: 0, height: -1.5), blur: 3, color: color(0x0B4F80, 0.25))
    for name in ["ghost.svg", "ghost-eyes.svg"] {
        NSImage(contentsOf: assets.appendingPathComponent(name))?.draw(in: box)
    }
    cg.restoreGState()

    // The one line of help, below Finder's icon labels.
    let style = NSMutableParagraphStyle(); style.alignment = .center
    let text = NSAttributedString(string: "Drag Prototyper Desktop into Applications", attributes: [
        .font: NSFont.systemFont(ofSize: 13, weight: .medium), .foregroundColor: NSColor(cgColor: color(0x5B6170))!, .paragraphStyle: style])
    NSGraphicsContext.saveGraphicsState()
    NSGraphicsContext.current = NSGraphicsContext(cgContext: cg, flipped: true)
    text.draw(in: CGRect(x: 0, y: 330, width: W, height: 20))
    NSGraphicsContext.restoreGraphicsState()

    NSGraphicsContext.current = nil
    try! rep.representation(using: .png, properties: [:])!.write(to: file)
}

try? FileManager.default.createDirectory(at: out, withIntermediateDirectories: true)
draw(scale: 1, to: out.appendingPathComponent("background.png"))
draw(scale: 2, to: out.appendingPathComponent("background@2x.png"))
print("Drew \(out.path)/background.png and background@2x.png")
