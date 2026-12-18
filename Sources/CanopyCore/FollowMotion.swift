import Foundation

/// How the companion travels after its target: trailing the pointer while idle, and flying to
/// the element it is about to act on. It always glides; nothing here ever teleports it.
public enum FollowStyle: String, CaseIterable, Sendable {
    /// Stays right by the target.
    case close
    /// Glides after it and settles without overshooting. The default for following the pointer.
    case calm
    /// Hangs from it on a spring: arrives a little late, swings past once.
    /// Used for flights to an element.
    case lively
}

/// Position from one frame to the next, chasing a target.
/// Units are points and seconds. How the body leans and trails on the way is BotMotion's.
///
/// Every style is a spring described by how quickly it responds (`frequency`, in cycles per
/// second) and how much it rings (`ratio`: 1 settles with no overshoot, below 1 swings past).
/// Close and calm are critically damped, so they ease in without a wobble; lively is under-damped.
/// The spring is integrated in small fixed slices, so it behaves the same at any frame rate.
public struct FollowMotion: Sendable {
    public var style: FollowStyle

    public private(set) var x: Double = 0
    public private(set) var y: Double = 0
    /// Points per second.
    public private(set) var vx: Double = 0
    public private(set) var vy: Double = 0

    /// Response and ringing per style.
    static func tuning(_ style: FollowStyle) -> (frequency: Double, ratio: Double) {
        switch style {
        case .close: return (6.5, 1.0)
        case .calm: return (2.6, 1.0)
        case .lively: return (1.55, 0.72)
        }
    }
    static let slice: Double = 1.0 / 240

    public init(style: FollowStyle = .calm) {
        self.style = style
    }

    /// Distance to a target, for "has it arrived?".
    public func distance(toX tx: Double, y ty: Double) -> Double {
        hypot(tx - x, ty - y)
    }

    /// Current speed in points per second.
    public var speed: Double { hypot(vx, vy) }

    /// Places the companion without motion: only for its very first appearance.
    public mutating func jump(toX x: Double, y: Double) {
        self.x = x
        self.y = y
        vx = 0; vy = 0
    }

    public mutating func step(towardX tx: Double, y ty: Double, dt: Double) {
        guard dt > 0, dt.isFinite else { return }
        let (f, zeta) = Self.tuning(style)
        let omega = 2 * Double.pi * f
        var remaining = min(dt, 0.25)   // after a stall, carry on from where it was rather than leaping
        while remaining > 0 {
            let h = min(remaining, Self.slice)
            remaining -= h
            // a = ω²(target − x) − 2ζω·v, then velocity first (semi-implicit Euler) for stability
            vx += (omega * omega * (tx - x) - 2 * zeta * omega * vx) * h
            vy += (omega * omega * (ty - y) - 2 * zeta * omega * vy) * h
            x += vx * h
            y += vy * h
        }
    }
}
