# Controller-first input mapping

## Goal
When a user launches a PC/DOS game on a phone, the default experience should be a familiar console gamepad layout rather than requiring a physical keyboard.

## Virtual controller abstraction: RetroPad
- D-pad
- Left and right analog sticks
- A/B/X/Y face buttons
- L1/R1 and L2/R2
- Start/Select
- L3/R3
- Optional keyboard/mouse action layer

The same logical RetroPad receives events from:
1. Touchscreen overlay
2. Bluetooth/USB controller
3. Keyboard
4. Accessibility/custom input adapter

## PC/DOS translation
Mapping profile translates RetroPad events into emulated PC input:
- D-pad/stick -> WASD or arrow keys, or emulated joystick axes.
- A/B/X/Y -> game-specific action keys (jump, fire, confirm, interact).
- L1/R1 -> secondary actions, weapon cycling, page/character actions.
- L2/R2 -> modifier keys, mouse buttons, or analog throttle.
- Start -> Enter/Escape depending on profile; never hard-code one global meaning.
- Select -> inventory/map/menu according to the game profile.
- Right stick -> mouse pointer/relative movement.
- R2/L2 or face buttons -> left/right mouse clicks when using mouse-emulation preset.
- Dedicated keyboard overlay for text entry, shortcuts, launchers, installers, and unsupported games.

## Automatic mapping
- Identify a game using executable/content metadata and known mapping database entries.
- Load a per-game profile when exact match exists.
- Otherwise use genre/template presets (platformer, shooter, RPG, point-and-click, strategy).
- If no reliable match, present a safe generic profile and a one-time mapping wizard.
- User edits override downloaded defaults and are stored locally per game.
- Profiles include mapping source, version, confidence, and target executable hash where practical.

DOSBox Pure is a strong initial candidate: its documentation describes automatic gamepad mappings, a gamepad mapper, keyboard/mouse/joystick translation, and touchpad-style mouse control. Reuse only after auditing its GPLv2 license and distribution obligations.

## Touch layout
- Configurable opacity, size, spacing, and left/right handedness.
- Hide/show individual controls.
- Presets: classic 4-button, 6-button, dual-stick, mouse+gamepad hybrid, keyboard fallback.
- Contextual controls may appear for games needing mouse or text input.
- Keep a clear toggle to show the full PC keyboard.

## Profiles and portability
- Global controller calibration.
- Per physical controller layout.
- Per system and per game overrides.
- Export/import user mapping profiles as JSON.
- Deadzone, sensitivity, turbo, hold/toggle, and button-chord support.
- Never intercept or remap system-wide input outside RetroUniverse.

## Validation
Test touchscreen and at least two common Bluetooth controller families on iOS and Android. Verify simultaneous button presses, analog deadzones, reconnect behavior, portrait/landscape rotation, and mapping persistence.
