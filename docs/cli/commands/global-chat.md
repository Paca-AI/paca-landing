---
title: paca global-chat commands
nav: paca global-chat
description: Chat with global agents. Every paca global-chat command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Chat with global agents. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca global-chat agents` | Global agents you can pick | `--all` `--chattable` `--cursor` `--limit` |
| `paca global-chat conversations` | Your conversations | `--agent` `--all` `--cursor` `--limit` `--search` `--status` `--trigger` |
| `paca global-chat delete <conversation>` | Delete a conversation |  |
| `paca global-chat events <conversation>` | Messages and tool calls | `--after` `--before` `--limit` |
| `paca global-chat keep-alive <conversation>` | Keep its sandbox running |  |
| `paca global-chat list <agent>` | Your chats with a global agent |  |
| `paca global-chat pause <conversation>` | Interrupt the current turn |  |
| `paca global-chat rename <conversation>` | Rename a conversation | `--title` |
| `paca global-chat reply <conversation>` | Reply in a conversation | `--context` `--message` `--on-busy` |
| `paca global-chat resolve-agent` | Which agent would answer a message | `--message` |
| `paca global-chat send <session>` | Send a message | `--context` `--message` `--on-busy` |
| `paca global-chat start <agent>` | Start a chat | `--context` `--environment` `--folder` `--message` `--on-busy` |
| `paca global-chat stop <conversation>` | Stop a conversation |  |
| `paca global-chat view <conversation>` | Show a conversation |  |
