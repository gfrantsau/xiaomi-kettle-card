## v1.0.11

### Fixed

- Restored the running Heat/Boil mode behavior from v1.0.8: an active `boiling` status selects the Boil visual mode while the selected target remains unchanged.
- Reduced iPhone/Safari scroll repaint sensitivity by removing CSS transform-based centering from the temperature, action, and settings-title blocks.
- Removed the unused `transform` transition from the action bar.

### Tests

- Added regression coverage for the restored v1.0.8 running-mode behavior.
- Added regression coverage preventing transform-based centering from returning to the main card layout.
