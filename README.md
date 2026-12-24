# Xiaomi Smart Kettle 2 Pro Card

A dependency-free Lovelace card for the [Xiaomi Smart Kettle 2 Pro](https://github.com/gfrantsau/xiaomi-smart-kettle-ha) Home Assistant integration.

![HACS](https://img.shields.io/badge/HACS-Dashboard-41BDF5.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Version](https://img.shields.io/badge/version-1.0.10-blue.svg)

![Xiaomi Smart Kettle 2 Pro Card](docs/screenshot.png)

## Features

- Automatic discovery of the Xiaomi Smart Kettle 2 Pro entities.
- Optional `entity` selection when more than one supported kettle is present.
- One smart action button:
  - `40-98°C` → `Heat`
  - `99°C` → `Boil`
- The selected target temperature is shown in the action button.
- `Stop` is shown for active `Heating`, `Boiling`, `Cooling down`, and `Keeping warm` states.
- `Lifted...` is shown while the kettle is off its base.
- Keep Warm configuration is shared between Heat and Boil.
- Keep Warm temperature is limited to `40-90°C` and cannot exceed the selected target temperature.
- Keep Warm time is displayed as the configured duration until the kettle actually enters `Keeping warm`.
- During `Keeping warm`, the card displays the remaining time.
- Keep Warm is automatically disabled after the kettle finishes its Keep Warm cycle, including `Cooling down` → `Standby`.
- Manual `Stop` disables Keep Warm.
- When Keep Warm is active and the current water temperature is already above the selected Heat target, the action button changes to `Keep`.
- The `Keep` button displays the Keep Warm temperature from the integration's Keep Warm temperature entity.
- The action button and icon use red accents for Heat/Boil and blue accents for Cooling down/Keeping warm.
- Settings include:
  - Target temperature
  - Keep warm
  - Keep warm temperature
  - Keep warm time
- Legacy `*_entity` card options are ignored.
- Swipe left/right between the Main and Settings screens.
- No external JavaScript dependencies.

## Requirements

This card is designed for the [xiaomi-smart-kettle-ha](https://github.com/gfrantsau/xiaomi-smart-kettle-ha) integration and its Xiaomi Smart Kettle 2 Pro entities.

The integration must provide the kettle status, water temperature, target temperature, Keep Warm controls, and Boil/Heat/Stop buttons used by the card.

## Installation with HACS

The repository is structured as a HACS Dashboard plugin.

1. Add the repository to HACS as a custom repository until it is available in the default HACS store.
2. Select category `Dashboard`.
3. Install `Xiaomi Smart Kettle 2 Pro Card`.
4. Add the card to your dashboard.

The repository is named `xiaomi-kettle-card`, so the frontend file is `xiaomi-kettle-card.js`.

## Manual installation

Copy `xiaomi-kettle-card.js` to `<config>/www/` or another directory served by Home Assistant and add it as a JavaScript module resource.

Example resource:

```yaml
url: /local/xiaomi-kettle-card.js
type: module
```

If the file is installed by HACS, use the resource path provided by HACS. If Home Assistant does not add the resource automatically, add it manually under Settings → Dashboards → Resources.

## Configuration

Only four user-facing options are supported:

```yaml
type: custom:xiaomi-kettle-card
entity: water_heater.kitchen_xiaomi_smart_kettle_2_pro
name: Kitchen
image: /local/xiaomi-kettle.png
border: true
```

`entity` is optional and is useful when more than one compatible kettle is present. The card discovers all related entities automatically from the selected kettle.

`name`, `image`, and `border` are optional.

The following legacy entity options are intentionally ignored:

- `status_entity`
- `temperature_entity`
- `lifted_entity`
- `boil_entity`
- `heat_entity`
- `stop_entity`
- `target_entity`
- `keep_warm_entity`
- `keep_warm_switch_entity`
- `keep_warm_time_entity`
- `warming_time_entity`

## Entity behavior

Target temperature is limited to `40-99°C`.

- `40-98°C` starts `button.*_heat`.
- `99°C` starts `button.*_boil`.

If the target is already `99°C`, pressing `Boil` does not resend the target temperature; it directly presses the Boil button.

When Boil is started from the physical kettle button, the integration may report only generic `Heating`. The card detects the transition when the current water temperature crosses the selected target from below and, when the target is below `99°C`, synchronizes the target temperature to `99°C`.

Keep Warm temperature is limited to `40-90°C` and cannot exceed the current Target temperature.

Keep Warm duration is shown as the configured value while the kettle is in `Standby`, `Heating`, `Boiling`, or `Cooling down`.

When the kettle enters `Keeping warm`, the card displays the remaining time based on the configured Keep Warm duration and the integration's `warming_time` value.

When Keep Warm finishes and the kettle returns to `Standby`, the Keep Warm switch is disabled in Home Assistant and the configured duration is shown again. The same cleanup is performed after `Cooling down` → `Standby`.

When Keep Warm is enabled, the target is a Heat target (`40-98°C`), the kettle is not running, and the current water temperature is already above the target, the main action changes to `Keep`. Activating `Keep` starts the kettle through the Heat button without changing the selected heating target.

The temperature displayed next to `Keep` is read from `water_heater.kitchen_xiaomi_smart_kettle_2_pro_keep_warm_temperature` (or its automatically detected equivalent).

## Settings entities

The following non-Home-Assistant settings are not exposed by the card and are not auto-detected:

- `switch.*_boiling_reminder`
- `switch.*_do_not_disturb`
- `switch.*_keep_warm_reminder`
- `switch.*_remember_temperature_after_lifting`

## Development

No build step is required.

```bash
node --check xiaomi-kettle-card.js
```

Please test state transitions in Home Assistant when changing kettle behavior, service calls, or entity discovery.

## Release process

Releases are created automatically from `main` when the version in `package.json` changes to a version that does not already have a GitHub Release.

GitHub Actions runs JavaScript syntax checks and the test suite, then creates the matching Git tag and GitHub Release and attaches `xiaomi-kettle-card.js`. The contents of the single `RELEASE_NOTES.md` file are used as the release description.

For each new release, update `RELEASE_NOTES.md` with that version's notes and update the version in `package.json`. The cumulative release history remains in [`CHANGELOG.md`](CHANGELOG.md).

Current release notes: [`RELEASE_NOTES.md`](RELEASE_NOTES.md).

## License

MIT. See [`LICENSE`](LICENSE).
