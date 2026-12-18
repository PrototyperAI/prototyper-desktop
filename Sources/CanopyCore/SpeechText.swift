import Foundation

/// Turns a caption into words a voice can say: the voice model spells, skips or garbles symbols,
/// emoji, markdown and links. What is shown on screen keeps the original; only what is spoken changes.
public enum SpeechText {
    /// Key symbols, as people say them.
    static let keys: [Character: String] = [
        "⌘": "Command", "⌥": "Option", "⇧": "Shift", "⌃": "Control", "⇪": "Caps Lock",
        "⏎": "Return", "↩": "Return", "↵": "Return", "⌫": "Delete", "⌦": "Forward Delete",
        "⎋": "Escape", "⇥": "Tab", "␣": "Space", "🌐": "Globe",
    ]

    public static func clean(_ text: String) -> String {
        var s = text

        // Markdown: [label](link) → label; code, bold, italics and headings lose their marks.
        s = s.replacing(#/\[([^\]]+)\]\([^)]*\)/#) { String($0.1) }
        s = s.replacing(#/(?m)^\s{0,3}(#{1,6}|[-*•]|\d+\.)\s+/#, with: "")
        s = s.replacing(#/\*\*|__|`/#, with: "")
        s = s.replacing(#/(^|\s)[*_](\S[^*_]*\S|\S)[*_](?=\s|$|[.,!?;:])/#) { "\($0.1)\($0.2)" }

        // Links: the site's name alone, said with "dot".
        s = s.replacing(#/\b(?:https?:\/\/)?(?:www\.)?((?:[a-z0-9-]+\.)+[a-z]{2,})(?:\/[^\s)]*)?/#.ignoresCase()) { m in
            let host = String(m.1)
            // Only things that look like a link: a scheme or www was there, or the name ends in a common domain.
            let whole = String(m.0)
            let looksLikeLink = whole.contains("://") || whole.lowercased().hasPrefix("www.")
                || host.range(of: #"\.(com|co|org|net|io|ai|dev|app|nl|uk|de|edu|gov)$"#, options: [.regularExpression, .caseInsensitive]) != nil
            guard looksLikeLink else { return whole }
            return host.split(separator: ".").joined(separator: " dot ")
        }

        // Spreadsheet ranges: B2:B5 → B2 to B5.
        s = s.replacing(#/\b([A-Z]{1,3}[0-9]{1,6}):([A-Z]{1,3}[0-9]{1,6})\b/#) { "\($0.1) to \($0.2)" }

        // Arrows between steps: File → Export → PDF  →  File, then Export, then PDF.
        s = s.replacing(#/\s*(?:→|⟶|➜|➔|->|=>|›|»)\s*/#, with: ", then ")
        s = s.replacing(#/\s*(?:←|⟵|<-)\s*/#, with: ", back to ")

        // Key symbols: ⌘C → Command C, ⌘⇧4 → Command Shift 4.
        var out = ""
        var lastWasKey = false
        for ch in s {
            if let word = keys[ch] {
                if !out.isEmpty, !out.hasSuffix(" ") { out += " " }
                out += word
                lastWasKey = true
            } else {
                if lastWasKey, !ch.isWhitespace, !ch.isPunctuation { out += " " }
                out.append(ch)
                lastWasKey = false
            }
        }
        s = out

        // A few signs that have a word.
        s = s.replacing(#/\s+&\s+/#, with: " and ")
        s = s.replacing(#/(\d)\s*[×x]\s*(?=\d)/#) { "\($0.1) by " }
        s = s.replacing(#/\s+×\s+/#, with: " times ")

        // Emoji and other pictures: dropped (keycap digits and plain digits stay).
        s = String(String.UnicodeScalarView(s.unicodeScalars.filter { scalar in
            let p = scalar.properties
            if scalar.value == 0xFE0F || scalar.value == 0x200D { return false }   // emoji variation and joiner
            if p.isEmojiPresentation { return false }
            if p.isEmoji, !p.isASCIIHexDigit, scalar.value > 0x2000, !("0"..."9").contains(Character(scalar)) { return false }
            return true
        }))

        // Tidy: no doubled spaces or commas, no space before punctuation.
        s = s.replacing(#/[ \t]+/#, with: " ")
        s = s.replacing(#/,\s*,/#, with: ",")
        s = s.replacing(#/\s+([.,!?;:])/#) { String($0.1) }
        s = s.replacing(#/^[\s,]+/#, with: "")
        return s.trimmingCharacters(in: .whitespacesAndNewlines)
    }
}
