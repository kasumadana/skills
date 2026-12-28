---
name: mobile
description: Phone and tablet apps, native or cross-platform. Use when building, debugging or releasing for iOS or Android.
license: MIT
---

# Mobile

Work **lazy** (the smallest thing that fully does the job), **prove** it, reply **terse**. Full rules: `pramana`, `terse`.

The network drops, the system kills you, and a bad release stays on phones for weeks.

## Ladder

1. **A web page** is enough.
2. **The system does it:** share sheet, photo picker, passkeys, widgets, system navigation.
3. **The platform's own component**, in the project's framework.
4. **A maintained library** that supports the current OS versions.
5. **Native code of your own**, in the smallest bridge that works.

Keep the framework the project uses. Follow each platform's habits: back behaviour, text scaling, safe areas, dark mode.

## Build

- **Lifecycle:** state survives rotation, backgrounding and process death. Test by killing the app mid-task.
- **Offline:** decide per screen: works, reads old data with its age shown, or says why not. Queue writes with an id so a retry cannot double them. Decide who wins a conflict.
- **Permissions:** ask at the moment of use, after saying why. Denied still leaves a usable app.
- **Secrets:** tokens in the Keychain or Keystore. Anything shipped inside the app is public.
- **Screens:** small phone, large text, tablet or foldable, one-handed reach. Name every control for the screen reader.
- **Speed:** main thread for drawing only. Measure cold start, dropped frames, memory and battery on an old real device, release build.
- **Server contract:** old app versions keep calling. Keep the API compatible and hold a way to force an update.

Shipping to a store: follow `references/release.md`.

**Done when** it ran on a real or emulated device per platform, through offline, kill and denied permission.

## Never cut

Compatibility with versions already installed. Crash reporting. Accessibility labels.

## Report

What changed, devices and OS versions tried, what is `NOT VERIFIED`, store impact.
