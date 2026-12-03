# RetroUniverse

Cross-platform retro gaming frontend for iOS and Android.

## Product principles
- Local emulation first; no cloud dependency for classic systems.
- Import user-provided game files and firmware through system document pickers.
- Shared library metadata and import pipeline; native iOS/Android file and input adapters.
- Only advertise a system as supported after device-level verification.
- No copyrighted commercial ROMs, BIOS files, operating-system installers, or proprietary assets are bundled.

## Current milestone
**Architecture scaffold (not yet a playable emulator).** The repository defines the import pipeline, system registry, PC compatibility strategy, controller abstraction, test plan, and legal/build boundaries.

## Initial import formats
- Raw ROM: `.nes`, `.gba`, `.sfc`
- Archives: `.zip`, `.7z`
- Archives are inspected before extraction. Users select which supported files to import.

## Controller-first PC gaming
PC games (especially DOS titles) get a console-style gamepad profile. The input layer maps a virtual RetroPad to emulated keyboard, mouse, and joystick events. It supports automatic per-game profiles where available, editable mappings, touch controls, and a fallback on-screen keyboard/mouse.

## Planned architecture
See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/IMPORTER.md](docs/IMPORTER.md), [docs/INPUT_MAPPING.md](docs/INPUT_MAPPING.md), [docs/SYSTEMS.md](docs/SYSTEMS.md), and [docs/PC_LAB.md](docs/PC_LAB.md).

## Legal and licensing
Every emulator/core and metadata provider must be reviewed independently. GPL/LGPL and other copyleft components may impose source-distribution and relinking obligations. No core is included until its license, build process, and platform compatibility are audited.
