import CanopyCore
import Foundation
import Testing

/// Pointer samples at 120 Hz along a path given as a function of time.
private func run(_ shake: inout Shake, seconds: Double, from t0: Double = 0, _ path: (Double) -> (Double, Double)) -> [Shake.Event] {
    var events: [Shake.Event] = []
    var t = 0.0
    while t <= seconds {
        let (x, y) = path(t)
        let e = shake.feed(x: x, y: y, at: t0 + t)
        if e != .none { events.append(e) }
        t += 1.0 / 120
    }
    return events
}

@Test func aQuickWiggleIsAShake() {
    var s = Shake()
    // 4 Hz side to side, 70 pt each way: about 560 pt/s.
    let events = run(&s, seconds: 1.2) { t in (500 + 70 * sin(2 * .pi * 4 * t), 300) }
    #expect(events.first == .first)
    // Shaking on, right after: the second stage.
    let more = run(&s, seconds: 1.2, from: 1.3) { t in (500 + 70 * sin(2 * .pi * 4 * t), 300 + 0 * t) }
    #expect(more.contains(.more))
}

@Test func ordinaryMovesAreNotShakes() {
    var s = Shake()
    // A straight drag across the screen.
    #expect(run(&s, seconds: 1.5) { t in (100 + 600 * t, 200 + 100 * t) }.isEmpty)
    // Circling around a spot.
    #expect(run(&s, seconds: 2, from: 2) { t in (500 + 80 * cos(2 * .pi * 2 * t), 400 + 80 * sin(2 * .pi * 2 * t)) }.isEmpty)
    // A slow back and forth (reading along a line).
    #expect(run(&s, seconds: 3, from: 5) { t in (500 + 60 * sin(2 * .pi * 0.8 * t), 300) }.isEmpty)
    // A tiny tremble.
    #expect(run(&s, seconds: 2, from: 9) { t in (500 + 8 * sin(2 * .pi * 6 * t), 300) }.isEmpty)
}

@Test func picksAreDescribedAndMarked() {
    let row = Rect(x: 100, y: 200, width: 600, height: 40)
    let picks = [Pick(number: 1, appName: "Mail", pid: 7, role: "AXRow", text: "Mobbin · Help us improve Sites", frame: row)]
    let text = Pick.describe(picks) ?? ""
    #expect(text.contains("1. Mail: Row \"Mobbin · Help us improve Sites\""))
    #expect(Pick.describe([]) == nil)
    var s = AppSnapshot(appName: "Mail", bundleID: nil, pid: 7, windowTitle: nil, windowFrame: Rect(x: 0, y: 0, width: 1000, height: 800),
                        elements: [UIElement(index: 0, depth: 0, role: "AXRow", frame: Rect(x: 100.5, y: 200, width: 600, height: 40)),
                                   UIElement(index: 1, depth: 0, role: "AXRow", frame: Rect(x: 100, y: 240, width: 600, height: 40))],
                        screenshotPNG: nil, screenshotWidth: 0, screenshotHeight: 0)
    Pick.mark(&s, picks: picks)
    #expect(s.elements[0].pick == 1 && s.elements[1].pick == nil)
    #expect(s.render().contains("[0] Row (picked 1)"))
}
