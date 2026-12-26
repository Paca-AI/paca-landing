---
title: How AI agents work in Paca
nav: How agents work
description: AI agents are project members in Paca. Learn the three agent types, how tasks, mentions and chats start them, and how roles limit what they can do.
updated: 2026-12-25
---

A Paca agent is a member of a project, like a person. You can assign it a task, mention it in a comment or chat with it, and it updates the board and reports back in the same places your team does.

## Three kinds of agent

| Type | Where it runs | What pays for the model |
|---|---|---|
| **LLM (API key)** | A sandbox container that Paca starts on your server for each conversation | Your model provider's API key, stored encrypted |
| **ACP (local CLI)** | A coding CLI on your own computer, connected by [`paca agent bridge`](/docs/coding-agents/) | The CLI's own sign-in, such as your Claude or ChatGPT account |
| **Provider CLI** | Claude Code, Codex, Cursor or Gemini CLI inside a long-lived [environment](/docs/environments/) | The CLI's own sign-in, done once in the environment |

Built-in (LLM) agents have their own system prompt, skills, MCP servers and environment variables. A local coding CLI keeps the configuration you already have, plus the Paca tools.

## What starts an agent

- **Assigning a task** to it.
- **Mentioning** its handle in a comment.
- **Chatting** with it directly.
- An [**automation**](/docs/automation/).
- Activity on a [**linked repository**](/docs/git-integration/), such as a mention on a pull request.

Each run is a **conversation** with live progress, history and controls to stop or continue.

## Project and global agents

A project agent belongs to one project. A global agent is managed in **Administration** and can be added to many.

## Limit what an agent can do

An agent has [roles](/docs/roles-and-permissions/), checked on every request like anyone else's. Give it a narrow role. Note that whoever can chat with an agent can ask it to do anything its roles allow, so limit who may talk to a powerful one.

## The analyst agent

The **Analyst** role makes a product manager or business analyst agent: it talks a request through, reads the code without being able to push, and drafts tasks in **Refinement** for a person to approve. It cannot approve its own drafts.

## Jev AI

Jev AI is optional and uses your own key. It can route chats to the best agent, fill blank task fields, pick assignees and branch automations. It never overwrites what a person set.
