---
title: paca repo commands
nav: paca repo
description: Linked repositories. Every paca repo command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Linked repositories. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca repo assign <repo> <kind> <number>` | Set assignees | `--login` |
| `paca repo clone <repo> [directory]` | Clone a linked repository |  |
| `paca repo comment <repo> <kind> <number>` | Comment | `--body` |
| `paca repo comments <repo> <kind> <number>` | Comments (kind: issue or change_request) | `--all` `--cursor` |
| `paca repo credential read <repo>` | A short-lived read credential |  |
| `paca repo credential write <repo>` | A short-lived push credential |  |
| `paca repo edit <repo>` | Change its description | `--description` |
| `paca repo file <repo>` | Read a file of the repository | `--path` `--ref` |
| `paca repo label <repo> <kind> <number>` | Add labels | `--label` |
| `paca repo link` | Link a repository | `--description` `--host` `--identity` `--path` `--provider` |
| `paca repo list` | Linked repositories |  |
| `paca repo reconnect <repo>` | Use another connection | `--identity` |
| `paca repo search <repo>` | Search the code |  |
| `paca repo unlink <repo>` | Unlink a repository |  |
| `paca repo webhook <repo>` | Register its webhook |  |
