---
title: paca doc commands
nav: paca doc
description: Documents. Every paca doc command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Documents. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca doc activity <doc>` | Comments and history of a document | `--all` `--cursor` `--limit` |
| `paca doc batch` | Read several documents | `--id` |
| `paca doc changes` | What changed since a cursor | `--since` |
| `paca doc comment add <doc>` | Comment on a document | `--body` |
| `paca doc comment delete <doc> <comment>` | Delete a comment |  |
| `paca doc comment edit <doc> <comment>` | Change a comment | `--body` |
| `paca doc create` | Create a document | `--content` `--folder` `--note` `--task` `--title` |
| `paca doc delete <doc>` | Delete a document |  |
| `paca doc edit <doc>` | Replace text in a document, keeping the rest as it is | `--new` `--note` `--old` `--replace-all` `--task` |
| `paca doc export <doc>` | The document as a Markdown file |  |
| `paca doc folder create` | Create a folder | `--name` `--parent` |
| `paca doc folder delete <folder>` | Delete a folder |  |
| `paca doc folder edit <folder>` | Rename or move a folder | `--name` `--parent` `--position` |
| `paca doc folder list` | List the folders at the top, or inside another | `--all` `--cursor` `--limit` `--name` `--parent` |
| `paca doc folder path <folder>` | A folder and its parents |  |
| `paca doc grep <pattern>` | Find lines in the project's documents (needs Node.js) | `--context` `--ignore-case` `--limit` `--path` `--regex` |
| `paca doc history list <doc>` | Versions of a document | `--all` `--cursor` `--limit` |
| `paca doc history view <doc> <snapshot>` | Show a version |  |
| `paca doc image delete <doc> <file>` | Delete a document's file |  |
| `paca doc image upload <doc> <file>` | Upload a file that belongs to a document |  |
| `paca doc image url <doc> <file>` | A link to a document's file |  |
| `paca doc list` | List documents | `--all` `--cursor` `--folder` `--limit` `--search` |
| `paca doc pull` | Mirror the project's documents to Markdown files (needs Node.js) | `--dir` `--force` `--images` |
| `paca doc push <file>` | Write a repository file to a document (needs Node.js) | `--dry-run` `--force` `--lock` `--note` `--path` `--prune-images` `--task` |
| `paca doc read <doc>` | Print a document as Markdown |  |
| `paca doc search` | Search documents | `--limit` |
| `paca doc set <doc>` | Rename, move or lock a document | `--client` `--folder` `--lock` `--note` `--position` `--task` `--title` |
| `paca doc view <doc>` | Show a document's details |  |
| `paca doc write <path>` | Create or replace the document at a path from Markdown | `--file` `--if-match` `--note` `--task` |
