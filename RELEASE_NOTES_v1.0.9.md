## v1.0.9

### Fixed

- The status text below the water temperature now uses the status from the kettle entity resolved for the selected card.
- Removed the hardcoded `sensor.kitchen_xiaomi_smart_kettle_2_pro_status` dependency from the status display.
- The unavailable state now follows the same resolved status path instead of a separate hardcoded sensor lookup.

### Changed

- Added `isolation: isolate` and `contain: paint` to the card surface.
- Removed the action bar's backdrop blur.
- Restored `visibility` gating for the sliding main/settings views so the inactive view stays hidden while the screen transition runs.

### Technical

- Updated card version to `1.0.9`.
- No changes were made to Heat / Boil selection, Keep Warm entity handling, target temperature limits, or pending action logic.
