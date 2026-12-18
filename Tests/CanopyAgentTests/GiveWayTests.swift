import Foundation
import CanopyCore
import Testing
@testable import CanopyAgent

/// The task gives way when the user uses the app it works in.
@MainActor @Suite struct GiveWayTests {
    @Test func anEarlierLookNoLongerHoldsAfterTheUserActs() {
        let driver = FakeDriver()
        let tools = ToolExecutor(driver: driver)
        #expect(!tools.userChanged(42))          // nobody touched anything
        tools.userActed(in: 42)
        #expect(tools.userChanged(42))
        #expect(!tools.userChanged(43))          // another app is not held up
        tools.endTask()
        #expect(!tools.userChanged(42))          // the next task starts clean
    }

    @Test func readingAnAppDoesNotMakeItTheOneBeingWorkedIn() {
        let driver = FakeDriver()
        #expect(ToolExecutor(driver: driver).activePID == nil)
    }
}

/// What goes along with a request: only a window of an app the user already allowed.
@MainActor @Suite struct OpeningTests {
    @Test func onlyAllowedAppsAreShownWithARequest() {
        let driver = FakeDriver()
        let tools = ToolExecutor(driver: driver)
        #expect(!tools.mayShow("com.example.notes"))
        var approvals = AppApprovals()
        approvals.allowAlways("com.example.notes")
        approvals.deny("com.example.bank")
        tools.reloadApprovals(approvals)
        #expect(tools.mayShow("com.example.notes"))
        #expect(!tools.mayShow("com.example.bank"))
    }
}
