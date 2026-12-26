---
title: paca pr commands
nav: paca pr
description: Pull and merge requests. Every paca pr command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Pull and merge requests. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca pr approve <repo> <number>` | Approve |  |
| `paca pr check-logs <repo> <check>` | Log of a check |  |
| `paca pr checks <repo>` | Checks of a ref | `--change-request` `--ref` |
| `paca pr diff <repo> <number>` | The diff | `--path` |
| `paca pr edit <repo> <number>` | Change a pull request | `--body` `--draft` `--state` `--title` |
| `paca pr files <repo> <number>` | Changed files | `--all` `--cursor` |
| `paca pr merge <repo> <number>` | Merge | `--head-sha` `--method` |
| `paca pr open <repo>` | Open a pull request | `--base` `--body` `--draft` `--head` `--label` `--reviewer` `--title` |
| `paca pr reply <repo> <number> <thread>` | Reply to a thread | `--body` |
| `paca pr request-review <repo> <number>` | Ask for reviews | `--login` |
| `paca pr rerun <repo>` | Run checks again | `--check` `--ref` |
| `paca pr resolve <repo> <number> <thread>` | Resolve or reopen a thread | `--resolved` |
| `paca pr review <repo> <number>` | Submit a review | `--comments` `--head-sha` `--summary` `--verdict` |
| `paca pr reviews <repo> <number>` | Reviews | `--all` `--cursor` |
| `paca pr threads <repo> <number>` | Review threads | `--all` `--cursor` |
| `paca pr view <repo> <number>` | Show a pull request |  |
