import Foundation

/// Canopy's shake: quick side-to-side (or up-and-down) swipes of the pointer. A first shake
/// clears what's on screen; shaking on within a moment stops a running task.
///
/// The pointer is sampled at a steady rate. A swing is a run of movement in one direction
/// along the dominant axis; a shake is `swings` swings in a row, each at least `minTravel`
/// points long and fast enough, inside `within` seconds. Slow drags, circles and careful
/// aiming never qualify, because their swings are too slow, too short or turn sideways.
public struct Shake {
    public enum Event: Equatable { case none, first, more }

    public var swings = 5
    public var within: TimeInterval = 1.1
    public var minTravel: Double = 40
    public var minSpeed: Double = 450       // points per second over a swing
    public var holdOff: TimeInterval = 0.9  // after a shake, before the next can count
    /// After a first shake, how long a further shake counts as "more".
    public var moreWindow: TimeInterval = 2.0

    private var last: (x: Double, y: Double, t: TimeInterval)?
    private var swingStart: (x: Double, y: Double, t: TimeInterval)?
    private var sign = 0          // direction of the current swing along `axis`
    private var axis = 0          // 0 horizontal, 1 vertical
    private var turns: [TimeInterval] = []
    private var quietUntil: TimeInterval = 0
    private var firstAt: TimeInterval = -.infinity

    public init() {}

    public mutating func reset() {
        last = nil; swingStart = nil; sign = 0; turns.removeAll()
    }

    /// Feed one pointer position (any coordinate space, in points).
    public mutating func feed(x: Double, y: Double, at t: TimeInterval) -> Event {
        defer { last = (x, y, t) }
        guard let prev = last else { swingStart = (x, y, t); return .none }
        if t - prev.t > 0.25 || hypot(x - prev.x, y - prev.y) > 600 { reset(); swingStart = (x, y, t); return .none }
        let dx = x - prev.x, dy = y - prev.y
        guard hypot(dx, dy) > 0.5 else { return .none }
        let stepAxis = abs(dx) >= abs(dy) ? 0 : 1
        let step = stepAxis == 0 ? dx : dy
        let stepSign = step > 0 ? 1 : -1

        if sign == 0 { sign = stepSign; axis = stepAxis; swingStart = prev; return .none }
        // A sideways turn (circling, moving to a new spot) starts over.
        if stepAxis != axis && abs(step) > 3 { reset(); swingStart = (x, y, t); sign = stepSign; axis = stepAxis; return .none }
        guard stepSign != sign, let start = swingStart else { return .none }

        // The swing that just ended: long and fast enough?
        let travel = abs(axis == 0 ? prev.x - start.x : prev.y - start.y)
        let speed = travel / max(prev.t - start.t, 0.001)
        if travel >= minTravel && speed >= minSpeed { turns.append(t) } else { turns.removeAll() }
        sign = stepSign
        swingStart = prev
        turns.removeAll { t - $0 > within }

        guard turns.count >= swings - 1, t >= quietUntil else { return .none }
        reset()
        quietUntil = t + holdOff
        if t - firstAt <= moreWindow { firstAt = -.infinity; return .more }
        firstAt = t
        return .first
    }
}
