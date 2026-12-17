## v1.0.7

### Changed

- Removed the four non-Home-Assistant settings from the card settings screen:
  - Boiling notification
  - Do not disturb
  - Keep warm notification
  - Remember temperature after lifting
- These controls are no longer displayed after **Keep warm time**.
- Removed the corresponding entity auto-detection entries from the card because these controls are not part of the Home Assistant functionality exposed by the card.

### Technical

- Updated card version to `1.0.7`.
- No changes to Heat, Boil, Keep, Stop, target temperature, or Keep Warm temperature behavior.
