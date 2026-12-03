# PC Lab: MS-DOS and Windows-era systems

## MS-DOS
Initial candidate: DOSBox Pure as a Libretro core. It supports DOS game archives/programs and documents automatic gamepad mappings, keyboard emulation, mouse emulation, joystick profiles, a controller mapper, and an on-screen keyboard.

The desired phone experience is controller-first:
- Load a known game mapping automatically.
- Use touch or Bluetooth gamepad as a normal console controller.
- Right stick emulates mouse where needed.
- Show a virtual keyboard only when text entry is required.
- Allow user remapping and save the profile per game.

## Windows 3.x / 95 / 98
Treat as experimental PC emulation profiles. Compatibility depends on CPU, chipset, graphics, sound, drivers, memory, and installation media. Do not promise universal compatibility.

## Windows XP
Separate x86 machine emulation using QEMU or another legally distributable and technically viable emulator. Requires user-provided installation media and license. Performance on iOS may be severely limited by JIT restrictions and platform policy; Android also varies by CPU, virtualization support, and app distribution rules. No guarantee of acceptable speed.

## Linux and classic macOS
Investigate as separate machine profiles. Linux x86 may be practical in some QEMU configurations. Classic Mac OS requires a compatible Macintosh emulator and legally obtained ROM/firmware and OS media. Do not treat all macOS releases as one target.

## Acceptance criteria
- Boot an authorized DOS test image.
- Launch a homebrew DOS game.
- Verify gamepad mapping with no physical keyboard.
- Verify right-stick mouse and on-screen keyboard fallback.
- Save and restore mapping profile.
- Test on actual iPhone and Android devices.
- XP remains experimental until a documented install-and-performance test passes.
