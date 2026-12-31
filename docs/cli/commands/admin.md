---
title: paca admin commands
nav: paca admin
description: Administer the workspace. Every paca admin command in the Paca CLI, with its arguments and flags.
updated: 2026-12-31
---

Administer the workspace. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as `--json` and `--project`.

| Command | What it does | Flags |
|---|---|---|
| `paca admin agent avatar remove <agent>` | Remove its picture |  |
| `paca admin agent avatar set <agent> <file>` | Set a global agent's picture |  |
| `paca admin agent create` | Create a global agent | `--acp-command` `--acp-effort` `--acp-model` `--acp-provider` `--allowed-project` `--assigned-comment-trigger` `--assigned-comment-window-minutes` `--description` `--docker` `--git-committer-email` `--git-committer-name` `--handle` `--llm-api-key` `--llm-base-url` `--llm-model` `--llm-provider` `--max-iterations` `--name` `--parallelism` `--system-prompt` `--timeout-minutes` `--trigger-automation-message` `--trigger-chat-message` `--trigger-comment-mention` `--trigger-description-write` `--trigger-task-assigned` `--type` |
| `paca admin agent delete <agent>` | Delete one |  |
| `paca admin agent edit <agent>` | Change one | `--acp-command` `--acp-effort` `--acp-model` `--acp-provider` `--allowed-project` `--assigned-comment-trigger` `--assigned-comment-window-minutes` `--cli-api-key` `--cli-auth-mode` `--cli-model` `--cli-provider` `--description` `--docker` `--environment` `--folder` `--git-committer-email` `--git-committer-name` `--handle` `--llm-api-key` `--llm-base-url` `--llm-model` `--llm-provider` `--max-iterations` `--name` `--parallelism` `--system-prompt` `--timeout-minutes` `--trigger-automation-message` `--trigger-chat-message` `--trigger-comment-mention` `--trigger-description-write` `--trigger-task-assigned` |
| `paca admin agent env add <agent>` | Add one | `--key` `--value` |
| `paca admin agent env edit <agent> <var>` | Change one | `--value` |
| `paca admin agent env list <agent>` | Environment variables |  |
| `paca admin agent env remove <agent> <var>` | Remove one |  |
| `paca admin agent list` | List global agents | `--all` `--cursor` `--limit` |
| `paca admin agent mcp-server add <agent>` | Add one | `--args` `--command` `--env` `--headers` `--name` `--transport` `--url` |
| `paca admin agent mcp-server edit <agent> <server>` | Change one | `--args` `--command` `--enabled` `--env` `--headers` `--url` |
| `paca admin agent mcp-server list <agent>` | MCP servers |  |
| `paca admin agent mcp-server remove <agent> <server>` | Remove one |  |
| `paca admin agent roles <agent>` | Its global roles |  |
| `paca admin agent set-roles <agent>` | Replace them | `--role` |
| `paca admin agent skill add <agent>` | Add one | `--content` `--name` `--source` `--triggers` `--url` |
| `paca admin agent skill edit <agent> <skill>` | Change one | `--content` `--enabled` `--triggers` |
| `paca admin agent skill list <agent>` | Skills |  |
| `paca admin agent skill remove <agent> <skill>` | Remove one |  |
| `paca admin agent status <agent>` | Whether its bridge is connected |  |
| `paca admin agent view <agent>` | Show a global agent |  |
| `paca admin git identity complete` | Finish it | `--params` `--state` |
| `paca admin git identity delete <identity>` | Remove one |  |
| `paca admin git identity list` | Workspace Git connections |  |
| `paca admin git identity setup` | Start a connection | `--host` `--params` `--provider` `--return-url` |
| `paca admin git provider list` | Git providers |  |
| `paca admin notification health` | Push delivery health |  |
| `paca admin oauth redirects reset` | Back to the server's defaults |  |
| `paca admin oauth redirects set` | Replace them | `--uri` |
| `paca admin oauth redirects view` | Allowed OAuth redirect URIs |  |
| `paca admin plugin delete <plugin>` | Uninstall |  |
| `paca admin plugin edit <plugin>` | Enable, disable or change | `--approve` `--enabled` `--manifest` |
| `paca admin plugin extension-settings` | Order a plugin's extensions | `--plugin` `--point` `--settings` |
| `paca admin plugin install` | Install from the marketplace | `--approve` `--enabled` `--name` |
| `paca admin plugin install-manifest` | Install from a manifest | `--approve` `--enabled` `--manifest` `--name` |
| `paca admin plugin marketplace` | Plugins you can install |  |
| `paca admin plugin upgrade <plugin>` | Upgrade | `--approve` |
| `paca admin role actions` | Actions a role can grant |  |
| `paca admin role attributes` | Attributes a condition can use |  |
| `paca admin role create` | Create a role | `--description` `--name` `--policy` |
| `paca admin role delete <role>` | Delete a role |  |
| `paca admin role edit <role>` | Change a role | `--description` `--name` `--policy` |
| `paca admin role list` | List global roles | `--all` `--cursor` `--limit` |
| `paca admin role set-default <role>` | Give it to new users |  |
| `paca admin role simulate` | What a policy would allow | `--action` `--attributes` `--policy` `--principal` `--resource` |
| `paca admin role validate` | Check a policy | `--policy` |
| `paca admin role view <role>` | Show a role |  |
| `paca admin security set` | Change the sign-in policy (-f or --data) |  |
| `paca admin security view` | Sign-in policy |  |
| `paca admin service-account avatar remove <account>` | Remove its picture |  |
| `paca admin service-account avatar set <account> <file>` | Set a service account's picture |  |
| `paca admin service-account create` | Create one | `--description` `--name` |
| `paca admin service-account delete <account>` | Delete one |  |
| `paca admin service-account edit <account>` | Change one | `--description` `--name` |
| `paca admin service-account list` | List service accounts | `--all` `--cursor` `--limit` |
| `paca admin service-account roles <account>` | Its roles |  |
| `paca admin service-account set-roles <account>` | Replace them | `--role` |
| `paca admin service-account view <account>` | Show one |  |
| `paca admin settings edit` | Change workspace settings | `--brand-name` `--feedback` `--primary-color-dark` `--primary-color-light` |
| `paca admin settings favicon remove` | Remove the favicon |  |
| `paca admin settings favicon set <file>` | Set the workspace favicon |  |
| `paca admin settings logo remove` | Remove the logo |  |
| `paca admin settings logo set <file>` | Set the workspace logo |  |
| `paca admin sso create` | Add a provider | `--allowed-domains` `--allowed-groups` `--auto-provision` `--client-id` `--client-secret` `--display-name` `--enabled` `--group-claim` `--group-policy-enabled` `--issuer-url` `--link-by-email` `--scopes` `--slug` |
| `paca admin sso delete <provider>` | Remove a provider |  |
| `paca admin sso edit <provider>` | Change a provider | `--allowed-domains` `--allowed-groups` `--auto-provision` `--client-id` `--client-secret` `--display-name` `--enabled` `--group-claim` `--group-policy-enabled` `--issuer-url` `--link-by-email` `--scopes` `--slug` |
| `paca admin sso list` | Single sign-on providers |  |
| `paca admin user create` | Create a user | `--email` `--name` `--password` `--username` |
| `paca admin user delete <user>` | Delete a user |  |
| `paca admin user edit <user>` | Change a user | `--email` `--name` |
| `paca admin user list` | List users | `--all` `--limit` `--page` `--role` `--search` |
| `paca admin user networks <user>` | Networks a user may sign in from |  |
| `paca admin user reset-mfa <user>` | Remove a user's second factors |  |
| `paca admin user reset-password <user>` | Set a user's password | `--new-password` |
| `paca admin user roles <user>` | Roles of a user |  |
| `paca admin user scroll` | List users by cursor | `--all` `--cursor` `--limit` `--role` `--search` |
| `paca admin user set-networks <user>` | Replace them | `--cidr` |
| `paca admin user set-roles <user>` | Replace them | `--role` |
| `paca admin user view <user>` | Show a user |  |
