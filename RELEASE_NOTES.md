# Xiaomi Kettle Card v1.1.1

## Summary

Refactored the card for cleaner code, safer lifecycle handling, lower rendering overhead, and improved accessibility.

## Changes

- Removed dead CSS, redundant rules, unused state fields, expando properties, and duplicate editor/update work.
- Fixed click-listener accumulation and timer/rAF cleanup leaks.
- Hardened wheel-picker rAF handling against stale picker state.
- Reduced repeated entity/state work by caching DOM references, resolved entities, localized status text, and icon state.
- Added immutable module-level constants, pure utility helpers, and frozen editor/config structures.
- Added URL escaping for the configured image and improved accessibility with aria-selected on wheel-picker items.
- Added protection against duplicate custom element and dashboard card registration.
- Added steam animation while the kettle is boiling.
