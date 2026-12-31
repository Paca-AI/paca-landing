---
title: paca workspace-file commands
nav: paca workspace-file
description: Workspace files. Every paca workspace-file command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Workspace files. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca workspace-file download <file>` | Save a file (--output, else its name) |  |
| `paca workspace-file edit <node>` | Rename or move | `--move` `--name` `--parent` |
| `paca workspace-file list` | List workspace files | `--all` `--limit` `--offset` `--order` `--parent` `--search` `--sort` `--type` |
| `paca workspace-file mkdir` | Create a folder | `--name` `--parent` |
| `paca workspace-file opened <node>` | Record that you opened a file |  |
| `paca workspace-file path <node>` | A file and its parents |  |
| `paca workspace-file purge <node>` | Delete for good |  |
| `paca workspace-file recent` | Recently opened files |  |
| `paca workspace-file relations <node>` | Where a file is used |  |
| `paca workspace-file restore <node>` | Restore from the trash |  |
| `paca workspace-file roots` | The file areas you can see |  |
| `paca workspace-file star <node>` | Star or unstar | `--starred` |
| `paca workspace-file starred` | Starred files | `--all` `--limit` `--offset` |
| `paca workspace-file trash <node>` | Move to the trash |  |
| `paca workspace-file trashed` | Files in the trash | `--all` `--limit` `--offset` |
| `paca workspace-file upload <file>...` | Upload files to the workspace | `--parent` |
| `paca workspace-file url <node>` | A download link | `--download` |
| `paca workspace-file view <node>` | Show a file or folder |  |
