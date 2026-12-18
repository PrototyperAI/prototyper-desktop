import Foundation
import Testing
@testable import CanopyCore

/// A window like a document viewer: a toolbar on top and a sidebar on the right that stay put, and a page of
/// "words" (dark bars on white) that scrolls by `scroll` points.
private func window(scroll: Int, w: Int = 1280, h: Int = 800, seed: UInt64 = 7, page: Int = 0) -> Gray {
    var rng = seed &+ UInt64(page) &* 977
    func next() -> Int { rng = rng &* 6364136223846793005 &+ 1442695040888963407; return Int((rng >> 33) % 1000) }
    let pageH = 3000
    var doc = [Float](repeating: 1, count: w * pageH)
    var y = 10
    while y < pageH - 30 {
        var x = 40 + next() % 30
        let lineH = 14 + next() % 6
        while x < w - 330 {
            let word = 20 + next() % 90
            let tone = Float(next() % 40) / 100
            for yy in y..<(y + lineH) { for xx in x..<min(w - 320, x + word) { doc[yy * w + xx] = tone } }
            x += word + 8 + next() % 10
        }
        y += lineH + 10 + (next() % 9 == 0 ? 40 : 0)
    }
    var out = [Float](repeating: 1, count: w * h)
    for yy in 0..<h {
        for xx in 0..<w {
            if yy < 70 { out[yy * w + xx] = (xx / 40) % 2 == 0 ? 0.85 : 0.6; continue }          // toolbar
            if xx >= w - 300 { out[yy * w + xx] = (yy / 25) % 3 == 0 ? 0.3 : 0.95; continue }   // sidebar
            out[yy * w + xx] = doc[(yy + scroll) * w + xx]
        }
    }
    return Gray(width: w, height: h, values: out)
}

@Test func anUnchangedWindowIsTheSame() {
    #expect(ScrollMatch.compare(window(scroll: 400), window(scroll: 400)) == .same)
}

@Test func aScrollIsMeasuredAndOnlyThePageMoves() throws {
    for (from, to) in [(400, 437), (400, 350), (800, 1013), (400, 403)] {
        guard case let .scrolled(dx, dy, region) = ScrollMatch.compare(window(scroll: from), window(scroll: to)) else {
            Issue.record("no scroll found for \(from) → \(to)"); continue
        }
        // scrolling the page down by n moves what was on it up by n
        #expect(abs(dy - Double(from - to)) <= 2, "\(from) → \(to): dy \(dy)")
        #expect(abs(dx) <= 2)
        // the toolbar and the sidebar are not part of what moved
        #expect(region.y >= 60, "region \(region)")
        #expect(region.x + region.width <= 1280 - 290, "region \(region)")
    }
}

@Test func anotherPageIsAChangeNotAScroll() {
    #expect(ScrollMatch.compare(window(scroll: 400), window(scroll: 400, page: 1)) == .changed)
    let small = window(scroll: 400).shrunk(toWidth: 640)
    #expect(ScrollMatch.compare(window(scroll: 400), small) == .changed)
}

@Test func smallPicturesWork() {
    let a = window(scroll: 400).shrunk(toWidth: 320), b = window(scroll: 460).shrunk(toWidth: 320)
    guard case let .scrolled(_, dy, _) = ScrollMatch.compare(a, b) else { Issue.record("no scroll"); return }
    #expect(abs(dy + 15) <= 1.5)   // 60 points at a quarter of the size
}

