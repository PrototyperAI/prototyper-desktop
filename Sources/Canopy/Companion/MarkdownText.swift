import SwiftUI

/// Renders the markdown a model writes (headings, bullet and numbered lists, quotes,
/// code blocks, rules, and inline bold/italic/code/links) as SwiftUI text. SwiftUI's
/// own markdown only does the inline part, so the blocks are split here.
struct MarkdownText: View {
    let source: String
    var size: CGFloat = 12

    var body: some View {
        VStack(alignment: .leading, spacing: 5) {
            ForEach(Array(Self.blocks(source).enumerated()), id: \.offset) { _, block in
                view(for: block)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    enum Block: Equatable {
        case heading(Int, String)
        case paragraph(String)
        case bullet(Int, String)          // indent level
        case numbered(Int, String, String) // indent, number, text
        case quote(String)
        case code(String)
        case rule
    }

    @ViewBuilder private func view(for block: Block) -> some View {
        switch block {
        case .heading(let level, let text):
            inline(text)
                .font(.system(size: size + CGFloat(max(0, 4 - level)) * 1.5 + 1, weight: .semibold))
                .padding(.top, 2)
        case .paragraph(let text):
            inline(text).font(.system(size: size))
        case .bullet(let indent, let text):
            HStack(alignment: .firstTextBaseline, spacing: 6) {
                Text(indent == 0 ? "•" : "◦").font(.system(size: size))
                inline(text).font(.system(size: size))
            }
            .padding(.leading, CGFloat(indent) * 14)
        case .numbered(let indent, let number, let text):
            HStack(alignment: .firstTextBaseline, spacing: 5) {
                Text(number + ".").font(.system(size: size).monospacedDigit()).foregroundStyle(.secondary)
                inline(text).font(.system(size: size))
            }
            .padding(.leading, CGFloat(indent) * 14)
        case .quote(let text):
            HStack(spacing: 8) {
                RoundedRectangle(cornerRadius: 1).fill(.secondary.opacity(0.5)).frame(width: 3)
                inline(text).font(.system(size: size)).foregroundStyle(.secondary)
            }
            .fixedSize(horizontal: false, vertical: true)
        case .code(let text):
            Text(text)
                .font(.system(size: size - 1, design: .monospaced))
                .padding(8)
                .frame(maxWidth: .infinity, alignment: .leading)
                .background(RoundedRectangle(cornerRadius: 6).fill(.primary.opacity(0.07)))
        case .rule:
            Divider().padding(.vertical, 2)
        }
    }

    private func inline(_ text: String) -> Text {
        let options = AttributedString.MarkdownParsingOptions(interpretedSyntax: .inlineOnlyPreservingWhitespace)
        if let attributed = try? AttributedString(markdown: text, options: options) { return Text(attributed) }
        return Text(text)
    }

    /// Split markdown into blocks, line by line.
    static func blocks(_ source: String) -> [Block] {
        var out: [Block] = []
        var paragraph: [String] = []
        var code: [String]?
        func flush() {
            if !paragraph.isEmpty { out.append(.paragraph(paragraph.joined(separator: "\n"))); paragraph = [] }
        }
        for raw in source.components(separatedBy: "\n") {
            let line = raw.replacingOccurrences(of: "\t", with: "    ")
            let trimmed = line.trimmingCharacters(in: .whitespaces)
            if trimmed.hasPrefix("```") {
                if let c = code { out.append(.code(c.joined(separator: "\n"))); code = nil }
                else { flush(); code = [] }
                continue
            }
            if code != nil { code!.append(raw); continue }
            if trimmed.isEmpty { flush(); continue }
            let indent = (line.count - line.drop(while: { $0 == " " }).count) / 2
            if let m = trimmed.firstMatch(of: #/^(#{1,6})\s+(.*)$/#) {
                flush(); out.append(.heading(m.1.count, String(m.2))); continue
            }
            if trimmed.wholeMatch(of: #/^([-*_])(\s*\1){2,}$/#) != nil { flush(); out.append(.rule); continue }
            if let m = trimmed.firstMatch(of: #/^[-*+•]\s+(.*)$/#) {
                flush(); out.append(.bullet(min(indent, 3), String(m.1))); continue
            }
            if let m = trimmed.firstMatch(of: #/^(\d+)[.)]\s+(.*)$/#) {
                flush(); out.append(.numbered(min(indent, 3), String(m.1), String(m.2))); continue
            }
            if let m = trimmed.firstMatch(of: #/^>\s?(.*)$/#) {
                flush(); out.append(.quote(String(m.1))); continue
            }
            paragraph.append(trimmed)
        }
        if let c = code { out.append(.code(c.joined(separator: "\n"))) }
        flush()
        return out
    }
}
