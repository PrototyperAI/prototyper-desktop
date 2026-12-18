import AppKit
import ApplicationServices
import CanopyCore

/// A snapshot plus the live accessibility references behind its element numbers.
/// Numbers are only meaningful for the tree they came from.
public final class AXTree {
    public let snapshot: AppSnapshot
    let refs: [Int: AXUIElement]
    let appElement: AXUIElement

    init(snapshot: AppSnapshot, refs: [Int: AXUIElement], appElement: AXUIElement) {
        self.snapshot = snapshot
        self.refs = refs
        self.appElement = appElement
    }

    func ref(_ index: Int) throws -> AXUIElement {
        guard let r = refs[index] else {
            throw ActionError("Element \(index) is not in the latest state. Call get_app_state again.")
        }
        return r
    }
}

// MARK: - Attribute helpers

enum AX {
    static func attr(_ e: AXUIElement, _ name: String) -> CFTypeRef? {
        var value: CFTypeRef?
        let err = AXUIElementCopyAttributeValue(e, name as CFString, &value)
        return err == .success ? value : nil
    }

    static func string(_ e: AXUIElement, _ name: String) -> String? {
        guard let v = attr(e, name) else { return nil }
        if let s = v as? String { return s.isEmpty ? nil : s }
        if let n = v as? NSNumber { return n.stringValue }
        if let a = v as? NSAttributedString { return a.string.isEmpty ? nil : a.string }
        return nil
    }

    static func bool(_ e: AXUIElement, _ name: String) -> Bool? {
        (attr(e, name) as? NSNumber)?.boolValue
    }

    static func element(_ e: AXUIElement, _ name: String) -> AXUIElement? {
        guard let v = attr(e, name), CFGetTypeID(v) == AXUIElementGetTypeID() else { return nil }
        return (v as! AXUIElement)
    }

    static func children(_ e: AXUIElement) -> [AXUIElement] {
        guard let v = attr(e, kAXChildrenAttribute) as? [AnyObject] else { return [] }
        return v.compactMap { obj in
            CFGetTypeID(obj) == AXUIElementGetTypeID() ? (obj as! AXUIElement) : nil
        }
    }

    static func frame(_ e: AXUIElement) -> Rect {
        var point = CGPoint.zero
        var size = CGSize.zero
        if let p = attr(e, kAXPositionAttribute), CFGetTypeID(p) == AXValueGetTypeID() {
            AXValueGetValue(p as! AXValue, .cgPoint, &point)
        }
        if let s = attr(e, kAXSizeAttribute), CFGetTypeID(s) == AXValueGetTypeID() {
            AXValueGetValue(s as! AXValue, .cgSize, &size)
        }
        // Some apps report infinite, NaN or absurd frames: treat those as no frame.
        let values = [point.x, point.y, size.width, size.height]
        guard values.allSatisfy({ $0.isFinite && abs($0) < 1e6 }), size.width >= 0, size.height >= 0 else {
            return Rect(x: 0, y: 0, width: 0, height: 0)
        }
        return Rect(x: point.x, y: point.y, width: size.width, height: size.height)
    }

    static func actions(_ e: AXUIElement) -> [String] {
        var names: CFArray?
        guard AXUIElementCopyActionNames(e, &names) == .success, let list = names as? [String] else { return [] }
        return list
    }

    static func settable(_ e: AXUIElement, _ name: String) -> Bool {
        var settable: DarwinBoolean = false
        return AXUIElementIsAttributeSettable(e, name as CFString, &settable) == .success && settable.boolValue
    }
}

// MARK: - Snapshotter

@MainActor
public enum AXSnapshotter {
    /// Containers that are only worth listing when they carry a name or an action.
    nonisolated static let quietRoles: Set<String> = [
        "AXGroup", "AXScrollArea", "AXSplitGroup", "AXLayoutArea", "AXLayoutItem", "AXUnknown", "AXList",
        "AXOutline", "AXTable", "AXRow", "AXColumn", "AXCell", "AXSplitter", "AXGrowArea", "AXMatte",
    ]
    nonisolated static let boringActions: Set<String> = ["AXShowMenu", "AXScrollToVisible", "AXShowDefaultUI", "AXShowAlternateUI"]

    /// The same read, off the main thread, so the companion keeps moving while a slow app answers.
    nonisolated public static func snapshotInBackground(app: RunningApp) async throws -> AXTree {
        let box = try await Task.detached(priority: .userInitiated) { TreeBox(try snapshot(app: app)) }.value
        return box.tree
    }

    /// Read an app's focused (else main) window.
    /// Reads run on the main thread, so a slow app must not hold it: each call gets
    /// at most `callTimeout`, and the whole walk stops at `budget` with what it has.
    nonisolated public static func snapshot(app: RunningApp, maxElements: Int = 450, maxDepth: Int = 40,
                                callTimeout: Float = 0.5, budget: TimeInterval = 3) throws -> AXTree {
        // Elements only inherit the system-wide timeout (the app element's own setting
        // covers that one element), so set it there.
        AXUIElementSetMessagingTimeout(AXUIElementCreateSystemWide(), callTimeout)
        let appElement = AXUIElementCreateApplication(app.pid)
        AXUIElementSetMessagingTimeout(appElement, callTimeout)
        let started = Date()
        // Chromium and Electron only build their tree when asked.
        AXUIElementSetAttributeValue(appElement, "AXManualAccessibility" as CFString, kCFBooleanTrue)
        AXUIElementSetAttributeValue(appElement, "AXEnhancedUserInterface" as CFString, kCFBooleanTrue)

        guard let window = AX.element(appElement, kAXFocusedWindowAttribute)
            ?? AX.element(appElement, kAXMainWindowAttribute)
            ?? (AX.attr(appElement, kAXWindowsAttribute) as? [AXUIElement])?.first
        else {
            throw ActionError("\(app.name) has no open window Prototyper Desktop can read. It may be minimised or still starting.")
        }

        // With no window open, some apps (Chrome) answer with the app itself, whose children repeat forever.
        if AX.string(window, kAXRoleAttribute) == kAXApplicationRole {
            throw ActionError("\(app.name) has no open window. Open one (or ask the user to) and look again.")
        }
        let windowFrame = AX.frame(window)
        let focused = AX.element(appElement, kAXFocusedUIElementAttribute)
        var elements: [UIElement] = []
        var refs: [Int: AXUIElement] = [:]
        var truncated = false
        // Rows a table or outline reports as selected (Mail keeps it there, not on each row).
        var selectedRows: [AXUIElement] = []

        func visit(_ e: AXUIElement, depth: Int, shownDepth: Int) {
            if elements.count >= maxElements || Date().timeIntervalSince(started) > budget { truncated = true; return }
            guard depth <= maxDepth else { return }
            let role = AX.string(e, kAXRoleAttribute) ?? "AXUnknown"
            let subrole = AX.string(e, kAXSubroleAttribute)
            let label = AX.string(e, kAXTitleAttribute)
                ?? AX.string(e, kAXDescriptionAttribute)
                ?? AX.string(e, kAXPlaceholderValueAttribute)
                ?? AX.string(e, kAXHelpAttribute)
            let isSecure = subrole == (kAXSecureTextFieldSubrole as String)
            // Never read a password field's value, not even into memory here.
            let value = isSecure ? nil : AX.string(e, kAXValueAttribute)
            let frame = AX.frame(e)
            let actions = AX.actions(e)
            if role == kAXTableRole as String || role == kAXOutlineRole as String,
               let picked = AX.attr(e, kAXSelectedRowsAttribute) as? [AXUIElement] {
                selectedRows += picked
            }
            let meaningfulActions = actions.filter { !boringActions.contains($0) }

            let offscreen = !frame.isEmpty && !windowFrame.isEmpty &&
                (frame.x + frame.width < windowFrame.x || frame.y + frame.height < windowFrame.y ||
                 frame.x > windowFrame.x + windowFrame.width || frame.y > windowFrame.y + windowFrame.height)

            let named = label != nil || (value != nil && role != "AXGroup")
            let worthShowing = !offscreen && depth > 0 &&
                (!quietRoles.contains(role) || named || !meaningfulActions.isEmpty) &&
                (named || !meaningfulActions.isEmpty || role == "AXTextField" || role == "AXTextArea" || role == "AXImage")

            var childShownDepth = shownDepth
            if worthShowing {
                let index = elements.count
                let isFocused = focused.map { CFEqual($0, e) } ?? false
                elements.append(UIElement(
                    index: index, depth: shownDepth, role: role, subrole: subrole, label: label, value: value,
                    frame: frame, actions: actions, isSecure: isSecure,
                    isEnabled: AX.bool(e, kAXEnabledAttribute) ?? true, isFocused: isFocused,
                    isSettable: !isSecure && AX.settable(e, kAXValueAttribute),
                    isSelected: role == kAXRowRole as String
                        && (AX.bool(e, kAXSelectedAttribute) == true || selectedRows.contains { CFEqual($0, e) })
                ))
                refs[index] = e
                childShownDepth += 1
            }
            for child in AX.children(e) {
                visit(child, depth: depth + 1, shownDepth: childShownDepth)
                if truncated { return }
            }
        }
        visit(window, depth: 0, shownDepth: 0)

        let snapshot = AppSnapshot(
            appName: app.name, bundleID: app.bundleID, pid: app.pid,
            windowTitle: AX.string(window, kAXTitleAttribute), windowFrame: windowFrame,
            elements: elements, truncated: truncated
        )
        return AXTree(snapshot: snapshot, refs: refs, appElement: appElement)
    }

    /// Attach a screenshot to a tree's snapshot.
    public static func withScreenshot(_ tree: AXTree, _ shot: WindowShot?) -> AXTree {
        guard let shot else { return tree }
        var s = tree.snapshot
        s.screenshotPNG = shot.png
        s.screenshotWidth = shot.width
        s.screenshotHeight = shot.height
        if !shot.frame.isEmpty { s.windowFrame = shot.frame }
        return AXTree(snapshot: s, refs: tree.refs, appElement: tree.appElement)
    }
}

/// Carries a tree from the background read back to the main thread (nothing else holds it).
final class TreeBox: @unchecked Sendable {
    let tree: AXTree
    init(_ tree: AXTree) { self.tree = tree }
}
