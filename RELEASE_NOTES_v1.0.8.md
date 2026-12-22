## v1.0.8

### Fixed

- Completed the removal of the four legacy non-Home-Assistant settings from the card source and entity discovery.
- The Settings screen now contains only:
  - Target temperature
  - Keep warm
  - Keep warm temperature
  - Keep warm time

### Tests

- Added regression coverage to verify that the four legacy settings and their entity relations are absent.
- Release verification now requires the Git tag, package version, and card version to stay aligned.

### Technical

- Updated card version to `1.0.8`.
