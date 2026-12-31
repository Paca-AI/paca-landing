---
title: Script Paca with the CLI
nav: Scripting and CI
description: Use paca in scripts and CI with JSON output, environment variables, exit codes, unattended confirmation and direct calls to any API endpoint.
updated: 2026-12-25
---

For scripts and CI, set the server and an API key in the environment, ask for JSON and check the exit code.

## Sign in without a browser

```bash
export PACA_API_URL=https://paca.example.com
export PACA_API_KEY=paca_your_key
export PACA_PROJECT_ID=PACA
```

Use a key of a [service account](/docs/api/) for automation, so it has its own role and does not depend on one person.

## JSON output

`--json` prints the data the API returned. With `--all`, a paged list is read to the end.

```bash
paca task list --status Todo --all --json | jq -r '.items[].title'
```

`-o <file>` writes the result to a file instead.

## Exit codes

| Code | Meaning |
|---|---|
| `0` | Success |
| `1` | Error |
| `2` | Conflict, such as a document that changed since you read it |
| `3` | Server unreachable |
| `4` | Not signed in |

## Skip confirmations

Commands that delete ask first. Pass `--yes` when nobody is there to answer.

## Reach any field or endpoint

A command that sends a body takes `--field key=value` (or `key:=json`) and `--data @file.json`. `paca api` calls any endpoint directly:

```bash
paca api GET /users/me
```

## Example: file a task when a CI job fails

```bash
paca task create \
  --title "Build failed on $GIT_BRANCH" \
  --type Bug \
  --description "See the job log: $JOB_URL"
```

`GIT_BRANCH` and `JOB_URL` stand for the variables your CI system provides.

## Separate configurations

Set `PACA_CONFIG_DIR` to keep a script's sign-in apart from your own.
