// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "Canopy",
    platforms: [.macOS("26.0")],
    targets: [
        // Pure logic: actions, tool schemas, safety gate, secret masking, companion motion.
        // No AppKit, no live accessibility, fully unit-tested.
        .target(name: "CanopyCore", path: "Sources/CanopyCore"),
        // The hands: read an app's accessibility tree, capture its window, act on elements.
        .target(name: "CanopyAX", dependencies: ["CanopyCore"], path: "Sources/CanopyAX"),
        // Thin HTTP adapters for any model: Anthropic, OpenAI, OpenRouter, Ollama, LM Studio.
        .target(name: "CanopyModels", dependencies: ["CanopyCore"], path: "Sources/CanopyModels"),
        // The loop: state, model, gate, act, state again.
        .target(name: "CanopyAgent", dependencies: ["CanopyCore", "CanopyAX", "CanopyModels"], path: "Sources/CanopyAgent"),
        // The menu-bar app and the companion.
        .executableTarget(name: "Canopy", dependencies: ["CanopyCore", "CanopyAX", "CanopyModels", "CanopyAgent"], path: "Sources/Canopy"),
        // The practice room setup opens: an app of its own, with made-up things to try the companion on.
        .executableTarget(name: "Practice", path: "Sources/Practice"),
        .testTarget(name: "CanopyCoreTests", dependencies: ["CanopyCore", "CanopyModels"], path: "Tests/CanopyCoreTests"),
        .testTarget(name: "CanopyAgentTests", dependencies: ["CanopyAgent", "CanopyCore", "CanopyAX"], path: "Tests/CanopyAgentTests"),
    ],
    swiftLanguageModes: [.v5]
)
