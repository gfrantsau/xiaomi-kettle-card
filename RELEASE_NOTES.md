# Xiaomi Kettle Card v1.0.9

## Summary

This release consolidates the rendering and interaction fixes developed after v1.0.8. It keeps the current card implementation and makes the tested UI fixes available under the next patch version.

## Changes

- Restored the directional horizontal Main/Settings transition using horizontal positioning without transform-based screen movement.
- Improved iOS scroll stability by removing persistent compositing triggers and keeping `ha-card` itself free of overflow clipping.
- Made the custom card frame the single owner of the visible border, clipping, and rounded corners while disabling Home Assistant's built-in card chrome.
- Matched the temperature picker corner radius to the card frame and the configured border width; `border: true` retains the visible 1px frame, while `border: false` removes it.
- Made Settings content fixed and non-scrollable.
- Added regression tests for the screen transition, card/picker geometry, border configuration, and fixed Settings layout.
