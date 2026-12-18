import Foundation

public enum Deadline {
    /// Run `work`, but give up after `seconds`. Unlike a task group this returns on
    /// time even when `work` ignores cancellation (ScreenCaptureKit can wait forever
    /// on a permission prompt).
    public static func race<T: Sendable>(_ seconds: Double, _ what: String,
                                         _ work: @escaping @Sendable () async throws -> T) async throws -> T {
        try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<T, Error>) in
            let once = Once()
            let worker = Task {
                do {
                    let value = try await work()
                    if once.claim() { continuation.resume(returning: value) }
                } catch {
                    if once.claim() { continuation.resume(throwing: error) }
                }
            }
            Task {
                try? await Task.sleep(nanoseconds: UInt64(seconds * 1_000_000_000))
                if once.claim() {
                    worker.cancel()
                    continuation.resume(throwing: ActionError("\(what) took longer than \(Int(seconds)) s, so Prototyper Desktop gave up on it."))
                }
            }
        }
    }
}

final class Once: @unchecked Sendable {
    private let lock = NSLock()
    private var done = false
    func claim() -> Bool {
        lock.lock(); defer { lock.unlock() }
        if done { return false }
        done = true
        return true
    }
}
