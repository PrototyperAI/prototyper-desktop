import Foundation

/// A picture as brightness, 0 dark .. 1 light, row by row.
public struct Gray: Sendable, Equatable {
    public let width: Int
    public let height: Int
    public var values: [Float]

    public init(width: Int, height: Int, values: [Float]) {
        precondition(values.count == width * height)
        self.width = width; self.height = height; self.values = values
    }

    /// The same picture, smaller: each new pixel the average of the ones it covers.
    public func shrunk(toWidth w: Int) -> Gray {
        guard w < width, w > 0 else { return self }
        let h = max(1, Int((Double(height) * Double(w) / Double(width)).rounded()))
        var out = [Float](repeating: 0, count: w * h)
        var count = [Float](repeating: 0, count: w * h)
        for y in 0..<height {
            let ty = min(h - 1, y * h / height)
            for x in 0..<width {
                let i = ty * w + min(w - 1, x * w / width)
                out[i] += values[y * width + x]
                count[i] += 1
            }
        }
        for i in out.indices where count[i] > 0 { out[i] /= count[i] }
        return Gray(width: w, height: h, values: out)
    }
}

/// How a window's picture got from `then` to `now`: unchanged, scrolled (part of it moved by the same distance),
/// or changed some other way (a new page, a panel opened). Drawings use it to stay on the things they point at.
public enum ScrollMatch {
    public enum Outcome: Equatable, Sendable {
        case same
        /// The content inside `region` (where it is now) moved by dx, dy, in the pictures' pixels.
        case scrolled(dx: Double, dy: Double, region: Rect)
        case changed
    }

    /// Brightness steps smaller than this are noise (antialiasing, a blinking caret, compression).
    static let tolerance: Float = 0.08
    /// Less than this share of the window changed: it is the same.
    public static let sameShare = 0.02
    nonisolated(unsafe) public static var debug = false

    public static func compare(_ then: Gray, _ now: Gray) -> Outcome {
        guard then.width == now.width, then.height == now.height, then.width > 8, then.height > 8 else { return .changed }
        // Find the distance roughly on a small picture, then exactly on a larger one. Every step goes by how well
        // the dark and light parts line up (correlation), so evenly spaced lines of text can't pass for a scroll.
        let coarseW = min(then.width, 128), fineW = min(then.width, 640)
        let a1 = then.shrunk(toWidth: coarseW), b1 = now.shrunk(toWidth: coarseW)
        let moved1 = changedCells(a1, b1)
        // a caret, a hover, a spinner: too little to be a new page or a scroll worth following
        if Double(moved1.count) < sameShare * Double(a1.values.count) { return .same }
        var rough = (dx: 0.0, dy: 0.0, r: -2.0)
        for my in -a1.height / 2...a1.height / 2 {
            for mx in -a1.width / 16...a1.width / 16 where mx != 0 || my != 0 {
                let r = correlation(a1, b1, cells: moved1, dx: Double(mx), dy: Double(my))
                if r > rough.r + 0.002 || (r > rough.r - 0.002 && abs(Double(mx)) + abs(Double(my)) < abs(rough.dx) + abs(rough.dy)) {
                    rough = (Double(mx), Double(my), max(r, rough.r))
                }
            }
        }
        if debug { print("coarse \(a1.width)x\(a1.height): changed \(moved1.count), best \(rough.dx),\(rough.dy) r \(rough.r)") }
        guard rough.r >= 0.5 else { return .changed }

        let a2 = coarseW == fineW ? a1 : then.shrunk(toWidth: fineW)
        let b2 = coarseW == fineW ? b1 : now.shrunk(toWidth: fineW)
        let k = Double(a2.width) / Double(a1.width)
        let moved2 = coarseW == fineW ? moved1 : changedCells(a2, b2)
        var fine = (dx: (rough.dx * k).rounded(), dy: (rough.dy * k).rounded(), r: -2.0)
        // half pixels near the rough answer (a move between two pixels lines up with neither), then quarters
        for step in [0.5, 0.25] {
            let reach = step == 0.5 ? 2 * (Int(k.rounded(.up)) + 1) : 1
            let (cx, cy) = (fine.dx, fine.dy)
            for qy in -reach...reach {
                for qx in -reach...reach {
                    let mx = cx + Double(qx) * step, my = cy + Double(qy) * step
                    guard mx != 0 || my != 0 else { continue }
                    let r = correlation(a2, b2, cells: moved2, dx: mx, dy: my)
                    if r > fine.r { fine = (mx, my, r) }
                }
            }
        }
        if debug { print("fine \(a2.width)x\(a2.height): changed \(moved2.count), best \(fine.dx),\(fine.dy) r \(fine.r)") }
        guard fine.r >= minCorrelation else { return .changed }

        // Where the moved content is now: the changed cells it explains, as one box.
        var x0 = Int.max, y0 = Int.max, x1 = Int.min, y1 = Int.min
        let w = a2.width, h = a2.height
        for p in moved2 {
            let x = p % w, y = p / w
            let sx = Int((Double(x) - fine.dx).rounded()), sy = Int((Double(y) - fine.dy).rounded())
            guard sx >= 0, sx < w, sy >= 0, sy < h, abs(b2.values[p] - a2.values[sy * w + sx]) <= 0.2 else { continue }
            x0 = min(x0, x); y0 = min(y0, y); x1 = max(x1, x); y1 = max(y1, y)
        }
        guard x0 <= x1 else { return .changed }
        let back = Double(then.width) / Double(a2.width)
        let region = Rect(x: Double(x0) * back, y: Double(y0) * back,
                          width: Double(x1 - x0 + 1) * back, height: Double(y1 - y0 + 1) * back)
        return .scrolled(dx: fine.dx * back, dy: fine.dy * back, region: region)
    }

    /// The cells (indexes into `now`) whose brightness changed.
    static func changedCells(_ a: Gray, _ b: Gray) -> [Int] {
        var out: [Int] = []
        for i in a.values.indices where abs(a.values[i] - b.values[i]) > tolerance { out.append(i) }
        return out
    }

    /// How well the changed cells of `now` follow `then` moved by dx, dy (Pearson, -1 .. 1), with `then` sampled
    /// between its pixels. Blank landing on blank counts for little: what matters is that dark and light line up.
    /// A move that leaves most of the cells without anything to compare with doesn't count.
    static func correlation(_ a: Gray, _ b: Gray, cells: [Int], dx: Double, dy: Double) -> Double {
        let w = a.width, h = a.height
        var n = 0.0, sa = 0.0, sb = 0.0, saa = 0.0, sbb = 0.0, sab = 0.0
        a.values.withUnsafeBufferPointer { av in
            b.values.withUnsafeBufferPointer { bv in
                for p in cells {
                    let x = Double(p % w) - dx, y = Double(p / w) - dy
                    let x0 = Int(x.rounded(.down)), y0 = Int(y.rounded(.down))
                    guard x0 >= 0, y0 >= 0, x0 + 1 < w, y0 + 1 < h else { continue }
                    let fx = x - Double(x0), fy = y - Double(y0), i = y0 * w + x0
                    let va = (Double(av[i]) * (1 - fx) + Double(av[i + 1]) * fx) * (1 - fy)
                        + (Double(av[i + w]) * (1 - fx) + Double(av[i + w + 1]) * fx) * fy
                    let vb = Double(bv[p])
                    n += 1; sa += va; sb += vb; saa += va * va; sbb += vb * vb; sab += va * vb
                }
            }
        }
        guard n > 10, n >= 0.4 * Double(cells.count) else { return -1 }
        let cov = sab - sa * sb / n, varA = saa - sa * sa / n, varB = sbb - sb * sb / n
        return varA > 1e-9 && varB > 1e-9 ? cov / (varA * varB).squareRoot() : 0
    }
    /// A scroll lines up at least this well; another page doesn't.
    static let minCorrelation = 0.8
}
