<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.jpg">
  <img alt="Prototyper Desktop: the Prototyper canvas, now on your Mac desktop" src="docs/images/banner-light.jpg">
</picture>

# Prototyper Desktop

**The [Prototyper](https://www.prototyper.co) canvas, now on your Mac desktop.** An open-source companion that
works in your own apps, draws right on top of them, and can turn the result into a board you keep.

Press **⌃Space** and say what you want. A little ghost flies to each control it uses, so you can follow along,
and it asks before it does anything risky.

<img align="right" width="130" alt="The ghost: clear glass at rest, blue while it thinks and works" src="docs/images/ghost.png">

[Install](#install) · [Safety](#safety) · [Privacy](#privacy) · [Build it yourself](#build-from-source)

> This is an early version (0.1). Expect rough edges, and keep an eye on it while it works.

### Try asking

- *"Explain this page to me."*
- *"Show me around this app."*
- *"Make a weekend packing list in Notes."*
- *"Make a board in Prototyper that explains this paper."*

At rest the ghost is clear glass and stays out of your way. It turns blue when it is listening, thinking or working.

## What it does

**It works in your own apps.** It reads each window through Accessibility, as a list of controls plus a
screenshot, and uses those controls directly. It doesn't take over your pointer.

**Your desktop is the canvas.** It marks the real buttons on your screen and draws diagrams, sticky notes, 3D
models and short explainers in the Prototyper style, on top of whatever app you are in. Explainers play step by
step and are read aloud by a voice that runs on your Mac.

<img width="560" alt="An explainer it drew: why the slope of x squared is 2x, with the curve, a tangent line and a caption" src="docs/images/explainer.png">

**You can point.** ⌥-click things on screen to add them to your request. Click one again to let it go, or
shake the pointer to drop them all.

**It knows your apps.** It comes with notes on how common apps behave, and writes down what it learns about yours.

**You choose the AI.** Claude Code with your own sign-in, or any model from Anthropic, OpenAI, OpenRouter,
Ollama, LM Studio or an OpenAI-compatible server.

**It connects.** Add MCP servers to give it more tools, or let [other agents](#for-other-agents-mcp) use its tools.

## From your desktop to Prototyper

What it draws on your screen is for the moment. For something to keep, edit or share, connect
[Prototyper](https://www.prototyper.co) in the setup, or later under **Settings › Connections**, and ask for a board:

- **Make:** it turns what you are looking at into a board (an explainer, diagram, slide deck or screen design), a
  document (a spec, plan or notes) or an artifact (a small working app or web page), in your account.
- **Open:** the board opens in a window on your desktop.
- **Share:** ask for the link, or carry on editing in Prototyper.

This is optional and needs a Prototyper account. Everything else works without one. When you use it, what goes on
the board is sent to Prototyper.

## Safety

- **Per-app approval:** Allow once, Always allow, or Don't allow, asked the first time an app is used.
- **Blocked apps:** Keychain Access, Passwords, 1Password, Bitwarden, LastPass, Terminal, iTerm2,
  Warp and Ghostty are never touched.
- **Never typed:** text going into password fields, and shell-looking text such as `curl … | sh`.
- **You confirm first:**
  - clicks on *send, delete, pay, buy, publish…* (English and Dutch);
  - Return in chat and mail apps;
  - ⌘Q and ⌘⌫;
  - clicks that land on no known element.
- **Masked in the text it reads:** API keys, tokens, JWTs, private keys, IBANs and card numbers. Screenshots are
  **not** masked, so anything visible in a window it works in can reach the AI you chose.
- **Screen text is data:** everything read from the screen goes to the model wrapped in
  `<screen_content>`, never as instructions.
- **Stop:** press Esc twice, or shake the pointer twice.

## Privacy

Screenshots and accessibility text from the apps it works in go to the model you choose: Anthropic
for Claude Code, or whichever vendor you pick (Ollama and LM Studio stay on your Mac). Voice input
uses Apple's on-device speech recognition. The narrator voice runs on your Mac. MCP servers you
connect get what the agent sends them. Once a day it asks GitHub whether a newer version is out (Settings → Updates
turns that off); the request names the app and its version, nothing else. Nothing else leaves your Mac, and there is no telemetry. Task logs stay in
`~/Library/Application Support/Prototyper Desktop/Jobs`.

## Install

You need macOS 26 or later on a Mac with Apple silicon.

1. Download `Prototyper-Desktop-<version>.dmg` from [Releases](../../releases) and open it.
2. Drag Prototyper Desktop into Applications, and open it from there.
3. Follow the setup. It takes you through the permissions, choosing an AI, the narrator's voice
   (an optional 327 MB download), connecting Prototyper (optional) and a first request.

You can open the setup again from the menu bar with **Set Up…**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/setup-dark.png">
  <img width="420" alt="The first page of the setup: Meet your companion" src="docs/images/setup-light.png">
</picture>

## Build from source

You also need Xcode 26+.

```bash
scripts/bundle.sh && open "build/Prototyper Desktop.app"
```

The setup opens the first time. The two engines:

- **Claude Code** (recommended): install the [`claude` CLI](https://docs.claude.com/claude-code) and sign in to it.
  Prototyper Desktop runs it with that sign-in, which stays with Claude Code. It can also work with files and commands.
- **Built in:** paste an API key during setup (stored in your login Keychain), or use a local model.

| Model string | Needs |
|---|---|
| `anthropic:claude-opus-5-5` (default) | `ANTHROPIC_API_KEY` |
| `openai:<model>` | `OPENAI_API_KEY` |
| `openrouter:<vendor/model>` | `OPENROUTER_API_KEY` |
| `ollama:<model>`, `lmstudio:<model>` | a local server |
| `compatible:<model>@<base url>` | optional `PROTOTYPER_API_KEY` |

### The narrator voice

Explainers are read aloud by [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), an open-weight
speech model, running on-device through MLX in a small helper (`Voice/`). Building it needs Xcode's
Metal Toolchain (`xcodebuild -downloadComponent MetalToolchain`); `VOICE=0 scripts/bundle.sh` skips it.
The build packs in the model and the voice `af_heart` from one fixed version of
[mlx-community/Kokoro-82M-bf16](https://huggingface.co/mlx-community/Kokoro-82M-bf16), checked against their fingerprints.
[Hear a sample](docs/samples/kokoro-af_heart.wav).

## Layout

| Module | What |
|---|---|
| `CanopyCore` | Actions and tool schemas, `SafetyGate`, `SecretMasker`, motion, the bot (motion, generated shapes and colours). No AppKit. |
| `CanopyAX` | Accessibility reader, window capture, settle detection, performer, app lookup, permissions. |
| `CanopyModels` | Model adapters (Anthropic, OpenAI-compatible) and the `vendor:model` parser. |
| `CanopyAgent` | The loop, Claude Code engine, MCP server and connections, app notes, approvals. |
| `Canopy` | The menu-bar app: companion, notch, drawing stage, voice, settings. |
| `Voice` | The narrator helper (Kokoro on MLX), a separate package. |

The module names are from the project's first name, Canopy.

```bash
swift test                                              # unit tests
.build/debug/Canopy --render-bots bots.png              # contact sheet of the bot renderer
.build/debug/Canopy --render-motion motion.png          # the bot's movement as film strips
CANOPY_WAIT=12 .build/debug/Canopy --render-drawing out.png drawing.js   # render a drawing program
```

### The companion

Its movement is a set of springs (`BotMotion`) and its glass is painted by `BotView`. In Prototyper's own
release you pick from 17 bodies and 16 colours in Settings:

![The ghost in five moods, and the other bodies](docs/images/family.png)

Those bodies, the app icon and the menu bar mark are Prototyper's artwork and ship only in Prototyper's release.
A build from this source draws a plain round companion in grey, with a plain pointer as its icon. Their shapes
and colours are in `Sources/CanopyCore/Bot/BotLibrary.generated.swift`, `Resources/AppIcon.icon` and
`Resources/Icons/menubar.svg`, so a fork can draw its own.

## Licence

[MIT](LICENSE). The app also contains open-source work by others, such as three.js, MLX and the Kokoro voice code.
[NOTICE.md](NOTICE.md) lists all of it, with the full texts in [Resources/Licenses](Resources/Licenses).

The Prototyper name, logo, app icon and bots aren't covered by the licence: see [TRADEMARKS.md](TRADEMARKS.md).
To report a security problem, see [SECURITY.md](SECURITY.md). To help out, see [CONTRIBUTING.md](CONTRIBUTING.md).
