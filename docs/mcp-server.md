---
title: Set up the Paca MCP server
nav: MCP server
description: Connect Claude Code, Claude Desktop, Claude connectors or any MCP client to Paca, with OAuth and no API key, or with the @paca-ai/paca-mcp npm package.
updated: 2026-12-25
---

The Paca MCP server gives an AI client your projects, tasks, sprints, documents, members, views, automations and attachments, plus tools from installed plugins. There are three ways to connect.

| Way | Sign-in | Best for |
|---|---|---|
| `paca mcp` | Your CLI sign-in | Claude Code and desktop clients on your computer |
| Remote `/mcp` | OAuth in the client | Claude connectors; nothing to install |
| `npx @paca-ai/paca-mcp` | API key | CI, servers and custom agents |

Whichever you use, it acts with the permissions of the account that signed in.

## With the Paca CLI (no API key)

[Install the CLI and sign in](/docs/cli/), then:

```bash
claude mcp add paca -- paca mcp
```

`paca mcp` runs the server behind a local proxy that adds your current token, so the MCP process never holds a credential. Add `--project` to pin every tool to one project.

## As a Claude connector (remote)

On a Paca instance with a public https address and remote MCP turned on (the installer's default), add a custom connector in Claude with this URL and choose automatic registration:

```
https://paca.example.com/mcp
```

In Claude Code:

```bash
claude mcp add --transport http paca https://paca.example.com/mcp
```

Then sign in from `/mcp`. To turn remote MCP on or off, set `PACA_REMOTE_MCP` when you [upgrade](/docs/upgrade-and-backup/).

## With an API key

Create a key under **Account → API keys**, then add the server to your client. It needs Node.js 22 or later.

```json
{
  "mcpServers": {
    "paca": {
      "command": "npx",
      "args": ["-y", "@paca-ai/paca-mcp"],
      "env": {
        "PACA_API_KEY": "<your API key>",
        "PACA_API_URL": "https://paca.example.com"
      }
    }
  }
}
```

Claude Code:

```bash
claude mcp add paca --env PACA_API_KEY=<key> --env PACA_API_URL=<url> -- npx -y @paca-ai/paca-mcp
```

Do not commit a configuration file that holds a key.

## Teach the client your workflow

Install the [agent skills](/docs/agent-skills/) to add `/paca` commands for planning, writing and reviewing.

## Troubleshooting

| Problem | Check |
|---|---|
| Connection refused | Paca is running and `PACA_API_URL` is right |
| 401 Unauthorized | The key is valid, or run `paca auth login` again |
| 403 Forbidden | A [role](/docs/roles-and-permissions/) on the account must allow the action |
| `npx: command not found` | Install Node.js |

The full tool list is in the [MCP server's README](https://github.com/Paca-AI/paca/blob/master/apps/mcp/README.md).
