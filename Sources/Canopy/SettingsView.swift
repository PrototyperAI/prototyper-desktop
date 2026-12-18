import AppKit
import CanopyAgent
import CanopyAX
import CanopyCore
import CanopyModels
import SwiftUI

struct SettingsView: View {
    @ObservedObject var settings = Settings.shared
    var hub: ConnectionHub?
    @State private var key = ""
    @State private var saved = false
    @State private var axOK = Permissions.accessibility()
    @State private var screenOK = Permissions.screenRecording()
    @State private var micOK = Voice.microphoneOK && Voice.speechOK
    private let languages = Voice.languages

    @State private var copied: String?
    @State private var cliFound = ClaudeCodeEngine.findCLI() != nil

    private var keyName: String? {
        if settings.engine == .claudeCode { return settings.claudeCodeUsesLogin ? nil : "ANTHROPIC_API_KEY" }
        return ModelSpec.keyName(for: settings.modelSpec)
    }

    private var mcpConfig: String {
        """
        {"mcpServers": {"prototyper-desktop": {"type": "http", "url": "\(settings.mcpURL)", "headers": {"Authorization": "Bearer \(settings.mcpToken)"}}}}
        """
    }
    private var addCommand: String {
        "claude mcp add --transport http prototyper-desktop \(settings.mcpURL) --header \"Authorization: Bearer \(settings.mcpToken)\""
    }

    var body: some View {
        Form {
            Section("Companion") {
                LoginItemToggle()
                HStack(alignment: .center, spacing: 16) {
                    BotView(config: settings.look, state: .idle, size: 44)
                    VStack(alignment: .leading) {
                        Picker("Body", selection: $settings.body) {
                            ForEach(BotBody.allCases, id: \.self) { Text($0.rawValue.capitalized).tag($0) }
                        }
                        Picker("Tone", selection: $settings.tone) {
                            ForEach(BotTone.allCases, id: \.self) { Text($0.rawValue.capitalized).tag($0) }
                        }
                    }
                }
                Picker("Follow", selection: $settings.followStyle) {
                    ForEach(FollowStyle.allCases, id: \.self) { Text($0.rawValue.capitalized).tag($0) }
                }
                .pickerStyle(.segmented)
                Toggle("Step aside while you type or watch full screen", isOn: $settings.stepsAside)
                    .help("While idle, it fades out when the pointer hides and in full-screen apps, and comes back when you move the mouse.")
                Toggle("Show in screen sharing and recordings", isOn: $settings.showInRecordings)
                Text("Turn on to record a demo. Off, people on a call don't see it. The AI never sees it either way.")
                    .font(.caption).foregroundStyle(.secondary)
                Button("Prototyper ghost") {
                    settings.body = BotConfig.prototyperGhost.body
                    settings.tone = BotConfig.prototyperGhost.tone
                }
            }

            Section("Voice") {
                Picker("Shortcut", selection: $settings.shortcut) {
                    ForEach(AskShortcut.allCases, id: \.self) { Text($0.title).tag($0) }
                }
                if settings.shortcut.taken {
                    Label("macOS uses \(settings.shortcut.title) to switch keyboard language. Pick another one.", systemImage: "exclamationmark.triangle").font(.caption).foregroundStyle(.orange)
                }
                Toggle("Hold \(settings.shortcut.title) to talk", isOn: $settings.voiceEnabled)
                Picker("Language", selection: $settings.voiceLanguage) {
                    Text("System (\(Locale.current.localizedString(forIdentifier: Voice.resolve("").identifier) ?? "English"))").tag("")
                    ForEach(languages, id: \.id) { Text($0.name).tag($0.id) }
                }
                .disabled(!settings.voiceEnabled)
                Text("Tap \(settings.shortcut.title) to type instead. Speech is recognised on this Mac; the microphone is on only while you hold the keys.")
                    .font(.caption).foregroundStyle(.secondary)
            }

            Section("Clicking") {
                Picker("Use my pointer", selection: $settings.realClicks) {
                    ForEach(RealClicks.allCases, id: \.self) { Text($0.title).tag($0) }
                }
                .pickerStyle(.segmented)
                Text("Prototyper Desktop clicks in the background, so your pointer stays put. When an app ignores that (Mail's message list), it can click once with your real pointer and move it back.")
                    .font(.caption).foregroundStyle(.secondary)
                Toggle("Read explainers aloud", isOn: $settings.narrate)
                VoiceDownloadRow()
                Toggle("Live in the notch", isOn: $settings.notch)
                Text("A black island grows out of the notch while Prototyper Desktop works: hover it for the steps, and answers and the files a task made drop down from it. Click the notch to ask.")
                    .font(.caption).foregroundStyle(.secondary)
                Picker("Pick things with", selection: $settings.pickModifier) {
                    ForEach(PickModifier.allCases, id: \.self) { Text($0.title).tag($0) }
                }
                .pickerStyle(.segmented)
                Text("Point at things for your next request: the companion carries them until you ask. While asking, a plain click picks. Click a pick again to let it go; shake the pointer to drop them all. The app doesn't get the clicks that pick.")
                    .font(.caption).foregroundStyle(.secondary)
            }

            if let hub { ConnectionsSection(hub: hub) }

            Section("Engine") {
                Picker("Engine", selection: $settings.engine) {
                    ForEach(EngineKind.allCases, id: \.self) { Text($0.title).tag($0) }
                }
                .pickerStyle(.segmented)
                .labelsHidden()
                if settings.engine == .claudeCode {
                    Text("Runs Claude Code headless (the Agent SDK's loop) with only Prototyper Desktop's tools, over MCP. Uses the anthropic: model below.")
                        .font(.caption).foregroundStyle(.secondary)
                    Toggle("Use Claude Code's own sign-in", isOn: $settings.claudeCodeUsesLogin)
                    if settings.claudeCodeUsesLogin {
                        Text("Runs on the account your claude command is signed in to. The sign-in stays with Claude Code.")
                            .font(.caption).foregroundStyle(.secondary)
                    }
                    if !cliFound {
                        Label("The claude command isn't installed.", systemImage: "exclamationmark.triangle").foregroundStyle(.orange)
                    }
                } else {
                    Text("Prototyper Desktop's own loop. Works with every model string.").font(.caption).foregroundStyle(.secondary)
                }
            }

            Section("Model") {
                TextField("vendor:model", text: $settings.modelSpec)
                Picker("Thinking", selection: $settings.speed) {
                    ForEach(Speed.allCases, id: \.self) { Text($0.title).tag($0) }
                }
                .pickerStyle(.segmented)
                    .font(.system(.body, design: .monospaced))
                Text("anthropic:claude-opus-5-5 · openai:… · openrouter:vendor/model · ollama:… · lmstudio:… · compatible:model@url")
                    .font(.caption).foregroundStyle(.secondary)
                if let keyName {
                    HStack {
                        SecureField(KeyStore.get(keyName) == nil ? keyName : "\(keyName) (saved)", text: $key)
                        Button(saved ? "Saved" : "Save") {
                            KeyStore.set(keyName, key.trimmingCharacters(in: .whitespacesAndNewlines))
                            key = ""
                            saved = true
                        }
                        .disabled(key.isEmpty)
                    }
                    Text("Stored in your login Keychain.").font(.caption).foregroundStyle(.secondary)
                }
            }

            Section("App notes") {
                Text("Notes about how apps behave, given to the agent the first time it reads an app. Your own notes and what Prototyper Desktop learns live in your AppNotes folder; a note of yours replaces the built-in one.")
                    .font(.caption).foregroundStyle(.secondary)
                Button("Open AppNotes folder") {
                    let notes = AppNotes.standard()
                    notes.ensureUserDirectory()
                    NSWorkspace.shared.open(notes.userDirectory)
                }
            }

            Section("Connect other agents") {
                Text(settings.mcpURL).font(.system(.body, design: .monospaced)).textSelection(.enabled)
                Text("Claude Code, Agent SDK apps and other MCP clients on this Mac can use Prototyper Desktop's tools with this address and token. The same approvals and confirmations apply.")
                    .font(.caption).foregroundStyle(.secondary)
                HStack {
                    Button(copied == "config" ? "Copied" : "Copy MCP config") { copy(mcpConfig, as: "config") }
                    Button(copied == "add" ? "Copied" : "Copy claude mcp add") { copy(addCommand, as: "add") }
                }
            }

            Section("Permissions") {
                permissionRow("Accessibility", ok: axOK, why: "to read and use apps") {
                    _ = Permissions.accessibility(prompt: true); Permissions.openAccessibilitySettings()
                }
                permissionRow("Screen Recording", ok: screenOK, why: "to show the model a window") {
                    Task { await Permissions.registerScreenRecording() }
                    _ = Permissions.screenRecording(prompt: true); Permissions.openScreenRecordingSettings()
                }
                permissionRow("Microphone and Speech Recognition", ok: micOK, why: "to hear what you ask while you hold \(settings.shortcut.title)") {
                    Task { @MainActor in
                        if await Voice.requestPermissions() != nil {
                            NSWorkspace.shared.open(URL(string: "x-apple.systempreferences:com.apple.preference.security?Privacy_Microphone")!)
                        }
                        micOK = Voice.microphoneOK && Voice.speechOK
                    }
                }
                Button("Forget app permissions") { settings.resetApprovals() }
            }

            UpdatesSection(settings: settings)
        }
        .formStyle(.grouped)
        // A grouped Form scrolls, so it has no height of its own: give the window one.
        .frame(width: 460, height: 820)
        .onChange(of: settings.modelSpec) { saved = false }
        .onReceive(Timer.publish(every: 2, on: .main, in: .common).autoconnect()) { _ in
            axOK = Permissions.accessibility()
            screenOK = Permissions.screenRecording()
            micOK = Voice.microphoneOK && Voice.speechOK
        }
    }

    private func copy(_ text: String, as which: String) {
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(text, forType: .string)
        copied = which
    }

    private func permissionRow(_ title: String, ok: Bool, why: String, open: @escaping () -> Void) -> some View {
        HStack {
            Image(systemName: ok ? "checkmark.circle.fill" : "exclamationmark.circle")
                .foregroundStyle(ok ? .green : .orange)
            VStack(alignment: .leading) {
                Text(title)
                Text(why).font(.caption).foregroundStyle(.secondary)
            }
            Spacer()
            if !ok { Button("Open Settings", action: open) }
        }
    }
}

/// The natural voice: installed, downloading, or a button to get it.
private struct VoiceDownloadRow: View {
    @ObservedObject var voice = VoiceDownload.shared
    var body: some View {
        HStack {
            switch voice.state {
            case .ready: Text("Uses the natural voice, on this Mac.")
            case .missing: Text("Uses your Mac's own voice. A more natural English one is a \(VoiceDownload.sizeText) download."); Spacer(); Button("Download") { voice.start() }
            case .downloading(let share): ProgressView(value: share); Text("\(Int(share * 100))%").monospacedDigit(); Button("Cancel") { voice.cancel() }
            case .checking: Text("Checking the download…")
            case .failed(let why): Text(why); Spacer(); Button("Try Again") { voice.start() }
            }
        }
        .font(.caption).foregroundStyle(.secondary)
    }
}

/// The version, and whether a newer one is out (UpdateNotice).
private struct UpdatesSection: View {
    @ObservedObject var settings: Settings
    @ObservedObject private var notice = UpdateNotice.shared

    var body: some View {
        Section("Updates") {
            if let release = notice.release {
                HStack {
                    Label("Version \(release.version) is out", systemImage: "arrow.down.circle.fill").foregroundStyle(.tint)
                    Spacer()
                    Button("Download") { notice.openRelease() }.buttonStyle(.borderedProminent)
                }
            }
            HStack {
                Text(notice.current.map { "Version \($0)" } ?? "A development build")
                Spacer()
                if notice.checking { ProgressView().controlSize(.small) }
                else if notice.current != nil {
                    Button("Check Now") { notice.check() }
                }
            }
            Toggle("Tell me when a new version is out", isOn: $settings.checkUpdates)
            Text(lastLine).font(.caption).foregroundStyle(.secondary)
        }
    }

    private var lastLine: String {
        var line = "Asks GitHub once a day. It sends nothing about you, and downloads nothing until you choose to."
        if let last = notice.lastChecked, notice.release == nil, notice.current != nil {
            line = "Up to date when checked \(last.formatted(.relative(presentation: .named))). " + line
        }
        return line
    }
}
