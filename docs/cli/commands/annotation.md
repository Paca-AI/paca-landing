---
title: paca annotation commands
nav: paca annotation
description: Page annotations. Every paca annotation command in the Paca CLI, with its arguments and flags.
updated: 2026-12-25
---

Page annotations. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca annotation comment <environment> <port> <annotation>` | Comment on an annotation | `--body` |
| `paca annotation create-task <environment> <port> <annotation>` | Turn it into a task | `--assignee` `--status` `--type` |
| `paca annotation list` | Annotations of the project | `--all` `--cursor` `--environment` `--limit` `--port-forward` `--search` `--status` |
| `paca annotation port create <environment> <port>` | Annotate a page | `--body` `--box` `--page-path` `--screenshot` `--selector` `--snapshot` |
| `paca annotation port list <environment> <port>` | Annotations of a preview | `--page-path` |
| `paca annotation port view <environment> <port> <annotation>` | Show an annotation |  |
| `paca annotation reopen <environment> <port> <annotation>` | Reopen it |  |
| `paca annotation resolve <environment> <port> <annotation>` | Resolve it |  |
| `paca annotation screenshot url <environment> <port> <annotation>` | Link to the screenshot |  |
| `paca annotation view <annotation>` | Show an annotation |  |
