import AppKit
import SwiftUI

// The practice room: a small app of its own, so Prototyper Desktop works in it like in any other app (it never
// works in its own windows). Three made-up things to try on, nothing of the user's: a flyer with mistakes, a
// form to fill in from a message, and a diagram to explain. Each try asks Prototyper Desktop through its URL,
// or the user presses the shortcut and says it themselves.
//
//   Prototyper Practice [--shortcut "⌃Space"]

enum Scene: String, CaseIterable, Identifiable {
    case flyer, form, diagram, point
    var id: String { rawValue }

    var title: String {
        switch self {
        case .flyer: "Mark up a flyer"
        case .form: "Fill in a form"
        case .diagram: "Explain a diagram"
        case .point: "Point at something"
        }
    }
    var symbol: String {
        switch self {
        case .flyer: "pencil.and.scribble"
        case .form: "list.bullet.rectangle.fill"
        case .diagram: "point.3.connected.trianglepath.dotted"
        case .point: "cursorarrow.click.2"
        }
    }
    var tint: Color {
        switch self {
        case .flyer: .orange
        case .form: .blue
        case .diagram: .teal
        case .point: .purple
        }
    }
    /// What to ask, in the user's words; nil for the one you do yourself.
    var ask: String? {
        switch self {
        case .flyer: "Mark the mistakes on this flyer and tell me how to fix them"
        case .form: "Fill in this form from Sam's message"
        case .diagram: "Explain this diagram to me"
        case .point: nil
        }
    }
    var what: String {
        switch self {
        case .flyer: "It spots each mistake"
        case .form: "It types and clicks for you"
        case .diagram: "It draws and talks it through"
        case .point: "Mark first, then ask"
        }
    }
}

@MainActor
final class Room: ObservableObject {
    @Published var scene: Scene = .flyer { didSet { if scene == .point { tried.insert(.point) } } }
    @Published var tried: Set<Scene> = []
    let shortcut: String
    /// How to point at something without asking first ("⌥-click"), or nil when that's off in Settings.
    let pick: String?

    init() {
        let args = CommandLine.arguments
        func value(_ flag: String) -> String? { args.firstIndex(of: flag).flatMap { args.indices.contains($0 + 1) ? args[$0 + 1] : nil } }
        shortcut = value("--shortcut") ?? "⌃Space"
        let p = value("--pick") ?? "⌥-click"
        pick = p == "off" ? nil : p
    }

    var allTried: Bool { tried.count == Scene.allCases.count }

    /// Asks Prototyper Desktop, without bringing it forward: this window stays in front, so that's where it works.
    func ask(_ s: Scene) {
        guard let text = s.ask else { return }
        scene = s
        tried.insert(s)
        var c = URLComponents()
        c.scheme = "prototyper-desktop"; c.host = "ask"
        c.queryItems = [URLQueryItem(name: "q", value: text)]
        guard let url = c.url else { return }
        let config = NSWorkspace.OpenConfiguration()
        config.activates = false
        NSWorkspace.shared.open(url, configuration: config)
    }

    func backToSetup() {
        NSWorkspace.shared.open(URL(string: "prototyper-desktop://setup?step=after-practice")!, configuration: NSWorkspace.OpenConfiguration())
        NSApp.terminate(nil)
    }
}

struct RoomView: View {
    @ObservedObject var room: Room

    var body: some View {
        HStack(spacing: 0) {
            Sidebar(room: room).frame(width: 280)
            Divider().ignoresSafeArea()
            VStack(spacing: 22) {
                Prompt(room: room)
                Group {
                    switch room.scene {
                    case .flyer, .point: FlyerView()
                    case .form: FormView()
                    case .diagram: DiagramView()
                    }
                }
                .background(Color(nsColor: .textBackgroundColor), in: .rect(cornerRadius: 18))
                .shadow(color: .black.opacity(0.08), radius: 18, y: 6)
                .overlay(RoundedRectangle(cornerRadius: 18).stroke(Color.primary.opacity(0.06)))
                Spacer(minLength: 0)
            }
            .padding(.horizontal, 36).padding(.top, 34).padding(.bottom, 24)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(Color(nsColor: .underPageBackgroundColor).opacity(0.55))
        }
        .ignoresSafeArea()
        .frame(minWidth: 1040, minHeight: 760)
    }
}

/// The four tries, as a list: a coloured icon each, a tick once tried, and how far along you are.
struct Sidebar: View {
    @ObservedObject var room: Room

    var body: some View {
        VStack(alignment: .leading, spacing: 0) {
            Text("Practice").font(.system(size: 26, weight: .bold)).padding(.top, 52)
            Text("Made-up things to try it on. Nothing of yours is touched.")
                .font(.system(size: 12.5)).foregroundStyle(.secondary).fixedSize(horizontal: false, vertical: true)
                .padding(.top, 4)
            VStack(spacing: 4) {
                ForEach(Scene.allCases) { s in row(s) }
            }
            .padding(.top, 22)
            Spacer()
            VStack(alignment: .leading, spacing: 8) {
                Text("\(room.tried.count) of \(Scene.allCases.count) tried").font(.system(size: 11.5, weight: .medium)).foregroundStyle(.secondary)
                ProgressView(value: Double(room.tried.count), total: Double(Scene.allCases.count)).tint(.green)
                Button { room.backToSetup() } label: {
                    Text(room.allTried ? "Done: Back to Setup" : room.tried.isEmpty ? "Skip Practice" : "Back to Setup").frame(maxWidth: .infinity)
                }
                .controlSize(.large)
                .buttonStyle(room.allTried ? AnyPrimitiveButtonStyle(.borderedProminent) : AnyPrimitiveButtonStyle(.bordered))
                .padding(.top, 6)
            }
        }
        .padding(.horizontal, 18).padding(.bottom, 20)
        .frame(maxHeight: .infinity, alignment: .top)
        .background(.thinMaterial)
    }

    private func row(_ s: Scene) -> some View {
        let selected = room.scene == s, done = room.tried.contains(s)
        return Button { room.scene = s } label: {
            HStack(spacing: 11) {
                Image(systemName: s.symbol).font(.system(size: 14, weight: .semibold)).foregroundStyle(.white)
                    .frame(width: 30, height: 30).background(s.tint.gradient, in: .rect(cornerRadius: 8))
                VStack(alignment: .leading, spacing: 1) {
                    Text(s.title).font(.system(size: 13.5, weight: .semibold)).foregroundStyle(.primary)
                    Text(s.what).font(.system(size: 11)).foregroundStyle(.secondary).lineLimit(2).fixedSize(horizontal: false, vertical: true)
                }
                Spacer(minLength: 4)
                Image(systemName: done ? "checkmark.circle.fill" : "circle").font(.system(size: 15))
                    .foregroundStyle(done ? Color.green : Color.secondary.opacity(0.35))
            }
            .padding(.horizontal, 10).padding(.vertical, 9)
            .background(selected ? Color.accentColor.opacity(0.14) : Color.clear, in: .rect(cornerRadius: 10))
            .contentShape(.rect)
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(s.title)\(done ? ", tried" : "")")
    }
}

/// Above the content: what to ask, as a speech bubble, with the button that asks for you and the keys to say it yourself.
struct Prompt: View {
    @ObservedObject var room: Room

    var body: some View {
        let s = room.scene
        HStack(alignment: .center, spacing: 16) {
            VStack(alignment: .leading, spacing: 6) {
                Text("TRY \(Scene.allCases.firstIndex(of: s)! + 1) OF \(Scene.allCases.count)")
                    .font(.system(size: 10.5, weight: .bold)).tracking(0.8).foregroundStyle(s.tint)
                if let ask = s.ask {
                    Text("“\(ask)”").font(.system(size: 19, weight: .semibold)).fixedSize(horizontal: false, vertical: true)
                    HStack(spacing: 6) {
                        Text("Or hold").foregroundStyle(.secondary)
                        Keys(room.shortcut)
                        Text("and say it yourself.").foregroundStyle(.secondary)
                        if s == .form { Text("Click or type in the form any time to take over.").foregroundStyle(.tertiary) }
                    }
                    .font(.system(size: 12.5))
                } else {
                    Text(room.pick.map { "\($0) the date on the flyer" } ?? "Hold \(room.shortcut) and click the date on the flyer")
                        .font(.system(size: 19, weight: .semibold))
                    HStack(spacing: 6) {
                        Text("A numbered outline marks it. Then press").foregroundStyle(.secondary)
                        Keys(room.shortcut)
                        Text("and ask “What's wrong with this?”").foregroundStyle(.secondary)
                    }
                    .font(.system(size: 12.5))
                    Text("Works in any app, with one thing or several. Click a mark again to let it go.")
                        .font(.system(size: 11.5)).foregroundStyle(.tertiary)
                }
            }
            Spacer(minLength: 12)
            if s.ask != nil {
                Button { room.ask(s) } label: {
                    Label(room.tried.contains(s) ? "Ask Again" : "Ask for Me", systemImage: "sparkles").padding(.horizontal, 6)
                }
                .buttonStyle(.borderedProminent).controlSize(.large).tint(s.tint)
            }
        }
        .padding(.horizontal, 22).padding(.vertical, 16)
        .background(Color(nsColor: .textBackgroundColor), in: .rect(cornerRadius: 16))
        .overlay(RoundedRectangle(cornerRadius: 16).stroke(s.tint.opacity(0.35), lineWidth: 1.5))
        .animation(.easeOut(duration: 0.15), value: s)
    }
}

/// The shortcut as small keys, e.g. ⌃ Space.
struct Keys: View {
    let text: String
    init(_ text: String) { self.text = text }
    var body: some View {
        let parts = text.hasSuffix("Space") ? [String(text.dropLast(5)), "Space"] : [text]
        HStack(spacing: 3) {
            ForEach(parts.filter { !$0.isEmpty }, id: \.self) { k in
                Text(k).font(.system(size: 11.5, weight: .semibold, design: .rounded))
                    .padding(.horizontal, 6).padding(.vertical, 2)
                    .background(Color.secondary.opacity(0.12), in: .rect(cornerRadius: 5))
                    .overlay(RoundedRectangle(cornerRadius: 5).stroke(Color.secondary.opacity(0.3)))
            }
        }
        .accessibilityElement().accessibilityLabel(text)
    }
}

/// So the last button can switch between bordered and prominent.
struct AnyPrimitiveButtonStyle: PrimitiveButtonStyle {
    private let make: (Configuration) -> AnyView
    init<S: PrimitiveButtonStyle>(_ style: S) { make = { AnyView(style.makeBody(configuration: $0)) } }
    func makeBody(configuration: Configuration) -> some View { make(configuration) }
}

// MARK: - The flyer (four mistakes: a day June doesn't have, an end before the start, a typo, and "free" that costs €5)

struct FlyerView: View {
    var body: some View {
        VStack(spacing: 18) {
            Text("🌻").font(.system(size: 54)).accessibilityHidden(true)
            Text("Neighbourhood Garden Day").font(.system(size: 34, weight: .heavy, design: .rounded))
            Text("Saturday 31 June · 10 am – 9 am").font(.system(size: 20, weight: .semibold)).foregroundStyle(.orange)
            VStack(spacing: 8) {
                Text("Swap plants, share tips and help plant the new herb beds.")
                Text("Free seedlings for evryone who brings a pot.")
                Text("Lemonade and cake from the community kitchen.")
            }
            .font(.system(size: 16))
            Divider().frame(width: 320)
            VStack(spacing: 6) {
                Text("Where: Linden Park, by the duck pond")
                Text("Entrance: free (€5 at the gate)")
                Text("Questions? Ask Maria at the library.")
            }
            .font(.system(size: 15)).foregroundStyle(.secondary)
        }
        .multilineTextAlignment(.center)
        .padding(48)
        .frame(width: 600)
        .background(Color.yellow.opacity(0.10), in: .rect(cornerRadius: 18))
    }
}

// MARK: - The form, and the message to fill it in from

struct FormView: View {
    @State private var name = ""
    @State private var email = ""
    @State private var evening = "Choose…"
    @State private var level = "Choose…"
    @State private var notes = ""
    @State private var newsletter = true
    @State private var sent = false

    var body: some View {
        HStack(alignment: .top, spacing: 28) {
            VStack(alignment: .leading, spacing: 8) {
                Label("Message from Sam", systemImage: "envelope").font(.system(size: 13, weight: .semibold)).foregroundStyle(.secondary)
                Text("Hi! Could you sign me up for the pottery class? I'm Sam Rivera, sam.rivera@example.com. Thursday evenings suit me best. I've never done pottery before. Oh, and I'm left-handed, in case that matters for the wheel. No newsletter for me, thanks!")
                    .font(.system(size: 14)).fixedSize(horizontal: false, vertical: true)
            }
            .padding(16)
            .frame(width: 260, alignment: .leading)
            .background(Color.secondary.opacity(0.08), in: .rect(cornerRadius: 12))

            VStack(alignment: .leading, spacing: 14) {
                Text("Pottery Class Sign-Up").font(.system(size: 24, weight: .bold))
                Form {
                    TextField("Full name", text: $name, prompt: Text("Required"))
                    TextField("Email", text: $email, prompt: Text("Required"))
                    Picker("Evening", selection: $evening) {
                        ForEach(["Choose…", "Monday", "Wednesday", "Thursday"], id: \.self) { Text($0) }
                    }
                    Picker("Experience", selection: $level) {
                        ForEach(["Choose…", "Beginner", "Some experience", "Experienced"], id: \.self) { Text($0) }
                    }
                    TextField("Anything we should know?", text: $notes, axis: .vertical).lineLimit(2...4)
                    Toggle("Send me the newsletter", isOn: $newsletter)
                }
                .formStyle(.grouped)
                .scrollDisabled(true)
                .scrollContentBackground(.hidden)
                .frame(width: 420, height: 300)
                .padding(.horizontal, -20)
                HStack {
                    Button("Sign Up") { sent = true }.buttonStyle(.borderedProminent)
                    if sent { Text("Signed up! (Only practice: nothing was sent.)").font(.caption).foregroundStyle(.green) }
                }
            }
        }
        .padding(36)
    }
}

// MARK: - The diagram: where rain comes from

struct DiagramView: View {
    var body: some View {
        VStack(spacing: 10) {
            Text("The Water Cycle").font(.system(size: 26, weight: .bold))
            ZStack {
                // Sky, sea and land.
                VStack(spacing: 0) {
                    Color.blue.opacity(0.06)
                    HStack(spacing: 0) { Color.blue.opacity(0.25); Color.green.opacity(0.22) }.frame(height: 120)
                }
                .clipShape(.rect(cornerRadius: 14))
                box("☀️ Sun", "Warms the sea", x: 0.12, y: 0.13)
                box("☁️ Clouds", "Vapour cools into droplets", x: 0.5, y: 0.13)
                box("🌧 Rain", "Droplets grow heavy and fall", x: 0.82, y: 0.38)
                box("⛰ Hills and rivers", "Water runs downhill", x: 0.8, y: 0.8)
                box("🌊 Sea", "Water collects again", x: 0.22, y: 0.8)
                arrow("Evaporation", from: (0.24, 0.68), to: (0.42, 0.24))
                arrow("Condensation", from: (0.67, 0.2), to: (0.78, 0.29))
                arrow("Rainfall", from: (0.84, 0.48), to: (0.82, 0.68))
                arrow("Runoff", from: (0.68, 0.82), to: (0.36, 0.82))
            }
            .frame(width: 640, height: 440)
        }
        .padding(30)
    }

    private func box(_ title: String, _ text: String, x: CGFloat, y: CGFloat) -> some View {
        GeometryReader { g in
            VStack(spacing: 3) {
                Text(title).font(.system(size: 15, weight: .semibold))
                Text(text).font(.system(size: 11.5)).foregroundStyle(.secondary)
            }
            .padding(.horizontal, 12).padding(.vertical, 8)
            .background(.background, in: .rect(cornerRadius: 10))
            .overlay(RoundedRectangle(cornerRadius: 10).stroke(Color.secondary.opacity(0.3)))
            .position(x: g.size.width * x, y: g.size.height * y)
        }
    }

    private func arrow(_ label: String, from a: (CGFloat, CGFloat), to b: (CGFloat, CGFloat)) -> some View {
        GeometryReader { g in
            let p = CGPoint(x: g.size.width * a.0, y: g.size.height * a.1)
            let q = CGPoint(x: g.size.width * b.0, y: g.size.height * b.1)
            let angle = atan2(q.y - p.y, q.x - p.x)
            ZStack {
                Path { path in
                    path.move(to: p); path.addLine(to: q)
                    for side in [-1.0, 1.0] {
                        path.move(to: q)
                        path.addLine(to: CGPoint(x: q.x - 12 * cos(angle + side * 0.45), y: q.y - 12 * sin(angle + side * 0.45)))
                    }
                }
                .stroke(Color.blue.opacity(0.7), style: StrokeStyle(lineWidth: 2.5, lineCap: .round))
                Text(label).font(.system(size: 12, weight: .medium)).foregroundStyle(.blue)
                    .padding(.horizontal, 6).padding(.vertical, 2)
                    .background(.background.opacity(0.85), in: .capsule)
                    .position(x: (p.x + q.x) / 2, y: (p.y + q.y) / 2)
            }
        }
    }
}

// MARK: - The app

@MainActor
final class PracticeDelegate: NSObject, NSApplicationDelegate {
    let room = Room()
    var window: NSWindow?

    func applicationDidFinishLaunching(_ notification: Notification) {
        NSApp.setActivationPolicy(.regular)
        let w = NSWindow(contentViewController: NSHostingController(rootView: RoomView(room: room)))
        w.title = "Practice"
        w.styleMask.insert(.fullSizeContentView)
        w.titlebarAppearsTransparent = true
        w.titleVisibility = .hidden
        w.isMovableByWindowBackground = true
        w.setContentSize(NSSize(width: 1120, height: 800))
        w.center()
        w.isReleasedWhenClosed = false
        w.makeKeyAndOrderFront(nil)
        window = w
        NSApp.activate()
    }

    func applicationShouldTerminateAfterLastWindowClosed(_ sender: NSApplication) -> Bool { true }
}

/// `--render folder`: each scene as a picture, without showing a window (for checking the look).
@MainActor func render(to folder: URL) {
    try? FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
    for scene in Scene.allCases {
        let room = Room(); room.scene = scene
        if scene == .diagram { room.tried = [.flyer, .form] }
        if scene == .point { room.tried = Set(Scene.allCases) }
        let host = NSHostingView(rootView: RoomView(room: room).background(Color(nsColor: .windowBackgroundColor)))
        host.frame = NSRect(x: 0, y: 0, width: 1120, height: 800)
        let w = NSWindow(contentRect: host.frame, styleMask: .borderless, backing: .buffered, defer: false)
        w.contentView = host
        host.layoutSubtreeIfNeeded()
        RunLoop.main.run(until: Date().addingTimeInterval(0.4))
        guard let rep = host.bitmapImageRepForCachingDisplay(in: host.bounds) else { continue }
        host.cacheDisplay(in: host.bounds, to: rep)
        try? rep.representation(using: .png, properties: [:])?.write(to: folder.appendingPathComponent("\(scene).png"))
    }
}

MainActor.assumeIsolated {
    if let i = CommandLine.arguments.firstIndex(of: "--render"), i + 1 < CommandLine.arguments.count {
        render(to: URL(fileURLWithPath: CommandLine.arguments[i + 1]))
        exit(0)
    }
    let app = NSApplication.shared
    let delegate = PracticeDelegate()
    app.delegate = delegate
    app.run()
}
