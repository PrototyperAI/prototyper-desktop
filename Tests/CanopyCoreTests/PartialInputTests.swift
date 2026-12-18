import Testing
@testable import CanopyCore

@Suite struct PartialInputTests {
    let whole = #"{"app": "Google Chrome", "code": "caption(\"Hi \\ there\")\nrect(1, 2)\tok é 😀", "n": 3}"#

    @Test func readsAWholeInput() {
        let f = PartialInput.strings(in: whole)
        #expect(f["app"] == .init(text: "Google Chrome", complete: true))
        #expect(f["code"] == .init(text: "caption(\"Hi \\ there\")\nrect(1, 2)\tok é 😀", complete: true))
        #expect(f["n"] == nil)
    }

    /// Wherever the input is cut, the text so far is a start of the final text.
    @Test func everyCutIsAStartOfTheWhole() {
        let full = PartialInput.strings(in: whole)["code"]!.text
        for n in 0...whole.count {
            let f = PartialInput.strings(in: String(whole.prefix(n)))
            if let code = f["code"] { #expect(full.hasPrefix(code.text), "cut at \(n)") }
            if let app = f["app"], app.complete { #expect(app.text == "Google Chrome") }
        }
    }

    @Test func escapedCharactersCutInTheMiddle() {
        let pair = "{\"code\": \"a\\ud83d\\ude00b\"}"
        #expect(PartialInput.strings(in: pair)["code"]?.text == "a😀b")
        #expect(PartialInput.strings(in: String(pair.prefix(17)))["code"]?.text == "a")   // half a pair
        #expect(PartialInput.strings(in: String(pair.prefix(14)))["code"]?.text == "a")   // half an escape
    }

    @Test func nestedFieldsAreNotTopLevel() {
        let f = PartialInput.strings(in: #"{"o": {"code": "no"}, "l": ["code", "x"], "code": "yes"#)
        #expect(f["code"] == .init(text: "yes", complete: false))
        #expect(f.count == 1)
    }

    private func event(_ json: String) throws -> JSONValue { try JSONValue.parse(#"{"type":"stream_event","parent_tool_use_id":null,"event":"# + json + "}") }

    @Test func followsADrawCallBeingWritten() throws {
        var r = DraftReader(tool: "mcp__x__draw")
        #expect(r.read(try event(#"{"type":"message_start"}"#)) == .newMessage)
        #expect(r.read(try event(#"{"type":"content_block_start","index":1,"content_block":{"type":"tool_use","name":"mcp__x__draw","input":{}}}"#)) == .started)
        #expect(r.read(try event(#"{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"{\"app\": \"Safari"}}"#)) == .grew)
        #expect(r.input == nil)   // the app's name may not be complete yet
        _ = r.read(try event(#"{"type":"content_block_delta","index":1,"delta":{"type":"input_json_delta","partial_json":"\", \"code\": \"caption("}}"#))
        #expect(r.input?.app == "Safari" && r.input?.code == "caption(")
        _ = r.read(try event(#"{"type":"content_block_stop","index":1}"#))
        #expect(r.input == nil)
    }

    @Test func leavesADrawCallAfterAnotherToolAlone() throws {
        var r = DraftReader(tool: "mcp__x__draw")
        _ = r.read(try event(#"{"type":"message_start"}"#))
        #expect(r.read(try event(#"{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","name":"mcp__x__click"}}"#)) == nil)
        #expect(r.read(try event(#"{"type":"content_block_start","index":1,"content_block":{"type":"tool_use","name":"mcp__x__draw"}}"#)) == nil)
        #expect(r.read(try event(#"{"type":"content_block_delta","index":1,"delta":{"partial_json":"{}"}}"#)) == nil)
    }
}
