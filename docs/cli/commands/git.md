---
title: paca git commands
nav: paca git
description: Git. Every paca git command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Git. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca git access begin` | Ask for access to an owner | `--host` `--identity` `--owner` `--provider` `--return-url` |
| `paca git access complete` | Finish asking | `--params` `--state` |
| `paca git connection complete` | Finish connecting | `--params` `--state` |
| `paca git connection delete <identity>` | Remove a connection |  |
| `paca git connection list` | Connections of the project |  |
| `paca git connection repos <identity>` | Repositories a connection can see | `--all` `--cursor` `--search` |
| `paca git connection setup` | Start connecting a provider | `--host` `--params` `--provider` `--return-url` |
| `paca git provider list` | Git providers you can link |  |
| `paca git runs` | Agent runs started by Git events | `--limit` |
| `paca git settings set` | Change them | `--min-actor-permission` `--paused` `--responder` |
| `paca git settings view` | Git automation settings |  |
