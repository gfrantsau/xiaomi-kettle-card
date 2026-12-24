# Xiaomi Kettle Card v1.0.15

## Fixes

- Restore the horizontal main/settings screen transition without exposing the off-screen panel beside the card.
- Clip only the screen viewport, keeping the card root free of `overflow: hidden` to preserve the iOS scroll-stability fix.
- Keep screen movement based on `left`, without transforms or clip-path animation.
