import Foundation

// The companion: a soft body, two eyes and five moods. The shapes and colours are Prototyper's, generated into
// BotLibrary.generated.swift; how it moves is BotMotion, and how it is drawn is BotView.

public enum BotState: String, CaseIterable, Sendable {
    case idle, working, thinking, sleeping, error
}

/// A bot's look: a body and a tone, nothing else.
public struct BotConfig: Equatable, Sendable {
    public var body: BotBody
    public var tone: BotTone
    public init(body: BotBody, tone: BotTone) { self.body = body; self.tone = tone }

    /// The default companion: Prototyper's ghost, in sky blue like the app icon.
    public static let prototyperGhost = BotConfig(body: .ghost, tone: .sky)
}

/// Colours for one tone, as sRGB hex.
public struct BotPaint: Equatable, Sendable {
    public let base: String
    public let light: String
    public let shade: String
    /// Eyes and marks drawn on the body.
    public let feature: String
    /// A 1px same-hue edge for light backgrounds, when the tone needs one.
    public let edge: String?
    /// The name pill: white text on this colour clears 4.5:1.
    public let pill: String
}

/// One body in a 64×64 stage: its outline, where its eyes sit, and its feet.
public struct BodySpec: Equatable, Sendable {
    public static let view: Double = 64
    public let outline: String
    public let faceX: Double
    public let faceY: Double
    /// Each eye sits at faceX ± span.
    public let span: Double
    public let scale: Double
    /// Lowest point: the origin of squash and stretch.
    public let foot: Double
}

// MARK: - Path

/// The outline as drawing commands, parsed from the SVG path the generator wrote
/// (M, L, C and Z occur).
public enum PathCommand: Equatable, Sendable {
    case move(Double, Double)
    case line(Double, Double)
    case curve(Double, Double, Double, Double, Double, Double)
    case close
}

public enum OutlinePath {
    public static func parse(_ d: String) -> [PathCommand] {
        var commands: [PathCommand] = []
        var numbers: [Double] = []
        var op: Character?
        var token = ""

        func flushToken() {
            if !token.isEmpty, let n = Double(token) { numbers.append(n) }
            token = ""
        }
        func flushOp() {
            flushToken()
            guard let o = op else { return }
            switch o {
            case "M":
                var i = 0
                while i + 1 < numbers.count { commands.append(.move(numbers[i], numbers[i + 1])); i += 2 }
            case "L":
                var i = 0
                while i + 1 < numbers.count { commands.append(.line(numbers[i], numbers[i + 1])); i += 2 }
            case "C":
                var i = 0
                while i + 5 < numbers.count {
                    commands.append(.curve(numbers[i], numbers[i + 1], numbers[i + 2], numbers[i + 3], numbers[i + 4], numbers[i + 5]))
                    i += 6
                }
            case "Z", "z":
                commands.append(.close)
            default: break
            }
            numbers = []
        }

        for ch in d {
            if ch.isLetter {
                flushOp()
                op = ch
            } else if ch == " " || ch == "," {
                flushToken()
            } else if ch == "-" && !token.isEmpty && token.last != "e" {
                flushToken()
                token.append(ch)
            } else {
                token.append(ch)
            }
        }
        flushOp()
        return commands
    }
}
