---
title: paca bundle commands
nav: paca bundle
description: Export and import agents and automations. Every paca bundle command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Export and import agents and automations. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca bundle apply <file>` | Import a bundle into the project | `--environment-id` `--handle` `--role-id` |
| `paca bundle export` | Export agents and automations as a configuration bundle | `--agent-id` `--automation-id` |
| `paca bundle preview <file>` | Show what importing a bundle would do | `--environment-id` `--handle` `--role-id` |
