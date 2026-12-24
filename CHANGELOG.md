# Changelog

## 1.0.14 - 2026-12-24

- Replaced the clip-path screen transition with the directional horizontal positioning used by the earlier card behavior.
- Main -> Settings now moves the main screen left while Settings enters from the right; the reverse direction is used when returning.
- Kept the transition free of transform-based movement and added regression coverage for its positioning model.

## 1.0.13 - 2026-12-24

- Restored the horizontal main/settings screen transition removed in v1.0.12.
- Replaced the old transform-based screen movement with a clip-path transition, preserving the left/right visual direction without moving the card layers with transform.
- Added regression coverage for the restored transition structure.

## 1.0.12 - 2026-12-24

- Restored the card implementation to the v1.0.8 behavioral baseline before the rendering refactor.
- Removed persistent CSS filters, backdrop filters, shadows, transforms, and translate positioning that can create expensive compositing work on iOS.
- Removed the card-level overflow clipping surface and replaced the main/settings slide with an opacity-only transition that never moves content outside the card bounds.
- Removed the action pill's internal clipping layer.
- Removed the persistent dimming opacity from the kettle photo.
- Added regression tests specifically guarding the iOS scroll-safe rendering structure.

## 1.0.11 - 2026-12-24

- Restored Heat/Boil running-mode behavior to match v1.0.8.
- Reduced iPhone/Safari scroll repaint sensitivity by removing transform-based centering from the main card layout.
- Added regression tests for both changes.

## 1.0.10 - 2026-12-24

- Fixed iPhone/Safari scroll jitter by removing transform-based full-card screen layers from the main/settings transition.
- Kept the main/settings transition animated using horizontal positioning instead of GPU/composited transforms.
- Removed the ineffective `isolation: isolate` and `contain: paint` workaround from `ha-card`.
- Status text under the water temperature now reads only from the resolved integration status entity.
- Physical `boiling` reported by the integration no longer changes the card's action mode from Heat to Boil; Boil remains selected only for a 99 °C target.
- Added regression tests for resolved status handling, action-mode independence, and the iOS-sensitive screen transition structure.

## 1.0.9 - 2026-12-24

- Removed the action bar's `backdrop-filter` blur.
- Restored visibility gating for the sliding main/settings views.
- Added and then removed the ineffective paint-containment workaround after verification on the target iOS behavior.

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
