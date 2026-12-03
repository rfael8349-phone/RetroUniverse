# System registry roadmap

A system is not "supported" merely because it appears in this list. Status values:
- planned: registry entry only
- integrated: engine/core packaged and launches
- tested: basic content tested on target platform
- verified: compatibility suite passed on named devices and versions

## Early dedicated consoles and Pong-era machines
- Magnavox Odyssey (1972): discrete/dedicated-console simulation may require a dedicated implementation; not equivalent to Odyssey².
- Atari Pong / Pong consoles: evaluate MAME drivers and dedicated implementations; many Pong consoles are hardwired, not ROM-based.
- Coleco Telstar family and other dedicated Pong variants: per-model feasibility assessment.
- Fairchild Channel F, Atari 2600, Intellivision, Vectrex, ColecoVision.

## 8-bit and computers
NES/Famicom, Sega SG-1000/Master System, Atari 8-bit, Commodore 64, ZX Spectrum, MSX, Amstrad CPC.

## 16-bit
SNES, Mega Drive/Genesis, PC Engine/TurboGrafx-16, Neo Geo, Game Boy, Game Gear.

## 32/64-bit and handheld
PlayStation, Saturn, Nintendo 64, Dreamcast, GBA, Nintendo DS, PSP, plus later systems only after performance and license review.

## Metadata
Each system manifest must specify: canonical ID, aliases, extensions, archive behavior, core/driver, BIOS/firmware requirements, save-state support, cheat support, controller capabilities, platform availability, license, and verification evidence.

## Special case: Magnavox Odyssey
The original 1972 Odyssey is a dedicated analog/discrete logic system with overlays and cards, not a conventional ROM cartridge console. Support may need a custom simulator or documented MAME driver. Odyssey² is a separate programmable console with a different emulation path.
