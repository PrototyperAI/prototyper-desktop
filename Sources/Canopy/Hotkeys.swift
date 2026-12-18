import AppKit
import Carbon.HIToolbox

/// The keys that call the companion.
enum AskShortcut: String, CaseIterable {
    case controlSpace, optionSpace, shiftCommandSpace

    var title: String { self == .controlSpace ? "⌃Space" : self == .optionSpace ? "⌥Space" : "⇧⌘Space" }
    /// As keys on a keyboard, for the setup's picture of them.
    var keys: [String] {
        switch self {
        case .controlSpace: ["⌃ control", "space"]
        case .optionSpace: ["⌥ option", "space"]
        case .shiftCommandSpace: ["⇧ shift", "⌘ command", "space"]
        }
    }
    var modifiers: UInt32 {
        switch self {
        case .controlSpace: UInt32(controlKey)
        case .optionSpace: UInt32(optionKey)
        case .shiftCommandSpace: UInt32(shiftKey | cmdKey)
        }
    }

    /// macOS itself uses ⌃Space to switch keyboard language when there is more than one, unless that
    /// was turned off in System Settings (Keyboard Shortcuts, Input Sources).
    @MainActor var taken: Bool {
        guard self == .controlSpace else { return false }
        let all = UserDefaults(suiteName: "com.apple.symbolichotkeys")?.dictionary(forKey: "AppleSymbolicHotKeys")
        let on = (all?["60"] as? [String: Any])?["enabled"] as? Bool ?? true
        return on && Self.keyboardLanguages > 1
    }

    @MainActor private static var keyboardLanguages: Int {
        let filter = [kTISPropertyInputSourceCategory as String: kTISCategoryKeyboardInputSource as Any,
                      kTISPropertyInputSourceIsSelectCapable as String: true] as CFDictionary
        return (TISCreateInputSourceList(filter, false)?.takeRetainedValue() as? [TISInputSource])?.count ?? 1
    }
}

/// A system-wide hotkey through Carbon (no Accessibility permission needed for it).
final class GlobalHotkey {
    private var ref: EventHotKeyRef?
    private var handler: EventHandlerRef?
    private let action: () -> Void
    private let release: (() -> Void)?
    private static var instances: [UInt32: GlobalHotkey] = [:]
    private static var nextID: UInt32 = 1

    /// Default ⌃Space. `release`, if given, runs when the key combination is let go (for hold-to-talk).
    init(keyCode: UInt32 = UInt32(kVK_Space), modifiers: UInt32 = UInt32(controlKey),
         action: @escaping () -> Void, release: (() -> Void)? = nil) {
        self.action = action
        self.release = release
        let id = Self.nextID
        Self.nextID += 1
        Self.instances[id] = self

        var specs = [EventTypeSpec(eventClass: OSType(kEventClassKeyboard), eventKind: UInt32(kEventHotKeyPressed)),
                     EventTypeSpec(eventClass: OSType(kEventClassKeyboard), eventKind: UInt32(kEventHotKeyReleased))]
        InstallEventHandler(GetApplicationEventTarget(), { _, event, _ in
            var hk = EventHotKeyID()
            GetEventParameter(event, EventParamName(kEventParamDirectObject), EventParamType(typeEventHotKeyID),
                              nil, MemoryLayout<EventHotKeyID>.size, nil, &hk)
            let pressed = GetEventKind(event) == UInt32(kEventHotKeyPressed)
            DispatchQueue.main.async {
                guard let me = GlobalHotkey.instances[hk.id] else { return }
                if pressed { me.action() } else { me.release?() }
            }
            return noErr
        }, specs.count, &specs, nil, &handler)
        RegisterEventHotKey(keyCode, modifiers, EventHotKeyID(signature: OSType(0x434E_5059 /* CNPY */), id: id),
                            GetApplicationEventTarget(), 0, &ref)
    }

    deinit {
        if let ref { UnregisterEventHotKey(ref) }
        if let handler { RemoveEventHandler(handler) }
    }
}

/// Escape twice within half a second, anywhere, stops the running task.
final class KillSwitch {
    private var monitors: [Any] = []
    private var lastEscape: TimeInterval = 0
    private let action: () -> Void

    init(action: @escaping () -> Void) {
        self.action = action
        let handle: (NSEvent) -> Void = { [weak self] e in
            guard let self, e.keyCode == UInt16(kVK_Escape) else { return }
            let now = e.timestamp
            if now - self.lastEscape < 0.5 { self.lastEscape = 0; self.action() } else { self.lastEscape = now }
        }
        if let g = NSEvent.addGlobalMonitorForEvents(matching: .keyDown, handler: handle) { monitors.append(g) }
        if let l = NSEvent.addLocalMonitorForEvents(matching: .keyDown, handler: { handle($0); return $0 }) { monitors.append(l) }
    }

    deinit { monitors.forEach(NSEvent.removeMonitor) }
}
