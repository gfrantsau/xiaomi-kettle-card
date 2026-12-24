## v1.0.13

### Screen transition

- Restored the horizontal transition between the main screen and Settings screen.
- Preserved the v1.0.8 visual direction: the main screen moves out to the left while Settings enters from the right, with the reverse direction on return.
- Implemented the transition with clip-path instead of transform, so the iOS scroll-stability refactor remains intact.

### Tests

- Added regression checks for the transition direction and timing.
- Kept the existing guard against transform-based screen movement.
