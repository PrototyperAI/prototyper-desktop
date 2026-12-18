import Foundation
import Testing
@testable import CanopyAgent

/// A stand-in for `claude`: answers each stream-json request with an init and a result event.
private func fakeCLI() throws -> URL {
    let dir = FileManager.default.temporaryDirectory.appendingPathComponent("keeper-\(UUID().uuidString)")
    try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
    let url = dir.appendingPathComponent("claude")
    try """
    #!/bin/sh
    n=0
    while read -r line; do
      n=$((n+1))
      echo '{"type":"system","subtype":"init","session_id":"s-'$$'"}'
      echo '{"type":"result","subtype":"success","result":"answer '$n' from '$$'","session_id":"s-'$$'"}'
    done
    """.write(to: url, atomically: true, encoding: .utf8)
    try FileManager.default.setAttributes([.posixPermissions: 0o755], ofItemAtPath: url.path)
    return url
}

@MainActor
private func ask(_ live: ClaudeKeeper.Live, _ text: String) async throws -> String? {
    try live.stdin.write(contentsOf: Data("{\"type\":\"user\",\"message\":{\"role\":\"user\",\"content\":\"\(text)\"}}\n".utf8))
    while let line = await live.lines.next() {
        if line.contains("\"result\""), let r = try? JSONSerialization.jsonObject(with: Data(line.utf8)) as? [String: Any] {
            return r["result"] as? String
        }
    }
    return nil
}

@MainActor
@Suite struct ClaudeKeeperTests {
    @Test func keepsOneProcessAcrossRequests() async throws {
        let keeper = ClaudeKeeper()
        defer { keeper.stop() }
        let launch = ClaudeKeeper.Launch(cli: try fakeCLI(), args: ["--model", "a"], environment: [:], folder: FileManager.default.temporaryDirectory)
        keeper.prewarm(launch, session: nil)
        let (first, warm1) = try keeper.take(launch, session: nil)
        #expect(warm1)  // started by prewarm
        let a = try await ask(first, "one")
        #expect(a?.hasPrefix("answer 1") == true)
        keeper.release(first, sessionID: "s1")

        let (second, warm2) = try keeper.take(launch, session: "s1")
        #expect(warm2 && second === first)
        let b = try await ask(second, "two")
        #expect(b?.hasPrefix("answer 2") == true)  // the same process: its second request
        keeper.release(second, sessionID: "s1")

        // Other settings, or another conversation: a new process.
        let other = ClaudeKeeper.Launch(cli: launch.cli, args: ["--model", "b"], environment: [:], folder: launch.folder)
        let (third, warm3) = try keeper.take(other, session: "s1")
        #expect(!warm3 && third !== first)
        let c = try await ask(third, "three")
        #expect(c?.hasPrefix("answer 1") == true)
    }
}
