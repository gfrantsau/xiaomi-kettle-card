# Xiaomi Kettle Card v1.0.23

## Fixes

- Give the temperature picker an explicit rounded shape instead of relying only on ancestor clipping.
- Derive picker radius from the card radius minus the active frame border width.
- Preserve `border: true` with a 1px frame border; when `border: false`, remove the frame width and keep matching corner radii.
- Keep Home Assistant host chrome disabled and preserve fixed, non-scrollable Settings content.
