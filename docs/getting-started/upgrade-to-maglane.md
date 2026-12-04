---
description: Upgrade an existing Magpie installation after the rename to Maglane.
---

# Upgrade to Maglane

Magpie is now Maglane. Existing GitHub links redirect to the
[maglane-io organization](https://github.com/maglane-io).

Use the update command from the parent of your existing installation directory.
The [updating guide](updating.md) covers backups and verification.

| Platform | Update an existing installation | Install a new instance |
| --- | --- | --- |
| macOS and Linux | `curl -fsSL https://maglane.io/update.sh \| bash` | `curl -fsSL https://maglane.io/install.sh \| bash` |
| Windows PowerShell | `irm https://maglane.io/update.ps1 \| iex` | `irm https://maglane.io/install.ps1 \| iex` |

## What to check

- **Deployment.** Use the `maglane/backend` and `maglane/frontend` images. Update
  your scripts and reverse proxies if they refer to container names. The new
  names are `maglane_backend`, `maglane_frontend`, `maglane_db`, `maglane_redis`,
  and `maglane_searxng`. Compose service names stay the same.
- **Environment.** Use `MAGLANE_*` for new settings. Runtime, installer, updater,
  and deploy settings still accept the old `MAGPIE_*` names. See
  [Environment variables](../reference/environment-variables.md#renamed-variables).
- **Existing data.** Keep your `magpie/` folder, database, and `magpie_*` volumes.
  When absent from `.env`, the updaters set `DB_NAME=magpie` and
  `DB_USERNAME=magpie_user`. For Sentinel setups that relied on the old default,
  the updaters pin `REDIS_MASTER_NAME=magpie-master`. The updaters leave a
  setting that is present but empty, such as `DB_NAME=`, unchanged, and it then
  resolves to the new default. Set the old value explicitly before you update.
- **Redis.** Upgrade all backend instances together. Stop every old instance
  before starting any new ones. The new backend migrates `magpie:` keys to
  `maglane:` once at startup and uses the new prefix for channels. Proxy
  queue keys `proxy:` and `proxy_queue*` stay the same.
- **Monitoring.** Update dashboards and alert rules to use `maglane_*`
  Prometheus metrics. The old `magpie_*` metric names have no aliases.
- **Webhooks.** Read `X-Maglane-Delivery-ID` and `X-Maglane-Signature`. The
  deprecated `X-Magpie-Delivery-ID` and `X-Magpie-Signature` are still sent with
  the same values. See [webhook headers](../api/rest-alerts.md#generic-webhook-headers).
- **Browser sessions.** The frontend migrates browser storage from `magpie-*`
  to `maglane-*` on first load, so existing sessions stay signed in.
