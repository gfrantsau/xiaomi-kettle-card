# Changelog

## 1.0.8 - 2026-12-22

- Completed removal of the four legacy non-Home-Assistant settings from the card UI and entity discovery.
- Added regression tests to ensure those settings cannot reappear accidentally.
- Strengthened release verification so the Git tag must match the package/card version.

## 1.0.7 - 2026-12-17

- Removed the four non-Home-Assistant settings from the card settings screen.
- Removed their entity auto-detection entries.

## 1.0.0 - 2026-12-16

- Refactored the Xiaomi Smart Kettle 2 Pro Lovelace card into a public-ready codebase.
- Added automatic entity discovery with optional kettle selection.
- Added Heat/Boil mode selection based on target temperature.
- Added Keep Warm countdown behavior based on the kettle's reported warming time.
- Added lifted-state handling and Stop behavior.
- Added kettle notification and convenience switches to Settings.
- Added HACS metadata and validation workflow.
