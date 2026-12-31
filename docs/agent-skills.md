---
title: Install Paca agent skills and slash commands
nav: Agent skills
description: Install Paca's agent skills into Claude Code, Gemini CLI, Cursor or any AGENTS.md tool, then plan sprints, write stories and do tasks with /paca commands.
updated: 2026-12-25
---

Paca skills are instructions that teach a coding assistant to work in Paca: read the project's documents first, keep tasks up to date and write documentation back into Paca.

## Install

The installer downloads the skills from your own Paca instance, so they match its version and include skills from your plugins. It needs `jq`.

```bash
PACA_API_URL=https://paca.example.com \
  curl -fsSL https://raw.githubusercontent.com/Paca-AI/paca/master/scripts/install-paca-skills.sh | bash
```

> Read the script before you pipe it into a shell.

It installs for Claude Code, Gemini CLI, Cursor, OpenCode, Goose and AGENTS.md tools such as Codex. To choose, set `PACA_SKILL_PLATFORMS=claude,gemini`. Run it from your project's root to include the per-project targets (Cursor and AGENTS.md).

The skills use the [MCP server](/docs/mcp-server/), so connect that too.

## Commands

| Command | What it does |
|---|---|
| `/paca` | Anything, in plain English |
| `/paca-analyst` | Draft tasks from an idea or a bug |
| `/paca-epic` | Turn requirements into an epic and stories |
| `/paca-clarify` | Resolve a vague spec |
| `/paca-breakdown` | Split a task into subtasks |
| `/paca-sprint` | Plan a sprint |
| `/paca-estimate` | Estimate story points |
| `/paca-prioritize` | Rank the backlog |
| `/paca-do` | Carry out a task |
| `/paca-test` | Verify a task against its criteria |
| `/paca-doc` | Write documentation |
| `/paca-review` | Review a pull request |
| `/paca-triage` | Sort new tasks |
| `/paca-retro` | Run a retrospective |
| `/paca-feedback` | Turn page comments into tasks |
| `/paca-board` | Set up statuses and views |
| `/paca-team` | Manage project access |
| `/paca-automation` | Build automations |
| `/paca-setup` | Connect the MCP server |

For example:

```
/paca-sprint next sprint, 30 points
/paca-do PACA-42
```
