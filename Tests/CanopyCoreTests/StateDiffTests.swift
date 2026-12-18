@testable import CanopyCore
import Testing

private func row(_ i: Int, y: Double, _ sender: String, _ subject: String, selected: Bool = false) -> [UIElement] {
    [UIElement(index: i, depth: 1, role: "AXRow", frame: Rect(x: 0, y: y, width: 600, height: 40), isSelected: selected),
     UIElement(index: i + 1, depth: 2, role: "AXStaticText", value: sender, frame: Rect(x: 10, y: y, width: 200, height: 20)),
     UIElement(index: i + 2, depth: 2, role: "AXStaticText", value: subject, frame: Rect(x: 10, y: y + 20, width: 400, height: 20))]
}

private func snap(_ elements: [UIElement]) -> AppSnapshot {
    var all = [UIElement(index: 0, depth: 0, role: "AXButton", label: "Archive", frame: Rect(x: 0, y: 0, width: 40, height: 20))]
    all += elements
    for i in all.indices { all[i].index = i }  // a fresh look numbers by position
    return AppSnapshot(appName: "Mail", bundleID: nil, pid: 9, windowTitle: "Inbox", windowFrame: Rect(x: 0, y: 0, width: 800, height: 600),
                       elements: all, screenshotPNG: nil, screenshotWidth: 800, screenshotHeight: 600)
}

private func renumbered(_ new: AppSnapshot, like old: AppSnapshot) -> AppSnapshot {
    var s = new
    for (pos, n) in StateDiff.renumber(new.elements, like: old.elements).enumerated() { s.elements[pos].index = n }
    return s
}

@Test func archivingARowNeverHandsItsNumberToTheNext() {
    let before = snap(row(0, y: 100, "Mobbin", "Help us improve") + row(0, y: 140, "Bergzeit", "Winter sale") + row(0, y: 180, "Sage", "Invoice"))
    // Mobbin archived: the others move up and a fresh look numbers them from 1 again.
    let after = renumbered(snap(row(0, y: 100, "Bergzeit", "Winter sale") + row(0, y: 140, "Sage", "Invoice")), like: before)
    let bergzeitBefore = before.elements.first { $0.value == "Bergzeit" }!
    let bergzeitAfter = after.elements.first { $0.value == "Bergzeit" }!
    #expect(bergzeitAfter.index == bergzeitBefore.index)
    // Mobbin's row number (1) is not given to anything.
    #expect(!after.elements.contains { $0.index == 1 })
    #expect(after.elements.first { $0.role == "AXRow" }!.index == 4)  // Bergzeit's row, as before

    let text = StateDiff.describe(from: before, to: after) ?? ""
    #expect(text.contains("- gone: 1–3"))
    #expect(text.contains("6 other elements moved"))
    #expect(!text.split(separator: "\n").contains { $0.hasPrefix("+ ") })
}

@Test func aSelectionShowsAsAChange() {
    let before = snap(row(0, y: 100, "Mobbin", "Help us improve") + row(0, y: 140, "Sage", "Invoice"))
    let after = renumbered(snap(row(0, y: 100, "Mobbin", "Help us improve", selected: true) + row(0, y: 140, "Sage", "Invoice")), like: before)
    let text = StateDiff.describe(from: before, to: after) ?? ""
    #expect(text.contains("~ [1] Row (selected)"))
    #expect(text.split(separator: "\n").count == 5)  // 3 header lines, the intro, one change
    #expect(StateDiff.describe(from: before, to: renumbered(before, like: before))?.contains("No element changed") == true)
}

@Test func anotherScreenGetsTheWholeList() {
    let before = snap(row(0, y: 100, "Mobbin", "Help us improve"))
    var other = snap([UIElement(index: 0, depth: 1, role: "AXTextField", label: "To", frame: Rect(x: 0, y: 0, width: 300, height: 20)),
                      UIElement(index: 0, depth: 1, role: "AXTextField", label: "Subject", frame: Rect(x: 0, y: 30, width: 300, height: 20)),
                      UIElement(index: 0, depth: 1, role: "AXTextArea", label: "Body", frame: Rect(x: 0, y: 60, width: 300, height: 200))])
    other = renumbered(other, like: before)
    #expect(StateDiff.describe(from: before, to: other) == nil)
    #expect(StateDiff.ranges([1, 2, 3, 7, 9, 10]) == "1–3, 7, 9–10")
}

