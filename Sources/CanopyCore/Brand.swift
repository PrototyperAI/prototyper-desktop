import Foundation

/// The app's names, in one place. (The Swift modules keep their old Canopy names: nobody sees those.)
public enum Brand {
    /// The app, as people see it.
    public static let name = "Prototyper Desktop"
    /// Short, for "Ask Prototyper…" and the like.
    public static let short = "Prototyper"
    public static let bundleID = "co.prototyper.desktop"
    /// Its folder in Application Support (jobs, your app notes, Claude Code's working folder).
    public static let supportFolder = "Prototyper Desktop"
    /// Where its keys and sign-ins live in the keychain.
    public static let keychainService = "co.prototyper.desktop.keys"
    /// Its own MCP server's name: tools are mcp__desktop__<tool>.
    public static let mcpName = "desktop"
    /// The public repository: its releases are the download, and the update notice asks it for the latest one.
    /// A fork puts its own here.
    public static let repository = "PrototyperAI/prototyper-desktop"

    /// What it was called before, to bring settings, keys and folders over once.
    public static let oldBundleID = "dev.canopy.Canopy"
    public static let oldKeychainService = "dev.canopy.keys"
    public static let oldSupportFolder = "Canopy"

    /// ~/Library/Application Support/Prototyper Desktop/<sub>
    public static func support(_ sub: String) -> URL {
        let dir = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent(supportFolder, isDirectory: true)
            .appendingPathComponent(sub, isDirectory: true)
        try? FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        return dir
    }

    /// The source checkout, so a debug build run from it finds Resources without bundling.
    /// Always nil in release builds, which therefore carry no path from the build machine.
    public static var sourceTree: URL? {
        #if DEBUG
        return URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
        #else
        return nil
        #endif
    }
}
