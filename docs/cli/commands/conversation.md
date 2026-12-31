---
title: paca conversation commands
nav: paca conversation
description: Agent conversations. Every paca conversation command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Agent conversations. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca conversation delete <conversation>` | Delete a conversation |  |
| `paca conversation events <conversation>` | Messages and tool calls | `--after` `--before` `--limit` |
| `paca conversation keep-alive <conversation>` | Keep its sandbox running |  |
| `paca conversation list` | List conversations | `--agent` `--all` `--cursor` `--limit` `--search` `--status` `--trigger` |
| `paca conversation pause <conversation>` | Interrupt the current turn |  |
| `paca conversation rename <conversation>` | Rename a conversation | `--title` |
| `paca conversation retry <conversation>` | Run a failed conversation again |  |
| `paca conversation send <conversation>` | Reply in a conversation | `--context` `--message` `--on-busy` |
| `paca conversation stop <conversation>` | Stop a conversation |  |
| `paca conversation view <conversation>` | Show a conversation |  |
