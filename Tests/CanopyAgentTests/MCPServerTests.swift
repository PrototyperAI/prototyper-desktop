@testable import CanopyAgent
import CanopyCore
import Foundation
import Testing

@MainActor
final class FakeDriver: CompanionDriver {
    var said: [String] = []
    func setPhase(_ phase: CompanionPhase, glyph: ToolGlyph?) {}
    func fly(to point: CGPoint?) async {}
    func say(_ text: String) { said.append(text) }
    func ask(_ question: String, options: [String]) async -> Int? { nil }
    func countdown(_ summary: String, seconds: Double) async -> Bool { false }
    func highlight(_ rect: CGRect?) {}
    func ripple(at point: CGPoint) {}
    func draw(code: String, on snapshot: AppSnapshot) async -> String? { nil }
    func clearDrawing() {}
}

/// Speaks MCP to a real server on a spare port, the way Claude Code does.
@MainActor
@Suite(.serialized) struct MCPServerTests {
    let driver = FakeDriver()
    let port = UInt16.random(in: 50_000...60_000)
    let token = "test-token"

    func post(_ body: String, token: String? = "test-token") async throws -> (Int, JSONValue?) {
        var req = URLRequest(url: URL(string: "http://127.0.0.1:\(port)/mcp")!)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "content-type")
        req.setValue("application/json, text/event-stream", forHTTPHeaderField: "accept")
        if let token { req.setValue("Bearer \(token)", forHTTPHeaderField: "authorization") }
        req.httpBody = Data(body.utf8)
        let (data, response) = try await URLSession.shared.data(for: req)
        let status = (response as! HTTPURLResponse).statusCode
        return (status, data.isEmpty ? nil : try JSONValue.parse(String(decoding: data, as: UTF8.self)))
    }

    @Test func speaksMCP() async throws {
        let server = MCPServer(port: port, token: token, tools: ToolExecutor(driver: driver))
        try server.start()
        defer { server.stop() }
        try await Task.sleep(nanoseconds: 200_000_000)

        let (s0, _) = try await post(#"{"jsonrpc":"2.0","id":0,"method":"tools/list"}"#, token: nil)
        #expect(s0 == 401)

        let (s1, init_) = try await post(#"{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-06-18","capabilities":{},"clientInfo":{"name":"t","version":"1"}}}"#)
        #expect(s1 == 200)
        #expect(init_?["result"]?["serverInfo"]?["name"]?.string == "prototyper-desktop")
        #expect(init_?["result"]?["protocolVersion"]?.string == "2025-06-18")
        #expect(init_?["id"]?.int == 1)

        let (s2, none) = try await post(#"{"jsonrpc":"2.0","method":"notifications/initialized"}"#)
        #expect(s2 == 202 && none == nil)

        let (_, list) = try await post(#"{"jsonrpc":"2.0","id":2,"method":"tools/list"}"#)
        guard case .array(let tools)? = list?["result"]?["tools"] else { Issue.record("no tools"); return }
        #expect(tools.count == CanopyTools.all.count)
        #expect(tools.contains { $0["name"]?.string == "get_app_state" && $0["inputSchema"] != nil })

        let (_, said) = try await post(#"{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"say","arguments":{"text":"hello from MCP"}}}"#)
        #expect(said?["result"]?["isError"] == .bool(false))
        #expect(driver.said == ["hello from MCP"])

        let (_, bad) = try await post(#"{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"click","arguments":{"app":"Nope"}}}"#)
        #expect(bad?["result"]?["isError"] == .bool(true))

        let (_, unknown) = try await post(#"{"jsonrpc":"2.0","id":5,"method":"resources/list"}"#)
        #expect(unknown?["error"]?["code"]?.int == -32601)
    }
}
