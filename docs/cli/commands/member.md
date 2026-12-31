---
title: paca member commands
nav: paca member
description: Project members. Every paca member command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Project members. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca member add` | Add a user, agent or service account | `--agent` `--description` `--role` `--service-account` `--user` |
| `paca member check` | Check whether you may do something | `--checks` |
| `paca member decline <user>` | Decline a request to be let in |  |
| `paca member edit <member>` | Change a member's description | `--description` |
| `paca member list` | List project members | `--all` `--cursor` `--limit` `--role` `--search` `--type` |
| `paca member permissions` | Your permissions in the project |  |
| `paca member remove <member>` | Remove a member |  |
| `paca member request` | Ask to be let into a project, by its id | `--message` |
| `paca member requests` | Who asks to be let in; accept with "member add" |  |
| `paca member roles <member>` | Roles of a member |  |
| `paca member set-roles <member>` | Replace the roles of a member | `--role` |
