# Contributing

Thanks for your interest in Prototyper Desktop.

## How this repository works

This repository is a mirror: the Prototyper team works on the app elsewhere and publishes the source here with
each release, one commit per release. Because of that, **we don't accept pull requests**. A pull request opened
here would have no way back into our own repository, so we'd rather you didn't spend your time on one.

You're still very welcome to:

- **Report a bug** or suggest an improvement in an issue. Say which version you use (the menu bar's **About**
  shows it), what you did, what you expected and what happened.
- **Report a security problem** privately, as [SECURITY.md](SECURITY.md) describes. Please not in an issue.
- **Read, build and change the code** for yourself, or fork it, under the [MIT licence](LICENSE). The Prototyper
  name and artwork aren't part of that licence: see [TRADEMARKS.md](TRADEMARKS.md).

## Building

You need macOS 26 and Xcode 26 or later. Apple silicon is required for the narrator voice.

```bash
swift build
swift test
```

A build from this source draws a plain companion and icon in place of Prototyper's artwork.

The README's [Build from source](README.md#build-from-source) section has the rest, including the voice helper.
