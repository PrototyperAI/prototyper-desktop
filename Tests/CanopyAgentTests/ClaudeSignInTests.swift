import Foundation
import Testing
@testable import CanopyAgent

@Suite struct ClaudeSignInTests {
    @Test func readsWhatClaudeCodeSays() {
        #expect(ClaudeSignIn.read(Data(#"{"loggedIn":true,"authMethod":"claude.ai"}"#.utf8)) == .signedIn)
        #expect(ClaudeSignIn.read(Data(#"{"loggedIn":false}"#.utf8)) == .signedOut)
        #expect(ClaudeSignIn.read(Data("error: unknown command".utf8)) == .unclear)
    }
    @Test func signedOutIsExplained() {
        #expect(FriendlyError.explain("Not logged in · Please run /login")?.contains("Set Up") == true)
    }
}
