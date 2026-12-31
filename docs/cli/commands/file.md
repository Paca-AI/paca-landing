---
title: paca file commands
nav: paca file
description: Project files. Every paca file command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Project files. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca file download <file>` | Save a file (--output, else its name) |  |
| `paca file edit <node>` | Rename or move (--move with --parent) | `--move` `--name` `--parent` |
| `paca file list` | List project files | `--all` `--limit` `--offset` `--order` `--parent` `--search` `--sort` `--type` |
| `paca file mkdir` | Create a folder | `--name` `--parent` |
| `paca file opened <node>` | Record that you opened a file |  |
| `paca file path <node>` | A file and its parents |  |
| `paca file purge <node>` | Delete for good |  |
| `paca file recent` | Recently opened files |  |
| `paca file relations <node>` | Where a file is used |  |
| `paca file restore <node>` | Restore from the trash |  |
| `paca file star <node>` | Star or unstar | `--starred` |
| `paca file starred` | Starred files | `--all` `--limit` `--offset` |
| `paca file trash <node>` | Move a file to the trash (--force for a task's folder that still has files) | `--force` |
| `paca file trashed` | Files in the trash | `--all` `--limit` `--offset` |
| `paca file upload <file>...` | Upload files to the project | `--parent` |
| `paca file url <node>` | A download link | `--download` |
| `paca file view <node>` | Show a file or folder |  |
