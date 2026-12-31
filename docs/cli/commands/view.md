---
title: paca view commands
nav: paca view
description: Views. Every paca view command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Views. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca view bulk-move <view>` | Move several tasks | `--items` |
| `paca view config reset <view>` | Drop your own settings of a view |  |
| `paca view config set <view>` | Save your own settings of a view | `--config` |
| `paca view create` | Create a view | `--config` `--context` `--name` `--position` `--sprint` `--type` |
| `paca view delete <view>` | Delete a view |  |
| `paca view edit <view>` | Change a view | `--config` `--name` `--position` `--type` |
| `paca view list` | List views | `--context` `--sprint` |
| `paca view move <view> <task>` | Move a task | `--group-key` `--position` |
| `paca view positions <view>` | Manual task order of a view |  |
| `paca view reorder` | Set the order of views | `--context` `--sprint` `--view` |
| `paca view view <view>` | Show a view |  |
