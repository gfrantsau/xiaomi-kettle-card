# Changelog

## 1.0.10 - 2026-12-24

- Added horizontal swipe navigation between the Main and Settings screens.
- Kept the existing horizontal screen transition model without transforms.
- Preserved normal button interaction and vertical page scrolling by treating only intentional horizontal touch gestures as navigation.

## 1.0.9 - 2026-12-24

- Consolidated the post-1.0.8 rendering and interaction fixes into one release while retaining the current card implementation.
- Restored the directional horizontal transition between Main and Settings using horizontal positioning rather than transform-based screen movement.
- Improved iOS scroll stability by removing persistent transform, filter, backdrop-filter, shadow, and card-level clipping patterns that caused repaint or scroll issues.
- Separated the Home Assistant `ha-card` host chrome from the card's own frame. The custom frame owns the visible border, clipping, and rounded corners while the host background, border, shadow, and backdrop are disabled.
- Matched the temperature picker radius to the card frame and its configured border width, keeping the picker inside the rounded card when `border: true` or `border: false` is used.
- Made the Settings screen fixed and non-scrollable.
- Added regression coverage for screen transitions, iOS-sensitive CSS, card border geometry, picker containment, and Settings layout.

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
