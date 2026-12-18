import CanopyCore
import SwiftUI

/// Everything the companion view shows. Owned by the controller.
@MainActor
final class CompanionModel: ObservableObject {
    @Published var phase: CompanionPhase = .idle
    @Published var glyph: ToolGlyph?
    @Published var look: BotConfig = .prototyperGhost
    /// A short line under the pill (from the agent's say, or a hint).
    @Published var bubble: String?
    /// A pending question with its options.
    @Published var question: String?
    @Published var options: [String] = []
    /// The final answer, kept on screen until dismissed.
    @Published var result: String?
    /// Files the job made (its output folder), shown under the answer.
    @Published var resultFiles: [URL] = []
    /// What to ask next, under the first few answers.
    @Published var nextSteps: [String] = []
    /// The notch carries the words (what it's doing, what it says, answers): the bot only points,
    /// with its glyph. Questions and countdowns stay at the bot, next to what they are about.
    @Published var wordsInNotch = false
    /// The task's plan (also on the sticky note), for the notch.
    @Published var plan: TaskPlan?
    /// The ask field's text.
    @Published var draft: String = ""
    /// How fast it is flying. Read by the bot on every frame, so it isn't published.
    let flight = BotFlight()
    /// Dozing after the pointer has been still for a while.
    @Published var dozing = false
    /// A step that runs by itself unless cancelled (the undo window).
    @Published var countdown: Countdown?
    /// A task of Canopy's own is running, so the pill offers Stop.
    @Published var canStop = false
    /// Which side of the bot the pill and cards are on (they move away from screen edges).
    @Published var side = CompanionLayout.Side()
    /// Things the user pointed at while asking.
    @Published var pickCount = 0

    /// The pill row's frame in panel coordinates (top-left), for click routing:
    /// the panel takes clicks only while the pointer is over it.
    var controlsFrame: CGRect = .zero
    /// Everything beside the bot (pill, card, bubble) in panel coordinates, to keep on screen.
    var contentFrame: CGRect = .zero
    var controlsClickable: Bool {
        countdown != nil || (canStop && phase.caption != nil && phase.isBusy)
    }

    struct Countdown: Equatable {
        var summary: String
        var total: Double
        var start: Double
        var pausedFor: Double = 0
        var hoverStart: Double?
        /// Seconds left; time spent with the pointer on it does not count.
        func remaining(at time: Double) -> Double {
            let paused = pausedFor + (hoverStart.map { time - $0 } ?? 0)
            return max(0, total - (time - start - paused))
        }
    }

    var botState: BotState {
        if case .idle = phase, dozing { return .sleeping }
        return phase.botState
    }

    /// Larger while it has something to say or do; small while trailing.
    var botSize: CGFloat {
        switch phase {
        case .idle: return 22
        default: return 30
        }
    }

    /// True when the panel must take clicks and keys.
    var isInteractive: Bool {
        if case .asking = phase { return true }
        return question != nil || result != nil
    }

    private var bubbleTimer: Timer?

    /// Show a passing line long enough to read: about 4 s plus a word-reading pace.
    func flash(_ text: String) {
        flash(text, seconds: min(20, 3 + Double(text.count) * 0.06))
    }

    func flash(_ text: String, seconds: TimeInterval) {
        bubble = text
        bubbleTimer?.invalidate()
        bubbleTimer = Timer.scheduledTimer(withTimeInterval: seconds, repeats: false) { [weak self] _ in
            MainActor.assumeIsolated {
                if self?.bubble == text { self?.bubble = nil }
            }
        }
    }
}
