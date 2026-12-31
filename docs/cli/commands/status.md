---
title: paca status commands
nav: paca status
description: Task statuses. Every paca status command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Task statuses. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca status create` | Create a status | `--category` `--color` `--name` `--position` |
| `paca status delete <status>` | Delete a status |  |
| `paca status edit <status>` | Change a status | `--category` `--color` `--name` `--position` |
| `paca status list` | List task statuses |  |
| `paca status reorder` | Set the order of statuses | `--status` |
| `paca status set-default <status>` | Make a status the default |  |
