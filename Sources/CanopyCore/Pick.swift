import Foundation

/// Something the user pointed at while asking (a message row, a cell, a button), sent with the
/// request so "archive these" means exactly those.
public struct Pick: Equatable, Sendable {
    public var number: Int
    public var appName: String
    public var pid: Int32
    public var role: String
    /// The words on it (a row's sender and subject), masked and short.
    public var text: String?
    /// Global screen frame in points, top-left origin.
    public var frame: Rect

    public init(number: Int, appName: String, pid: Int32, role: String, text: String?, frame: Rect) {
        self.number = number; self.appName = appName; self.pid = pid; self.role = role
        self.text = text.map { SecretMasker.mask(String($0.prefix(120))) }
        self.frame = frame
    }

    /// The same thing on screen: same app and role, and (nearly) the same frame.
    public func matches(_ e: UIElement, pid: Int32) -> Bool {
        guard pid == self.pid, e.role == role else { return false }
        return abs(e.frame.x - frame.x) < 2 && abs(e.frame.y - frame.y) < 2
            && abs(e.frame.width - frame.width) < 2 && abs(e.frame.height - frame.height) < 2
    }

    /// The lines added to the user's request.
    public static func describe(_ picks: [Pick]) -> String? {
        guard !picks.isEmpty else { return nil }
        var lines = ["The user pointed at these while asking (\"these\", \"this\" and \"them\" mean them). In get_app_state they are marked \"picked 1\", \"picked 2\" and so on:"]
        for p in picks {
            let role = p.role.hasPrefix("AX") ? String(p.role.dropFirst(2)) : p.role
            lines.append("\(p.number). \(p.appName): \(role)" + (p.text.map { " \"\($0)\"" } ?? ""))
        }
        return lines.joined(separator: "\n")
    }

    /// Mark picked elements in a snapshot of app `pid`.
    public static func mark(_ snapshot: inout AppSnapshot, picks: [Pick]) {
        guard !picks.isEmpty else { return }
        for i in snapshot.elements.indices {
            snapshot.elements[i].pick = picks.first { $0.matches(snapshot.elements[i], pid: snapshot.pid) }?.number
        }
    }
}
