import Foundation

/// Where a task's time goes: starting the engine, the model thinking, reading apps, screenshots,
/// acting and waiting for apps to settle. Written to the job's report and to Jobs/timings.jsonl.
@MainActor
public final class StepClock {
    public private(set) var started = Date()
    private var spans: [String: (count: Int, seconds: Double)] = [:]
    private var order: [String] = []

    public init() {}

    public func begin() { started = Date(); spans = [:]; order = [] }

    public func add(_ kind: String, _ seconds: Double) {
        if spans[kind] == nil { order.append(kind) }
        let s = spans[kind] ?? (0, 0)
        spans[kind] = (s.count + 1, s.seconds + seconds)
    }

    @discardableResult
    public func time<T>(_ kind: String, _ work: () async throws -> T) async rethrows -> T {
        let t = Date()
        defer { add(kind, Date().timeIntervalSince(t)) }
        return try await work()
    }

    public func seconds(_ kind: String) -> Double { spans[kind]?.seconds ?? 0 }
    public func count(_ kind: String) -> Int { spans[kind]?.count ?? 0 }
    public var total: Double { Date().timeIntervalSince(started) }

    /// "Took 21.4 s: model 14.0 s, reading apps 2.1 s (5×), …". The model's share is what's left
    /// after everything measured, so it includes the network.
    public func summary() -> String {
        let total = self.total
        let inner = ["start", "tools"].reduce(0) { $0 + seconds($1) }
        var parts = ["model \(Self.f(max(0, total - inner)))"]
        for k in order where k != "tools" {
            let n = count(k)
            parts.append("\(Self.label(k)) \(Self.f(seconds(k)))" + (n > 1 ? " (\(n)×)" : ""))
        }
        return "Took \(Self.f(total)): " + parts.joined(separator: ", ")
    }

    /// One line for Jobs/timings.jsonl.
    public func record(engine: String, request: String, outcome: String) {
        var o: [String: Any] = ["at": ISO8601DateFormatter().string(from: started), "engine": engine,
                                "request": String(request.prefix(80)), "outcome": outcome, "total": Self.r(total)]
        for (k, v) in spans { o[k] = Self.r(v.seconds); o[k + "_n"] = v.count }
        o["model"] = Self.r(max(0, total - seconds("start") - seconds("tools")))
        guard let data = try? JSONSerialization.data(withJSONObject: o, options: [.sortedKeys]) else { return }
        Jobs.append(String(decoding: data, as: UTF8.self) + "\n", to: Jobs.root.appendingPathComponent("timings.jsonl"))
    }

    static func label(_ k: String) -> String {
        ["start": "starting", "read": "reading apps", "screenshot": "screenshots", "act": "acting",
         "settle": "waiting for apps", "approve": "waiting for you", "ahead": "read ahead", "opening": "first look", "connected": "connected tools"][k] ?? k
    }
    static func f(_ s: Double) -> String { String(format: "%.1f s", s) }
    static func r(_ s: Double) -> Double { (s * 100).rounded() / 100 }
}
