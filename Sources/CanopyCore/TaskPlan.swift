import Foundation

/// The agent's list of steps for a longer task, shown to the user on a sticky note while it works.
public struct TaskPlan: Equatable, Sendable {
    public var steps: [String]
    /// Finished steps, by position (0-based).
    public var done: Set<Int>

    public static let maxSteps = 12
    public static let maxLength = 80

    public init(steps: [String], done: Set<Int> = []) {
        self.steps = Array(steps.prefix(Self.maxSteps)).map { s in
            let t = s.trimmingCharacters(in: .whitespacesAndNewlines)
            return t.count > Self.maxLength ? String(t.prefix(Self.maxLength - 1)) + "…" : t
        }
        let count = self.steps.count
        self.done = done.filter { $0 >= 0 && $0 < count }
    }

    /// The step being worked on: the first one not done.
    public var current: Int? { steps.indices.first { !done.contains($0) } }
    public var finished: Bool { !steps.isEmpty && done.count == steps.count }

    /// "2 of 5 done; next: Archive the selected emails."
    public var summary: String {
        var s = "\(done.count) of \(steps.count) done"
        if let c = current { s += "; next: \(steps[c])" }
        return s
    }
}
