---
title: paca task commands
nav: paca task
description: Tasks. Every paca task command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Tasks. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca task activity <task>` | Comments and history of a task | `--all` `--cursor` `--limit` |
| `paca task attach <task> <file>...` | Attach files to a task |  |
| `paca task attachment delete <task> <attachment>` | Delete an attachment |  |
| `paca task attachment download <task> <attachment>` | Save a task attachment to a file (--output, else its name) |  |
| `paca task attachment folders <task>` | The folders of a task's attachments |  |
| `paca task attachment list <task>` | Files attached to a task, or in one of its folders | `--all` `--cursor` `--folder` `--limit` |
| `paca task attachment mkdir <task>` | Create a folder for a task's attachments | `--name` `--parent` |
| `paca task attachment read <task> <attachment>` | Print an attachment |  |
| `paca task attachment url <task> <attachment>` | A download link |  |
| `paca task attachment view <task> <attachment>` | Show an attachment |  |
| `paca task board` | Tasks as a view groups them | `--assignee` `--assignees` `--column-by` `--column-keys` `--due-after` `--due-before` `--epic` `--exclude-subtasks` `--importance` `--limit` `--parent` `--reporters` `--search` `--sort` `--sprint` `--sprints` `--start-after` `--start-before` `--status` `--swimlane-by` `--tags` `--type` `--view` |
| `paca task bulk-delete` | Delete several tasks | `--task` |
| `paca task bulk-edit` | Change several tasks | `--add-assignee` `--assignee` `--custom-fields` `--due-date` `--importance` `--parent` `--sprint` `--start-date` `--status` `--story-points` `--task` `--type` |
| `paca task columns` | List the columns a board has by assignee, reporter, tags or a custom field | `--assignee` `--assignees` `--column-by` `--due-after` `--due-before` `--epic` `--exclude-subtasks` `--importance` `--parent` `--reporters` `--search` `--sprint` `--sprints` `--start-after` `--start-before` `--status` `--tags` `--type` |
| `paca task comment add <task>` | Comment on a task | `--body` |
| `paca task comment delete <task> <comment>` | Delete a comment |  |
| `paca task comment edit <task> <comment>` | Change a comment | `--body` |
| `paca task count` | Count tasks | `--assignee` `--assignees` `--due-after` `--due-before` `--epic` `--exclude-subtasks` `--importance` `--parent` `--reporters` `--search` `--sprint` `--sprints` `--start-after` `--start-before` `--status` `--tags` `--type` |
| `paca task create` | Create a task | `--assignee` `--assignment-mode` `--custom-fields` `--description` `--due-date` `--importance` `--parent` `--reporter` `--sprint` `--start-date` `--status` `--story-points` `--tags` `--title` `--type` |
| `paca task delete <task>` | Delete a task |  |
| `paca task edit <task>` | Change a task ("none" clears a field) | `--assignee` `--assignment-mode` `--custom-fields` `--description` `--due-date` `--importance` `--parent` `--reporter` `--sprint` `--start-date` `--status` `--story-points` `--tags` `--title` `--type` |
| `paca task git create-branch <task>` | Create a branch for a task | `--branch` `--from` `--repository` |
| `paca task git link-branch <task>` | Link a branch | `--branch` `--repository` |
| `paca task git link-pr <task>` | Link a pull request | `--number` `--repository` |
| `paca task git unlink-branch <task>` | Unlink a branch | `--branch` `--repository` |
| `paca task git unlink-pr <task> <number>` | Unlink a pull request | `--repository` |
| `paca task git view <task>` | Pull requests and branches of a task |  |
| `paca task initiatives <task>` | Initiatives a task belongs to |  |
| `paca task key <key>` | Show a task by its key, in any project |  |
| `paca task link add <task>` | Link a task to another | `--to` `--type` |
| `paca task link all` | Every link of one type between the project's tasks | `--all` `--cursor` `--limit` `--type` |
| `paca task link list <task>` | Links of a task | `--all` `--cursor` `--limit` |
| `paca task link remove <task> <link>` | Remove a link |  |
| `paca task list` | List tasks | `--all` `--assignee` `--assignees` `--cursor` `--due-after` `--due-before` `--epic` `--exclude-subtasks` `--importance` `--limit` `--parent` `--reporters` `--search` `--sort` `--sprint` `--sprints` `--start-after` `--start-before` `--status` `--tags` `--type` |
| `paca task mine` | Tasks assigned to you, in every project | `--all` `--cursor` `--limit` |
| `paca task number <number>` | Show a task by its number |  |
| `paca task tags` | List the tags in use |  |
| `paca task view <task>` | Show a task (id, number or KEY-12) |  |
| `paca task waiting` | Tasks waiting on you | `--limit` |
| `paca task write-with-ai <task>` | Ask an agent to write the description | `--agent` |
