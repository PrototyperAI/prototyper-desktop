#!/usr/bin/env bash
# Collects the licence texts of everything by others that ships in the app into Resources/Licenses.
# Run it after changing a dependency. Stops when a text is missing.
set -euo pipefail
cd "$(dirname "$0")/.."
out=Resources/Licenses
from=Voice/.build/checkouts
rm -rf "$out"; mkdir -p "$out"
cp tools/drawstage/node_modules/three/LICENSE "$out/three.js.txt"
cp "$from/kokoro-ios/LICENSE" "$out/KokoroSwift.txt"
cp "$from/MisakiSwift/LICENSE" "$out/MisakiSwift.txt"
cp "$from/MLXUtilsLibrary/LICENSE" "$out/MLXUtilsLibrary.txt"
cp "$from/ZIPFoundation/LICENSE" "$out/ZIPFoundation.txt"
cp "$from/swift-numerics/LICENSE.txt" "$out/swift-numerics.txt"
cp "$from/mlx-swift/LICENSE" "$out/mlx-swift.txt"
cp "$from/mlx-swift/ACKNOWLEDGMENTS.md" "$out/mlx-swift-acknowledgments.txt"
for part in mlx mlx-c fmt metal-cpp json; do cp "$from/mlx-swift/Source/Cmlx/$part"/LICENSE* "$out/$part.txt"; done
for font in sans open-runde caveat; do cp "Resources/DrawStage/fonts/$font-OFL.txt" "$out/font-$font.txt"; done
chmod 644 "$out"/*
# Anything the voice helper is built from that has no text here?
for d in "$from"/*/; do
  case "$(basename "$d")" in kokoro-ios|MisakiSwift|MLXUtilsLibrary|ZIPFoundation|swift-numerics|mlx-swift) ;; *) echo "No licence collected for $(basename "$d")"; exit 1;; esac
done
