## v1.0.10

### Fixed

- Fixed the iPhone/Safari scroll jitter by removing transform-based full-card screen layers from the main/settings transition.
- The transition remains animated, but now uses horizontal positioning instead of `transform`/GPU compositing for the full-card views.

### Changed

- Removed the ineffective `isolation: isolate` and `contain: paint` workaround from `ha-card`.
- The status text below the temperature now reads only from the dynamically resolved integration status entity.
- Physical `boiling` reported by the integration no longer changes the card's Heat/Boil action mode. The action mode is determined by the selected target: 40–98 °C = Heat, 99 °C = Boil.

### Tests

- Added regression coverage for resolved status entity handling.
- Added regression coverage proving that a physical `Boiling` status does not turn a 98 °C Heat action into Boil.
- Added regression coverage preventing transform-based full-card screen transitions from returning.
