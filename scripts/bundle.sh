#!/usr/bin/env bash
# Build Prototyper Desktop.app (release) into ./build. macOS remembers Accessibility and Screen
# Recording per signed app, so run the bundle rather than the bare binary.
#   scripts/bundle.sh            ad-hoc signed
#   SIGN_ID="Developer ID Application: …" scripts/bundle.sh
set -euo pipefail
cd "$(dirname "$0")/.."
swift build -c release --product Canopy
swift build -c release --product Practice
app="${APP_PATH:-${CANOPY_APP:-build/Prototyper Desktop.app}}"   # APP_PATH: build a second copy elsewhere
rm -rf "$app"
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources"
cp .build/release/Canopy "$app/Contents/MacOS/Prototyper Desktop"
cp -R Resources/Licenses "$app/Contents/Resources/Licenses"
cp -R Resources/AppNotes "$app/Contents/Resources/AppNotes"   # the app's own notes; never Experiments/
cp -R Resources/DrawStage "$app/Contents/Resources/DrawStage"
cp -R Resources/Icons "$app/Contents/Resources/Icons"         # the menu bar P
cp -R Resources/Demos "$app/Contents/Resources/Demos"         # example demo scripts (Record Demo…)
cp LICENSE NOTICE.md "$app/Contents/Resources/"
# The narrator voice (Voice/): Kokoro on MLX, its own package so the app's build stays MLX-free.
# Needs Xcode's Metal Toolchain; VOICE=0 skips it and the app falls back to macOS speech.
if [ "${VOICE:-1}" != "0" ]; then
  (cd Voice && swift build -c release --product PrototyperVoice)
  mkdir -p "$app/Contents/Helpers"
  cp Voice/.build/release/PrototyperVoice "$app/Contents/Helpers/prototyper-voice"
  cp Voice/.build/release/*.dylib "$app/Contents/Helpers/"
  for b in Voice/.build/release/*.bundle; do cp -R "$b" "$app/Contents/Helpers/"; done
  # The voice model itself (312 MB), packed in so the natural voice works from the first launch, offline too.
  # Fetched once into .build/kokoro from the pinned version, and checked against its fingerprints every time.
  if [ "${VOICE_MODEL:-1}" != "0" ]; then
    model=.build/kokoro; mkdir -p "$model"
    base=https://huggingface.co/mlx-community/Kokoro-82M-bf16/resolve/a71e4d38b236d968966a2002c4c895dbd12b1c3c
    while read -r path sum; do
      f="$model/$(basename "$path")"
      [ -f "$f" ] || cp "$HOME/Library/Application Support/Prototyper Desktop/Voices/kokoro/$(basename "$path")" "$f" 2>/dev/null \
        || curl -fL --retry 3 -o "$f" "$base/$path"
      echo "$sum  $f" | shasum -a 256 -c --quiet - || { rm -f "$f"; echo "voice model $path failed its check" >&2; exit 1; }
    done <<'SUMS'
voices/af_heart.safetensors 2c1c733b0e6576c810e268d3e440c21dea4e0f0131a3ba4cfc98d7fe6136d094
kokoro-v1_0.safetensors 4e9ecdf03b8b6cf906070390237feda473dc13327cb8d56a43deaa374c02acd8
SUMS
    mkdir -p "$app/Contents/Resources/Voices/kokoro"
    cp "$model"/*.safetensors "$app/Contents/Resources/Voices/kokoro/"
  fi
fi
# The app icon (drawn by tools/icon/make.py): Assets.car for macOS 26, AppIcon.icns for everything else.
xcrun actool Resources/AppIcon.icon --compile "$app/Contents/Resources" --app-icon AppIcon --platform macosx \
  --minimum-deployment-target 26.0 --output-partial-info-plist .build/icon.plist --errors --warnings >.build/actool.txt || { cat .build/actool.txt; exit 1; }
version="$(cat VERSION)"
# The practice room setup opens (Sources/Practice): an app of its own, because the companion never works in its own windows.
practice="$app/Contents/Helpers/Prototyper Practice.app"
mkdir -p "$practice/Contents/MacOS" "$practice/Contents/Resources"
cp .build/release/Practice "$practice/Contents/MacOS/Prototyper Practice"
cp "$app/Contents/Resources/Assets.car" "$app/Contents/Resources/AppIcon.icns" "$practice/Contents/Resources/" 2>/dev/null || true
cat > "$practice/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleIdentifier</key><string>co.prototyper.desktop.practice</string>
  <key>CFBundleName</key><string>Practice</string>
  <key>CFBundleDisplayName</key><string>Prototyper Practice</string>
  <key>CFBundleExecutable</key><string>Prototyper Practice</string>
  <key>CFBundleIconFile</key><string>AppIcon</string>
  <key>CFBundleIconName</key><string>AppIcon</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>${version}</string>
  <key>CFBundleVersion</key><string>1</string>
  <key>LSMinimumSystemVersion</key><string>26.0</string>
  <key>NSHighResolutionCapable</key><true/>
</dict></plist>
PLIST
cat > "$app/Contents/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>CFBundleIdentifier</key><string>co.prototyper.desktop</string>
  <key>CFBundleName</key><string>Prototyper Desktop</string>
  <key>CFBundleDisplayName</key><string>Prototyper Desktop</string>
  <key>CFBundleExecutable</key><string>Prototyper Desktop</string>
  <key>CFBundleIconFile</key><string>AppIcon</string>
  <key>CFBundleIconName</key><string>AppIcon</string>
  <key>CFBundlePackageType</key><string>APPL</string>
  <key>CFBundleShortVersionString</key><string>${version}</string>
  <key>CFBundleVersion</key><string>1</string>
  <key>LSMinimumSystemVersion</key><string>26.0</string>
  <key>LSUIElement</key><true/>
  <key>CFBundleURLTypes</key><array><dict>
    <key>CFBundleURLName</key><string>co.prototyper.desktop</string>
    <key>CFBundleURLSchemes</key><array><string>prototyper-desktop</string></array>
  </dict></array>
  <key>NSHighResolutionCapable</key><true/>
  <key>NSMicrophoneUsageDescription</key><string>Prototyper Desktop listens while you hold Control-Space, so you can say what you want done.</string>
  <key>NSSpeechRecognitionUsageDescription</key><string>Prototyper Desktop turns what you say into a request, on this Mac.</string>
</dict></plist>
PLIST
# Sign with a real identity when there is one: macOS keys Accessibility and Screen
# Recording grants to the signature, and an ad-hoc one changes on every build.
if [ -z "${SIGN_ID:-}" ]; then
  SIGN_ID="$(security find-identity -v -p codesigning | grep -Eo '"(Developer ID Application|Apple Development)[^"]*"' | head -1 | tr -d '"')"
fi
if [ -z "$SIGN_ID" ]; then
  echo "warning: no signing identity; ad-hoc signing, so permissions must be granted again after each build" >&2
  SIGN_ID="-"
fi
# The hardened runtime blocks the microphone unless the app is entitled to it.
cat > .build/Canopy.entitlements <<ENT
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>com.apple.security.device.audio-input</key><true/>
</dict></plist>
ENT
codesign --force --options runtime --sign "$SIGN_ID" "$practice"
if [ -e "$app/Contents/Helpers/prototyper-voice" ]; then
  for f in "$app/Contents/Helpers"/*.dylib; do codesign --force --options runtime --sign "$SIGN_ID" "$f"; done
  for f in "$app/Contents/Helpers"/*.bundle; do codesign --force --sign "$SIGN_ID" "$f"; done
  codesign --force --options runtime --sign "$SIGN_ID" "$app/Contents/Helpers/prototyper-voice"
fi
codesign --force --options runtime --entitlements .build/Canopy.entitlements --sign "$SIGN_ID" "$app"
rm -rf build/Canopy.app   # the build from before the rename
echo "Built $app (signed: $SIGN_ID)"
codesign -dr - "$app" 2>&1 | grep designated
