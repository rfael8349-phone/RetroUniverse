# Architecture

## Shared core
- App shell and library UI (cross-platform).
- Import domain: file intake, archive inspection, format detection, hashing, duplicate detection, metadata matching, transactional library installation.
- System registry: declarative capabilities and verified status.
- Input domain: physical device normalization, virtual RetroPad, per-system/per-game mapping profiles.
- Save manager: native saves, emulator save states, backup/restore.

## Native adapters
### iOS
- Swift document picker / security-scoped access.
- App sandbox storage and coordinated file operations.
- Game Controller framework.
- Metal presentation surface where required.
- Background work is opportunistic; imports must persist checkpoints and resume when reopened.

### Android
- Kotlin Storage Access Framework (ACTION_OPEN_DOCUMENT and ACTION_OPEN_DOCUMENT_TREE).
- App-private library storage; persistable URI permissions for linked folders.
- Android input APIs / NDK integration.
- Vulkan or OpenGL ES presentation surface depending on core/device.
- Long imports may use foreground work with user-visible notification, subject to OS rules.

## Emulator host
Start with a Libretro-compatible host for console cores. Keep each core behind a capability adapter. MAME is a separate candidate for systems not well represented by existing Libretro cores, including dedicated Pong-era machines; evaluate per driver rather than claiming universal support.

## PC Lab
DOSBox Pure is the preferred initial DOS candidate because its Libretro integration includes keyboard, mouse, joystick, gamepad mapping and on-screen keyboard features. QEMU is a separate experimental x86 machine emulator for older PC operating systems. It is not a console core and must have its own VM, storage, performance, and legal design.

## Performance rules
- Never route every video frame through the high-level UI framework.
- Keep emulation and archive work off the UI thread.
- Bound archive expansion and memory use.
- Save imports transactionally: stage, validate, then atomically move into the library.
- Report actual tested device/core combinations.
