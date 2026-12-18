import CoreGraphics
import CanopyCore

/// Key names in xdotool's style ("Return", "cmd+shift+t", "KP_0") to virtual key
/// codes and modifier flags. Letter codes assume a US layout.
public enum Keys {
    public struct Combo: Equatable {
        public let code: CGKeyCode
        public let flags: CGEventFlags
    }

    static let named: [String: CGKeyCode] = [
        "return": 36, "enter": 36, "kp_enter": 76, "tab": 48, "space": 49, "backspace": 51, "delete": 51,
        "forward_delete": 117, "escape": 53, "esc": 53, "up": 126, "down": 125, "left": 123, "right": 124,
        "home": 115, "end": 119, "page_up": 116, "pageup": 116, "prior": 116, "page_down": 121, "pagedown": 121,
        "next": 121, "f1": 122, "f2": 120, "f3": 99, "f4": 118, "f5": 96, "f6": 97, "f7": 98, "f8": 100,
        "f9": 101, "f10": 109, "f11": 103, "f12": 111,
        "kp_0": 82, "kp_1": 83, "kp_2": 84, "kp_3": 85, "kp_4": 86, "kp_5": 87, "kp_6": 88, "kp_7": 89,
        "kp_8": 91, "kp_9": 92, "kp_decimal": 65, "kp_add": 69, "kp_subtract": 78, "kp_multiply": 67, "kp_divide": 75,
        "minus": 27, "equal": 24, "comma": 43, "period": 47, "slash": 44, "backslash": 42, "semicolon": 41,
        "apostrophe": 39, "grave": 50, "bracketleft": 33, "bracketright": 30,
    ]

    static let characters: [Character: CGKeyCode] = [
        "a": 0, "s": 1, "d": 2, "f": 3, "h": 4, "g": 5, "z": 6, "x": 7, "c": 8, "v": 9, "b": 11, "q": 12,
        "w": 13, "e": 14, "r": 15, "y": 16, "t": 17, "1": 18, "2": 19, "3": 20, "4": 21, "6": 22, "5": 23,
        "=": 24, "9": 25, "7": 26, "-": 27, "8": 28, "0": 29, "]": 30, "o": 31, "u": 32, "[": 33, "i": 34,
        "p": 35, "l": 37, "j": 38, "'": 39, "k": 40, ";": 41, "\\": 42, ",": 43, "/": 44, "n": 45, "m": 46,
        ".": 47, "`": 50,
    ]

    static let modifiers: [String: CGEventFlags] = [
        "cmd": .maskCommand, "command": .maskCommand, "super": .maskCommand, "meta": .maskCommand,
        "ctrl": .maskControl, "control": .maskControl, "alt": .maskAlternate, "option": .maskAlternate,
        "opt": .maskAlternate, "shift": .maskShift, "fn": .maskSecondaryFn,
    ]

    public static func parse(_ spec: String) throws -> Combo {
        let parts = spec.split(separator: "+").map { $0.trimmingCharacters(in: .whitespaces) }.filter { !$0.isEmpty }
        guard let keyPart = parts.last else { throw ActionError("Empty key") }
        var flags: CGEventFlags = []
        for m in parts.dropLast() {
            guard let f = modifiers[m.lowercased()] else { throw ActionError("Unknown modifier \(m) in \(spec)") }
            flags.insert(f)
        }
        let lower = keyPart.lowercased()
        if let code = named[lower] { return Combo(code: code, flags: flags) }
        if keyPart.count == 1, let ch = lower.first, let code = characters[ch] {
            // A capital letter given alone means shift.
            if keyPart.first!.isUppercase { flags.insert(.maskShift) }
            return Combo(code: code, flags: flags)
        }
        throw ActionError("Unknown key \(keyPart). Use names like Return, Tab, Escape, Up, cmd+a.")
    }
}
