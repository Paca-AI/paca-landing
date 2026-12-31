---
title: Connect GitHub and GitLab to Paca
nav: Git integration
description: Link repositories to a Paca project so branches and pull requests show on tasks and AI agents reply, push, review and fix CI under a bot identity.
updated: 2026-12-25
---

Linking a repository connects your code to your board. Branches and pull requests appear on the tasks they name, and agents can work on pull requests and issues.

## Set it up

1. In **Administration → Plugins**, install the **GitHub** or **GitLab** plugin from the Marketplace.
2. In the project, open **Settings → Git** and add a **connection**: a GitHub App, a bot user or an access token, for the whole workspace or this project only.
3. Under **Repositories**, link the repositories the project owns.

Only events from linked repositories reach the project.

## Tasks and branches

Put the task key, such as `PACA-12`, in a branch name or pull request title and Paca links it to the task. A task shows each pull request with its state and CI result, and you can copy a checkout command.

## What starts an agent

| Trigger | Starts when | Default |
|---|---|---|
| Mention | Someone mentions the bot in a comment or review | On |
| Label | The `paca` or `paca:<agent-handle>` label is added | On |
| Review request | The bot is asked to review | On |
| Assignment | The bot is assigned | On |
| Its own pull request | It gets review feedback or a failing check | On |
| Auto-review | A pull request is opened or updated | Off |

Set triggers on an agent's **Git** tab. Set the default agent, the minimum repository permission needed to start one and a pause switch under **Settings → Git**.

## Credentials stay out of the sandbox

Git credentials are short-lived, created for each use and passed to git through a credential helper. They are never written into a remote URL. An agent's Git access follows its project role: `git:read`, `git:write`, `git:approve` and `git:merge`.

## From the terminal

```bash
paca repo clone owner/name
paca pr view owner/name 42
paca pr diff owner/name 42
```

`repo clone` sets `paca` as the clone's git credential helper, so no token is stored. See [`paca pr`](/docs/cli/commands/#paca-pr) and [`paca repo`](/docs/cli/commands/#paca-repo).

## Other platforms

Git providers are plugins built on a common interface. To add a platform, see the [Git provider guide](https://github.com/Paca-AI/paca/blob/master/docs/plugins/git-provider-spi.md).
