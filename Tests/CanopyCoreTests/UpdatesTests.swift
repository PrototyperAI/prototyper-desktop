import Foundation
import Testing
@testable import CanopyCore

@Test func newerVersionsCompareByNumberNotText() {
    #expect(Updates.isNewer("0.2.0", than: "0.1.0"))
    #expect(Updates.isNewer("v0.10.0", than: "0.9.3"))
    #expect(Updates.isNewer("1.0", than: "0.9.9"))
    #expect(Updates.isNewer("0.1.1", than: "0.1"))
    #expect(!Updates.isNewer("0.1.0", than: "0.1"))
    #expect(!Updates.isNewer("v0.1.0", than: "0.1.0"))
    #expect(!Updates.isNewer("0.0.9", than: "0.1.0"))
    #expect(!Updates.isNewer("0.2.0-beta.1", than: "0.2.0"))
    #expect(!Updates.isNewer("latest", than: "0.1.0"))
    #expect(!Updates.isNewer("0.2.0", than: ""))
}

@Test func readsGitHubsLatestReleaseAndSkipsDraftsAndPrereleases() {
    let ok = #"{"tag_name": "v0.2.0", "html_url": "https://github.com/PrototyperAI/prototyper-desktop/releases/tag/v0.2.0", "draft": false, "prerelease": false}"#
    #expect(Updates.parse(Data(ok.utf8)) == Updates.Release(version: "0.2.0", page: URL(string: "https://github.com/PrototyperAI/prototyper-desktop/releases/tag/v0.2.0")!))
    let pre = #"{"tag_name": "v0.3.0", "html_url": "https://github.com/x/y/releases/tag/v0.3.0", "prerelease": true}"#
    #expect(Updates.parse(Data(pre.utf8)) == nil)
    let plain = #"{"tag_name": "v0.3.0", "html_url": "http://example.com/"}"#
    #expect(Updates.parse(Data(plain.utf8)) == nil)
    #expect(Updates.parse(Data(#"{"message": "Not Found"}"#.utf8)) == nil)
}
