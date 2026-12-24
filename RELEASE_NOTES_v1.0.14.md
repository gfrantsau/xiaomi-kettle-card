## v1.0.14

### Screen transition

- Replaced the clip-path reveal from v1.0.13 with the actual horizontal screen movement used by the earlier card behavior.
- Settings enters from the right as the main screen exits to the left, and the reverse happens when returning to the main screen.
- Uses `left` positioning rather than `transform`, preserving the iOS rendering refactor.

### Tests

- Added regression checks for the directional positioning and transition timing.
