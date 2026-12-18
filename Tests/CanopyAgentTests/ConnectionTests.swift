@testable import CanopyAgent
import CanopyCore
import Foundation
import Testing

@MainActor @Test func answersAreReadFromEventStreams() {
    let sse = """
    event: message
    data: {"jsonrpc":"2.0","method":"notifications/progress","params":{"progress":1}}

    event: message
    data: {"jsonrpc":"2.0","id":7,"result":{"ok":true}}

    """
    let reply = ConnectionHub.Reply(status: 200, body: Data(sse.utf8), headers: ["Content-Type": "text/event-stream"])
    let answer = ConnectionHub.answer(in: reply, id: .number(7))
    #expect(answer?["result"]?["ok"] == .bool(true))
    #expect(ConnectionHub.answer(in: reply, id: .number(8)) == nil)
}

@MainActor @Test func viewOnlyToolsAreHiddenFromTheModel() throws {
    let hub = ConnectionHub(callbackURL: "http://127.0.0.1:1/oauth/callback", secretGet: { _ in nil }, secretSet: { _, _ in })
    let list = try JSONValue.parse("""
    {"jsonrpc":"2.0","id":1,"result":{"tools":[
      {"name":"open_board","_meta":{"ui":{"resourceUri":"ui://prototyper/board.html"}}},
      {"name":"board_design","_meta":{"ui":{"visibility":["app"]}}},
      {"name":"list_boards"}
    ]}}
    """)
    let out = hub.filterTools("prototyper", list)
    guard case .array(let tools)? = out["result"]?["tools"] else { Issue.record("no tools"); return }
    #expect(tools.compactMap { $0["name"]?.string } == ["open_board", "list_boards", "read_guide"])
    #expect(hub.viewTools["prototyper"]?["open_board"] == "ui://prototyper/board.html")
    #expect(Connection.cleanName("My Server!") == "my-server")
}

/// A sign-in server like Prototyper's: a refresh token works once, and using it again ends the sign-in.
private final class OnceOnlyServer: URLProtocol, @unchecked Sendable {
    private static let lock = NSLock()
    nonisolated(unsafe) private static var valid: [String: String] = [:]   // path → the refresh token it takes now
    nonisolated(unsafe) private static var counts: [String: Int] = [:]
    static func count(_ path: String) -> Int { lock.withLock { counts[path] ?? 0 } }
    static func start(_ path: String, accepting token: String) { lock.withLock { valid[path] = token; counts[path] = 0 } }

    override class func canInit(with request: URLRequest) -> Bool { request.url?.host == "once.test" }
    override class func canonicalRequest(for request: URLRequest) -> URLRequest { request }
    override func stopLoading() {}
    override func startLoading() {
        let path = request.url!.path
        var body = Data()
        if let stream = request.httpBodyStream {
            stream.open(); defer { stream.close() }
            var buffer = [UInt8](repeating: 0, count: 4096)
            while case let n = stream.read(&buffer, maxLength: buffer.count), n > 0 { body.append(contentsOf: buffer[..<n]) }
        }
        let form = String(decoding: body, as: UTF8.self)
        let json: String = Self.lock.withLock {
            Self.counts[path, default: 0] += 1
            guard let want = Self.valid[path], form.contains("refresh_token=\(want)") else {
                Self.valid[path] = nil
                return #"{"error":"invalid_grant"}"#
            }
            let n = Self.counts[path]!
            Self.valid[path] = "r\(n)"
            return #"{"access_token":"a\#(n)","refresh_token":"r\#(n)","expires_in":3600}"#
        }
        Thread.sleep(forTimeInterval: 0.1)   // long enough for the other calls to arrive
        client?.urlProtocol(self, didReceive: HTTPURLResponse(url: request.url!, statusCode: 200, httpVersion: nil, headerFields: nil)!, cacheStoragePolicy: .notAllowed)
        client?.urlProtocol(self, didLoad: Data(json.utf8))
        client?.urlProtocolDidFinishLoading(self)
    }
}

@MainActor private func signedInHub(_ path: String, expiresIn: TimeInterval) throws -> ConnectionHub {
    URLProtocol.registerClass(OnceOnlyServer.self)
    OnceOnlyServer.start(path, accepting: "r0")
    let token = ConnectionHub.Token(access: "a0", refresh: "r0", expiresAt: Date().addingTimeInterval(expiresIn), clientID: "c",
                                    clientSecret: nil, tokenEndpoint: "https://once.test\(path)", resource: "https://once.test/mcp")
    var saved: [String: String] = ["mcp.oauth.p": String(decoding: try JSONEncoder().encode(token), as: UTF8.self)]
    return ConnectionHub(callbackURL: "http://127.0.0.1:1/oauth/callback", secretGet: { saved[$0] }, secretSet: { saved[$0] = $1 })
}

@MainActor @Test func callsThatArriveTogetherRenewTheSignInOnce() async throws {
    let hub = try signedInHub("/together", expiresIn: -10)
    async let a = hub.accessToken("p"), b = hub.accessToken("p"), c = hub.accessToken("p", rejected: "a0")
    let got = await [a, b, c]
    #expect(got == ["a1", "a1", "a1"])
    #expect(OnceOnlyServer.count("/together") == 1)
    // A call that went out with the old token gets the new one, without another renewal.
    let late = await hub.accessToken("p", rejected: "a0")
    #expect(late == "a1")
    #expect(OnceOnlyServer.count("/together") == 1)
}

@MainActor @Test func aSignInThatEndedIsForgotten() async throws {
    let hub = try signedInHub("/ended", expiresIn: 3000)
    OnceOnlyServer.start("/ended", accepting: "another")
    let current = await hub.accessToken("p")
    #expect(current == "a0")
    let after = await hub.accessToken("p", rejected: "a0")
    #expect(after == nil)
    #expect(!hub.isSignedIn("p"))
}
