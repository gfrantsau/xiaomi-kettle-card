# Changelog

## 1.0.9 - 2026-12-24

- Added an explicit rendering boundary to `ha-card` with `isolation: isolate` and `contain: paint`.
- Removed the action bar's `backdrop-filter` blur.
- Restored visibility gating for the sliding main/settings views so the inactive view remains hidden during the transition.
- No changes to kettle state/entity logic or Heat / Boil / Keep Warm behavior.

## 1.0.9 - 2026-12-24

- Fixed the status text shown below the water temperature so it now uses the status from the kettle entity resolved for the selected card instead of a hardcoded status sensor.
- Removed the hardcoded `STATUS_SENSOR` dependency and the separate status-text helper.
- Added an explicit rendering boundary to `ha-card` with `isolation: isolate` and `contain: paint`.
- Removed the action bar backdrop blur.
- Restored visibility gating for the sliding main/settings views so the inactive view remains hidden during the transition.

## 1.0.8 - 2026-12-22

- Completed the removal of the four legacy non-Home-Assistant settings documented for the previous release.
- Removed their entity auto-detection relations and card configuration entries.
- Added regression tests to prevent those legacy settings from returning.
- Strengthened release verification so the Git tag must match the package/card version.

## 1.0.0 - 2026-12-16

- Refactored the Xiaomi Smart Kettle 2 Pro Lovelace card into a public-ready codebase.
- Added automatic entity discovery with optional kettle selection.
- Added Heat/Boil mode selection based on target temperature.
- Added Keep Warm countdown behavior based on the kettle's reported warming time.
- Added lifted-state handling and Stop behavior.
- Added kettle notification and convenience switches to Settings.
- Added HACS metadata and validation workflow.
