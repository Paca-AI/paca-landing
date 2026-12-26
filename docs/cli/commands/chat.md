---
title: paca chat commands
nav: paca chat
description: Chat with project agents. Every paca chat command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Chat with project agents. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca chat list <agent>` | Your chats with an agent |  |
| `paca chat resolve-agent` | Which agent would answer a message | `--message` |
| `paca chat send <agent> <session>` | Send a message in a chat | `--context` `--message` `--on-busy` |
| `paca chat start <agent>` | Start a chat with an agent | `--context` `--environment` `--folder` `--message` `--on-busy` |
