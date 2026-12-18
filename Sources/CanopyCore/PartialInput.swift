import Foundation

/// Reads the text fields of a tool call's JSON input while it is still being written, so a drawing
/// can start before its whole program has arrived.
public enum PartialInput {
    public struct Field: Equatable, Sendable {
        public var text: String
        /// The closing quote has arrived.
        public var complete: Bool
    }

    /// The top-level string fields so far. An escape that is cut off at the end is left out.
    public static func strings(in json: String) -> [String: Field] {
        let c = Array(json.utf16)
        var out: [String: Field] = [:]
        var i = 0, depth = 0
        var key: String?
        while i < c.count {
            switch c[i] {
            case 0x22:  // "
                let (field, next) = string(c, from: i + 1)
                i = next
                guard depth == 1 else { continue }
                if let k = key { out[k] = field; key = nil; continue }
                var j = i
                while j < c.count, c[j] == 0x20 || c[j] == 0x0A || c[j] == 0x09 || c[j] == 0x0D { j += 1 }
                if field.complete, j < c.count, c[j] == 0x3A { key = field.text; i = j + 1 }  // :
                continue
            case 0x7B, 0x5B: depth += 1     // { [
            case 0x7D, 0x5D: depth -= 1     // } ]
            case 0x2C: if depth == 1 { key = nil }  // ,
            default: break
            }
            i += 1
        }
        return out
    }

    private static func string(_ c: [UInt16], from start: Int) -> (Field, Int) {
        var out: [UInt16] = []
        var i = start
        while i < c.count {
            if c[i] == 0x22 { return (Field(text: String(decoding: out, as: UTF16.self), complete: true), i + 1) }
            guard c[i] == 0x5C else { out.append(c[i]); i += 1; continue }  // not a backslash
            guard i + 1 < c.count else { i = c.count; break }
            switch c[i + 1] {
            case 0x6E: out.append(0x0A)
            case 0x74: out.append(0x09)
            case 0x72: out.append(0x0D)
            case 0x62: out.append(0x08)
            case 0x66: out.append(0x0C)
            case 0x75:
                guard i + 5 < c.count, let v = UInt16(String(decoding: c[(i + 2)...(i + 5)], as: UTF16.self), radix: 16) else { i = c.count; continue }
                out.append(v)
                i += 4
            default: out.append(c[i + 1])
            }
            i += 2
        }
        // half of a surrogate pair at the end: the other half is still on its way
        if let last = out.last, (0xD800...0xDBFF).contains(last) { out.removeLast() }
        return (Field(text: String(decoding: out, as: UTF16.self), complete: false), c.count)
    }
}

/// Follows Claude Code's partial messages and picks out a draw call while it is being written. Only when
/// it is the first tool of its message: one before it may still change what is on screen.
public struct DraftReader {
    public enum Change: Equatable, Sendable { case newMessage, started, grew }
    let tool: String
    private var toolsInMessage = 0
    private var block: Int?
    private var json = ""

    public init(tool: String) { self.tool = tool }

    public mutating func reset() { toolsInMessage = 0; block = nil; json = "" }

    /// The call so far, once its app is known.
    public var input: (app: String, code: String)? {
        guard block != nil else { return nil }
        let fields = PartialInput.strings(in: json)
        guard let app = fields["app"], app.complete, let code = fields["code"], !code.text.isEmpty else { return nil }
        return (app.text, code.text)
    }

    public mutating func read(_ event: JSONValue) -> Change? {
        guard event["parent_tool_use_id"]?.string == nil, let e = event["event"] else { return nil }
        switch e["type"]?.string {
        case "message_start":
            reset()
            return .newMessage
        case "content_block_start":
            guard e["content_block"]?["type"]?.string == "tool_use", let n = e["index"]?.int else { return nil }
            toolsInMessage += 1
            guard toolsInMessage == 1, e["content_block"]?["name"]?.string == tool else { return nil }
            block = n
            json = ""
            return .started
        case "content_block_delta":
            guard let n = e["index"]?.int, n == block, let piece = e["delta"]?["partial_json"]?.string else { return nil }
            json += piece
            return .grew
        case "content_block_stop":
            if e["index"]?.int == block { block = nil }   // the whole call is on its way
            return nil
        default:
            return nil
        }
    }
}
