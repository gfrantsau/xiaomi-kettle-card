## v1.0.12

### Refactor

- Restored v1.0.8 as the card behavior baseline.
- Removed persistent CSS filter, backdrop-filter, box-shadow, transform, and translate effects from the card.
- Removed overflow: hidden from the root ha-card.
- Removed the action pill's overflow clipping.
- Reworked the main/settings transition from off-card movement to an opacity-only transition.
- Replaced transform-based centering with normal layout positioning.
- Removed the persistent opacity layer used to dim the kettle photo.
- Kept the Heat/Boil logic and status presentation from v1.0.8.

### iOS rendering

The refactor targets WebKit's iOS scroll/repaint path by avoiding persistent GPU/composited effects that are known to be problematic during page scrolling.

### Tests

- Added regression tests for the absence of the persistent compositing triggers.
- Added regression tests that keep both views inside the card bounds.
