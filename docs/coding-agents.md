---
title: Run Claude Code, Codex or Gemini CLI as a Paca agent
nav: Your coding agent
description: Connect a coding CLI on your computer to Paca with paca agent bridge. Sign in to Claude, ChatGPT or Google with OAuth, with no API keys to paste.
updated: 2026-12-25
---

An **ACP** agent runs on your machine, in your project's directory, with your own git access. Paca sends it work and it reports back to the board. Nothing is cloned into a cloud sandbox.

It works with Claude Code, Codex, Gemini CLI, OpenCode, Goose or any [Agent Client Protocol](https://agentclientprotocol.com) server.

## Before you start

1. [Install the Paca CLI](/docs/cli/). The coding CLI also needs Node.js 22 or later.
2. In your project, open **Agents** and create an agent of type **ACP (local CLI)**. The dialog shows the steps below with your agent's details filled in.

## 1. Sign the coding CLI in

Skip this if it is already signed in. It uses your account with the model provider, so no API key is needed, and Paca never sees it.

```bash
paca agent auth claude-code     # or codex, gemini-cli, goose, opencode
```

## 2. Connect this computer as the agent

```bash
paca agent login <agent> --project <project> --server https://paca.example.com
```

Your browser opens so you can approve it. You need permission to manage the agent.

## 3. Run the bridge

```bash
cd /path/to/your/project
paca agent bridge
```

Keep it running. The agent page shows **Connected**. The bridge gives the coding CLI the Paca tools itself, acting as the agent, so there is no MCP server to add and no key in the CLI's configuration. Use `--no-mcp` to turn that off.

To disconnect, open **Account → Security → Connected apps** in Paca, or run `paca auth logout --agent <agent-id>`.

## Use a bridge token instead

A server without OAuth (plain http on a real host) uses a token generated on the Agents page:

```bash
paca agent bridge --agent-id <agent-id> --token <token> --server <url>
```

The variables `PACA_ACP_AGENT_ID`, `PACA_ACP_TOKEN` and `PACA_ACP_SERVER` do the same. A token only connects the agent: add the [Paca MCP server](/docs/mcp-server/) to the coding CLI yourself, with the agent's own API key.

## Run several agents at once

One bridge can run several agents of one server:

```json
{
  "server": "https://paca.example.com",
  "agents": [
    { "agent_id": "550e8400-e29b-41d4-a716-446655440000", "workspace": "../backend" },
    { "agent_id": "550e8400-e29b-41d4-a716-446655440001", "workspace": "../frontend" }
  ]
}
```

```bash
paca agent bridge --config agents.json
```

Sign in as each agent first with `paca agent login`, or give an entry a `token_file`.

## Questions

### Does Paca see my Claude or ChatGPT credentials?

No. The coding CLI keeps its own sign-in on your computer. Paca only receives the replies and the tool activity it streams back.

### Does the agent ask before running commands?

No. Nobody is there to answer a permission prompt, so the bridge asks the coding CLI to skip them and approves the rest. Run it in a directory and account you are comfortable giving it.

### What happened to paca-acp-bridge?

`paca agent bridge` replaces it. The CLI installer adds a `paca-acp-bridge` link, so existing commands and services keep working.
