import AudioToolbox
import CoreAudio
import Foundation
import SwiftUI

/// What to ask next, offered under the first few answers so someone new finds out what it can do.
/// After that it goes quiet: by then they know.
struct NextSteps {
    static let answers = 8   // how many answers get suggestions
    private let defaults: UserDefaults
    init(_ defaults: UserDefaults = .standard) { self.defaults = defaults }

    static let afterDrawing = ["Make it simpler", "Show me an example", "Ask me questions about it"]
    static let onScreen = ["Explain this page to me", "Put this in plain words", "Show me around this app", "Ask me questions about this", "Make a sketch of this"]

    /// Up to three, never one that was asked before.
    func suggest(after request: String, drew: Bool) -> [String] {
        let count = defaults.integer(forKey: "nextSteps.count")
        guard count < Self.answers else { return [] }
        defaults.set(count + 1, forKey: "nextSteps.count")
        var used = defaults.stringArray(forKey: "nextSteps.used") ?? []
        if (Self.onScreen + Self.afterDrawing).contains(request), !used.contains(request) {
            used.append(request)
            defaults.set(used, forKey: "nextSteps.used")
        }
        // Questions about an answer fit every new answer; only not the one just asked.
        let list = drew ? Self.afterDrawing.filter { $0 != request } : Self.onScreen.filter { !used.contains($0) }
        return Array(list.prefix(3))
    }
}

/// The suggestions as buttons.
struct NextStepButtons: View {
    var steps: [String]
    var onPick: (String) -> Void
    var body: some View {
        // Side by side when they fit, else under each other.
        ViewThatFits(in: .horizontal) {
            HStack(spacing: 6) { buttons }
            VStack(alignment: .leading, spacing: 6) { buttons }
        }
    }
    private var buttons: some View {
        ForEach(steps, id: \.self) { s in
            Button { onPick(s) } label: {
                Text(s).font(.system(size: 11.5, weight: .medium)).lineLimit(1).fixedSize()
                    .padding(.horizontal, 10).padding(.vertical, 5)
                    .background(Capsule().fill(.primary.opacity(0.12)))
                    .contentShape(Capsule())
            }
            .buttonStyle(.plain)
        }
    }
}

/// Whether the Mac's sound can be heard.
enum SoundOutput {
    static var silent: Bool {
        var device = AudioDeviceID(0), size = UInt32(MemoryLayout<AudioDeviceID>.size)
        var a = AudioObjectPropertyAddress(mSelector: kAudioHardwarePropertyDefaultOutputDevice, mScope: kAudioObjectPropertyScopeGlobal, mElement: kAudioObjectPropertyElementMain)
        guard AudioObjectGetPropertyData(AudioObjectID(kAudioObjectSystemObject), &a, 0, nil, &size, &device) == noErr else { return false }
        a.mScope = kAudioDevicePropertyScopeOutput
        a.mSelector = kAudioDevicePropertyMute
        var muted = UInt32(0); size = UInt32(MemoryLayout<UInt32>.size)
        if AudioObjectGetPropertyData(device, &a, 0, nil, &size, &muted) == noErr, muted != 0 { return true }
        a.mSelector = kAudioHardwareServiceDeviceProperty_VirtualMainVolume
        var volume = Float32(1); size = UInt32(MemoryLayout<Float32>.size)
        return AudioObjectGetPropertyData(device, &a, 0, nil, &size, &volume) == noErr && volume < 0.02
    }
}
