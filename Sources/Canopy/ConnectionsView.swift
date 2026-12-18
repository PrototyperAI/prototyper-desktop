import CanopyAgent
import SwiftUI

/// Settings › Connections: MCP servers Canopy signs in to itself. Their tools work in both
/// engines, and their views (MCP apps) open in Canopy's own windows.
struct ConnectionsSection: View {
    @ObservedObject var settings = Settings.shared
    let hub: ConnectionHub
    @State private var newName = ""
    @State private var newURL = ""
    @State private var busy: String?
    @State private var problem: String?
    @State private var tick = 0  // redraw after a sign-in changes

    static let suggestions = [Connection(name: "prototyper", url: "https://www.prototyper.co/api/mcp")]

    var body: some View {
        Section("Connections") {
            ForEach($settings.connections) { $c in
                HStack(spacing: 10) {
                    Toggle("", isOn: $c.enabled).labelsHidden().toggleStyle(.switch).controlSize(.mini)
                    VStack(alignment: .leading, spacing: 2) {
                        Text(c.name.capitalized).font(.system(size: 13, weight: .medium))
                        Text(c.url).font(.caption).foregroundStyle(.secondary).lineLimit(1).truncationMode(.middle)
                    }
                    Spacer()
                    let _ = tick
                    if busy == c.name {
                        ProgressView().controlSize(.small)
                        Text("Finish in your browser…").font(.caption).foregroundStyle(.secondary)
                    } else if hub.isSignedIn(c.name) {
                        Label("Signed in", systemImage: "checkmark.circle.fill").font(.caption).foregroundStyle(.green)
                        Button("Sign out") { hub.signOut(c.name); tick += 1 }
                    } else {
                        Button("Sign in") { signIn(c.name) }
                    }
                    Button(role: .destructive) {
                        hub.signOut(c.name)
                        settings.connections.removeAll { $0.name == c.name }
                    } label: { Image(systemName: "trash") }
                    .buttonStyle(.borderless)
                    .help("Remove")
                }
            }
            ForEach(Self.suggestions.filter { s in !settings.connections.contains { $0.url == s.url } }) { s in
                HStack {
                    Text("\(s.name.capitalized)").font(.system(size: 13, weight: .medium))
                    Text(s.url).font(.caption).foregroundStyle(.secondary)
                    Spacer()
                    Button("Connect") {
                        settings.connections.append(s)
                        signIn(s.name)
                    }
                }
            }
            HStack {
                TextField("Name", text: $newName).frame(width: 110)
                TextField("https://…/mcp", text: $newURL)
                Button("Add") {
                    let name = Connection.cleanName(newName.isEmpty ? (URL(string: newURL)?.host ?? "") : newName)
                    guard URL(string: newURL)?.scheme?.hasPrefix("http") == true,
                          !settings.connections.contains(where: { $0.name == name }) else { return }
                    settings.connections.append(Connection(name: name, url: newURL))
                    newName = ""; newURL = ""
                }
                .disabled(newURL.isEmpty)
            }
            if let problem { Text(problem).font(.caption).foregroundStyle(.red) }
            Text("Prototyper Desktop signs in to these itself and keeps the sign-in in your keychain. Their tools work with either engine, and when a tool opens a view (an MCP app, like a Prototyper board), it opens in a Prototyper Desktop window.")
                .font(.caption).foregroundStyle(.secondary)
        }
    }

    private func signIn(_ name: String) {
        busy = name
        problem = nil
        Task { @MainActor in
            do { try await hub.signIn(name) } catch { problem = "\(name.capitalized): \(error)" }
            busy = nil
            tick += 1
        }
    }
}
