# Xiaomi Kettle Card v1.0.17

## Refactor

- Introduce one explicit content surface as the card's clipping viewport.
- Keep the screen stage and temperature picker as siblings within that viewport instead of nesting the picker inside the screen stage.
- Keep the card root `overflow: visible` so the iOS page-scroll fix remains isolated from the card content viewport.
- Make the Settings layout a fixed, non-scrollable stack because all settings rows fit within the card.
