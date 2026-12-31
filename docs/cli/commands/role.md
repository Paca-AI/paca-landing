---
title: paca role commands
nav: paca role
description: Roles. Every paca role command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Roles. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca role actions` | Actions a project role can grant |  |
| `paca role attributes` | Attributes a condition can use |  |
| `paca role create` | Create a role | `--description` `--name` `--policy` |
| `paca role delete <role>` | Delete a role |  |
| `paca role edit <role>` | Change a role | `--description` `--name` `--policy` |
| `paca role list` | List project roles | `--all` `--cursor` `--limit` |
| `paca role simulate` | What a policy would allow | `--action` `--attributes` `--policy` `--principal` `--resource` |
| `paca role validate` | Check a policy | `--policy` |
| `paca role view <role>` | Show a role |  |
