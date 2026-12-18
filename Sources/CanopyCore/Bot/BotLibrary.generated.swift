// The public build's stand-in companion: one plain round body in two greys.
// Prototyper's bots (their shapes and colours) are Prototyper's artwork and ship only in Prototyper's own
// releases; see TRADEMARKS.md. To give your build its own look, replace the outline and colours below.

public enum BotTone: String, CaseIterable, Sendable {
    case sky
    case pale
}

public enum BotBody: String, CaseIterable, Sendable {
    case ghost
}

extension BotPaint {
    public static func of(_ tone: BotTone) -> BotPaint {
        switch tone {
        case .sky: return BotPaint(base: "#9AA4B2", light: "#B4BCC7", shade: "#7D8898", feature: "#1F2329", edge: "#6B7584", pill: "#5E6775")
        case .pale: return BotPaint(base: "#D3D8DF", light: "#E8EBEF", shade: "#B3BBC6", feature: "#1F2329", edge: "#7F8896", pill: "#5E6775")
        }
    }
}

extension BodySpec {
    public static func of(_ body: BotBody) -> BodySpec {
        switch body {
        // A circle of radius 21 around (32, 36), as four curves.
        case .ghost: return BodySpec(outline: "M32 15C43.6 15 53 24.4 53 36C53 47.6 43.6 57 32 57C20.4 57 11 47.6 11 36C11 24.4 20.4 15 32 15Z", faceX: 32, faceY: 34, span: 7.5, scale: 1.38, foot: 57)
        }
    }
}
