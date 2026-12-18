import AppKit
import CanopyCore
import CoreText
import ImageIO
import SwiftUI
import UniformTypeIdentifiers

/// `Canopy --render-assets folder`: the pictures for the README, the release page and anyone writing about the
/// app, drawn by the app's own code so they never go out of date. scripts/assets.sh puts the whole pack together.
@MainActor
enum AssetPack {
    static func write(to folder: URL) -> Bool {
        for sub in ["ghost", "banner"] { try? FileManager.default.createDirectory(at: folder.appendingPathComponent(sub), withIntermediateDirectories: true) }
        for weight in ["regular", "medium", "semibold"] {
            CTFontManagerRegisterFontsForURL(URL(fileURLWithPath: "Resources/DrawStage/fonts/open-runde-\(weight).woff2") as CFURL, .process, nil)
        }
        guard NSFont(name: "OpenRunde-Semibold", size: 12) != nil, NSImage(contentsOf: folder.appendingPathComponent("icon/Default.png")) != nil else {
            print("run scripts/assets.sh from the project folder"); return false
        }
        let look = BotConfig.prototyperGhost
        var ok = true

        // The ghost in every mood, on nothing.
        let moods: [(String, BotState, Bool)] = [("idle", .idle, true), ("resting", .idle, false), ("working", .working, true),
                                                 ("thinking", .thinking, true), ("sleeping", .sleeping, false), ("error", .error, true)]
        for (name, mood, active) in moods {
            ok = save(picture(look, BotMotion.still(mood, active: active), 1024), folder.appendingPathComponent("ghost/\(name).png")) && ok
        }
        ok = animation(look, 320, to: folder.appendingPathComponent("ghost/ghost-animated.png")) && ok
        ok = animation(look, 200, to: folder.appendingPathComponent("ghost/ghost-animated-small.png")) && ok

        for dark in [false, true] {
            ok = BotSheet.save(Banner(icon: icon(folder, dark), dark: dark, size: CGSize(width: 1280, height: 400)),
                               to: folder.appendingPathComponent("banner/banner-\(dark ? "dark" : "light").png")) && ok
        }
        // GitHub shows this one at exactly 1280 by 640 pixels.
        ok = BotSheet.save(Banner(icon: icon(folder, false), dark: false, size: CGSize(width: 1280, height: 640)), to: folder.appendingPathComponent("banner/social-preview.png"), scale: 1) && ok
        return ok
    }

    private static func icon(_ folder: URL, _ dark: Bool) -> NSImage {
        NSImage(contentsOf: folder.appendingPathComponent("icon/\(dark ? "Dark" : "Default").png"))!
    }

    private static func picture(_ look: BotConfig, _ pose: BotPose, _ pixels: Int) -> CGImage? {
        guard let canvas = BotDrawing.canvas(pixels) else { return nil }
        BotDrawing.paint(in: canvas, config: look, pose: pose, scale: max(1, CGFloat(pixels) / 120))
        return canvas.makeImage()
    }

    private static func save(_ image: CGImage?, _ url: URL) -> Bool {
        guard let image, let out = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, 1, nil) else { return false }
        CGImageDestinationAddImage(out, image, nil)
        return CGImageDestinationFinalize(out)
    }

    /// Six seconds that loop: it rests, wakes to think, works, and fades back to clear glass.
    private static func animation(_ look: BotConfig, _ pixels: Int, to url: URL) -> Bool {
        let fps = 20.0, seconds = 6.5, frames = Int(fps * seconds)
        guard let out = CGImageDestinationCreateWithURL(url as CFURL, UTType.png.identifier as CFString, frames, nil) else { return false }
        CGImageDestinationSetProperties(out, [kCGImagePropertyPNGDictionary: [kCGImagePropertyAPNGLoopCount: 0]] as CFDictionary)
        var m = BotMotion(.idle, active: false, seed: 7)
        for i in 0..<frames {
            let t = Double(i) / fps
            let (mood, active): (BotState, Bool) = t < 0.7 ? (.idle, false) : t < 2.2 ? (.thinking, true) : t < 4.3 ? (.working, true) : (.idle, false)
            guard let image = picture(look, m.pose, pixels) else { return false }
            CGImageDestinationAddImage(out, image, [kCGImagePropertyPNGDictionary: [kCGImagePropertyAPNGDelayTime: 1 / fps]] as CFDictionary)
            for _ in 0..<6 { m.advance(1 / fps / 6, mood: mood, active: active) }
        }
        return CGImageDestinationFinalize(out)
    }
}

private struct Banner: View {
    let icon: NSImage
    let dark: Bool
    let size: CGSize

    var body: some View {
        let tall = size.height > 500
        HStack(spacing: tall ? 64 : 56) {
            Image(nsImage: icon).resizable().frame(width: tall ? 360 : 250, height: tall ? 360 : 250)
                .shadow(color: .black.opacity(dark ? 0.5 : 0.18), radius: 24, y: 12)
            VStack(alignment: .leading, spacing: 14) {
                Text("Prototyper Desktop").font(.custom("OpenRunde-Semibold", size: tall ? 68 : 60)).tracking(-1.5)
                Text("The Prototyper canvas,\nnow on your Mac desktop.")
                    .font(.custom("OpenRunde-Medium", size: tall ? 31 : 27)).lineSpacing(4).opacity(0.62)
            }
            .fixedSize()
        }
        .frame(width: size.width, height: size.height)
        .foregroundStyle(dark ? Color.white : Color(hex: "#1D1D1F"))
        .background(LinearGradient(colors: dark ? [Color(hex: "#2A2A2D"), Color(hex: "#131315")] : [Color(hex: "#F7F7FA"), Color(hex: "#DFE3EC")],
                                   startPoint: .top, endPoint: .bottom))
    }
}
