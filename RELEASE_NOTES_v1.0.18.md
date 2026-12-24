# Xiaomi Kettle Card v1.0.18

## Refactor

- Move the card border and clipping viewport into a dedicated `.frame` element.
- Remove the border from `ha-card` so overlays cannot paint over the card chrome.
- Make the screen stage and picker direct children of the same framed viewport.
- Preserve the root `ha-card` as `overflow: visible` and keep Settings fixed and non-scrollable.
