import Foundation
import Testing
@testable import CanopyCore

private func el(_ i: Int, _ role: String, _ label: String? = nil, sub: String? = nil, focused: Bool = false, secure: Bool = false) -> UIElement {
    UIElement(index: i, depth: 0, role: role, subrole: sub, label: label, frame: Rect(x: 0, y: Double(i) * 20, width: 100, height: 18),
              isSecure: secure, isFocused: focused)
}
private func snap(_ e: [UIElement], app: String = "Notes") -> AppSnapshot {
    AppSnapshot(appName: app, bundleID: nil, pid: 1, windowTitle: "W", windowFrame: Rect(x: 0, y: 0, width: 400, height: 400),
                elements: e, screenshotPNG: nil, screenshotWidth: 400, screenshotHeight: 400)
}
private func hold(_ a: Action, seen: AppSnapshot, now: AppSnapshot? = nil, first: Bool = false) -> String? {
    Batch.hold(a, isFirst: first, seen: seen, now: now ?? seen, gate: SafetyGate())
}
private func click(_ i: Int) -> Action { .click(app: "Notes", element: i, x: nil, y: nil, button: .left, count: 1) }

@Test func batchReadsEveryStepBeforeDoingAny() throws {
    let ok = try JSONValue.parse(#"{"app":"Notes","steps":[{"do":"menu","path":"File › New Note"},{"do":"type_text","text":"Packing"}]}"#)
    let steps = try Batch.parse(ok)
    #expect(steps.map(\.tool) == ["menu", "type_text"])
    #expect(steps[1].action == .typeText(app: "Notes", text: "Packing"))
    for bad in [#"{"app":"Notes","steps":[{"do":"press_key","key":"Tab"},{"do":"click"}]}"#,
                #"{"app":"Notes","steps":[{"do":"draw","code":"x"}]}"#,
                #"{"app":"Notes","steps":[{"do":"steps","steps":[]}]}"#,
                #"{"app":"Notes","steps":[{"do":"menu"}]}"#,
                #"{"app":"Notes","steps":[]}"#] {
        let v = try JSONValue.parse(bad)
        #expect(throws: ActionError.self) { try Batch.parse(v) }
    }
}

@Test func batchStopsWhereTheUserIsAsked() {
    let s = snap([el(1, "AXButton", "Send"), el(2, "AXButton", "Delete"), el(3, "AXButton", "Bold"), el(4, "AXTextField", "Password", secure: true)])
    #expect(hold(click(1), seen: s) != nil)
    #expect(hold(click(2), seen: s) != nil)
    #expect(hold(click(3), seen: s) == nil)
    #expect(hold(.setValue(app: "Notes", element: 4, value: "x"), seen: s) != nil)
    #expect(hold(.menu(app: "Notes", path: "File › Delete Note"), seen: s) != nil)
}

@Test func batchStopsAtSurprises() {
    let seen = snap([el(1, "AXButton", "Bold"), el(2, "AXButton", "Italic")])
    #expect(hold(click(2), seen: seen, now: snap([el(1, "AXButton", "Bold")])) != nil)                                  // gone
    #expect(hold(click(2), seen: seen, now: snap([el(2, "AXButton", "Archive")])) != nil)                               // something else
    #expect(hold(click(3), seen: seen, now: snap([el(3, "AXButton", "New")])) != nil)                                   // never seen
    #expect(hold(click(1), seen: seen, now: snap([el(1, "AXButton", "Bold"), el(9, "AXSheet")])) != nil)                // a dialog
    let pixels = Action.click(app: "Notes", element: nil, x: 10, y: 30, button: .left, count: 1)
    #expect(hold(pixels, seen: seen, first: true) == nil)
    #expect(hold(pixels, seen: seen) != nil)
}

@Test func batchTypesOnlyWhereTheCursorIs() {
    let type = Action.typeText(app: "Notes", text: "hi"), enter = Action.pressKey(app: "Notes", key: "Return")
    #expect(hold(type, seen: snap([el(1, "AXTextArea", focused: true)])) == nil)
    #expect(hold(type, seen: snap([el(1, "AXTextArea")])) != nil)
    #expect(hold(enter, seen: snap([el(1, "AXTextArea", focused: true)])) == nil)
    #expect(hold(enter, seen: snap([el(1, "AXTextField", "Search", focused: true)])) == nil)
    #expect(hold(enter, seen: snap([el(1, "AXTextField", "Email", focused: true)])) != nil)
    #expect(hold(enter, seen: snap([el(1, "AXButton", "OK", focused: true)])) != nil)
    #expect(hold(enter, seen: snap([el(1, "AXTextArea", focused: true)], app: "Messages")) != nil)
}
