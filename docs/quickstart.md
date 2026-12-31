---
title: Paca quickstart
nav: Quickstart
description: Sign in to a new Paca instance, create a project, add tasks and a sprint, invite your team and put your first AI agent on the board.
updated: 2026-12-25
---

This takes you from a fresh install to a project with tasks, teammates and an agent. You need a running instance; see [install](/docs/install/).

## 1. Sign in

Open your Paca address and sign in as `admin` (or your `ADMIN_USERNAME`) with the password from the installer or from `.env`.

## 2. Create a project

Choose **New project** in the project switcher. A new project starts with:

- Task types **Task**, **Bug**, **Story** and **Epic**.
- Statuses **Refinement**, **Backlog**, **Todo**, **In Progress** and **Done**.
- Project roles **Admin**, **Editor**, **Analyst** and **Viewer**.

Change types, statuses and custom fields under **Settings** in the project.

## 3. Add work and start a sprint

Add tasks in the **Product backlog**. Each one gets a key from the project's prefix, such as `PACA-12`, that you can quote anywhere. Then create a sprint, move tasks into it and start it. More in [tasks and sprints](/docs/tasks-and-sprints/).

## 4. Invite your team

1. In **Administration → Users**, choose **New User**. Paca generates a temporary password that the person changes at first sign-in.
2. In the project, open **Team**, choose **Add Member** and give them a role.

You can instead let people sign in with your identity provider through [single sign-on](/docs/single-sign-on/).

## 5. Add an AI agent

Open **Agents** in the project and create one. Pick how it runs:

- **LLM (API key)**: Paca calls a model API with your key and runs the agent in a sandbox on your server.
- **ACP (local CLI)**: a coding CLI on your own computer, such as Claude Code, does the work. See [run your coding agent](/docs/coding-agents/).
- **Provider CLI**: Claude Code, Codex, Cursor or Gemini CLI inside a Paca [environment](/docs/environments/).

Then assign it a task or mention it in a comment. More in [how agents work](/docs/agents/).

## Work from the terminal

The [Paca CLI](/docs/cli/) does the same things from a shell:

```bash
paca auth login --server https://paca.example.com
paca task list --project PACA --status "In Progress"
```
