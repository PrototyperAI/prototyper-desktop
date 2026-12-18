@testable import CanopyAX
import CanopyCore
import Testing

private let items: [Menus.Item] = [
    .init(path: ["File", "Save…"], shortcut: "cmd+s", enabled: true, checked: false),
    .init(path: ["Message", "Archive"], shortcut: "ctrl+cmd+a", enabled: false, checked: false),
    .init(path: ["Message", "Move to", "Inbox"], shortcut: nil, enabled: true, checked: false),
    .init(path: ["Mailbox", "Move to", "Inbox"], shortcut: nil, enabled: true, checked: false),
]

@Test func menuCommandsAreFoundByPath() throws {
    #expect(try Menus.find("Message › Archive", in: items).path == ["Message", "Archive"])
    #expect(try Menus.find("message > archive", in: items).path == ["Message", "Archive"])
    #expect(try Menus.find("Save...", in: items).path == ["File", "Save…"])
    #expect(throws: ActionError.self) { try Menus.find("Move to > Inbox", in: items) }  // two of them
    #expect(try Menus.find("Mailbox > Move to > Inbox", in: items).path.first == "Mailbox")
    #expect(throws: ActionError.self) { try Menus.find("Print", in: items) }
}

@Test func menuListShowsShortcutsAndState() {
    let text = Menus.describe(items, appName: "Mail")
    #expect(text.contains("Message › Archive  [ctrl+cmd+a]  (disabled)"))
    #expect(text.contains("File › Save…  [cmd+s]"))
}

@Test func riskyMenuCommandsAsk() throws {
    let gate = SafetyGate()
    #expect(gate.assess(.menu(app: "Mail", path: nil), snapshot: nil) == .allow)
    #expect(gate.assess(.menu(app: "Mail", path: "Message › Archive"), snapshot: nil) == .allow)
    #expect(gate.assess(.menu(app: "Mail", path: "Edit › Delete"), snapshot: nil) == .confirm("Edit › Delete?"))
    #expect(gate.assess(.menu(app: "Mail", path: "Mail › Quit Mail"), snapshot: nil) == .confirm("Mail › Quit Mail?"))
    #expect(gate.assess(.menu(app: "Mail", path: "Message › Send Again"), snapshot: nil) == .countdown("Message › Send Again"))
    #expect(try Action.parse(tool: "menu", arguments: .object(["app": .string("Mail")])) == .menu(app: "Mail", path: nil))
}

@Test func longSubmenusFoldAndOpenOnRequest() {
    let boxes = (1...20).map { Menus.Item(path: ["Message", "Move to", "Box \($0)"], shortcut: nil, enabled: true, checked: false) }
    let all = items + boxes
    let text = Menus.describe(all, appName: "Mail")
    #expect(text.contains("Message › Move to › …  (21 items: Inbox, Box 1, Box 2, Box 3, …)"))
    #expect(!text.contains("Box 5"))
    #expect(Menus.under("Message › Move to", in: all).count == 21)  // the 20 boxes and Inbox
    #expect(Menus.under("Message", in: all).count == 22)
    #expect(Menus.under("Move to", in: all).isEmpty)  // in two menus: ambiguous
    #expect(Menus.under("Message › Archive", in: all).isEmpty)  // a command, not a menu
}
