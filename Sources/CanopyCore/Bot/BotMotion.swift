import Foundation

// How the companion moves. Nothing here plays back an animation: the body is a handful of springs, and a
// mood or a flight only pulls on them. So every change flows out of whatever it was doing just before.

/// A value on a spring. `rate` is how quickly it answers, in cycles per second; `ring` is 1 for settling
/// straight away and smaller for swinging past first.
struct Spring: Equatable, Sendable {
    var value: Double
    var speed: Double = 0
    var rate: Double
    var ring: Double

    init(_ value: Double = 0, rate: Double, ring: Double = 1) {
        self.value = value; self.rate = rate; self.ring = ring
    }

    mutating func pull(to goal: Double, _ h: Double) {
        let w = 2 * Double.pi * rate
        speed += (w * w * (goal - value) - 2 * ring * w * speed) * h
        value += speed * h
    }
}

/// The body at one moment, in units of its 64-unit stage.
public struct BotPose: Equatable, Sendable {
    /// How far it floats above its resting place.
    public var lift = 0.0
    /// Taller (and thinner) above 0, flatter (and wider) below.
    public var stretch = 0.0
    /// Degrees, clockwise.
    public var tilt = 0.0
    /// Where the eyes look, -1...1 each way.
    public var gazeX = 0.0, gazeY = 0.0
    /// 1 is an open eye, 0 a shut one.
    public var lid = 1.0
    /// How much the eyes are smiling, or asleep: 0...1.
    public var smile = 0.0, sleep = 0.0
    /// How far each mood's mark has appeared: 0...1.
    public var thought = 0.0, alarm = 0.0
    /// How far the hem trails behind the head, and the ripple running through it.
    public var trail = 0.0, ripple = 0.0, phase = 0.0
    /// Where the light sits on the glass, -1...1 each way from its usual upper left.
    public var lightX = 0.0, lightY = 0.0
    /// 0 is clear, neutral glass: it is only resting. 1 is its own colour: it is doing something.
    public var colour = 1.0
    /// Seconds, for marks that loop.
    public var clock = 0.0
    public init() {}

    /// How far down the body a point hangs loose: 0 at the face, 1 at the hem.
    public static func loose(_ y: Double, foot: Double) -> Double {
        let k = max(0, min(1, (y - foot * 0.5) / (foot * 0.5)))
        return k * k
    }

    /// Where a point of the outline goes when the body trails and ripples.
    public func bend(_ x: Double, _ y: Double, foot: Double, ripples: Bool) -> (Double, Double) {
        let k = Self.loose(y, foot: foot)
        let swing = trail * k * (ripples ? 1 : 0.35)
        guard ripples else { return (x + swing, y) }
        return (x + swing + k * ripple * 0.7 * sin(phase - y * 0.16),
                y + k * ripple * sin(phase + x * 0.3))
    }
}

public struct BotMotion: Sendable {
    public private(set) var pose = BotPose()
    private var mood: BotState

    private var float = Spring(rate: 1.1)
    private var stretch = Spring(rate: 2.6, ring: 0.36)
    private var tilt = Spring(rate: 1.9, ring: 0.45)
    private var trail = Spring(rate: 1.5, ring: 0.4)
    private var ripple = Spring(0.5, rate: 1.2)
    private var gazeX = Spring(rate: 4.2, ring: 0.9), gazeY = Spring(rate: 4.2, ring: 0.9)
    private var smile = Spring(rate: 3), sleep = Spring(rate: 1.4)
    private var thought = Spring(rate: 2.4, ring: 0.6), alarm = Spring(rate: 2.6, ring: 0.5)
    private var lightX = Spring(rate: 1.3, ring: 0.6), lightY = Spring(rate: 1.3, ring: 0.6)

    private var colour = Spring(rate: 0.9)

    /// A hop, thrown and pulled back down.
    private var hop = 0.0, hopSpeed = 0.0
    private var nextHop = 0.25
    private var look = (x: 0.0, y: 0.0)
    private var nextLook = 1.2
    private var blinkAt = 2.0
    private var nextShake = 0.0
    private var clock = 0.0
    private var dice: UInt64

    static let slice = 1.0 / 240
    static let gravity = 62.0

    /// Starts settled in a mood.
    public init(_ mood: BotState = .idle, active: Bool = true, seed: UInt64 = 1) {
        self.mood = mood
        colour.value = active ? 1 : 0
        dice = seed &* 2_862_933_555_777_941_757 &+ 3_037_000_493
        sleep.value = mood == .sleeping ? 1 : 0
        smile.value = mood == .working ? 1 : 0
        thought.value = mood == .thinking ? 1 : 0
        alarm.value = mood == .error ? 1 : 0
        let g = gazeGoal(0, 0)
        gazeX.value = g.x; gazeY.value = g.y
        tilt.value = mood == .thinking ? -5 : 0
        publish()
    }

    /// The pose to hold when the Mac is set to reduce motion.
    public static func still(_ mood: BotState, active: Bool = true) -> BotPose {
        var p = BotMotion(mood, active: active).pose
        p.ripple = 0
        return p
    }

    private mutating func roll(_ from: Double, _ to: Double) -> Double {
        dice = dice &* 2_862_933_555_777_941_757 &+ 3_037_000_493
        return from + (to - from) * Double(dice >> 40) / Double(1 << 24)
    }

    /// Moves on by `dt` seconds, in a mood, coloured when `active`, while the whole body travels at (vx, vy) points a second.
    public mutating func advance(_ dt: Double, mood next: BotState, active: Bool = true, vx: Double = 0, vy: Double = 0) {
        guard dt > 0, dt.isFinite else { return }
        if next != mood { enter(next) }
        var left = min(dt, 0.25)   // after a stall, carry on rather than catch up
        while left > 0 {
            let h = min(left, Self.slice)
            left -= h
            step(h, vx, vy)
            // It takes on its colour quickly and lets go of it slowly.
            colour.rate = active ? 1.6 : 0.45
            colour.pull(to: active ? 1 : 0, h)
        }
        publish()
    }

    /// How many pictures a second it takes to look smooth right now. Most of the time it only floats in
    /// place, by less than a pixel a frame, and drawing that at full speed is wasted energy.
    public static let full = 40.0
    public var pace: Double {
        let shifting = abs(gazeX.speed) + abs(gazeY.speed) > 0.25 || abs(stretch.speed) > 0.06
            || abs(trail.speed) > 1.2 || abs(tilt.speed) > 7 || abs(float.speed) > 3
            || abs(smile.speed) + abs(sleep.speed) + abs(thought.speed) + abs(alarm.speed) > 0.08
            || abs(colour.speed) > 0.1
        if shifting || hop > 0 || hopSpeed > 0 { return Self.full }
        // Something is about to start: be ready for it.
        if mood != .sleeping, blinkAt - clock < 0.12 { return Self.full }
        if mood == .working, nextHop - clock < 0.12 { return Self.full }
        return mood == .thinking ? 30 : mood == .sleeping ? 10 : 12
    }

    private mutating func enter(_ next: BotState) {
        mood = next
        switch next {
        case .error: nextShake = clock
        case .working: nextHop = clock + 0.12
        case .idle, .thinking: nextLook = clock + 0.2
        case .sleeping: break
        }
        // Waking up, or being given something to do, is a small stretch.
        if next != .sleeping && next != .error { stretch.speed += 0.9 }
    }

    private func gazeGoal(_ vx: Double, _ vy: Double) -> (x: Double, y: Double) {
        // In flight it looks where it is going.
        let speed = hypot(vx, vy)
        if speed > 140 { return (vx / speed * 0.9, vy / speed * 0.75) }
        switch mood {
        case .idle: return look
        case .working: return (0.35 + 0.15 * look.x, 0.3)
        case .thinking: return (-0.6 + 0.2 * look.x, -0.75)
        case .sleeping, .error: return (0, 0)
        }
    }

    private mutating func step(_ h: Double, _ vx: Double, _ vy: Double) {
        clock += h
        let awake = mood != .sleeping
        let speed = hypot(vx, vy)

        // Looking around, in quick darts with rests between, and blinking.
        if clock >= nextLook {
            look = roll(0, 1) < 0.35 ? (0, 0) : (roll(-0.9, 0.9), roll(-0.7, 0.6))
            nextLook = clock + roll(1.1, 3.4)
        }
        if clock > blinkAt + 0.17 { blinkAt = clock + (roll(0, 1) < 0.18 ? 0.09 : roll(2.2, 5.5)) }

        // Work is a string of little hops, each thrown a bit differently.
        if hop > 0 || hopSpeed > 0 {
            hopSpeed -= Self.gravity * h
            hop += hopSpeed * h
            if hop <= 0 {
                stretch.speed += hopSpeed * 0.075   // lands, and gives
                hop = 0; hopSpeed = 0
                nextHop = clock + roll(0.22, 0.5)
            }
        } else if mood == .working, speed < 140, clock >= nextHop {
            hopSpeed = roll(16, 21)
            stretch.speed += 1.1
        }

        // A shake of the head when something went wrong, and a smaller reminder now and then.
        if mood == .error, clock >= nextShake {
            tilt.speed += tilt.value > 0 ? -150 : 150
            nextShake = clock + roll(3.6, 5)
        }

        let floating: Double = switch mood {
        case .idle, .error: 0.8 + 0.8 * sin(clock * 1.8)
        case .thinking: 0.7 + 0.6 * sin(clock * 2.3)
        case .working: 0
        case .sleeping: 0.2
        }
        float.pull(to: floating, h)

        let breath = mood == .sleeping ? 0.028 * sin(clock * 1.55) - 0.02 : 0
        // Diving stretches it, and so does speed in general.
        stretch.pull(to: breath + min(0.1, speed / 14_000) + min(0.05, abs(vy) / 16_000), h)

        let sway = mood == .thinking ? -5 + 2.2 * sin(clock * 2.1) : 0
        tilt.ring = mood == .error ? 0.16 : 0.45
        tilt.rate = mood == .error ? 3.4 : 1.9
        tilt.pull(to: sway + max(-13, min(13, vx * 0.014)), h)
        trail.pull(to: max(-6, min(6, -vx * 0.006)), h)
        ripple.pull(to: (awake ? 0.55 : 0.2) + min(1.1, speed / 900), h)
        pose.phase += h * (awake ? 2.6 + min(9, speed / 120) : 1.1)

        let g = gazeGoal(vx, vy)
        gazeX.pull(to: g.x, h); gazeY.pull(to: g.y, h)
        smile.pull(to: mood == .working ? 1 : 0, h)
        sleep.pull(to: awake ? 0 : 1, h)
        thought.pull(to: mood == .thinking ? 1 : 0, h)
        alarm.pull(to: mood == .error ? 1 : 0, h)
        // The light stays where it is in the room, so it slides over the glass the other way.
        lightX.pull(to: max(-1, min(1, -vx / 900 - tilt.value / 16)), h)
        lightY.pull(to: max(-1, min(1, -vy / 900)), h)
    }

    private mutating func publish() {
        func share(_ s: Spring) -> Double { max(0, min(1, s.value)) }
        pose.lift = float.value + hop
        pose.stretch = max(-0.16, min(0.2, stretch.value))
        pose.tilt = tilt.value
        pose.gazeX = max(-1, min(1, gazeX.value))
        pose.gazeY = max(-1, min(1, gazeY.value))
        let into = (clock - blinkAt) / 0.17
        pose.lid = into > 0 && into < 1 && mood != .sleeping ? 1 - 0.94 * sin(into * .pi) : 1
        pose.smile = share(smile)
        pose.sleep = share(sleep)
        pose.thought = share(thought)
        pose.alarm = share(alarm)
        pose.trail = trail.value
        pose.ripple = max(0, ripple.value)
        pose.lightX = max(-1, min(1, lightX.value))
        pose.lightY = max(-1, min(1, lightY.value))
        pose.colour = share(colour)
        pose.clock = clock
    }
}
