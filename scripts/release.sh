#!/usr/bin/env bash
# Make the download: build, sign, notarize, and pack Prototyper Desktop into a disk image.
#   scripts/release.sh               the real thing
#   NOTARIZE=0 scripts/release.sh    everything but Apple's check, to try the disk image
# Needs a Developer ID certificate, and once: xcrun notarytool store-credentials prototyper
set -euo pipefail
cd "$(dirname "$0")/.."
version="$(cat VERSION)"
profile="${NOTARY_PROFILE:-prototyper}"
app="build/release/Prototyper Desktop.app"
dmg="build/Prototyper-Desktop-$version.dmg"
SIGN_ID="${SIGN_ID:-$(security find-identity -v -p codesigning | grep -Eo '"Developer ID Application[^"]*"' | head -1 | tr -d '"')}"
[ -n "$SIGN_ID" ] || { echo "No Developer ID certificate: other Macs would refuse the app." >&2; exit 1; }
export SIGN_ID
if [ "${NOTARIZE:-1}" != "0" ]; then
  xcrun notarytool history --keychain-profile "$profile" >/dev/null 2>&1 || {
    echo "Not signed in for notarizing. Run: xcrun notarytool store-credentials $profile" >&2; exit 1; }
fi

swift test
mkdir -p build/release
APP_PATH="$app" scripts/bundle.sh
codesign --verify --deep --strict "$app"

work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
check() {   # send to Apple, wait, and attach the ticket
  xcrun notarytool submit "$1" --keychain-profile "$profile" --wait | tee "$work/notary.txt"
  grep -q "status: Accepted" "$work/notary.txt" || { echo "Apple did not accept it." >&2; exit 1; }
}
if [ "${NOTARIZE:-1}" != "0" ]; then
  ditto -c -k --keepParent "$app" "$work/app.zip"
  check "$work/app.zip"
  xcrun stapler staple "$app"      # so the first open works offline too
fi

# The disk image: the app and Applications side by side on our own background (tools/dmg/background.swift),
# laid out by dmgbuild (scripts/dmg-settings.py), which writes Finder's layout file without driving Finder.
dmgbuild="build/.dmgbuild/bin/dmgbuild"
if [ ! -x "$dmgbuild" ]; then
  /usr/bin/python3 -m venv build/.dmgbuild && build/.dmgbuild/bin/pip install -q dmgbuild
fi
swift tools/dmg/background.swift "$work/bg" >/dev/null
tiffutil -cathidpicheck "$work/bg/background.png" "$work/bg/background@2x.png" -out "$work/bg/background.tiff" 2>/dev/null
rm -f "$dmg"
"$dmgbuild" -s scripts/dmg-settings.py -D app="$app" -D background="$work/bg/background.tiff" "Prototyper Desktop" "$dmg" >/dev/null
codesign --sign "$SIGN_ID" --timestamp "$dmg"
if [ "${NOTARIZE:-1}" != "0" ]; then
  check "$dmg"
  xcrun stapler staple "$dmg"
  spctl --assess --type open --context context:primary-signature --verbose "$dmg"
fi
# GitHub's latest-release link on the landing page asks for this name, without the version.
cp "$dmg" build/Prototyper-Desktop.dmg
echo "Made $dmg ($(du -h "$dmg" | cut -f1 | tr -d ' ')); upload it to the release as Prototyper-Desktop.dmg (copied to build/)"
