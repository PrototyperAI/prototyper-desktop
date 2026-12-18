import Foundation

/// Masks likely secrets in screen text before it leaves the Mac: API keys and tokens,
/// card numbers (Luhn-checked), IBANs, and private-key blocks. Masking is a backstop,
/// not a guarantee; secure fields are never read at all.
public enum SecretMasker {
    private static let patterns: [(NSRegularExpression, String)] = {
        let specs: [(String, String)] = [
            // Private keys.
            (#"-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----"#, "[private key]"),
            // Well-known key prefixes: OpenAI/Anthropic sk-, GitHub, Slack, AWS, Google, Stripe.
            (#"\b(sk-(?:ant-|proj-)?[A-Za-z0-9_\-]{16,})"#, "[api key]"),
            (#"\b(gh[pousr]_[A-Za-z0-9]{30,})"#, "[token]"),
            (#"\b(xox[abposr]-[A-Za-z0-9\-]{10,})"#, "[token]"),
            (#"\b(AKIA[0-9A-Z]{16})\b"#, "[aws key]"),
            (#"\b(AIza[0-9A-Za-z_\-]{35})\b"#, "[api key]"),
            (#"\b((?:sk|rk|pk)_(?:live|test)_[A-Za-z0-9]{16,})"#, "[api key]"),
            // Bearer tokens and JWTs.
            (#"(?i)\bbearer\s+[A-Za-z0-9._\-]{20,}"#, "Bearer [token]"),
            (#"\beyJ[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}\.[A-Za-z0-9_\-]{10,}"#, "[jwt]"),
            // IBAN: two letters, two digits, 11-30 alphanumerics, spaces allowed in groups of four.
            (#"\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){2,7}(?: ?[A-Z0-9]{1,3})?\b"#, "[iban]"),
        ]
        return specs.compactMap { spec in
            (try? NSRegularExpression(pattern: spec.0)).map { ($0, spec.1) }
        }
    }()

    private static let cardCandidate = try! NSRegularExpression(pattern: #"\b(?:\d[ \-]?){13,19}\b"#)

    public static func mask(_ text: String) -> String {
        guard !text.isEmpty else { return text }
        var out = text
        for (re, replacement) in patterns {
            let range = NSRange(out.startIndex..., in: out)
            out = re.stringByReplacingMatches(in: out, range: range, withTemplate: NSRegularExpression.escapedTemplate(for: replacement))
        }
        // Card numbers: only digit runs that pass the Luhn check.
        let ns = out as NSString
        var result = ""
        var last = 0
        for m in cardCandidate.matches(in: out, range: NSRange(location: 0, length: ns.length)) {
            let candidate = ns.substring(with: m.range)
            let digits = candidate.filter(\.isNumber)
            guard digits.count >= 13, digits.count <= 19, luhn(digits) else { continue }
            result += ns.substring(with: NSRange(location: last, length: m.range.location - last))
            result += "[card ••••\(digits.suffix(4))]"
            last = m.range.location + m.range.length
        }
        result += ns.substring(from: last)
        return result
    }

    static func luhn(_ digits: String) -> Bool {
        var sum = 0
        for (i, ch) in digits.reversed().enumerated() {
            guard var d = ch.wholeNumberValue else { return false }
            if i % 2 == 1 { d *= 2; if d > 9 { d -= 9 } }
            sum += d
        }
        return sum % 10 == 0
    }
}
