// swift-tools-version: 6.2
// The narrator voice: Kokoro (open weights, Apache-2.0) run on-device with MLX.
// Its own package, so the app's build never compiles MLX; the app talks to it over stdin.
import PackageDescription

let package = Package(
    name: "PrototyperVoice",
    platforms: [.macOS(.v15)],
    dependencies: [
        .package(url: "https://github.com/mlalma/kokoro-ios", exact: "1.0.11"),
        .package(url: "https://github.com/ml-explore/mlx-swift", exact: "0.30.2"),
    ],
    targets: [
        .executableTarget(
            name: "PrototyperVoice",
            dependencies: [.product(name: "KokoroSwift", package: "kokoro-ios"), .product(name: "MLX", package: "mlx-swift")],
            swiftSettings: [.swiftLanguageMode(.v5)]
        ),
    ]
)
