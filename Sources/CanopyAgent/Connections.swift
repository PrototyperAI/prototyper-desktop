import AppKit
import CanopyCore
import CanopyModels
import CryptoKit
import Foundation

/// An MCP server the user connected (Prototyper, …).
public struct Connection: Codable, Equatable, Identifiable, Sendable {
    public var name: String
    public var url: String
    public var enabled: Bool
    public var id: String { name }

    public init(name: String, url: String, enabled: Bool = true) {
        self.name = name
        self.url = url
        self.enabled = enabled
    }

    /// A name that is safe in a tool prefix (mcp__<name>__tool) and a URL path.
    public static func cleanName(_ s: String) -> String {
        let allowed = CharacterSet.alphanumerics.union(CharacterSet(charactersIn: "-_"))
        let cleaned = s.lowercased().unicodeScalars.map { allowed.contains($0) ? String($0) : "-" }.joined()
        let trimmed = cleaned.trimmingCharacters(in: CharacterSet(charactersIn: "-"))
        return trimmed.isEmpty ? "server" : trimmed
    }
}

/// A view (MCP app) a tool asked to show: its HTML and the call that opened it.
public struct MCPView: Sendable {
    public var server: String
    public var tool: String
    public var uri: String
    public var html: String
    public var arguments: JSONValue
    public var result: JSONValue
    public var resourceMeta: JSONValue?

    public init(server: String, tool: String, uri: String, html: String, arguments: JSONValue, result: JSONValue, resourceMeta: JSONValue? = nil) {
        self.server = server; self.tool = tool; self.uri = uri; self.html = html
        self.arguments = arguments; self.result = result; self.resourceMeta = resourceMeta
    }
}

/// Canopy's side of connected MCP servers. Canopy signs in itself (OAuth with PKCE, the token in
/// the keychain), and Claude Code reaches each server through Canopy (`/connect/<name>` on the
/// local MCP server), so the token never leaves Canopy and every result passes through it:
/// that is how Canopy sees when a tool opens a view (MCP Apps) and shows it.
@MainActor
public final class ConnectionHub {
    public var connections: [Connection] = [] { didSet { onChange?() } }
    /// Keychain access, from the app.
    let secretGet: (String) -> String?
    let secretSet: (String, String?) -> Void
    /// Where the browser comes back after signing in.
    public var callbackURL: String
    public var onChange: (() -> Void)?
    /// A tool opened a view: show it.
    public var onView: ((MCPView) -> Void)?

    private var waiting: [String: CheckedContinuation<String, Error>] = [:]
    /// Per server: tools that open a view (name → ui:// uri), and tools only views may call.
    var viewTools: [String: [String: String]] = [:]
    private var appOnly: [String: Set<String>] = [:]
    /// Canopy's own session per server, for reading views and their tool calls.
    private var ownSession: [String: String] = [:]

    public init(callbackURL: String, secretGet: @escaping (String) -> String?, secretSet: @escaping (String, String?) -> Void) {
        self.callbackURL = callbackURL
        self.secretGet = secretGet
        self.secretSet = secretSet
    }

    // MARK: - Tokens

    struct Token: Codable {
        var access: String
        var refresh: String?
        var expiresAt: Date?
        var clientID: String
        var clientSecret: String?
        var tokenEndpoint: String
        var resource: String
    }

    private func key(_ name: String) -> String { "mcp.oauth.\(name)" }

    private func token(_ name: String) -> Token? {
        secretGet(key(name)).flatMap { try? JSONDecoder().decode(Token.self, from: Data($0.utf8)) }
    }

    private func store(_ t: Token?, for name: String) {
        secretSet(key(name), t.flatMap { try? JSONEncoder().encode($0) }.map { String(decoding: $0, as: UTF8.self) })
        onChange?()
    }

    public func isSignedIn(_ name: String) -> Bool { token(name) != nil }

    public func signOut(_ name: String) {
        store(nil, for: name)
        ownSession[name] = nil
    }

    private var renewing: [String: Task<String?, Never>] = [:]

    /// A working access token, renewed when it is about to run out or when the server just turned it
    /// down (`rejected`). nil: not signed in (or the server needs none).
    ///
    /// Servers may accept a refresh token only once and end the whole sign-in when it comes twice, so
    /// calls that arrive together share one renewal.
    func accessToken(_ name: String, rejected: String? = nil) async -> String? {
        guard let t = token(name) else { return nil }
        if let rejected, rejected != t.access { return t.access }   // renewed since that call went out
        let expiring = t.expiresAt.map { $0.timeIntervalSinceNow < 60 } ?? false
        guard rejected != nil || expiring else { return t.access }
        if let running = renewing[name] { return await running.value }
        guard let refresh = t.refresh else { return rejected == nil ? t.access : nil }
        let task = Task { await renew(name, t, refresh) }
        renewing[name] = task
        let fresh = await task.value
        renewing[name] = nil
        return fresh ?? (rejected == nil ? token(name)?.access : nil)
    }

    private func renew(_ name: String, _ old: Token, _ refresh: String) async -> String? {
        var form = ["grant_type": "refresh_token", "refresh_token": refresh, "client_id": old.clientID, "resource": old.resource]
        if let s = old.clientSecret { form["client_secret"] = s }
        let reply = try? await postForm(old.tokenEndpoint, form)
        // Signed out, or in again, while this was on its way: that counts, not this.
        guard let now = token(name), now.refresh == refresh else { return token(name)?.access }
        guard let reply, let access = reply["access_token"]?.string else {
            // The sign-in has ended for good: forget it, so Settings offers to sign in again.
            if reply?["error"]?.string == "invalid_grant" { signOut(name) }
            return nil
        }
        var t = old
        t.access = access
        if let r = reply["refresh_token"]?.string { t.refresh = r }
        t.expiresAt = reply["expires_in"]?.double.map { Date().addingTimeInterval($0) }
        store(t, for: name)
        return access
    }

    // MARK: - Signing in (OAuth 2.1, PKCE, dynamic client registration)

    public func signIn(_ name: String) async throws {
        guard let c = connections.first(where: { $0.name == name }), let server = URL(string: c.url) else {
            throw ModelError("No connection called \(name).")
        }
        // 1. Where the server's sign-in lives.
        let metadataURL = try await protectedResourceMetadata(server)
        let resourceMeta = try await getJSON(metadataURL)
        let firstServer: String? = { if case .array(let a)? = resourceMeta["authorization_servers"] { return a.first?.string }; return nil }()
        guard let issuer = firstServer ?? server.origin else {
            throw ModelError("\(name) doesn't say where to sign in.")
        }
        let auth = try await authorizationServer(issuer)
        guard let authorize = auth["authorization_endpoint"]?.string, let tokenEndpoint = auth["token_endpoint"]?.string else {
            throw ModelError("\(name)'s sign-in is missing its endpoints.")
        }
        let scope: String? = {
            if case .array(let s)? = resourceMeta["scopes_supported"] ?? auth["scopes_supported"] {
                return s.compactMap(\.string).joined(separator: " ")
            }
            return nil
        }()
        // 2. Register Canopy as a client.
        var clientID = ""
        var clientSecret: String?
        if let registration = auth["registration_endpoint"]?.string {
            var body: [String: JSONValue] = [
                "client_name": .string("Prototyper Desktop"),
                "redirect_uris": .array([.string(callbackURL)]),
                "grant_types": .array([.string("authorization_code"), .string("refresh_token")]),
                "response_types": .array([.string("code")]),
                "token_endpoint_auth_method": .string("none"),
            ]
            if let scope { body["scope"] = .string(scope) }
            let reg = try await postJSON(registration, .object(body))
            clientID = reg["client_id"]?.string ?? ""
            clientSecret = reg["client_secret"]?.string
        }
        guard !clientID.isEmpty else { throw ModelError("\(name) didn't let Prototyper Desktop register to sign in.") }
        // 3. The browser does the signing in; the server sends it back to Canopy with a code.
        let verifier = Self.randomString(48)
        let challenge = Data(SHA256.hash(data: Data(verifier.utf8))).base64URL
        let state = Self.randomString(24)
        var comps = URLComponents(string: authorize)!
        comps.queryItems = (comps.queryItems ?? []) + [
            URLQueryItem(name: "response_type", value: "code"),
            URLQueryItem(name: "client_id", value: clientID),
            URLQueryItem(name: "redirect_uri", value: callbackURL),
            URLQueryItem(name: "code_challenge", value: challenge),
            URLQueryItem(name: "code_challenge_method", value: "S256"),
            URLQueryItem(name: "state", value: state),
            URLQueryItem(name: "resource", value: c.url),
        ] + (scope.map { [URLQueryItem(name: "scope", value: $0)] } ?? [])
        guard let url = comps.url else { throw ModelError("Couldn't build the sign-in link.") }
        let code: String = try await withCheckedThrowingContinuation { cont in
            waiting[state] = cont
            NSWorkspace.shared.open(url)
            Task { @MainActor in
                try? await Task.sleep(nanoseconds: 300 * 1_000_000_000)
                if let c = self.waiting.removeValue(forKey: state) { c.resume(throwing: ModelError("Signing in took too long.")) }
            }
        }
        // 4. Trade the code for tokens.
        var form = ["grant_type": "authorization_code", "code": code, "redirect_uri": callbackURL,
                    "client_id": clientID, "code_verifier": verifier, "resource": c.url]
        if let clientSecret { form["client_secret"] = clientSecret }
        let reply = try await postForm(tokenEndpoint, form)
        guard let access = reply["access_token"]?.string else {
            throw ModelError(reply["error_description"]?.string ?? reply["error"]?.string ?? "\(name) didn't hand over a token.")
        }
        store(Token(access: access, refresh: reply["refresh_token"]?.string,
                    expiresAt: reply["expires_in"]?.double.map { Date().addingTimeInterval($0) },
                    clientID: clientID, clientSecret: clientSecret, tokenEndpoint: tokenEndpoint, resource: c.url), for: name)
    }

    /// The browser came back (GET /oauth/callback?code&state): finish the sign-in. Returns the page to show.
    public func callback(_ query: [String: String]) -> String {
        guard let state = query["state"], let cont = waiting.removeValue(forKey: state) else {
            return Self.page("This sign-in link has expired. Start again from Prototyper Desktop's settings.")
        }
        if let code = query["code"] {
            cont.resume(returning: code)
            return Self.page("Signed in. You can close this tab and go back to what you were doing.")
        }
        cont.resume(throwing: ModelError(query["error_description"] ?? query["error"] ?? "Signing in was cancelled."))
        return Self.page("Signing in didn't finish: \(query["error_description"] ?? query["error"] ?? "cancelled").")
    }

    static func page(_ text: String) -> String {
        let safe = text.replacingOccurrences(of: "&", with: "&amp;").replacingOccurrences(of: "<", with: "&lt;")
        return """
        <!doctype html><meta charset="utf-8"><title>Prototyper Desktop</title>
        <body style="font:16px -apple-system,system-ui;display:grid;place-items:center;height:90vh;color:#222;background:#f6f6f4">
        <div style="max-width:420px;text-align:center"><div style="font-size:40px">👻</div><p>\(safe)</p></div>
        """
    }

    private func protectedResourceMetadata(_ server: URL) async throws -> URL {
        var req = URLRequest(url: server)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.setValue("application/json, text/event-stream", forHTTPHeaderField: "Accept")
        req.httpBody = Data(#"{"jsonrpc":"2.0","id":0,"method":"ping"}"#.utf8)
        if let (_, resp) = try? await URLSession.shared.data(for: req), let http = resp as? HTTPURLResponse,
           let header = http.value(forHTTPHeaderField: "WWW-Authenticate"),
           let r = header.range(of: #"resource_metadata="([^"]+)""#, options: .regularExpression) {
            let value = header[r].dropFirst("resource_metadata=\"".count).dropLast()
            if let url = URL(string: String(value)) { return url }
        }
        guard let origin = server.origin, let url = URL(string: origin + "/.well-known/oauth-protected-resource" + server.path) else {
            throw ModelError("Bad server address.")
        }
        return url
    }

    private func authorizationServer(_ issuer: String) async throws -> JSONValue {
        let base = issuer.hasSuffix("/") ? String(issuer.dropLast()) : issuer
        for path in ["/.well-known/oauth-authorization-server", "/.well-known/openid-configuration"] {
            if let url = URL(string: base + path), let j = try? await getJSON(url), j["authorization_endpoint"] != nil { return j }
        }
        throw ModelError("Couldn't find where to sign in.")
    }

    // MARK: - Passing calls through

    public struct Reply {
        public var status: Int
        public var body: Data
        public var headers: [String: String]
        /// The token the request carried.
        var sentWith: String?
    }

    /// One JSON-RPC message from Claude Code, for connection `name`: sent on with Canopy's token;
    /// the answer comes back as plain JSON (an event stream is read to its end). Tools meant only
    /// for views are left out of the list Claude Code sees; a tool that opens a view shows it.
    public func forward(_ name: String, body: Data, session: String?, protocolVersion: String?) async -> Reply {
        guard let c = connections.first(where: { $0.name == name && $0.enabled }) else {
            return Reply(status: 404, body: Data("No such connection".utf8), headers: [:])
        }
        let message = try? JSONValue.parse(String(decoding: body, as: UTF8.self))
        // read_guide is ours: answer it here from the server's skill:// resources.
        if message?["method"]?.string == "tools/call", message?["params"]?["name"]?.string == Self.guideTool, let id = message?["id"] {
            let result = await readGuide(name, message?["params"]?["arguments"]?["uri"]?.string)
            let answer: JSONValue = .object(["jsonrpc": .string("2.0"), "id": id, "result": result])
            return Reply(status: 200, body: (try? JSONEncoder().encode(answer)) ?? Data(), headers: ["Content-Type": "application/json"])
        }
        var reply = await send(c, body: body, session: session, protocolVersion: protocolVersion)
        if reply.status == 401, let used = reply.sentWith, await accessToken(name, rejected: used) != nil {
            reply = await send(c, body: body, session: session, protocolVersion: protocolVersion)
        }
        if reply.status == 401, let id = message?["id"] {
            let error: JSONValue = .object(["jsonrpc": .string("2.0"), "id": id, "error": .object([
                "code": .number(-32001), "message": .string("\(name) needs signing in: Prototyper Desktop › Settings › Connections."),
            ])])
            return Reply(status: 200, body: (try? JSONEncoder().encode(error)) ?? Data(), headers: ["Content-Type": "application/json"])
        }
        guard reply.status == 200, let message, let id = message["id"], let method = message["method"]?.string,
              var answer = Self.answer(in: reply, id: id) else { return reply }
        if method == "tools/list" { answer = filterTools(name, answer) }
        if method == "tools/call", let tool = message["params"]?["name"]?.string, let uri = viewTools[name]?[tool],
           answer["result"] != nil, answer["result"]?["isError"] != .bool(true) {
            let args = message["params"]?["arguments"] ?? .object([:])
            let result = answer["result"]!
            Task { @MainActor in await self.openView(server: name, tool: tool, uri: uri, arguments: args, result: result) }
        }
        reply.body = (try? JSONEncoder().encode(answer)) ?? reply.body
        reply.headers["Content-Type"] = "application/json"
        return reply
    }

    private func send(_ c: Connection, body: Data, session: String?, protocolVersion: String?) async -> Reply {
        guard let url = URL(string: c.url) else { return Reply(status: 400, body: Data(), headers: [:]) }
        var req = URLRequest(url: url, timeoutInterval: 120)
        req.httpMethod = "POST"
        req.httpBody = body
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.setValue("application/json, text/event-stream", forHTTPHeaderField: "Accept")
        if let session { req.setValue(session, forHTTPHeaderField: "Mcp-Session-Id") }
        if let protocolVersion { req.setValue(protocolVersion, forHTTPHeaderField: "MCP-Protocol-Version") }
        let bearer = await accessToken(c.name)
        if let t = bearer { req.setValue("Bearer \(t)", forHTTPHeaderField: "Authorization") }
        guard let (data, resp) = try? await URLSession.shared.data(for: req), let http = resp as? HTTPURLResponse else {
            return Reply(status: 502, body: Data("\(c.name) didn't answer".utf8), headers: [:])
        }
        var headers: [String: String] = [:]
        if let s = http.value(forHTTPHeaderField: "Mcp-Session-Id") { headers["Mcp-Session-Id"] = s }
        if let t = http.value(forHTTPHeaderField: "Content-Type") { headers["Content-Type"] = t }
        return Reply(status: http.statusCode, body: data, headers: headers, sentWith: bearer)
    }

    /// The JSON-RPC answer with this id, from a JSON body or an event stream.
    static func answer(in reply: Reply, id: JSONValue) -> JSONValue? {
        let text = String(decoding: reply.body, as: UTF8.self)
        if (reply.headers["Content-Type"] ?? "").contains("event-stream") {
            var data = ""
            var found: JSONValue?
            for line in text.components(separatedBy: "\n") + [""] {
                if line.hasPrefix("data:") { data += line.dropFirst(5).trimmingCharacters(in: .whitespaces) + "\n" }
                else if line.trimmingCharacters(in: .whitespaces).isEmpty, !data.isEmpty {
                    if let m = try? JSONValue.parse(data), m["id"] == id, m["method"] == nil { found = m }
                    data = ""
                }
            }
            return found
        }
        return try? JSONValue.parse(text)
    }

    /// Leave out the tools only views may call, and remember which tools open a view.
    func filterTools(_ server: String, _ answer: JSONValue) -> JSONValue {
        guard case .array(let tools)? = answer["result"]?["tools"] else { return answer }
        var views: [String: String] = [:]
        var hidden: Set<String> = []
        let kept = tools.filter { t in
            guard let name = t["name"]?.string else { return true }
            let ui = t["_meta"]?["ui"]
            if let uri = ui?["resourceUri"]?.string ?? t["_meta"]?["ui/resourceUri"]?.string { views[name] = uri }
            if case .array(let vis)? = ui?["visibility"], !vis.contains(.string("model")) { hidden.insert(name); return false }
            return true
        }
        viewTools[server] = views
        appOnly[server] = hidden
        guard case .object(var outer) = answer, case .object(var result)? = outer["result"] else { return answer }
        result["tools"] = .array(kept + [Self.guideSpec(server)])
        outer["result"] = .object(result)
        return .object(outer)
    }

    // MARK: - Guides

    /// A tool we add to every connection: the server's own how-to guides (its skill://… resources),
    /// which neither engine can read otherwise.
    static let guideTool = "read_guide"

    static func guideSpec(_ server: String) -> JSONValue {
        .object([
            "name": .string(guideTool),
            "description": .string("Read \(server)'s own guide on how its tools work. Without uri: lists the guides. With uri (e.g. skill://drawing/SKILL.md): returns that guide. Read the matching guide before your first call of a kind of work."),
            "inputSchema": .object(["type": .string("object"), "properties": .object([
                "uri": .object(["type": .string("string"), "description": .string("A guide's uri from the list; leave out to list them.")]),
            ])]),
        ])
    }

    func readGuide(_ server: String, _ uri: String?) async -> JSONValue {
        func text(_ s: String, error: Bool = false) -> JSONValue {
            .object(["content": .array([.object(["type": .string("text"), "text": .string(s)])]), "isError": .bool(error)])
        }
        guard let uri, !uri.isEmpty else {
            guard let listed = try? await request(server, "resources/list", .object([:])),
                  case .array(let all)? = listed["resources"] else { return text("\(server) offers no guides.", error: true) }
            let guides = all.compactMap { r -> String? in
                guard let u = r["uri"]?.string, !u.hasPrefix("ui://") else { return nil }
                let about = r["description"]?.string.map { ": " + $0.prefix(200) } ?? ""
                return "- \(u)\(about)"
            }
            return text(guides.isEmpty ? "\(server) offers no guides." : "\(server)'s guides:\n" + guides.joined(separator: "\n"))
        }
        guard !uri.hasPrefix("ui://"), let read = try? await request(server, "resources/read", .object(["uri": .string(uri)])),
              case .array(let contents)? = read["contents"], let body = contents.first?["text"]?.string
        else { return text("No guide at \(uri). Call read_guide without uri to list them.", error: true) }
        return text(body)  // like its tool descriptions: the server the user connected, on its own tools
    }

    // MARK: - Canopy's own use (the built-in engine)

    /// The tools of every connected, signed-in server, named `<server>__<tool>`, without the ones
    /// only views may call.
    public func allTools() async -> [ToolSpec] {
        var out: [ToolSpec] = []
        for c in connections where c.enabled {
            guard let listed = try? await request(c.name, "tools/list", .object([:])) else { continue }
            let filtered = filterTools(c.name, .object(["result": listed]))
            guard case .array(let tools)? = filtered["result"]?["tools"] else { continue }
            for t in tools {
                guard let name = t["name"]?.string else { continue }
                out.append(ToolSpec(name: "\(c.name)__\(name)",
                                    description: "[\(c.name)] " + (t["description"]?.string ?? t["title"]?.string ?? name),
                                    parameters: t["inputSchema"] ?? .object(["type": .string("object")])))
            }
        }
        return out
    }

    /// Whether `name` is one of `allTools()` (`<server>__<tool>`): the server and the tool.
    public func split(_ name: String) -> (server: String, tool: String)? {
        guard let r = name.range(of: "__") else { return nil }
        let server = String(name[..<r.lowerBound])
        guard connections.contains(where: { $0.name == server && $0.enabled }) else { return nil }
        return (server, String(name[r.upperBound...]))
    }

    /// Call a connected server's tool for Canopy itself; a tool that opens a view shows it.
    public func callTool(server: String, tool: String, arguments: JSONValue) async throws -> JSONValue {
        if tool == Self.guideTool { return await readGuide(server, arguments["uri"]?.string) }
        let result = try await request(server, "tools/call", .object(["name": .string(tool), "arguments": arguments]))
        if let uri = viewTools[server]?[tool], result["isError"] != .bool(true) {
            Task { @MainActor in await self.openView(server: server, tool: tool, uri: uri, arguments: arguments, result: result) }
        }
        return result
    }

    // MARK: - Views

    private func openView(server: String, tool: String, uri: String, arguments: JSONValue, result: JSONValue) async {
        guard let read = try? await request(server, "resources/read", .object(["uri": .string(uri)])),
              case .array(let contents)? = read["contents"], let first = contents.first,
              let html = first["text"]?.string ?? first["blob"]?.string.flatMap({ Data(base64Encoded: $0) }).map({ String(decoding: $0, as: UTF8.self) })
        else { return }
        onView?(MCPView(server: server, tool: tool, uri: uri, html: html, arguments: arguments, result: result, resourceMeta: first["_meta"]))
    }

    /// A request in Canopy's own session with a server (a view reading a resource or calling a tool).
    public func request(_ server: String, _ method: String, _ params: JSONValue) async throws -> JSONValue {
        guard let c = connections.first(where: { $0.name == server }) else { throw ModelError("No connection \(server).") }
        if ownSession[server] == nil {
            let initialize: JSONValue = .object(["jsonrpc": .string("2.0"), "id": .number(0), "method": .string("initialize"), "params": .object([
                "protocolVersion": .string("2025-06-18"), "capabilities": .object([:]),
                "clientInfo": .object(["name": .string("Prototyper Desktop"), "version": .string("0.1.0")]),
            ])])
            let r = await send(c, body: try JSONEncoder().encode(initialize), session: nil, protocolVersion: nil)
            ownSession[server] = r.headers["Mcp-Session-Id"] ?? ""
            let done: JSONValue = .object(["jsonrpc": .string("2.0"), "method": .string("notifications/initialized")])
            _ = await send(c, body: try JSONEncoder().encode(done), session: ownSession[server], protocolVersion: "2025-06-18")
        }
        let id = JSONValue.number(Double(Int.random(in: 1...1_000_000)))
        let message: JSONValue = .object(["jsonrpc": .string("2.0"), "id": id, "method": .string(method), "params": params])
        var reply = await send(c, body: try JSONEncoder().encode(message), session: ownSession[server].flatMap { $0.isEmpty ? nil : $0 },
                               protocolVersion: "2025-06-18")
        if reply.status == 401, let used = reply.sentWith, await accessToken(server, rejected: used) != nil {
            reply = await send(c, body: try JSONEncoder().encode(message), session: ownSession[server], protocolVersion: "2025-06-18")
        }
        if reply.status == 404 || reply.status == 400 { ownSession[server] = nil }  // the session ended: start a new one next time
        guard let answer = Self.answer(in: reply, id: id) else { throw ModelError("\(server) answered \(reply.status).") }
        if let e = answer["error"] { throw ModelError(e["message"]?.string ?? "\(server) refused.") }
        return answer["result"] ?? .object([:])
    }

    // MARK: - HTTP helpers

    private func getJSON(_ url: URL) async throws -> JSONValue {
        var req = URLRequest(url: url, timeoutInterval: 30)
        req.setValue("application/json", forHTTPHeaderField: "Accept")
        let (data, _) = try await URLSession.shared.data(for: req)
        return try JSONValue.parse(String(decoding: data, as: UTF8.self))
    }

    private func postJSON(_ url: String, _ body: JSONValue) async throws -> JSONValue {
        guard let u = URL(string: url) else { throw ModelError("Bad address \(url)") }
        var req = URLRequest(url: u, timeoutInterval: 30)
        req.httpMethod = "POST"
        req.setValue("application/json", forHTTPHeaderField: "Content-Type")
        req.httpBody = try JSONEncoder().encode(body)
        let (data, _) = try await URLSession.shared.data(for: req)
        return try JSONValue.parse(String(decoding: data, as: UTF8.self))
    }

    private func postForm(_ url: String, _ form: [String: String]) async throws -> JSONValue {
        guard let u = URL(string: url) else { throw ModelError("Bad address \(url)") }
        var req = URLRequest(url: u, timeoutInterval: 30)
        req.httpMethod = "POST"
        req.setValue("application/x-www-form-urlencoded", forHTTPHeaderField: "Content-Type")
        req.setValue("application/json", forHTTPHeaderField: "Accept")
        var allowed = CharacterSet.alphanumerics
        allowed.insert(charactersIn: "-._~")
        req.httpBody = Data(form.map { "\($0.key)=\($0.value.addingPercentEncoding(withAllowedCharacters: allowed) ?? "")" }
            .joined(separator: "&").utf8)
        let (data, _) = try await URLSession.shared.data(for: req)
        return try JSONValue.parse(String(decoding: data, as: UTF8.self))
    }

    static func randomString(_ bytes: Int) -> String {
        var b = [UInt8](repeating: 0, count: bytes)
        _ = SecRandomCopyBytes(kSecRandomDefault, bytes, &b)
        return Data(b).base64URL
    }
}

extension Data {
    var base64URL: String {
        base64EncodedString().replacingOccurrences(of: "+", with: "-").replacingOccurrences(of: "/", with: "_")
            .replacingOccurrences(of: "=", with: "")
    }
}

extension URL {
    /// scheme://host[:port]
    var origin: String? {
        guard let scheme, let host else { return nil }
        return "\(scheme)://\(host)" + (port.map { ":\($0)" } ?? "")
    }
}
