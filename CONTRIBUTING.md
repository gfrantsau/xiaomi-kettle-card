# Contributing

Thanks for contributing.

## Development

The card is a dependency-free custom element. No build step is required.

Run the syntax check before opening a pull request:

```bash
node --check xiaomi-kettle-card.js
```

Test the card against a real Home Assistant instance when the change affects UI behavior, entity discovery, service calls, or kettle state handling.

## Pull requests

Keep changes focused. Describe the user-visible behavior, the reason for the change, and how it was tested.

Do not commit secrets, Home Assistant access tokens, personal URLs, or machine-specific configuration.
