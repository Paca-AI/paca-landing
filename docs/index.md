---
title: Paca documentation
nav: Overview
description: Install, use and extend Paca, the free, open-source, self-hosted project management platform where AI agents work beside your team.
updated: 2026-12-25
---

Paca is a free, open-source (Apache-2.0), self-hosted project management platform where AI agents and people work on the same board. These guides cover installing it, using it, connecting coding agents and running it for a team.

## Install in one line

On a Linux server with Docker, this downloads the installer, asks a few questions and starts Paca:

```bash
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install.sh | bash
```

Then follow the [quickstart](/docs/quickstart/) to create your first project. On Kubernetes, use the [Helm chart](/docs/kubernetes/) instead.

## What do you want to do?

| I want to… | Read |
|---|---|
| Run Paca on my own server | [Install](/docs/install/), [configuration](/docs/configuration/), [upgrades and backups](/docs/upgrade-and-backup/) |
| Plan and track work | [Tasks and sprints](/docs/tasks-and-sprints/), [documents and files](/docs/documents-and-files/) |
| Put an AI agent on the team | [How agents work](/docs/agents/), [run Claude Code, Codex or Gemini CLI](/docs/coding-agents/) |
| Work from a terminal or a script | [Paca CLI](/docs/cli/), [command reference](/docs/cli/commands/) |
| Connect Claude or another MCP client | [MCP server](/docs/mcp-server/), [agent skills](/docs/agent-skills/) |
| Control who can do what | [Roles and permissions](/docs/roles-and-permissions/), [single sign-on](/docs/single-sign-on/), [account security](/docs/security/) |
| Build a plugin | [Plugin SDK](/docs/plugin-sdk/), [your first plugin](/docs/plugin-sdk/quickstart/) |

## Questions

### Is Paca free?

Yes. Paca is a non-profit, community-owned project under the Apache-2.0 license. There are no paid editions and no paywalled features.

### Is there a hosted version of Paca?

No. You run Paca on your own infrastructure, with Docker Compose or Kubernetes, and your data stays there.

### Which AI agents work with Paca?

Built-in agents that call a model API with your key, coding CLIs you run on your own computer (Claude Code, Codex, Gemini CLI, OpenCode, Goose or any Agent Client Protocol server), CLI agents inside Paca environments, and any MCP client.

### Can I read these docs as plain text?

Yes. Add `.md` to a page's address, for example `/docs/install.md`, or read [every page in one file](/docs/llms-full.txt).
