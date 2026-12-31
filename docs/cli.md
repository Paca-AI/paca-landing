---
title: Paca CLI, install and sign in
nav: Install and sign in
description: paca is a gh-like command line for Paca. Install it on Linux, macOS or Windows, sign in with OAuth or an API key, and manage work from a terminal.
updated: 2026-12-25
---

`paca` is the command line for Paca: one binary that works with projects, tasks, sprints, documents and agents from a terminal or a script, much as `gh` does for GitHub. It also runs the MCP server without an API key and connects coding CLIs on your computer to Paca.

## Install

On Linux or macOS:

```bash
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install-cli.sh | bash
```

It installs `paca` into `~/.local/bin`. Set `PACA_CLI_INSTALL_DIR` for another directory or `PACA_CLI_VERSION` for a specific release. On Windows, download the `.zip` of the [latest release](https://github.com/Paca-AI/paca/releases/latest).

Most commands need nothing else. `paca mcp`, `paca doc pull|push|edit|grep` and the built-in coding CLIs also need Node.js 22 or later.

## Sign in

```bash
paca auth login --server https://paca.example.com
```

Your browser opens and you approve the sign-in (OAuth). On a machine without a browser, open the printed URL elsewhere and paste back the address of the page that fails to load.

A server without OAuth, such as one on plain http, takes an API key from **Account → API keys**:

```bash
paca auth login --server http://10.0.0.5 --with-api-key < key.txt
```

Sign-ins are stored in your user config directory with owner-only permissions, never in a repository. `paca auth status` shows who you are and `paca auth logout` signs you out.

## Pick a project

```bash
paca project list
paca config set project PACA      # or pass -p PACA, or set PACA_PROJECT_ID
```

## Everyday commands

```bash
paca task list --status "In Progress"
paca task create --title "Fix the login redirect" --type Bug
paca task view PACA-12
paca task edit PACA-12 --status Done --assignee @sam
paca doc read Guides/Deploying
paca search "login redirect"
```

Where a command names something, type its name: a task number or `PACA-12`, a document path, or a status, sprint, member, role or agent. An id always works.

## Questions

### Does the CLI do everything the web app does?

It covers projects, tasks, documents, files, automations, agents, Git and administration. Account security (API keys, two-step verification, passkeys, sessions, connected apps and passwords) is changed in the web app only, and `paca account open` takes you there.

### Is this the same as the MCP server?

No. The CLI is for people and scripts. `paca mcp` runs the [MCP server](/docs/mcp-server/) using the CLI's sign-in, so an MCP client needs no API key.

Next: the [command reference](/docs/cli/commands/) and [scripting](/docs/cli/scripting/).
