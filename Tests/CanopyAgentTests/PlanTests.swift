@testable import CanopyAgent
import CanopyCore
import Testing

@Test func planParsesStepsAndDone() throws {
    let a = try Action.parse(tool: "plan", arguments: .object([
        "steps": .array([.string("Open the tab"), .string(" "), .string("Archive")]), "done": .array([.number(1)]),
    ]))
    #expect(a == .plan(steps: ["Open the tab", "Archive"], done: [1]))
    #expect(try Action.parse(tool: "plan", arguments: .object(["done": .number(2)])) == .plan(steps: nil, done: [1, 2]))
    #expect(throws: ActionError.self) { try Action.parse(tool: "plan", arguments: .object([:])) }
}

@Test func planKnowsWhatIsNext() {
    let long = String(repeating: "x", count: 200)
    var p = TaskPlan(steps: ["A", "B", long], done: [0, 7])
    #expect(p.done == [0])
    #expect(p.current == 1)
    #expect(p.steps[2].count == TaskPlan.maxLength)
    #expect(p.summary == "1 of 3 done; next: B")
    p.done = [0, 1, 2]
    #expect(p.finished && p.current == nil)
}

@MainActor @Test func planToolKeepsStepsBetweenCalls() async {
    let driver = FakeDriver()
    let tools = ToolExecutor(driver: driver)
    let (first, _) = await tools.call(name: "plan", arguments: .object(["steps": .array([.string("A"), .string("B")])]), id: "1")
    #expect(!first.isError)
    let (second, _) = await tools.call(name: "plan", arguments: .object(["done": .array([.number(1)])]), id: "2")
    #expect(!second.isError && tools.plan == TaskPlan(steps: ["A", "B"], done: [0]))
    tools.endTask()
    let (third, _) = await tools.call(name: "plan", arguments: .object(["done": .array([.number(1)])]), id: "3")
    #expect(third.isError)
}
