---
title: paca environment commands
nav: paca environment
description: Sandbox environments. Every paca environment command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Sandbox environments. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca environment browse <environment>` | List a directory | `--path` |
| `paca environment cli-login verify <environment>` | Check a coding CLI's login | `--provider` |
| `paca environment config` | Preview domain and SSH host |  |
| `paca environment create` | Create an environment | `--cpu` `--disk-gb` `--docker` `--image` `--memory` `--name` |
| `paca environment delete <environment>` | Delete an environment |  |
| `paca environment edit <environment>` | Change an environment | `--idle-timeout-minutes` `--name` |
| `paca environment folder add <environment>` | Add a folder | `--path` |
| `paca environment folder list <environment>` | Working folders | `--all` `--cursor` `--limit` |
| `paca environment folder remove <environment> <folder>` | Remove a folder |  |
| `paca environment keep-alive <environment>` | Keep it running |  |
| `paca environment list` | List environments | `--all` `--cursor` `--limit` |
| `paca environment port add <environment>` | Forward a port | `--label` `--port` |
| `paca environment port list <environment>` | Forwarded ports | `--all` `--cursor` `--limit` |
| `paca environment port remove <environment> <port>` | Stop forwarding |  |
| `paca environment port resolve` | What a preview address points to | `--host-port` |
| `paca environment port view <environment> <port>` | Show a port forward |  |
| `paca environment restart <environment>` | Restart it |  |
| `paca environment ssh-key add <environment>` | Add a public key | `--key` `--label` |
| `paca environment ssh-key list <environment>` | SSH keys | `--all` `--cursor` `--limit` |
| `paca environment ssh-key remove <environment> <sshkey>` | Remove a key |  |
| `paca environment start <environment>` | Start it |  |
| `paca environment stop <environment>` | Stop it |  |
| `paca environment view <environment>` | Show an environment |  |
