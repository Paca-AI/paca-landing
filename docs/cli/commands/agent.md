---
title: paca agent commands
nav: paca agent
description: Agents. Every paca agent command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Agents. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca agent activity <agent>` | What an agent did | `--after` `--all` `--before` `--cursor` `--limit` `--search` |
| `paca agent auth <provider>` | Sign a coding CLI in with your account instead of an API key | `--list` `--method` |
| `paca agent avatar remove <agent>` | Remove an agent's picture |  |
| `paca agent avatar set <agent> <file>` | Set an agent's picture |  |
| `paca agent bridge [<agent>]` | Connect agents to a coding CLI on this computer | `--agent` `--agent-id` `--allow-insecure` `--auth-method` `--config` `--log-level` `--no-mcp` `--server` `--session-idle-minutes` `--session-scope` `--token` `--workspace` |
| `paca agent cli-login verify <agent>` | Check a CLI agent's login |  |
| `paca agent create` | Create an agent | `--acp-command` `--acp-effort` `--acp-model` `--acp-provider` `--assigned-comment-trigger` `--assigned-comment-window-minutes` `--cli-api-key` `--cli-auth-mode` `--cli-model` `--cli-provider` `--description` `--docker` `--environment` `--folder` `--git-committer-email` `--git-committer-name` `--handle` `--llm-api-key` `--llm-base-url` `--llm-model` `--llm-provider` `--max-iterations` `--name` `--parallelism` `--role` `--system-prompt` `--timeout-minutes` `--trigger-automation-message` `--trigger-chat-message` `--trigger-comment-mention` `--trigger-description-write` `--trigger-task-assigned` `--type` |
| `paca agent delete <agent>` | Delete an agent |  |
| `paca agent edit <agent>` | Change an agent | `--acp-command` `--acp-effort` `--acp-model` `--acp-provider` `--allowed-project` `--assigned-comment-trigger` `--assigned-comment-window-minutes` `--cli-api-key` `--cli-auth-mode` `--cli-model` `--cli-provider` `--description` `--docker` `--environment` `--folder` `--git-committer-email` `--git-committer-name` `--handle` `--llm-api-key` `--llm-base-url` `--llm-model` `--llm-provider` `--max-iterations` `--name` `--parallelism` `--system-prompt` `--timeout-minutes` `--trigger-automation-message` `--trigger-chat-message` `--trigger-comment-mention` `--trigger-description-write` `--trigger-task-assigned` |
| `paca agent env add <agent>` | Add a variable | `--key` `--value` |
| `paca agent env edit <agent> <var>` | Change a variable | `--value` |
| `paca agent env list <agent>` | Environment variables of an agent |  |
| `paca agent env remove <agent> <var>` | Remove a variable |  |
| `paca agent git identity access <agent>` | Give the identity access to an owner | `--owner` `--provider` `--return-url` |
| `paca agent git identity delete <agent>` | Remove the Git identity | `--provider` |
| `paca agent git identity setup <agent>` | Start setting up a Git identity | `--host` `--params` `--provider` `--return-url` |
| `paca agent git identity view <agent>` | The agent's Git identity |  |
| `paca agent git trigger set <agent> <kind>` | Turn a Git trigger on or off | `--config` `--enabled` |
| `paca agent git triggers <agent>` | Git events that start the agent |  |
| `paca agent list` | List project agents | `--all` `--cursor` `--limit` |
| `paca agent login <agent>` | Sign this computer in as an agent that runs on it | `--no-browser` |
| `paca agent mcp-server add <agent>` | Add an MCP server | `--args` `--command` `--env` `--headers` `--name` `--transport` `--url` |
| `paca agent mcp-server edit <agent> <server>` | Change an MCP server | `--args` `--command` `--enabled` `--env` `--headers` `--url` |
| `paca agent mcp-server list <agent>` | MCP servers of an agent |  |
| `paca agent mcp-server remove <agent> <server>` | Remove an MCP server |  |
| `paca agent skill add <agent>` | Add a skill | `--content` `--name` `--source` `--triggers` `--url` |
| `paca agent skill edit <agent> <skill>` | Change a skill | `--content` `--enabled` `--triggers` |
| `paca agent skill list <agent>` | Skills of an agent |  |
| `paca agent skill remove <agent> <skill>` | Remove a skill |  |
| `paca agent status <agent>` | Whether an ACP agent's bridge is connected |  |
| `paca agent view <agent>` | Show an agent |  |
