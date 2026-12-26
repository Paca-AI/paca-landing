---
title: paca initiative commands
nav: paca initiative
description: Initiatives. Every paca initiative command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Initiatives. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca initiative create` | Create an initiative | `--description` `--importance` `--metric` `--owner` `--start-date` `--status` `--target-date` `--title` |
| `paca initiative delete <initiative>` | Delete an initiative |  |
| `paca initiative edit <initiative>` | Change an initiative | `--description` `--importance` `--metric` `--owner` `--start-date` `--status` `--target-date` `--title` |
| `paca initiative list` | List initiatives | `--all` `--cursor` `--limit` `--owner` `--status` |
| `paca initiative project add <initiative> <project>` | Add a project |  |
| `paca initiative project remove <initiative> <project>` | Remove a project |  |
| `paca initiative task add <initiative> <project> <task>` | Add a task |  |
| `paca initiative task remove <initiative> <id>` | Remove a task |  |
| `paca initiative tasks <initiative>` | Tasks of an initiative | `--all` `--cursor` `--limit` |
| `paca initiative view <initiative>` | Show an initiative |  |
