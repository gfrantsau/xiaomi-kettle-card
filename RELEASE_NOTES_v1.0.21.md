# Xiaomi Kettle Card v1.0.21

## Fixes

- Disable Home Assistant `ha-card` background, border, shadow, radius and backdrop chrome via `--ha-card-*` variables.
- Make the dedicated `.frame` the single owner of the card border, clipping and rounded corners.
- Remove the pseudo-element border and the previous 1px viewport inset.
- Preserve the iOS scroll-stability architecture and fixed Settings layout.
