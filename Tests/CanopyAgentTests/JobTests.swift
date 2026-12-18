@testable import CanopyAgent
import CanopyCore
import Foundation
import Testing

private let job = URL(fileURLWithPath: "/tmp/canopy-job-test")
private func bash(_ c: String) -> CommandCheck.Verdict {
    CommandCheck.check(tool: "Bash", input: .object(["command": .string(c)]), jobFolder: job)
}
private func asks(_ v: CommandCheck.Verdict) -> Bool { if case .ask = v { return true }; return false }

@Test func readingCommandsRunWithoutAsking() {
    #expect(bash("mdfind -name invoice | head -20") == .allow)
    #expect(bash("ls -la ~/Downloads; wc -l notes.txt") == .allow)
    #expect(bash("rg -n lease ~/Documents > tmp/hits.txt") == .allow)       // writes only into the job
    #expect(bash("sed -n 1,40p report.md") == .allow)
}

@Test func changingCommandsAsk() {
    #expect(asks(bash("mv ~/Downloads/a.pdf ~/Documents/")))
    #expect(asks(bash("find ~/Downloads -name '*.dmg' -delete")))
    #expect(asks(bash("ls > ~/Desktop/list.txt")))                       // writes outside the job
    #expect(asks(bash("echo $(rm x)")))
    #expect(asks(bash("sed -i '' s/a/b/ file")))
    #expect(asks(bash("python3 make.py")))
    if case .deny = bash("sudo rm -rf /") {} else { Issue.record("sudo should be refused") }
}

@Test func fileWritesInsideTheJobGoAhead() {
    let inside = CommandCheck.check(tool: "Write", input: .object(["file_path": .string("/tmp/canopy-job-test/output/a.pdf")]), jobFolder: job)
    let escape = CommandCheck.check(tool: "Write", input: .object(["file_path": .string("/tmp/canopy-job-test/../elsewhere.txt")]), jobFolder: job)
    #expect(inside == .allow)
    #expect(asks(escape))
    #expect(CommandCheck.check(tool: "Read", input: .object([:]), jobFolder: job) == .allow)
}

@Test func jobFoldersAreNamedAfterTheRequest() {
    #expect(Jobs.slug("Can you make me a PDF of my WBSO hours?") == "make pdf of wbso hours")
    #expect(Jobs.slug("???") == "job")
}
