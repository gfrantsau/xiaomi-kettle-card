# GitHub repository setup

Recommended repository name:

`lovelace-xiaomi-kettle-card`

Suggested description:

`Lovelace card for the Xiaomi Smart Kettle 2 Pro Home Assistant integration.`

Suggested topics:

`home-assistant`, `home-assistant-custom-card`, `lovelace`, `hacs`, `xiaomi`, `xiaomi-smart-kettle`, `smart-kettle`, `kettle`, `dashboard`

Before asking for HACS default inclusion, make sure the repository is public, has issues enabled, has a description and topics, has a valid `README.md`, `hacs.json`, and an OSI-approved license, and has at least one published GitHub release. HACS also requires its validation checks to pass for default inclusion.

## First push

```bash
git init
git branch -M main
git add .
git commit -m "Initial release v1.0.0"
git remote add origin https://github.com/<OWNER>/lovelace-xiaomi-kettle-card.git
git push -u origin main
git tag -a v1.0.0 -m "Release v1.0.0"
git push origin v1.0.0
```

Then create a GitHub Release for `v1.0.0` using [`docs/release-v1.0.0.md`](docs/release-v1.0.0.md).

For the first HACS installation, add the repository as a custom `Dashboard` repository until it is accepted into the default HACS store.
