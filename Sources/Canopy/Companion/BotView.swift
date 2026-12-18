import AppKit
import CanopyCore
import SwiftUI

/// How fast the companion is flying, in points per second: set by whoever moves it, read on every frame.
@MainActor
final class BotFlight {
    private(set) var vx = 0.0
    private(set) var vy = 0.0
    private(set) var moving = false
    /// It set off: a resting bot starts drawing at full speed at once.
    var onStart: (() -> Void)?

    func set(_ vx: Double, _ vy: Double) {
        self.vx = vx; self.vy = vy
        let was = moving
        moving = hypot(vx, vy) > 8
        if moving && !was { onStart?() }
    }
}

/// The companion's body, alive: BotMotion moves it and BotDrawing paints it.
///
/// It is always on screen, so it has to be cheap. It paints one small picture itself, only as often as the
/// movement needs, and hands that to its layer: SwiftUI never lays the window out again for it.
struct BotView: View {
    var config: BotConfig
    var state: BotState
    /// Rendered size of the 64-unit stage, in points.
    var size: CGFloat
    /// Coloured while it is doing something, clear glass while it only rests.
    var active = true
    var flight: BotFlight?

    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    /// Pictures made from the command line can't hold a live view.
    private static let posing = CommandLine.arguments.contains { $0.hasPrefix("--render") }

    var body: some View {
        Group {
            if Self.posing {
                BotFrame(config: config, pose: BotMotion(state, active: active).pose, size: size)
            } else {
                LiveBot(config: config, state: state, active: active, flight: flight, still: reduceMotion)
                    .frame(width: size * BotDrawing.room, height: size * BotDrawing.room)
            }
        }
        .accessibilityHidden(true)
    }
}

private struct LiveBot: NSViewRepresentable {
    var config: BotConfig
    var state: BotState
    var active: Bool
    var flight: BotFlight?
    var still: Bool

    func makeNSView(context: Context) -> BotLayerView { BotLayerView() }
    func updateNSView(_ view: BotLayerView, context: Context) { view.show(config, state, active, flight, still: still) }
}

/// Keeps the springs going and the picture fresh.
@MainActor
final class BotLayerView: NSView {
    private var config = BotConfig.prototyperGhost
    private var state = BotState.idle
    private var active = true
    private var flight: BotFlight?
    private var still = false
    private var motion: BotMotion?
    private var last = 0.0
    private var canvas: CGContext?

    /// Fast movement follows the display; slow movement is a timer, which lets the Mac rest in between.
    private var link: CADisplayLink?
    private var timer: Timer?
    private var pace = 0.0

    override init(frame: NSRect) {
        super.init(frame: frame)
        wantsLayer = true
        layerContentsRedrawPolicy = .never
        layer?.actions = ["contents": NSNull(), "bounds": NSNull(), "position": NSNull()]
    }
    required init?(coder: NSCoder) { fatalError("not used") }

    override var isFlipped: Bool { true }
    override func hitTest(_ point: NSPoint) -> NSView? { nil }

    func show(_ config: BotConfig, _ state: BotState, _ active: Bool, _ flight: BotFlight?, still: Bool) {
        let same = config == self.config && state == self.state && active == self.active && still == self.still && self.flight === flight
        (self.config, self.state, self.active, self.still) = (config, state, active, still)
        self.flight = flight
        flight?.onStart = { [weak self] in self?.frame() }
        if !same || motion == nil { frame() }
    }

    override func viewDidMoveToWindow() {
        super.viewDidMoveToWindow()
        if window == nil { run(at: 0) } else { frame() }
    }
    override func layout() { super.layout(); if window != nil { paint() } }   // it grows and shrinks smoothly
    override func viewDidChangeBackingProperties() { super.viewDidChangeBackingProperties(); if window != nil { paint() } }

    private func run(at wanted: Double) {
        guard wanted != pace else { return }
        pace = wanted
        timer?.invalidate(); timer = nil
        if wanted >= 30 {
            if link == nil {
                let l = displayLink(target: self, selector: #selector(frame(_:)))
                l.add(to: .main, forMode: .common)
                link = l
            }
            link?.preferredFrameRateRange = CAFrameRateRange(minimum: Float(wanted), maximum: Float(wanted), preferred: Float(wanted))
        } else {
            link?.invalidate(); link = nil
            guard wanted > 0 else { return }
            let t = Timer(timeInterval: 1 / wanted, repeats: true) { [weak self] _ in MainActor.assumeIsolated { self?.frame() } }
            t.tolerance = 0.15 / wanted
            RunLoop.main.add(t, forMode: .common)
            timer = t
        }
    }

    @objc private func frame(_ link: CADisplayLink) { frame() }

    private func frame() {
        guard window != nil else { return }
        if still {
            motion = nil
            run(at: 0)
            return paint()
        }
        let now = CACurrentMediaTime()
        var m = motion ?? BotMotion(state, active: active, seed: UInt64.random(in: 1...9999))
        if motion != nil { m.advance(now - last, mood: state, active: active, vx: flight?.vx ?? 0, vy: flight?.vy ?? 0) }
        motion = m
        last = now
        run(at: flight?.moving == true ? BotMotion.full : m.pace)
        paint()
    }

    private func paint() {
        guard let layer, bounds.width > 1 else { return }
        let scale = window?.backingScaleFactor ?? 2
        let pixels = Int((bounds.width * scale).rounded(.up))
        if canvas?.width != pixels { canvas = BotDrawing.canvas(pixels) }
        guard let canvas else { return }
        BotDrawing.paint(in: canvas, config: config, pose: motion?.pose ?? BotMotion.still(state, active: active), scale: scale)
        layer.contentsScale = scale
        layer.contents = canvas.makeImage()
    }
}

/// One moment of it, as a picture.
struct BotFrame: View {
    var config: BotConfig
    var pose: BotPose
    var size: CGFloat

    var body: some View {
        let side = size * BotDrawing.room
        if let canvas = BotDrawing.canvas(Int((side * 2).rounded(.up))) {
            let _ = BotDrawing.paint(in: canvas, config: config, pose: pose, scale: 2)
            if let image = canvas.makeImage() {
                Image(decorative: image, scale: 2).resizable().frame(width: side, height: side)
            }
        }
    }
}

/// Paints a pose, in the look of the app icon: a glass sticker with a white edge. The softness is all
/// gradients and stacked lines, because real blurs cost many times more on every frame.
@MainActor
enum BotDrawing {
    /// The picture is this many times the bot's size, for hops, leans and marks.
    static let room: CGFloat = 1.6

    private static let space = CGColorSpace(name: CGColorSpace.sRGB)!
    private static let commands: [BotBody: [PathCommand]] = Dictionary(uniqueKeysWithValues: BotBody.allCases.map {
        ($0, OutlinePath.parse(BodySpec.of($0).outline))
    })

    static func canvas(_ pixels: Int) -> CGContext? {
        CGContext(data: nil, width: pixels, height: pixels, bitsPerComponent: 8, bytesPerRow: 0, space: space,
                  bitmapInfo: CGImageAlphaInfo.premultipliedFirst.rawValue | CGBitmapInfo.byteOrder32Little.rawValue)
    }

    /// The colours of a tone, anywhere between clear glass and its full colour. Made once for each step.
    @MainActor private struct Glass {
        let shade, ink, depth, edge: CGColor
        let body, pool, sheen, rim: CGGradient

        init(_ tone: BotTone, _ k: CGFloat) {
            let p = BotPaint.of(tone)
            let light = rgb(p.light), base = rgb(p.base), dark = rgb(p.shade)
            let deep = zip(base, dark).map { $0 + ($1 - $0) * 0.3 }
            /// From a neutral see-through colour to the tone's own.
            func mix(_ grey: [CGFloat], _ clear: CGFloat, _ own: [CGFloat], _ full: CGFloat) -> CGColor {
                color(zip(grey, own).map { $0 + ($1 - $0) * k }, clear + (full - clear) * k)
            }
            func between(_ clear: CGFloat, _ full: CGFloat) -> CGFloat { clear + (full - clear) * k }
            ink = color(rgb(p.feature), between(0.9, 1))
            shade = mix([0.45, 0.48, 0.54], 1, dark, 1)
            depth = mix([0.30, 0.34, 0.42], 0.17, dark, 0.2)
            edge = white(between(0.6, 1))
            body = gradient([(mix([1, 1, 1], 0.68, light, 1), 0), (mix([0.95, 0.96, 0.98], 0.56, base, 1), 0.55),
                             (mix([0.86, 0.88, 0.92], 0.58, deep, 1), 1)])
            pool = soft(zip([1, 1, 1], light).map { $0 + ($1 - $0) * k }, between(0.25, 0.3))
            sheen = soft([1, 1, 1], between(0.3, 0.26))
            rim = gradient([(white(between(0.9, 0.6)), 0), (white(0.15), 0.4), (white(0.04), 0.6), (white(between(0.5, 0.3)), 1)])
        }
    }
    private static var glasses: [BotTone: [Int: Glass]] = [:]
    private static func glass(_ tone: BotTone, _ colour: Double) -> Glass {
        let step = Int((colour * 24).rounded())
        if let g = glasses[tone]?[step] { return g }
        let g = Glass(tone, CGFloat(step) / 24)
        glasses[tone, default: [:]][step] = g
        return g
    }

    private static func rgb(_ hex: String) -> [CGFloat] {
        let v = UInt32(hex.drop { $0 == "#" }, radix: 16) ?? 0
        return [CGFloat(v >> 16 & 0xFF) / 255, CGFloat(v >> 8 & 0xFF) / 255, CGFloat(v & 0xFF) / 255]
    }
    private static func color(_ c: [CGFloat], _ alpha: CGFloat = 1) -> CGColor { CGColor(colorSpace: space, components: c + [alpha])! }
    private static func white(_ alpha: CGFloat) -> CGColor { color([1, 1, 1], alpha) }
    private static func gradient(_ stops: [(CGColor, CGFloat)]) -> CGGradient {
        CGGradient(colorsSpace: space, colors: stops.map(\.0) as CFArray, locations: stops.map(\.1))!
    }
    /// Strongest in the middle and gone at the edge, like something blurred.
    private static func soft(_ c: [CGFloat], _ alpha: CGFloat) -> CGGradient {
        gradient([(color(c, alpha), 0), (color(c, alpha * 0.82), 0.35), (color(c, alpha * 0.3), 0.7), (color(c, 0), 1)])
    }

    /// The outline with its hem trailing and rippling. Only the ghost's hem is loose cloth.
    private static func outline(_ body: BotBody, _ pose: BotPose) -> CGPath {
        let foot = BodySpec.of(body).foot
        func at(_ x: Double, _ y: Double) -> CGPoint {
            let p = pose.bend(x, y, foot: foot, ripples: body == .ghost)
            return CGPoint(x: p.0, y: p.1)
        }
        let path = CGMutablePath()
        for c in commands[body] ?? [] {
            switch c {
            case .move(let x, let y): path.move(to: at(x, y))
            case .line(let x, let y): path.addLine(to: at(x, y))
            case .curve(let x1, let y1, let x2, let y2, let x, let y): path.addCurve(to: at(x, y), control1: at(x1, y1), control2: at(x2, y2))
            case .close: path.closeSubpath()
            }
        }
        return path
    }

    /// Fills a square canvas with the pose; `scale` is pixels per point.
    static func paint(in ctx: CGContext, config: BotConfig, pose: BotPose, scale: CGFloat) {
        let side = CGFloat(ctx.width)
        ctx.clear(CGRect(x: 0, y: 0, width: side, height: side))
        ctx.saveGState()
        defer { ctx.restoreGState() }
        let unit = side / room / BodySpec.view                   // pixels per unit of the stage
        ctx.translateBy(x: side * (1 - 1 / room) / 2, y: side - side * (1 - 1 / room) / 2)
        ctx.scaleBy(x: unit, y: -unit)
        ctx.setLineCap(.round); ctx.setLineJoin(.round)

        let spec = BodySpec.of(config.body)
        let glass = glass(config.tone, pose.colour)

        // It stretches and flattens from the feet, and leans about its middle.
        ctx.saveGState()
        ctx.translateBy(x: 32, y: spec.foot - pose.lift)
        ctx.scaleBy(x: 1 / (1 + pose.stretch * 0.8), y: 1 + pose.stretch)
        ctx.translateBy(x: 0, y: -spec.foot * 0.4)
        ctx.rotate(by: pose.tilt * .pi / 180)
        ctx.translateBy(x: -32, y: -spec.foot * 0.6)
        paintGlass(outline(config.body, pose), in: ctx, glass, pose, unit: unit, scale: scale)
        paintEyes(in: ctx, spec, pose, glass.ink)
        ctx.restoreGState()
        paintMarks(in: ctx, pose, glass.shade)
    }

    // MARK: The glass

    private static func paintGlass(_ path: CGPath, in ctx: CGContext, _ glass: Glass, _ pose: BotPose, unit: CGFloat, scale: CGFloat) {
        let box = path.boundingBoxOfPath
        let points = unit / scale                                // points per unit
        /// A line that stays visible on a small bot: in units, but never thinner than `least` points.
        func line(_ units: CGFloat, atLeast least: CGFloat) -> CGFloat { max(units, least / points) }
        /// Where the light has slid to, in units.
        let dx = pose.lightX * 7, dy = pose.lightY * 4

        // The white edge, with a shadow that keeps it visible on white. Only outside the body, so neither
        // shows through clear glass. (Shadows are in pixels, y up.)
        ctx.saveGState()
        ctx.addRect(box.insetBy(dx: -40, dy: -40)); ctx.addPath(path); ctx.clip(using: .evenOdd)
        ctx.setShadow(offset: CGSize(width: 0, height: -0.6 * scale), blur: 2.4 * scale * min(1.6, max(1, points)), color: CGColor(gray: 0, alpha: 0.42))
        ctx.addPath(path)
        ctx.setStrokeColor(glass.edge); ctx.setLineWidth(line(3.6, atLeast: 2.2))
        ctx.strokePath()
        ctx.restoreGState()

        ctx.saveGState()
        ctx.addPath(path); ctx.clip()
        // The body: lighter on top, deeper in colour towards the edge.
        ctx.drawLinearGradient(glass.body, start: CGPoint(x: box.midX + dx, y: box.minY), end: CGPoint(x: box.midX - dx, y: box.maxY),
                               options: [.drawsBeforeStartLocation, .drawsAfterEndLocation])
        // Lines are most of the work, and a bot of a few dozen pixels has no room to show five.
        let steps: [CGFloat] = unit < 1.7 ? [6.8, 3.2] : [8.5, 6.6, 4.8, 3.0, 1.4]
        ctx.setStrokeColor(steps.count == 5 ? glass.depth.copy(alpha: glass.depth.alpha * 0.5)! : glass.depth)
        for width in steps {
            ctx.addPath(path); ctx.setLineWidth(width); ctx.strokePath()
        }
        // Light gathers on the far side, as in a drop of water, and shines over the top of the head.
        func glow(_ g: CGGradient, _ x: CGFloat, _ y: CGFloat, _ w: CGFloat, _ h: CGFloat, _ mx: CGFloat, _ my: CGFloat) {
            ctx.saveGState()
            ctx.translateBy(x: box.minX + box.width * x + mx, y: box.minY + box.height * y + my)
            ctx.scaleBy(x: box.width * w, y: box.height * h)
            ctx.drawRadialGradient(g, startCenter: .zero, startRadius: 0, endCenter: .zero, endRadius: 1, options: [])
            ctx.restoreGState()
        }
        glow(glass.pool, 0.58, 0.78, 0.40, 0.22, -dx, -dy)
        glow(glass.sheen, 0.44, 0.15, 0.36, 0.15, dx, dy)

        // The rim: bright where the light comes in, gone along the sides, a little again where it leaves.
        ctx.addPath(path); ctx.setLineWidth(line(2.2, atLeast: 1.4))   // half of it falls outside the clip
        ctx.replacePathWithStrokedPath(); ctx.clip()
        ctx.drawLinearGradient(glass.rim, start: CGPoint(x: box.minX + box.width * 0.15 + dx * 2, y: box.minY),
                               end: CGPoint(x: box.maxX - dx * 2, y: box.maxY), options: [.drawsBeforeStartLocation, .drawsAfterEndLocation])
        ctx.restoreGState()
    }

    // MARK: The face

    /// One eye is a thick curved line: short and fat when open, bent up in a smile, bent down in sleep.
    /// Mixing the three lets one become the other.
    private static func paintEyes(in ctx: CGContext, _ spec: BodySpec, _ pose: BotPose, _ ink: CGColor) {
        let sleep = pose.sleep, smile = pose.smile * (1 - sleep), open = 1 - sleep - smile
        func mix(_ o: Double, _ a: Double, _ z: Double) -> Double { (o * open + a * smile + z * sleep) * spec.scale }
        // It widens before it bends: a short fat line bent sharply looks like a heart.
        let half = mix(0.05, 3.9, 3.8), bent = (1 - open) * (1 - open)
        let ends = mix(0, 1.7, -0.5) * bent, bend = mix(0, -5.4, 4.1) * bent
        let tall = (1 + 0.17 * open) * max(0.08, 1 - (1 - pose.lid) * open)
        ctx.setStrokeColor(ink)
        ctx.setLineWidth(mix(5.8, 2.7, 2.5))
        for side in [-spec.span, spec.span] {
            ctx.saveGState()
            ctx.translateBy(x: spec.faceX + pose.gazeX * 1.9 * spec.scale * (1 - sleep) + side,
                            y: spec.faceY + pose.gazeY * 1.5 * spec.scale * (1 - sleep))
            ctx.scaleBy(x: 1, y: tall)
            ctx.move(to: CGPoint(x: -half, y: ends))
            ctx.addQuadCurve(to: CGPoint(x: half, y: ends), control: CGPoint(x: 0, y: bend))
            ctx.strokePath()
            ctx.restoreGState()
        }
    }

    // MARK: Marks beside the head

    private static func paintMarks(in ctx: CGContext, _ pose: BotPose, _ color: CGColor) {
        if pose.thought > 0.02 {
            // Three bubbles that rise and swell in turn.
            for i in 0..<3 {
                let turn = 0.5 + 0.5 * sin(pose.clock * 4.2 - Double(i) * 1.1)
                let r = (1.5 + 0.55 * Double(i)) * pose.thought * (0.85 + 0.2 * turn)
                let circle = CGRect(x: 49.5 + 4.2 * Double(i) - r, y: 13 - 4.4 * Double(i) - turn * 0.7 - r, width: r * 2, height: r * 2)
                ctx.setAlpha(pose.thought * (0.65 + 0.35 * turn))
                ctx.setStrokeColor(white(1)); ctx.setLineWidth(1.6); ctx.strokeEllipse(in: circle)
                ctx.setFillColor(color); ctx.fillEllipse(in: circle)
            }
            ctx.setAlpha(1)
        }
        if pose.sleep > 0.02 {
            // Two z's that drift up and fade, one after the other.
            for i in 0..<2 {
                let way = (pose.clock / 3.4 + Double(i) * 0.5).truncatingRemainder(dividingBy: 1)
                ctx.saveGState()
                ctx.setAlpha(pose.sleep * sin(way * .pi) * 0.85)
                ctx.translateBy(x: 51 + 5 * way + sin(way * 6) * 0.8, y: 16 - 17 * way)
                ctx.scaleBy(x: 0.7 + 0.5 * way, y: 0.7 + 0.5 * way)
                for (c, width) in [(white(1), 3.6), (color, 1.7)] as [(CGColor, CGFloat)] {
                    ctx.addLines(between: [CGPoint(x: -2.4, y: -2.4), CGPoint(x: 2.4, y: -2.4), CGPoint(x: -2.4, y: 2.4), CGPoint(x: 2.4, y: 2.4)])
                    ctx.setStrokeColor(c); ctx.setLineWidth(width); ctx.strokePath()
                }
                ctx.restoreGState()
            }
        }
        if pose.alarm > 0.02 {
            ctx.saveGState()
            ctx.translateBy(x: 54, y: 10)
            ctx.scaleBy(x: pose.alarm, y: pose.alarm)
            let disc = CGRect(x: -5, y: -5, width: 10, height: 10)
            ctx.setStrokeColor(white(1)); ctx.setLineWidth(2.6); ctx.strokeEllipse(in: disc)
            ctx.setFillColor(CGColor(srgbRed: 1, green: 0.22, blue: 0.24, alpha: 1)); ctx.fillEllipse(in: disc)
            ctx.setLineWidth(1.7)
            ctx.move(to: CGPoint(x: 0, y: -2.5)); ctx.addLine(to: CGPoint(x: 0, y: 0.4))
            ctx.move(to: CGPoint(x: 0, y: 2.7)); ctx.addLine(to: CGPoint(x: 0, y: 2.71))
            ctx.strokePath()
            ctx.restoreGState()
        }
    }
}

/// The bot's movement as film strips, for checking it without watching the screen.
@MainActor
enum MotionSheet {
    static func write(to url: URL) -> Bool {
        let look = BotConfig.prototyperGhost
        /// `frames` pictures, `every` seconds apart, of what happens in `play`.
        func strip(_ title: String, _ start: BotState, every: Double, warm: Double = 2, tone: BotTone = .sky, size: CGFloat = 76, rests: Bool = false, wakesAt: Double = 9,
                   _ play: (Double) -> (BotState, Double, Double)) -> some View {
            var m = BotMotion(start, active: !rests, seed: 7)
            for _ in 0..<Int(warm * 120) { m.advance(1.0 / 120, mood: start, active: !rests) }
            var poses: [BotPose] = []
            var t = 0.0
            for _ in 0..<10 {
                poses.append(m.pose)
                for _ in 0..<Int(every * 120) { let p = play(t); m.advance(1.0 / 120, mood: p.0, active: !rests || t > wakesAt, vx: p.1, vy: p.2); t += 1.0 / 120 }
            }
            return VStack(alignment: .leading, spacing: 0) {
                Text(title).font(.system(size: 13, weight: .semibold)).padding(.leading, 12)
                HStack(spacing: 0) { ForEach(Array(poses.enumerated()), id: \.offset) { BotFrame(config: BotConfig(body: look.body, tone: tone), pose: $0.element, size: size) } }
            }
        }
        let rows = VStack(alignment: .leading, spacing: 4) {
            strip("Flies right, stops, settles", .idle, every: 0.12) { t in (.idle, t < 0.45 ? 1300 * sin(t / 0.45 * .pi) : 0, 0) }
            strip("Working: hops", .working, every: 0.09) { _ in (.working, 0, 0) }
            strip("Wakes up and starts working", .sleeping, every: 0.08) { _ in (.working, 0, 0) }
            strip("Something went wrong", .working, every: 0.07) { _ in (.error, 0, 0) }
            strip("Starts thinking", .idle, every: 0.12) { _ in (.thinking, 0, 0) }
            strip("Falls asleep", .idle, every: 0.16) { _ in (.sleeping, 0, 0) }
            HStack(spacing: 0) {
                strip("Real size, 30 points", .idle, every: 0.12, size: 30) { t in (.idle, t < 0.45 ? 1300 * sin(t / 0.45 * .pi) : 0, 0) }
                strip("22 points, pale", .idle, every: 0.12, tone: .pale, size: 22) { _ in (.idle, 0, 0) }
            }
        }
        .padding(16)
        /// Resting, then starting work, over something that shows through.
        func ground(_ name: String, _ back: some View, dark: Bool) -> some View {
            VStack(alignment: .leading, spacing: 0) {
                strip(name + ": resting, then working", .idle, every: 0.14, rests: true, wakesAt: 0.3) { t in (t > 0.3 ? .working : .idle, 0, 0) }
                HStack(spacing: 0) {
                    strip("30 points", .idle, every: 0.14, size: 30, rests: true, wakesAt: 0.6) { t in (t > 0.6 ? .working : .idle, 0, 0) }
                    strip("22 points", .idle, every: 0.14, size: 22, rests: true) { _ in (.idle, 0, 0) }
                }
            }
            .padding(16)
            .frame(width: 1248, alignment: .leading)
            .foregroundStyle(dark ? Color.white : .black)
            .background(ZStack {
                AnyView(back)
                Text(String(repeating: "The quick brown fox jumps over the lazy dog. ", count: 60)).font(.system(size: 13))
                    .foregroundStyle((dark ? Color.white : .black).opacity(0.5)).frame(maxHeight: .infinity)
            })
            .clipped()
        }
        return BotSheet.save(VStack(spacing: 0) {
            ground("White", Color.white, dark: false)
            ground("Dark", Color(white: 0.12), dark: true)
            ground("Picture", LinearGradient(colors: [.orange, .pink, .indigo], startPoint: .topLeading, endPoint: .bottomTrailing), dark: true)
            rows.background(Color.white).environment(\.colorScheme, .light)
        }, to: url)
    }
}

extension Color {
    /// "#RRGGBB" in sRGB.
    init(hex: String) {
        let v = UInt32(hex.drop { $0 == "#" }, radix: 16) ?? 0
        self.init(.sRGB, red: Double(v >> 16 & 0xFF) / 255, green: Double(v >> 8 & 0xFF) / 255, blue: Double(v & 0xFF) / 255, opacity: 1)
    }
}
