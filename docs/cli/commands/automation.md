---
title: paca automation commands
nav: paca automation
description: Automations. Every paca automation command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Automations. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca automation activate <automation>` | Turn an automation on |  |
| `paca automation create` | Create an automation | `--description` `--name` |
| `paca automation deactivate <automation>` | Turn an automation off |  |
| `paca automation delete <automation>` | Delete an automation |  |
| `paca automation dependencies` | Which automations trigger which |  |
| `paca automation edge add <automation>` | Connect two nodes | `--from` `--handle` `--to` |
| `paca automation edge remove <automation> <edge>` | Disconnect two nodes |  |
| `paca automation edit <automation>` | Rename an automation | `--description` `--name` |
| `paca automation list` | List automations | `--all` `--cursor` `--limit` `--search` `--status` |
| `paca automation node add <automation>` | Add a node | `--config` `--kind` `--type` |
| `paca automation node edit <automation> <node>` | Change a node | `--config` |
| `paca automation node remove <automation> <node>` | Remove a node |  |
| `paca automation node webhook-token <automation> <node>` | New webhook token of a node |  |
| `paca automation node-types` | Node types plugins add |  |
| `paca automation runs <automation>` | Runs of an automation | `--all` `--cursor` `--limit` |
| `paca automation steps <automation> <run>` | Steps of a run |  |
| `paca automation view <automation>` | Show an automation with its graph |  |
