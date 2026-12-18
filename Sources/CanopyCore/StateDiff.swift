import Foundation

/// Keeping element numbers the same from one look to the next, and describing only what changed.
///
/// An element keeps its number when the next look has the same element: same role and label,
/// and for things without a label (a message row) the same words inside it. Matching never goes
/// by position alone, so after a row is archived the next row can't take over its number. New
/// elements get numbers never used before in the task.
public enum StateDiff {
    /// Who an element is, without where it is or its passing state (value of a field, focus).
    static func identity(_ elements: [UIElement]) -> [String] {
        elements.indices.map { i in
            let e = elements[i]
            var key = "\(e.role)|\(e.subrole ?? "")|\(e.label ?? "")"
            let isText = e.role == "AXStaticText" || e.role == "AXHeading" || e.role == "AXLink"
            if isText { key += "|\(e.value ?? "")" }
            if e.label == nil && !isText {
                // Unnamed containers (rows, cells, groups): the first words inside them.
                var words: [String] = []
                var j = i + 1
                while j < elements.count, elements[j].depth > e.depth, words.count < 3 {
                    if let w = elements[j].label ?? elements[j].value, !w.isEmpty { words.append(w) }
                    j += 1
                }
                key += "|" + words.joined(separator: "·")
            }
            return key
        }
    }

    /// New numbers for `new` (by position) so that elements also in `old` keep theirs.
    public static func renumber(_ new: [UIElement], like old: [UIElement]) -> [Int] {
        var pool: [String: [Int]] = [:]
        for (key, e) in zip(identity(old), old) { pool[key, default: []].append(e.index) }
        var next = (old.map(\.index).max() ?? -1) + 1
        return identity(new).map { key in
            if var list = pool[key], !list.isEmpty {
                let n = list.removeFirst()
                pool[key] = list
                return n
            }
            defer { next += 1 }
            return next
        }
    }

    /// What changed from `old` to `new` (numbered alike), as lines for the model; nil when so
    /// much changed that the whole list is clearer (another screen, another window).
    public static func describe(from old: AppSnapshot, to new: AppSnapshot, maxShare: Double = 0.5) -> String? {
        guard old.pid == new.pid, abs(old.windowFrame.width - new.windowFrame.width) < 1,
              abs(old.windowFrame.height - new.windowFrame.height) < 1 else { return nil }
        let before = Dictionary(old.elements.map { ($0.index, $0) }, uniquingKeysWith: { a, _ in a })
        var changed: [String] = [], added: [String] = []
        var moved = 0
        var kept = Set<Int>()
        for e in new.elements {
            guard let o = before[e.index] else {
                added.append("+ " + new.line(e, indent: false))
                continue
            }
            kept.insert(e.index)
            if old.line(o, indent: false, position: false) != new.line(e, indent: false, position: false) {
                changed.append("~ " + new.line(e, indent: false))
            } else if old.pixel(screenX: o.frame.midX, screenY: o.frame.midY).map({ "\($0)" })
                        != new.pixel(screenX: e.frame.midX, screenY: e.frame.midY).map({ "\($0)" }) {
                moved += 1
            }
        }
        let gone = old.elements.map(\.index).filter { !kept.contains($0) }
        let total = max(1, max(old.elements.count, new.elements.count))
        guard Double(changed.count + added.count + gone.count) / Double(total) <= maxShare else { return nil }

        var lines = new.header()
        if changed.isEmpty && added.isEmpty && gone.isEmpty {
            lines.append("No element changed since the last look" + (moved > 0 ? " (\(moved) moved: same numbers, new places)." : "."))
        } else {
            lines.append("Changes since the last look (~ changed, + new, - gone). Every other element is as before, with the same number:")
            lines += changed + added
            if !gone.isEmpty { lines.append("- gone: " + ranges(gone)) }
            if moved > 0 { lines.append("(\(moved) other elements moved: same numbers, new places in the screenshot)") }
        }
        if new.truncated { lines.append("(tree cut off; scroll or use the screenshot for the rest)") }
        return lines.joined(separator: "\n")
    }

    /// "3, 7–9, 12"
    static func ranges(_ numbers: [Int]) -> String {
        let s = numbers.sorted()
        var out: [String] = []
        var i = 0
        while i < s.count {
            var j = i
            while j + 1 < s.count && s[j + 1] == s[j] + 1 { j += 1 }
            out.append(j == i ? "\(s[i])" : "\(s[i])–\(s[j])")
            i = j + 1
        }
        return out.joined(separator: ", ")
    }
}
