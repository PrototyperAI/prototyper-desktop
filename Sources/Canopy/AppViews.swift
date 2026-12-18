import AppKit
import CanopyAgent
import CanopyCore
import WebKit

/// Canopy as an MCP Apps host: when a connected server's tool opens a view (a `ui://` resource,
/// such as Prototyper's board), Canopy shows it in a window of its own and speaks the view's
/// protocol itself: the start-up handshake, the tool's input and result, and the view's own
/// tool calls, links, downloads and size changes. The view runs in a sandboxed iframe inside a
/// small host page; messages cross between the page and Swift.
@MainActor
final class AppViews {
    let hub: ConnectionHub
    private var windows: [String: AppViewWindow] = [:]
    /// The view asked Canopy to do something in words (ui/message): run it as a request.
    var onMessage: ((String) -> Void)?

    init(hub: ConnectionHub) { self.hub = hub }

    func show(_ view: MCPView) {
        let key = "\(view.server)|\(view.uri)"
        if let w = windows[key], w.isVisible {
            w.load(view)
            w.orderFrontRegardless()
            return
        }
        let w = AppViewWindow(view: view, hub: hub)
        w.onMessage = { [weak self] in self?.onMessage?($0) }
        w.onClose = { [weak self] in self?.windows[key] = nil }
        windows[key] = w
        w.load(view)
        w.orderFrontRegardless()
    }
}

final class AppViewWindow: NSPanel, WKScriptMessageHandler, WKNavigationDelegate {
    private let hub: ConnectionHub
    fileprivate(set) var view: MCPView
    fileprivate let web: WKWebView
    private var pageReady = false
    private var pending: [String] = []
    var onMessage: ((String) -> Void)?
    var onClose: (() -> Void)?
    private var normalFrame: NSRect?

    init(view: MCPView, hub: ConnectionHub) {
        self.view = view
        self.hub = hub
        let config = WKWebViewConfiguration()
        let controller = WKUserContentController()
        config.userContentController = controller
        config.preferences.javaScriptCanOpenWindowsAutomatically = false
        web = WKWebView(frame: .zero, configuration: config)
        let size = NSSize(width: 820, height: 600)
        let screen = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 1440, height: 900)
        let origin = NSPoint(x: screen.midX - size.width / 2, y: screen.maxY - size.height - 24)
        super.init(contentRect: NSRect(origin: origin, size: size),
                   // The view starts below the title bar, so the traffic lights never sit on its header; the title bar
                   // is see-through over the window's background, which takes the colour of the view's top edge, so
                   // the two read as one surface.
                   styleMask: [.titled, .closable, .resizable, .miniaturizable, .fullSizeContentView],
                   backing: .buffered, defer: false)
        title = "\(view.server.capitalized) · \(view.tool.replacingOccurrences(of: "_", with: " "))"   // for the Window menu and VoiceOver
        titleVisibility = .hidden
        titlebarAppearsTransparent = true
        titlebarSeparatorStyle = .none
        backgroundColor = .windowBackgroundColor
        isFloatingPanel = true
        level = .floating
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        becomesKeyOnlyIfNeeded = false
        collectionBehavior = [.fullScreenAuxiliary, .moveToActiveSpace]
        minSize = NSSize(width: 360, height: 240)
        controller.add(WeakHandler(self), name: "view")
        web.navigationDelegate = self
        web.setValue(false, forKey: "drawsBackground")
        if #available(macOS 13.3, *) { web.isInspectable = true }
        let container = NSView()
        contentView = container
        web.translatesAutoresizingMaskIntoConstraints = false
        container.addSubview(web)
        let top = (contentLayoutGuide as? NSLayoutGuide)?.topAnchor ?? container.topAnchor
        NSLayoutConstraint.activate([
            web.topAnchor.constraint(equalTo: top),
            web.leadingAnchor.constraint(equalTo: container.leadingAnchor),
            web.trailingAnchor.constraint(equalTo: container.trailingAnchor),
            web.bottomAnchor.constraint(equalTo: container.bottomAnchor),
        ])
        web.loadHTMLString(Self.hostPage, baseURL: nil)
    }

    /// The title bar's height above the view.
    private var titlebarHeight: CGFloat { frame.height - contentLayoutRect.height }

    override var canBecomeKey: Bool { true }

    override func close() {
        send(request: "ui/resource-teardown", params: .object([:]))
        super.close()
        onClose?()
    }

    func load(_ v: MCPView) {
        view = v
        let js = "window.canopyLoad(\(Self.jsString(v.html)))"
        if pageReady { web.evaluateJavaScript(js) } else { pending.append(js) }
        for delay in [0.6, 1.5, 3.0] { DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in self?.matchTitleBar() } }
    }

    /// Colours the see-through title bar like the view's top edge, sampled from the page as drawn, so it works
    /// for any view and either theme (the view itself is out of reach: sandboxed, its own origin).
    func matchTitleBar(done: (() -> Void)? = nil) {
        // the whole view: with a configuration (a rect or a width) WebKit hands back an empty image here
        web.takeSnapshot(with: nil) { [weak self] image, _ in
            defer { done?() }
            guard let self, let image, let cg = image.cgImage(forProposedRect: nil, context: nil, hints: nil) else { return }
            guard let c = Self.topColor(cg) else { return }
            self.backgroundColor = c
        }
    }

    /// The first solid colour down the middle of the image, from the top (WebKit can leave the strip under the
    /// title bar see-through), or nil.
    static func topColor(_ cg: CGImage) -> NSColor? {
        let rows = min(cg.height, 200)
        var px = [UInt8](repeating: 0, count: 4 * rows)
        let space = CGColorSpace(name: CGColorSpace.sRGB)!
        guard let ctx = CGContext(data: &px, width: 1, height: rows, bitsPerComponent: 8, bytesPerRow: 4, space: space,
                                  bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return nil }
        // the image's top `rows` rows of its middle column fill the one-pixel-wide context; row 0 of the buffer is the top
        ctx.draw(cg, in: CGRect(x: -CGFloat(cg.width / 2), y: CGFloat(rows - cg.height), width: CGFloat(cg.width), height: CGFloat(cg.height)))
        for r in 0..<rows where px[4 * r + 3] > 230 {
            return NSColor(srgbRed: CGFloat(px[4 * r]) / 255, green: CGFloat(px[4 * r + 1]) / 255, blue: CGFloat(px[4 * r + 2]) / 255, alpha: 1)
        }
        return nil
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        guard !pageReady else { return }
        pageReady = true
        for js in pending { web.evaluateJavaScript(js) }
        pending = []
    }

    // MARK: - Messages from the view

    func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
        guard let text = message.body as? String, let m = try? JSONValue.parse(text), let method = m["method"]?.string else { return }
        let id = m["id"]
        let params = m["params"] ?? .object([:])
        Task { @MainActor in
            do {
                let result = try await self.handle(method, params)
                if let id, let result { self.reply(id, result: result) }
            } catch {
                if let id { self.reply(id, error: String(describing: error)) }
            }
        }
    }

    /// The answer to one request (nil for notifications).
    private func handle(_ method: String, _ p: JSONValue) async throws -> JSONValue? {
        switch method {
        case "ui/initialize":
            return .object([
                "protocolVersion": p["protocolVersion"] ?? .string("2025-11-21"),
                "hostInfo": .object(["name": .string("Prototyper Desktop"), "version": .string("0.1.0")]),
                "hostCapabilities": .object([
                    "openLinks": .object([:]), "downloadFile": .object([:]), "logging": .object([:]),
                    "serverTools": .object([:]), "serverResources": .object([:]),
                    "message": .object([:]), "updateModelContext": .object([:]),
                ]),
                "hostContext": hostContext(),
            ])
        case "ui/notifications/initialized":
            // The view is listening: hand it the call that opened it.
            send(notification: "ui/notifications/tool-input", params: .object(["arguments": view.arguments]))
            send(notification: "ui/notifications/tool-result", params: view.result)
            return nil
        case "ui/notifications/size-changed":
            if let h = p["height"]?.double, normalFrame == nil {
                var f = frame
                let titlebar = titlebarHeight
                let height = min(max(h + titlebar, 240), (screen?.visibleFrame.height ?? 900) - 40)
                f.origin.y += f.height - height
                f.size.height = height
                setFrame(f, display: true, animate: true)
            }
            matchTitleBar()
            return nil
        case "ui/open-link":
            if let s = p["url"]?.string, let url = URL(string: s), ["https", "http", "mailto"].contains(url.scheme ?? "") {
                NSWorkspace.shared.open(url)
            }
            return .object([:])
        case "ui/download-file":
            return .object(["saved": .array(try download(p))])
        case "ui/request-display-mode":
            let mode = p["mode"]?.string ?? "inline"
            if mode == "fullscreen", normalFrame == nil, let s = screen ?? NSScreen.main {
                normalFrame = frame
                setFrame(s.visibleFrame.insetBy(dx: 24, dy: 24), display: true, animate: true)
            } else if mode != "fullscreen", let f = normalFrame {
                normalFrame = nil
                setFrame(f, display: true, animate: true)
            }
            send(notification: "ui/notifications/host-context-changed", params: .object(["displayMode": .string(normalFrame == nil ? "inline" : "fullscreen")]))
            return .object(["mode": .string(normalFrame == nil ? "inline" : "fullscreen")])
        case "ui/message":
            var words: [String] = []
            if case .array(let content)? = p["content"] { words = content.compactMap { $0["text"]?.string } }
            let text = words.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
            if !text.isEmpty { onMessage?(text) }
            return .object([:])
        case "ui/update-model-context", "notifications/message", "ping":
            return .object([:])
        case "tools/call", "tools/list", "resources/read", "resources/list", "resources/templates/list", "prompts/list":
            // The view's own calls go to its server, in Canopy's session, with Canopy's sign-in.
            return try await hub.request(view.server, method, p)
        default:
            if method.hasPrefix("notifications/") || method.hasPrefix("ui/notifications/") { return nil }
            throw ModelErrorLike("Prototyper Desktop doesn't support \(method) yet.")
        }
    }

    private func hostContext() -> JSONValue {
        let dark = NSApp.effectiveAppearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua
        return .object([
            "theme": .string(dark ? "dark" : "light"),
            "displayMode": .string("inline"),
            "availableDisplayModes": .array([.string("inline"), .string("fullscreen")]),
            "containerDimensions": .object(["width": .number(Double(contentLayoutRect.width)),
                                            "maxHeight": .number(Double((screen?.visibleFrame.height ?? 900) - 80))]),
            "locale": .string(Locale.current.identifier.replacingOccurrences(of: "_", with: "-")),
            "timeZone": .string(TimeZone.current.identifier),
            "platform": .string("desktop"),
            "userAgent": .string("PrototyperDesktop/0.1"),
            "toolInfo": .object(["tool": .object(["name": .string(view.tool), "inputSchema": .object(["type": .string("object")])])]),
        ])
    }

    /// ui/download-file: the view hands over files (embedded resources); they go to Downloads.
    private func download(_ p: JSONValue) throws -> [JSONValue] {
        guard case .array(let items)? = p["contents"] ?? p["files"] else { throw ModelErrorLike("Nothing to download.") }
        let folder = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask)[0]
        var saved: [JSONValue] = []
        var urls: [URL] = []
        for item in items {
            let r = item["resource"] ?? item
            let name = (r["name"]?.string ?? r["uri"]?.string.map { ($0 as NSString).lastPathComponent } ?? "download")
                .replacingOccurrences(of: "/", with: "-")
            let data = r["blob"]?.string.flatMap { Data(base64Encoded: $0) } ?? r["text"]?.string.map { Data($0.utf8) }
            guard let data, !name.isEmpty else { continue }
            var url = folder.appendingPathComponent(name)
            var n = 2
            while FileManager.default.fileExists(atPath: url.path) {
                let base = (name as NSString).deletingPathExtension, ext = (name as NSString).pathExtension
                url = folder.appendingPathComponent(ext.isEmpty ? "\(base) \(n)" : "\(base) \(n).\(ext)")
                n += 1
            }
            try data.write(to: url)
            urls.append(url)
            saved.append(.string(url.path))
        }
        if !urls.isEmpty { NSWorkspace.shared.activateFileViewerSelecting(urls) }
        return saved
    }

    // MARK: - Messages to the view

    private func reply(_ id: JSONValue, result: JSONValue) {
        post(.object(["jsonrpc": .string("2.0"), "id": id, "result": result]))
    }

    private func reply(_ id: JSONValue, error: String) {
        post(.object(["jsonrpc": .string("2.0"), "id": id, "error": .object(["code": .number(-32000), "message": .string(error)])]))
    }

    private func send(notification method: String, params: JSONValue) {
        post(.object(["jsonrpc": .string("2.0"), "method": .string(method), "params": params]))
    }

    private func send(request method: String, params: JSONValue) {
        post(.object(["jsonrpc": .string("2.0"), "id": .number(Double(Int.random(in: 1...1_000_000))), "method": .string(method), "params": params]))
    }

    private func post(_ message: JSONValue) {
        guard let data = try? JSONEncoder().encode(message) else { return }
        web.evaluateJavaScript("window.canopyToView(\(String(decoding: data, as: UTF8.self)))")
    }

    static func jsString(_ s: String) -> String {
        (try? JSONEncoder().encode(JSONValue.string(s))).map { String(decoding: $0, as: UTF8.self) } ?? "\"\""
    }

    /// The page around the view: an iframe for it, and the two-way message bridge.
    static let hostPage = """
    <!doctype html><html><head><meta charset="utf-8">
    <style>html,body{margin:0;height:100%;background:transparent;overflow:hidden}
    iframe{border:0;width:100%;height:100%;display:block;background:transparent}</style></head>
    <body><iframe id="view" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"></iframe>
    <script>
    const frame = document.getElementById('view');
    window.addEventListener('message', (e) => {
      if (e.source !== frame.contentWindow) return;
      try { window.webkit.messageHandlers.view.postMessage(JSON.stringify(e.data)); } catch (_) {}
    });
    window.canopyToView = (m) => { frame.contentWindow && frame.contentWindow.postMessage(m, '*'); };
    window.canopyLoad = (html) => { frame.srcdoc = html; };
    </script></body></html>
    """
}

extension AppViewWindow {
    /// For checking the window's look offline: the viewer around a test page, saved as a PNG at 2x.
    @MainActor static func render(page: URL, to out: URL, dark: Bool) -> Bool {
        guard let html = try? String(contentsOf: page, encoding: .utf8) else { return false }
        NSApplication.shared.setActivationPolicy(.accessory)
        NSApp.appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
        let hub = ConnectionHub(callbackURL: "prototyper-desktop://oauth", secretGet: { _ in nil }, secretSet: { _, _ in })
        let w = AppViewWindow(view: MCPView(server: "prototyper", tool: "open_board", uri: "ui://test", html: html,
                                            arguments: .object([:]), result: .object([:])), hub: hub)
        w.appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
        w.load(w.view)
        w.orderFrontRegardless()
        RunLoop.main.run(until: Date().addingTimeInterval(2.5))
        var matched = false
        w.matchTitleBar { matched = true }
        while !matched { RunLoop.main.run(until: Date().addingTimeInterval(0.05)) }
        RunLoop.main.run(until: Date().addingTimeInterval(0.3))
        // the frame (title bar, traffic lights) from AppKit, the page from WebKit's own snapshot
        guard let frameView = w.contentView?.superview, let rep = frameView.bitmapImageRepForCachingDisplay(in: frameView.bounds) else { return false }
        frameView.cacheDisplay(in: frameView.bounds, to: rep)
        var webImage: NSImage?
        w.web.takeSnapshot(with: nil) { image, _ in webImage = image ?? NSImage() }
        while webImage == nil { RunLoop.main.run(until: Date().addingTimeInterval(0.05)) }
        let size = frameView.bounds.size
        let composite = NSImage(size: size)
        composite.lockFocus()
        NSImage(cgImage: rep.cgImage!, size: size).draw(in: NSRect(origin: .zero, size: size))
        webImage?.draw(in: w.web.convert(w.web.bounds, to: frameView))
        for type in [NSWindow.ButtonType.closeButton, .miniaturizeButton, .zoomButton] {
            guard let b = w.standardWindowButton(type), let r = b.bitmapImageRepForCachingDisplay(in: b.bounds) else { continue }
            b.cacheDisplay(in: b.bounds, to: r)
            NSImage(cgImage: r.cgImage!, size: b.bounds.size).draw(in: b.convert(b.bounds, to: frameView))
        }
        composite.unlockFocus()
        guard let tiff = composite.tiffRepresentation, let png = NSBitmapImageRep(data: tiff)?.representation(using: .png, properties: [:]) else { return false }
        return (try? png.write(to: out)) != nil
    }
}

/// Keeps the web view's message handler from holding its window forever.
private final class WeakHandler: NSObject, WKScriptMessageHandler {
    weak var target: WKScriptMessageHandler?
    init(_ t: WKScriptMessageHandler) { target = t }
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        target?.userContentController(c, didReceive: m)
    }
}

struct ModelErrorLike: Error, CustomStringConvertible {
    let description: String
    init(_ d: String) { description = d }
}
