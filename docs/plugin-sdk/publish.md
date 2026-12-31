---
title: Publish a plugin to the marketplace
nav: Publish
description: Release a Paca plugin as tar.gz files and add it to the public catalog, so every instance can install it from the in-app Marketplace.
updated: 2026-12-25
---

The in-app Marketplace lists the plugins in one public file, `catalog/plugins.json` in [Paca-AI/paca-plugins](https://github.com/Paca-AI/paca-plugins). You publish by opening a pull request that adds your plugin to it.

## Release the files

Attach one archive for each part to a release with a fixed version. The example plugin's [release workflow](https://github.com/Paca-AI/paca-plugin-example/blob/master/.github/workflows/build-and-release.yml) builds them all when you push a `v*` tag.

| Catalog field | Contains |
|---|---|
| `backend_tar_gz_url` | The `.wasm` file |
| `frontend_tar_gz_url` | The built `dist/` folder of the screens |
| `migrations_tar_gz_url` | The `migrations/` folder |
| `manifest_tar_gz_url` | `plugin.json` |
| `mcp_tar_gz_url` | The built MCP module, if any |
| `skills_tar_gz_url` | The `skills/` folder, if any |

## Add the catalog entry

```json
{
  "name": "com.acme.time-sheet",
  "display_name": "Time sheet",
  "description": "Weekly time sheets for a project.",
  "version": "0.1.0",
  "repository_url": "https://github.com/acme/paca-plugin-time-sheet",
  "artifacts": {
    "backend_tar_gz_url": "https://github.com/acme/paca-plugin-time-sheet/releases/download/v0.1.0/backend.tar.gz",
    "frontend_tar_gz_url": "https://github.com/acme/paca-plugin-time-sheet/releases/download/v0.1.0/frontend.tar.gz",
    "migrations_tar_gz_url": "https://github.com/acme/paca-plugin-time-sheet/releases/download/v0.1.0/migrations.tar.gz",
    "manifest_tar_gz_url": "https://github.com/acme/paca-plugin-time-sheet/releases/download/v0.1.0/manifest.tar.gz"
  }
}
```

`name`, `version` and `manifest_tar_gz_url` are required. Add the other archives for the parts your plugin has, all at `https://` addresses. Also give `description`, `display_name`, `avatar_url` and `repository_url`, which is what people see before they install. A plugin that reads `ENCRYPTION_KEY` declares it in `allowedConfigKeys`, and administrators are asked to approve it. List it in the entry's `requested_config_keys` too, so they see it beforehand.

## Before you open the pull request

- The plugin id is your own, and every skill starts with `paca-`.
- `minCoreVersion` is the lowest Paca version you tested.
- Project routes use `requireActions`.
- The archive addresses are public and never change.
- The README says what the plugin does and how to set it up.

## Versions

Follow semantic versioning. Never drop or rename a column in a migration that has shipped; add a new file. Operators can point an instance at another catalog with `PLUGINS_MARKETPLACE_CATALOG_URL`.
