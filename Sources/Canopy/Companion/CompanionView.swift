import AppKit
import CanopyCore
import SwiftUI

/// Geometry shared by the view and the panel.
enum CompanionLayout {
    /// Room for the pill and cards on any side of the bot.
    static let panelSize = CGSize(width: 920, height: 880)
    /// The bot's centre, in the middle of the panel. It never moves inside the panel: switching
    /// the side the cards are on only rearranges them, so the bot itself never jumps.
    static let anchor = CGPoint(x: panelSize.width / 2, y: panelSize.height / 2)
    /// From the bot's centre to where the pill starts (beside it) and to the pill's top.
    static let gap: CGFloat = 6
    static let rise: CGFloat = 12

    /// Which side of the bot the pill and cards go: right and below unless the bot is near the
    /// right or bottom edge of the screen.
    struct Side: Equatable {
        var left = false
        var above = false
    }

    /// The bot's centre in the panel: the same on every side.
    static func anchor(_ side: Side) -> CGPoint { anchor }
}

/// The companion: the bot where a pointer's tip would be, a name pill beside it in
/// the bot's own tone (after Prototyper's agent cursor), and below that the ask
/// field, a question, or a speech bubble in Liquid Glass.
struct CompanionView: View {
    @ObservedObject var model: CompanionModel
    var onSubmit: (String) -> Void
    var onCancelAsk: () -> Void
    var onAnswer: (Int?) -> Void
    var onDismissResult: () -> Void = {}
    var onStop: () -> Void = {}
    var onCountdown: (Bool) -> Void = { _ in }
    var onCountdownHover: (Bool) -> Void = { _ in }

    @FocusState private var fieldFocused: Bool

    var body: some View {
        let paint = BotPaint.of(model.look.tone)
        ZStack(alignment: .topLeading) {
            Color.clear

            BotView(config: model.look, state: model.botState, size: model.botSize, active: model.phase != .idle, flight: model.flight)
                .frame(width: 0, height: 0)  // centred on the anchor point
                .position(CompanionLayout.anchor(model.side))
                .animation(.spring(response: 0.25, dampingFraction: 0.7), value: model.botSize)

            VStack(alignment: model.side.left ? .trailing : .leading, spacing: 8) {
                // Above the bot, the pill goes last so it stays next to the bot.
                if !model.side.above { pillRow(paint) }
                card
                if model.side.above { pillRow(paint) }
            }
            // The whole pill-and-card stack, so the controller can keep all of it on screen.
            .onGeometryChange(for: CGRect.self) { $0.frame(in: .named("panel")) } action: { model.contentFrame = $0 }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: contentAlignment)
            .padding(model.side.left ? .trailing : .leading, CompanionLayout.anchor.x + model.botSize / 2 + CompanionLayout.gap)
            .padding(model.side.above ? .bottom : .top, CompanionLayout.anchor.y - CompanionLayout.rise)
        }
        .frame(width: CompanionLayout.panelSize.width, height: CompanionLayout.panelSize.height, alignment: .topLeading)
        .coordinateSpace(.named("panel"))
        .animation(.easeOut(duration: 0.18), value: model.phase)
        .animation(.easeOut(duration: 0.18), value: model.countdown == nil)
        .animation(.easeOut(duration: 0.18), value: model.bubble)
        .animation(.easeOut(duration: 0.18), value: model.question)
        .animation(.easeOut(duration: 0.18), value: model.result)
        .animation(.spring(duration: 0.35, bounce: 0.15), value: model.side)  // cards glide to the other side
    }

    private var contentAlignment: Alignment {
        switch (model.side.left, model.side.above) {
        case (false, false): return .topLeading
        case (true, false): return .topTrailing
        case (false, true): return .bottomLeading
        case (true, true): return .bottomTrailing
        }
    }

    private var cardAnchor: UnitPoint {
        switch (model.side.left, model.side.above) {
        case (false, false): return .topLeading
        case (true, false): return .topTrailing
        case (false, true): return .bottomLeading
        case (true, true): return .bottomTrailing
        }
    }

    @ViewBuilder private func pillRow(_ paint: BotPaint) -> some View {
                Group {
                    if let c = model.countdown {
                        countdownPill(c, color: Color(hex: paint.pill))
                    } else if model.wordsInNotch, model.phase.caption != nil, !model.phase.keepsWordsAtBot {
                        // The words are in the notch; here only the tool's glyph, beside the bot.
                        if let g = model.glyph, model.phase != .idle {
                            Image(systemName: g.symbol)
                                .font(.system(size: 10, weight: .bold))
                                .foregroundStyle(.white)
                                .frame(width: 20, height: 20)
                                .background(Circle().fill(Color(hex: paint.pill)))
                                .shadow(color: .black.opacity(0.18), radius: 2, y: 1)
                        }
                    } else if let caption = model.phase.caption {
                        pill(caption, glyph: model.glyph, color: Color(hex: paint.pill),
                             stop: model.canStop && model.phase.isBusy)
                    } else if model.pickCount > 0, model.phase != .asking {
                        // Carrying picks for the next request.
                        pill("\(model.pickCount) picked · \(Settings.shared.shortcut.title) to ask", glyph: nil, color: Color(hex: 0x2F6BFF), stop: false)
                    }
                }
                .onGeometryChange(for: CGRect.self) { $0.frame(in: .named("panel")) } action: { model.controlsFrame = $0 }
                .transition(.opacity.combined(with: .scale(scale: 0.9, anchor: model.side.left ? .trailing : .leading)))
    }

    @ViewBuilder private var card: some View {
                if case .asking = model.phase {
                    askField
                        .transition(.opacity.combined(with: .scale(scale: 0.95, anchor: cardAnchor)))
                } else if let q = model.question {
                    questionCard(q)
                        .transition(.opacity.combined(with: .scale(scale: 0.95, anchor: cardAnchor)))
                } else if let r = model.result {
                    resultCard(r)
                        .transition(.opacity.combined(with: .scale(scale: 0.95, anchor: cardAnchor)))
                } else if let b = model.bubble, !model.wordsInNotch || model.phase.keepsWordsAtBot {
                    Text((try? AttributedString(markdown: b, options: .init(interpretedSyntax: .inlineOnlyPreservingWhitespace))) ?? AttributedString(b))
                        .font(.system(size: 12))
                        .foregroundStyle(.primary)
                        .lineLimit(8)
                        .truncationMode(.tail)
                        .fixedSize(horizontal: false, vertical: true)
                        .frame(maxWidth: 300, alignment: model.side.left ? .trailing : .leading)
                        .padding(.horizontal, 10).padding(.vertical, 7)
                        .glassEffect(.regular, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                        .transition(.opacity)
                }
    }

    /// The name pill: solid tone, white text, the tool's glyph, and Stop while working.
    private func pill(_ text: String, glyph: ToolGlyph?, color: Color, stop: Bool) -> some View {
        HStack(spacing: 5) {
            Text(text).lineLimit(1).truncationMode(.tail)
            if let g = glyph { Image(systemName: g.symbol).font(.system(size: 10, weight: .semibold)).opacity(0.85) }
            if stop {
                Button(action: onStop) {
                    Image(systemName: "stop.fill")
                        .font(.system(size: 8, weight: .bold))
                        .frame(width: 16, height: 16)
                        .background(Circle().fill(.white.opacity(0.22)))
                }
                .buttonStyle(.plain)
                .help("Stop (or press Esc twice)")
                .accessibilityLabel("Stop")
            }
        }
        .font(.system(size: 12, weight: .medium))
        .foregroundStyle(.white)
        .padding(.horizontal, 8).padding(.vertical, 4)
        .background(Capsule().fill(color))
        .shadow(color: .black.opacity(0.18), radius: 2, y: 1)
        .frame(maxWidth: 300, alignment: model.side.left ? .trailing : .leading)
        .fixedSize(horizontal: false, vertical: true)
    }

    /// The undo window: a ring running down, what is about to happen, Cancel / Now.
    /// Pointing at it pauses the clock.
    private func countdownPill(_ c: CompanionModel.Countdown, color: Color) -> some View {
        HStack(spacing: 8) {
            TimelineView(.animation) { _ in  // redrawn every frame
                let left = c.remaining(at: CACurrentMediaTime())
                ZStack {
                    Circle().stroke(.white.opacity(0.25), lineWidth: 2.5)
                    Circle().trim(from: 0, to: left / c.total)
                        .stroke(.white, style: StrokeStyle(lineWidth: 2.5, lineCap: .round))
                        .rotationEffect(.degrees(-90))
                    Text("\(Int(left.rounded(.up)))").font(.system(size: 9, weight: .bold)).monospacedDigit()
                }
                .frame(width: 20, height: 20)
            }
            Text(c.summary).lineLimit(1).truncationMode(.tail).frame(maxWidth: 170, alignment: .leading)
            Button("Cancel") { onCountdown(false) }.buttonStyle(PillButton())
            Button("Now") { onCountdown(true) }.buttonStyle(PillButton(strong: true))
        }
        .font(.system(size: 12, weight: .medium))
        .foregroundStyle(.white)
        .padding(.leading, 5).padding(.trailing, 4).padding(.vertical, 4)
        .background(Capsule().fill(color))
        .shadow(color: .black.opacity(0.18), radius: 2, y: 1)
        .fixedSize()
        .onHover(perform: onCountdownHover)
    }

    private var askField: some View {
        HStack(spacing: 8) {
            TextField(model.pickCount > 0 ? "What should I do with them?" : "Ask, or click things to point at them…", text: $model.draft)
                .textFieldStyle(.plain)
                .font(.system(size: 13))
                .focused($fieldFocused)
                .frame(width: 260)
                .onSubmit {
                    let text = model.draft.trimmingCharacters(in: .whitespacesAndNewlines)
                    if !text.isEmpty { onSubmit(text) }
                }
                .onExitCommand { onCancelAsk() }
            if model.pickCount > 0 {
                Text("\(model.pickCount) picked")
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(.white)
                    .padding(.horizontal, 7).padding(.vertical, 2)
                    .background(Capsule().fill(Color(hex: 0x2F6BFF)))
                    .fixedSize()
            }
            Text("⏎").font(.system(size: 11, weight: .medium)).foregroundStyle(.secondary)
        }
        .padding(.horizontal, 12).padding(.vertical, 9)
        .glassEffect(.regular, in: Capsule())
        .onAppear { DispatchQueue.main.async { fieldFocused = true } }
    }

    /// The final answer: all of it, scrollable and selectable, until you close it.
    private func resultCard(_ text: String) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            ScrollView {
                MarkdownText(source: text)
                    .textSelection(.enabled)
                    .fixedSize(horizontal: false, vertical: true)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
            .frame(maxHeight: 280)
            .fixedSize(horizontal: false, vertical: true)
            if !model.resultFiles.isEmpty { FileList(files: model.resultFiles) }
            if !model.nextSteps.isEmpty { NextStepButtons(steps: model.nextSteps, onPick: onSubmit) }
            HStack(spacing: 6) {
                Button("Copy") {
                    NSPasteboard.general.clearContents()
                    NSPasteboard.general.setString(text, forType: .string)
                }
                Button("Close", action: onDismissResult).keyboardShortcut(.cancelAction)
            }
            .buttonStyle(.glass)
            .controlSize(.small)
        }
        .frame(width: 320, alignment: .leading)
        .padding(10)
        .glassEffect(.regular, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
    }

    private func questionCard(_ q: String) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            Text(q).font(.system(size: 12, weight: .medium)).fixedSize(horizontal: false, vertical: true)
            HStack(spacing: 6) {
                ForEach(Array(model.options.enumerated()), id: \.offset) { i, option in
                    Button(option) { onAnswer(i) }
                        .buttonStyle(.glass)
                        .controlSize(.small)
                        .keyboardShortcut(i == 0 ? .defaultAction : nil)
                }
            }
            Text("Return: \(model.options.first ?? "yes") · Esc: no").font(.system(size: 10)).foregroundStyle(.secondary)
        }
        .frame(maxWidth: 300, alignment: model.side.left ? .trailing : .leading)
        .padding(10)
        .glassEffect(.regular, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
        .onExitCommand { onAnswer(nil) }
    }
}

/// Small white-on-tone button inside a pill.
struct PillButton: ButtonStyle {
    var strong = false
    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.system(size: 11, weight: strong ? .bold : .medium))
            .padding(.horizontal, 8).padding(.vertical, 3)
            .background(Capsule().fill(.white.opacity(strong ? 0.3 : 0.15)))
            .opacity(configuration.isPressed ? 0.6 : 1)
    }
}


/// What a job made: each file with Open and Show in Finder.
struct FileList: View {
    let files: [URL]
    var body: some View {
        VStack(alignment: .leading, spacing: 4) {
            ForEach(files.prefix(6), id: \.self) { url in
                HStack(spacing: 8) {
                    Image(nsImage: NSWorkspace.shared.icon(forFile: url.path))
                        .resizable().frame(width: 22, height: 22)
                    Text(url.lastPathComponent).font(.system(size: 12, weight: .medium)).lineLimit(1).truncationMode(.middle)
                    Spacer(minLength: 6)
                    Button("Open") { NSWorkspace.shared.open(url) }
                    Button { NSWorkspace.shared.activateFileViewerSelecting([url]) } label: { Image(systemName: "folder") }
                        .help("Show in Finder")
                }
                .buttonStyle(.borderless)
                .padding(.horizontal, 8).padding(.vertical, 5)
                .background(RoundedRectangle(cornerRadius: 8, style: .continuous).fill(.primary.opacity(0.06)))
            }
            if files.count > 6 {
                Button("\(files.count - 6) more in Finder") { NSWorkspace.shared.activateFileViewerSelecting(files) }
                    .buttonStyle(.borderless).font(.system(size: 11))
            }
        }
    }
}


extension CompanionPhase {
    /// Asking and listening happen at the pointer, so their words stay at the bot.
    var keepsWordsAtBot: Bool {
        switch self {
        case .asking, .listening: return true
        default: return false
        }
    }
}
