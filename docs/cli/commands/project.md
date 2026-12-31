---
title: paca project commands
nav: paca project
description: Projects. Every paca project command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Projects. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca project activity [project]` | What happened in a project | `--actor` `--after` `--all` `--before` `--cursor` `--limit` `--search` `--type` |
| `paca project avatar remove [project]` | Remove a project's picture |  |
| `paca project avatar set <file>` | Set the project's picture |  |
| `paca project create` | Create a project | `--description` `--group` `--name` `--prefix` `--settings` |
| `paca project delete [project]` | Delete a project |  |
| `paca project edit [project]` | Change a project | `--description` `--name` `--prefix` `--settings` |
| `paca project group create` | Create a project group | `--name` |
| `paca project group delete <group>` | Delete a project group; its projects stay |  |
| `paca project group list` | List project groups |  |
| `paca project group member list <group>` | Who is in a project group | `--all` `--cursor` `--limit` `--search` |
| `paca project group member set <group> <who>` | Give somebody roles in every project of a group ("--role none" takes them out) | `--role` |
| `paca project group rename <group>` | Rename a project group | `--name` |
| `paca project jev set [project]` | Configure the project's Jev model | `--api-key` `--base-url` `--model` |
| `paca project jev test [project]` | Test the project's Jev model |  |
| `paca project list` | List projects | `--all` `--limit` `--page` |
| `paca project move [project]` | Move a project to a group ("none" takes it out) | `--group` |
| `paca project shortlist` | The projects you starred or opened lately |  |
| `paca project star [project]` | Star or unstar a project | `--starred` |
| `paca project stats` | Task counts across projects |  |
| `paca project trend` | Created and completed tasks over time | `--days` |
| `paca project view [project]` | Show a project |  |
