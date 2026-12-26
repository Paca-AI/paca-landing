---
title: paca project commands
nav: paca project
description: Projects. Every paca project command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Projects. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca project activity [project]` | What happened in a project | `--actor` `--after` `--all` `--before` `--cursor` `--limit` `--search` `--type` |
| `paca project avatar remove [project]` | Remove a project's picture |  |
| `paca project avatar set <file>` | Set the project's picture |  |
| `paca project create` | Create a project | `--description` `--name` `--prefix` `--settings` |
| `paca project delete [project]` | Delete a project |  |
| `paca project edit [project]` | Change a project | `--description` `--name` `--prefix` `--settings` |
| `paca project jev set [project]` | Configure the project's Jev model | `--api-key` `--base-url` `--model` |
| `paca project jev test [project]` | Test the project's Jev model |  |
| `paca project list` | List projects | `--all` `--limit` `--page` |
| `paca project stats` | Task counts across projects |  |
| `paca project trend` | Created and completed tasks over time | `--days` |
| `paca project view [project]` | Show a project |  |
