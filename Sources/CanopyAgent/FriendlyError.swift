import Foundation

/// Plain words for why a task stopped, instead of raw runtime errors: say it
/// naturally, and give details only when someone wants them.
public enum FriendlyError {
    /// A plain sentence for a raw failure, or nil when the raw text is already plain.
    public static func explain(_ raw: String) -> String? {
        let t = raw.lowercased()
        func has(_ s: String...) -> Bool { s.contains { t.contains($0) } }
        if has("not logged in", "/login", "oauth token has expired") {
            return "Claude Code isn't signed in. Choose Set Up… in the menu bar to sign in."
        }
        if has("(401)", "invalid x-api-key", "invalid api key", "authentication_error", "incorrect api key") {
            return "The model's API key wasn't accepted. Check it in Prototyper Desktop's settings."
        }
        if has("(403)", "permission_error") { return "This API key isn't allowed to use that model." }
        if has("(404)", "not_found_error", "model not found", "does not exist") {
            return "The model name wasn't recognised. Check the model in Prototyper Desktop's settings."
        }
        if has("(429)", "rate_limit", "rate limit") { return "The model is getting too many requests right now. Try again in a minute." }
        if has("(529)", "overloaded") { return "The model is overloaded right now. Try again in a minute." }
        if has("(500)", "(502)", "(503)", "(504)", "api_error") { return "The model service had a problem. Try again in a moment." }
        if has("credit balance", "billing", "insufficient_quota") { return "The model account is out of credit." }
        if has("could not connect", "offline", "network connection was lost", "cannot find host", "nsurlerrordomain", "timed out") {
            return "Couldn't reach the model. Check your internet connection."
        }
        if has("prompt is too long", "context window", "context_length") {
            return "The task got too long for the model. Try a smaller task."
        }
        return nil
    }

    /// What the result card shows: the plain sentence, with the raw text after it.
    public static func card(_ raw: String) -> String {
        guard let plain = explain(raw) else { return raw }
        let detail = raw.count > 300 ? String(raw.prefix(300)) + "…" : raw
        return "\(plain)\n\nDetails: \(detail)"
    }
}
