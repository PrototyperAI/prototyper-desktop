# Notices

Prototyper Desktop is our own code. It ships or downloads these works by others, under their licences.
The full licence texts are in `Resources/Licenses`, and inside the app in `Contents/Resources/Licenses`.

## Bundled in the app

- **three.js** (MIT, © 2010–2026 three.js authors), https://threejs.org.
  Draws the 3D figures. It is built into `Resources/DrawStage/canvas.js` together with its licence.
- **Inter** (SIL Open Font License 1.1, © The Inter Project Authors).
  Shipped as `Resources/DrawStage/fonts/sans-variable.woff2`, with `sans-OFL.txt`.
- **Open Runde** (SIL Open Font License 1.1).
  Shipped as `Resources/DrawStage/fonts/open-runde-*.woff2`, with `open-runde-OFL.txt`.
- **Caveat** (SIL Open Font License 1.1, © The Caveat Project Authors).
  Shipped as `Resources/DrawStage/fonts/caveat-variable.woff2`, with `caveat-OFL.txt`.

## The narrator voice (the `prototyper-voice` helper)

- **KokoroSwift** (MIT, © 2025 Lassi Maksimainen), https://github.com/mlalma/kokoro-ios
- **MisakiSwift** (Apache-2.0), https://github.com/mlalma/MisakiSwift
- **MLX Swift** (MIT, © 2023 ml-explore), https://github.com/ml-explore/mlx-swift. It contains MLX and MLX C (MIT),
  {fmt} (MIT), JSON for Modern C++ (MIT), metal-cpp (Apache-2.0) and the works in its own acknowledgments.
- **MLXUtilsLibrary** (Apache-2.0), https://github.com/mlalma/MLXUtilsLibrary
- **ZIPFoundation** (MIT, © 2017–2026 Thomas Zoechling), https://github.com/weichsel/ZIPFoundation
- **Swift Numerics** (Apache-2.0), https://github.com/apple/swift-numerics
- **Kokoro-82M** model weights and voices (Apache-2.0, hexgrad), https://huggingface.co/hexgrad/Kokoro-82M.
  Prototyper's release packs them in (Contents/Resources/Voices/kokoro), unchanged, from
  https://huggingface.co/mlx-community/Kokoro-82M-bf16; a build without them downloads them during setup, if you choose to.

## The companion

The companion's look comes from Prototyper's bots: body outlines, tone paints and the face. How it moves and its glass are our own code here.
`Sources/CanopyCore/Bot/BotLibrary.generated.swift` holds that data.
