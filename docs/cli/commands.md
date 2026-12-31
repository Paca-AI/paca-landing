---
title: Paca CLI command reference
nav: All commands
description: Every command of the paca CLI on one page, grouped by what it acts on: tasks, sprints, documents, automations, agents, Git and administration.
updated: 2026-12-31
---

The `paca` command line has 462 commands in 39 groups: `paca <noun> <verb>`. This page lists every one, and each group has a page with its arguments and flags. Both come from the CLI's own help, which `paca <command> --help` shows on your machine.

New to the CLI? Start with [installing and signing in](/docs/cli/).

## Flags every command takes

| Flag | What it does |
|---|---|
| `--server` | Paca server URL (or `PACA_API_URL`) |
| `-p`, `--project` | Project id, key or name (or `PACA_PROJECT_ID`) |
| `--json` | Print the API's data as JSON |
| `-o`, `--output` | Write the result to a file |
| `-y`, `--yes` | Do not ask for confirmation |
| `--agent` | Act as an agent signed in on this computer (or `PACA_AGENT_ID`) |

Commands that send a body also take `--field key=value` and `--data @file`, and `--query key=value` adds a query parameter, so no API field is out of reach.

## paca account

Open the account pages of the web app. [Arguments and flags of paca account](/docs/cli/commands/account/).

| Command | What it does |
|---|---|
| `paca account open [page]` | Open an account page in the browser |

## paca admin

Administer the workspace. [Arguments and flags of paca admin](/docs/cli/commands/admin/).

| Command | What it does |
|---|---|
| `paca admin agent avatar remove <agent>` | Remove its picture |
| `paca admin agent avatar set <agent> <file>` | Set a global agent's picture |
| `paca admin agent create` | Create a global agent |
| `paca admin agent delete <agent>` | Delete one |
| `paca admin agent edit <agent>` | Change one |
| `paca admin agent env add <agent>` | Add one |
| `paca admin agent env edit <agent> <var>` | Change one |
| `paca admin agent env list <agent>` | Environment variables |
| `paca admin agent env remove <agent> <var>` | Remove one |
| `paca admin agent list` | List global agents |
| `paca admin agent mcp-server add <agent>` | Add one |
| `paca admin agent mcp-server edit <agent> <server>` | Change one |
| `paca admin agent mcp-server list <agent>` | MCP servers |
| `paca admin agent mcp-server remove <agent> <server>` | Remove one |
| `paca admin agent roles <agent>` | Its global roles |
| `paca admin agent set-roles <agent>` | Replace them |
| `paca admin agent skill add <agent>` | Add one |
| `paca admin agent skill edit <agent> <skill>` | Change one |
| `paca admin agent skill list <agent>` | Skills |
| `paca admin agent skill remove <agent> <skill>` | Remove one |
| `paca admin agent status <agent>` | Whether its bridge is connected |
| `paca admin agent view <agent>` | Show a global agent |
| `paca admin git identity complete` | Finish it |
| `paca admin git identity delete <identity>` | Remove one |
| `paca admin git identity list` | Workspace Git connections |
| `paca admin git identity setup` | Start a connection |
| `paca admin git provider list` | Git providers |
| `paca admin notification health` | Push delivery health |
| `paca admin oauth redirects reset` | Back to the server's defaults |
| `paca admin oauth redirects set` | Replace them |
| `paca admin oauth redirects view` | Allowed OAuth redirect URIs |
| `paca admin plugin delete <plugin>` | Uninstall |
| `paca admin plugin edit <plugin>` | Enable, disable or change |
| `paca admin plugin extension-settings` | Order a plugin's extensions |
| `paca admin plugin install` | Install from the marketplace |
| `paca admin plugin install-manifest` | Install from a manifest |
| `paca admin plugin marketplace` | Plugins you can install |
| `paca admin plugin upgrade <plugin>` | Upgrade |
| `paca admin role actions` | Actions a role can grant |
| `paca admin role attributes` | Attributes a condition can use |
| `paca admin role create` | Create a role |
| `paca admin role delete <role>` | Delete a role |
| `paca admin role edit <role>` | Change a role |
| `paca admin role list` | List global roles |
| `paca admin role set-default <role>` | Give it to new users |
| `paca admin role simulate` | What a policy would allow |
| `paca admin role validate` | Check a policy |
| `paca admin role view <role>` | Show a role |
| `paca admin security set` | Change the sign-in policy (-f or --data) |
| `paca admin security view` | Sign-in policy |
| `paca admin service-account avatar remove <account>` | Remove its picture |
| `paca admin service-account avatar set <account> <file>` | Set a service account's picture |
| `paca admin service-account create` | Create one |
| `paca admin service-account delete <account>` | Delete one |
| `paca admin service-account edit <account>` | Change one |
| `paca admin service-account list` | List service accounts |
| `paca admin service-account roles <account>` | Its roles |
| `paca admin service-account set-roles <account>` | Replace them |
| `paca admin service-account view <account>` | Show one |
| `paca admin settings edit` | Change workspace settings |
| `paca admin settings favicon remove` | Remove the favicon |
| `paca admin settings favicon set <file>` | Set the workspace favicon |
| `paca admin settings logo remove` | Remove the logo |
| `paca admin settings logo set <file>` | Set the workspace logo |
| `paca admin sso create` | Add a provider |
| `paca admin sso delete <provider>` | Remove a provider |
| `paca admin sso edit <provider>` | Change a provider |
| `paca admin sso list` | Single sign-on providers |
| `paca admin user create` | Create a user |
| `paca admin user delete <user>` | Delete a user |
| `paca admin user edit <user>` | Change a user |
| `paca admin user list` | List users |
| `paca admin user networks <user>` | Networks a user may sign in from |
| `paca admin user reset-mfa <user>` | Remove a user's second factors |
| `paca admin user reset-password <user>` | Set a user's password |
| `paca admin user roles <user>` | Roles of a user |
| `paca admin user scroll` | List users by cursor |
| `paca admin user set-networks <user>` | Replace them |
| `paca admin user set-roles <user>` | Replace them |
| `paca admin user view <user>` | Show a user |

## paca agent

Agents. [Arguments and flags of paca agent](/docs/cli/commands/agent/).

| Command | What it does |
|---|---|
| `paca agent activity <agent>` | What an agent did |
| `paca agent auth <provider>` | Sign a coding CLI in with your account instead of an API key |
| `paca agent avatar remove <agent>` | Remove an agent's picture |
| `paca agent avatar set <agent> <file>` | Set an agent's picture |
| `paca agent bridge [<agent>]` | Connect agents to a coding CLI on this computer |
| `paca agent cli-login verify <agent>` | Check a CLI agent's login |
| `paca agent create` | Create an agent |
| `paca agent delete <agent>` | Delete an agent |
| `paca agent edit <agent>` | Change an agent |
| `paca agent env add <agent>` | Add a variable |
| `paca agent env edit <agent> <var>` | Change a variable |
| `paca agent env list <agent>` | Environment variables of an agent |
| `paca agent env remove <agent> <var>` | Remove a variable |
| `paca agent git identity access <agent>` | Give the identity access to an owner |
| `paca agent git identity delete <agent>` | Remove the Git identity |
| `paca agent git identity setup <agent>` | Start setting up a Git identity |
| `paca agent git identity view <agent>` | The agent's Git identity |
| `paca agent git trigger set <agent> <kind>` | Turn a Git trigger on or off |
| `paca agent git triggers <agent>` | Git events that start the agent |
| `paca agent list` | List project agents |
| `paca agent login <agent>` | Sign this computer in as an agent that runs on it |
| `paca agent mcp-server add <agent>` | Add an MCP server |
| `paca agent mcp-server edit <agent> <server>` | Change an MCP server |
| `paca agent mcp-server list <agent>` | MCP servers of an agent |
| `paca agent mcp-server remove <agent> <server>` | Remove an MCP server |
| `paca agent skill add <agent>` | Add a skill |
| `paca agent skill edit <agent> <skill>` | Change a skill |
| `paca agent skill list <agent>` | Skills of an agent |
| `paca agent skill remove <agent> <skill>` | Remove a skill |
| `paca agent status <agent>` | Whether an ACP agent's bridge is connected |
| `paca agent view <agent>` | Show an agent |

## paca annotation

Page annotations. [Arguments and flags of paca annotation](/docs/cli/commands/annotation/).

| Command | What it does |
|---|---|
| `paca annotation comment <environment> <port> <annotation>` | Comment on an annotation |
| `paca annotation create-task <environment> <port> <annotation>` | Turn it into a task |
| `paca annotation list` | Annotations of the project |
| `paca annotation port create <environment> <port>` | Annotate a page |
| `paca annotation port list <environment> <port>` | Annotations of a preview |
| `paca annotation port view <environment> <port> <annotation>` | Show an annotation |
| `paca annotation reopen <environment> <port> <annotation>` | Reopen it |
| `paca annotation resolve <environment> <port> <annotation>` | Resolve it |
| `paca annotation screenshot url <environment> <port> <annotation>` | Link to the screenshot |
| `paca annotation view <annotation>` | Show an annotation |

## paca api

Call any API endpoint. [Arguments and flags of paca api](/docs/cli/commands/api/).

| Command | What it does |
|---|---|
| `paca api <METHOD> <path>` | Call any API endpoint |

## paca auth

Sign in and out. [Arguments and flags of paca auth](/docs/cli/commands/auth/).

| Command | What it does |
|---|---|
| `paca auth login` | Sign in to a Paca server |
| `paca auth logout` | Forget the sign-in and revoke it at the server |
| `paca auth status` | Show who you are signed in as |

## paca automation

Automations. [Arguments and flags of paca automation](/docs/cli/commands/automation/).

| Command | What it does |
|---|---|
| `paca automation activate <automation>` | Turn an automation on |
| `paca automation create` | Create an automation |
| `paca automation deactivate <automation>` | Turn an automation off |
| `paca automation delete <automation>` | Delete an automation |
| `paca automation dependencies` | Which automations trigger which |
| `paca automation edge add <automation>` | Connect two nodes |
| `paca automation edge remove <automation> <edge>` | Disconnect two nodes |
| `paca automation edit <automation>` | Rename an automation |
| `paca automation list` | List automations |
| `paca automation node add <automation>` | Add a node |
| `paca automation node edit <automation> <node>` | Change a node |
| `paca automation node remove <automation> <node>` | Remove a node |
| `paca automation node webhook-token <automation> <node>` | New webhook token of a node |
| `paca automation node-types` | Node types plugins add |
| `paca automation runs <automation>` | Runs of an automation |
| `paca automation steps <automation> <run>` | Steps of a run |
| `paca automation view <automation>` | Show an automation with its graph |

## paca bundle

Export and import agents and automations. [Arguments and flags of paca bundle](/docs/cli/commands/bundle/).

| Command | What it does |
|---|---|
| `paca bundle apply <file>` | Import a bundle into the project |
| `paca bundle export` | Export agents and automations as a configuration bundle |
| `paca bundle preview <file>` | Show what importing a bundle would do |

## paca catalog

Models and skills. [Arguments and flags of paca catalog](/docs/cli/commands/catalog/).

| Command | What it does |
|---|---|
| `paca catalog llm-models` | Models agents can use |
| `paca catalog skill-templates` | Skills an agent can start from |
| `paca catalog skills` | Skills for coding CLIs |

## paca chat

Chat with project agents. [Arguments and flags of paca chat](/docs/cli/commands/chat/).

| Command | What it does |
|---|---|
| `paca chat list <agent>` | Your chats with an agent |
| `paca chat resolve-agent` | Which agent would answer a message |
| `paca chat send <agent> <session>` | Send a message in a chat |
| `paca chat start <agent>` | Start a chat with an agent |

## paca config

Settings of the CLI. [Arguments and flags of paca config](/docs/cli/commands/config/).

| Command | What it does |
|---|---|
| `paca config get <server\|project>` | Show a saved setting |
| `paca config set <server\|project> <value>` | Save a setting |

## paca conversation

Agent conversations. [Arguments and flags of paca conversation](/docs/cli/commands/conversation/).

| Command | What it does |
|---|---|
| `paca conversation delete <conversation>` | Delete a conversation |
| `paca conversation events <conversation>` | Messages and tool calls |
| `paca conversation keep-alive <conversation>` | Keep its sandbox running |
| `paca conversation list` | List conversations |
| `paca conversation pause <conversation>` | Interrupt the current turn |
| `paca conversation rename <conversation>` | Rename a conversation |
| `paca conversation retry <conversation>` | Run a failed conversation again |
| `paca conversation send <conversation>` | Reply in a conversation |
| `paca conversation stop <conversation>` | Stop a conversation |
| `paca conversation view <conversation>` | Show a conversation |

## paca doc

Documents. [Arguments and flags of paca doc](/docs/cli/commands/doc/).

| Command | What it does |
|---|---|
| `paca doc activity <doc>` | Comments and history of a document |
| `paca doc batch` | Read several documents |
| `paca doc changes` | What changed since a cursor |
| `paca doc comment add <doc>` | Comment on a document |
| `paca doc comment delete <doc> <comment>` | Delete a comment |
| `paca doc comment edit <doc> <comment>` | Change a comment |
| `paca doc create` | Create a document |
| `paca doc delete <doc>` | Delete a document |
| `paca doc edit <doc>` | Replace text in a document, keeping the rest as it is |
| `paca doc export <doc>` | The document as a Markdown file |
| `paca doc folder create` | Create a folder |
| `paca doc folder delete <folder>` | Delete a folder |
| `paca doc folder edit <folder>` | Rename or move a folder |
| `paca doc folder list` | List the folders at the top, or inside another |
| `paca doc folder path <folder>` | A folder and its parents |
| `paca doc grep <pattern>` | Find lines in the project's documents (needs Node.js) |
| `paca doc history list <doc>` | Versions of a document |
| `paca doc history view <doc> <snapshot>` | Show a version |
| `paca doc image delete <doc> <file>` | Delete a document's file |
| `paca doc image upload <doc> <file>` | Upload a file that belongs to a document |
| `paca doc image url <doc> <file>` | A link to a document's file |
| `paca doc list` | List documents |
| `paca doc pull` | Mirror the project's documents to Markdown files (needs Node.js) |
| `paca doc push <file>` | Write a repository file to a document (needs Node.js) |
| `paca doc read <doc>` | Print a document as Markdown |
| `paca doc search` | Search documents |
| `paca doc set <doc>` | Rename, move or lock a document |
| `paca doc view <doc>` | Show a document's details |
| `paca doc write <path>` | Create or replace the document at a path from Markdown |

## paca environment

Sandbox environments. [Arguments and flags of paca environment](/docs/cli/commands/environment/).

| Command | What it does |
|---|---|
| `paca environment browse <environment>` | List a directory |
| `paca environment cli-login verify <environment>` | Check a coding CLI's login |
| `paca environment config` | Preview domain and SSH host |
| `paca environment create` | Create an environment |
| `paca environment delete <environment>` | Delete an environment |
| `paca environment edit <environment>` | Change an environment |
| `paca environment folder add <environment>` | Add a folder |
| `paca environment folder list <environment>` | Working folders |
| `paca environment folder remove <environment> <folder>` | Remove a folder |
| `paca environment keep-alive <environment>` | Keep it running |
| `paca environment list` | List environments |
| `paca environment port add <environment>` | Forward a port |
| `paca environment port list <environment>` | Forwarded ports |
| `paca environment port remove <environment> <port>` | Stop forwarding |
| `paca environment port resolve` | What a preview address points to |
| `paca environment port view <environment> <port>` | Show a port forward |
| `paca environment restart <environment>` | Restart it |
| `paca environment ssh-key add <environment>` | Add a public key |
| `paca environment ssh-key list <environment>` | SSH keys |
| `paca environment ssh-key remove <environment> <sshkey>` | Remove a key |
| `paca environment start <environment>` | Start it |
| `paca environment stop <environment>` | Stop it |
| `paca environment view <environment>` | Show an environment |

## paca export

Project exports. [Arguments and flags of paca export](/docs/cli/commands/export/).

| Command | What it does |
|---|---|
| `paca export download <export>` | Download it (use -o) |
| `paca export list` | List exports |
| `paca export request` | Ask for a project export |
| `paca export view <export>` | Show an export |

## paca field

Custom fields. [Arguments and flags of paca field](/docs/cli/commands/field/).

| Command | What it does |
|---|---|
| `paca field create` | Create a custom field |
| `paca field delete <field>` | Delete a custom field |
| `paca field edit <field>` | Change a custom field |
| `paca field list` | List custom fields |
| `paca field view <field>` | Show a custom field |

## paca file

Project files. [Arguments and flags of paca file](/docs/cli/commands/file/).

| Command | What it does |
|---|---|
| `paca file download <file>` | Save a file (--output, else its name) |
| `paca file edit <node>` | Rename or move (--move with --parent) |
| `paca file list` | List project files |
| `paca file mkdir` | Create a folder |
| `paca file opened <node>` | Record that you opened a file |
| `paca file path <node>` | A file and its parents |
| `paca file purge <node>` | Delete for good |
| `paca file recent` | Recently opened files |
| `paca file relations <node>` | Where a file is used |
| `paca file restore <node>` | Restore from the trash |
| `paca file star <node>` | Star or unstar |
| `paca file starred` | Starred files |
| `paca file trash <node>` | Move a file to the trash (--force for a task's folder that still has files) |
| `paca file trashed` | Files in the trash |
| `paca file upload <file>...` | Upload files to the project |
| `paca file url <node>` | A download link |
| `paca file view <node>` | Show a file or folder |

## paca git

Git. [Arguments and flags of paca git](/docs/cli/commands/git/).

| Command | What it does |
|---|---|
| `paca git access begin` | Ask for access to an owner |
| `paca git access complete` | Finish asking |
| `paca git connection complete` | Finish connecting |
| `paca git connection delete <identity>` | Remove a connection |
| `paca git connection list` | Connections of the project |
| `paca git connection repos <identity>` | Repositories a connection can see |
| `paca git connection setup` | Start connecting a provider |
| `paca git provider list` | Git providers you can link |
| `paca git runs` | Agent runs started by Git events |
| `paca git settings set` | Change them |
| `paca git settings view` | Git automation settings |

## paca global-chat

Chat with global agents. [Arguments and flags of paca global-chat](/docs/cli/commands/global-chat/).

| Command | What it does |
|---|---|
| `paca global-chat agents` | Global agents you can pick |
| `paca global-chat conversations` | Your conversations |
| `paca global-chat delete <conversation>` | Delete a conversation |
| `paca global-chat events <conversation>` | Messages and tool calls |
| `paca global-chat keep-alive <conversation>` | Keep its sandbox running |
| `paca global-chat list <agent>` | Your chats with a global agent |
| `paca global-chat pause <conversation>` | Interrupt the current turn |
| `paca global-chat rename <conversation>` | Rename a conversation |
| `paca global-chat reply <conversation>` | Reply in a conversation |
| `paca global-chat resolve-agent` | Which agent would answer a message |
| `paca global-chat send <session>` | Send a message |
| `paca global-chat start <agent>` | Start a chat |
| `paca global-chat stop <conversation>` | Stop a conversation |
| `paca global-chat view <conversation>` | Show a conversation |

## paca initiative

Initiatives. [Arguments and flags of paca initiative](/docs/cli/commands/initiative/).

| Command | What it does |
|---|---|
| `paca initiative create` | Create an initiative |
| `paca initiative delete <initiative>` | Delete an initiative |
| `paca initiative edit <initiative>` | Change an initiative |
| `paca initiative list` | List initiatives |
| `paca initiative project add <initiative> <project>` | Add a project |
| `paca initiative project remove <initiative> <project>` | Remove a project |
| `paca initiative task add <initiative> <project> <task>` | Add a task |
| `paca initiative task remove <initiative> <id>` | Remove a task |
| `paca initiative tasks <initiative>` | Tasks of an initiative |
| `paca initiative view <initiative>` | Show an initiative |

## paca issue

Issues at the Git provider. [Arguments and flags of paca issue](/docs/cli/commands/issue/).

| Command | What it does |
|---|---|
| `paca issue list <repo>` | Issues at the provider |
| `paca issue view <repo> <number>` | Show an issue |

## paca mcp

Run the Paca MCP server with the CLI's sign-in. [Arguments and flags of paca mcp](/docs/cli/commands/mcp/).

| Command | What it does |
|---|---|
| `paca mcp` | Run the Paca MCP server with the CLI's sign-in |
| `paca mcp call <tool>` | Call one MCP tool |
| `paca mcp tools` | List the MCP tools, plugins' included |

## paca member

Project members. [Arguments and flags of paca member](/docs/cli/commands/member/).

| Command | What it does |
|---|---|
| `paca member add` | Add a user, agent or service account |
| `paca member check` | Check whether you may do something |
| `paca member decline <user>` | Decline a request to be let in |
| `paca member edit <member>` | Change a member's description |
| `paca member list` | List project members |
| `paca member permissions` | Your permissions in the project |
| `paca member remove <member>` | Remove a member |
| `paca member request` | Ask to be let into a project, by its id |
| `paca member requests` | Who asks to be let in; accept with "member add" |
| `paca member roles <member>` | Roles of a member |
| `paca member set-roles <member>` | Replace the roles of a member |

## paca notification

Notifications. [Arguments and flags of paca notification](/docs/cli/commands/notification/).

| Command | What it does |
|---|---|
| `paca notification dnd` | Do not disturb |
| `paca notification list` | Your notifications |
| `paca notification read <notification>` | Mark one as read |
| `paca notification read-all` | Mark all as read |
| `paca notification set` | Change a preference |
| `paca notification settings` | Push notification settings |

## paca plugin

Plugins. [Arguments and flags of paca plugin](/docs/cli/commands/plugin/).

| Command | What it does |
|---|---|
| `paca plugin list` | Enabled plugins |

## paca pr

Pull and merge requests. [Arguments and flags of paca pr](/docs/cli/commands/pr/).

| Command | What it does |
|---|---|
| `paca pr approve <repo> <number>` | Approve |
| `paca pr check-logs <repo> <check>` | Log of a check |
| `paca pr checks <repo>` | Checks of a ref |
| `paca pr diff <repo> <number>` | The diff |
| `paca pr edit <repo> <number>` | Change a pull request |
| `paca pr files <repo> <number>` | Changed files |
| `paca pr merge <repo> <number>` | Merge |
| `paca pr open <repo>` | Open a pull request |
| `paca pr reply <repo> <number> <thread>` | Reply to a thread |
| `paca pr request-review <repo> <number>` | Ask for reviews |
| `paca pr rerun <repo>` | Run checks again |
| `paca pr resolve <repo> <number> <thread>` | Resolve or reopen a thread |
| `paca pr review <repo> <number>` | Submit a review |
| `paca pr reviews <repo> <number>` | Reviews |
| `paca pr threads <repo> <number>` | Review threads |
| `paca pr view <repo> <number>` | Show a pull request |

## paca profile

Your profile. [Arguments and flags of paca profile](/docs/cli/commands/profile/).

| Command | What it does |
|---|---|
| `paca profile avatar remove` | Remove your picture |
| `paca profile avatar set <file>` | Set your picture |
| `paca profile edit` | Change your name or email |
| `paca profile permissions` | Your global permissions |
| `paca profile view` | Who you are |

## paca project

Projects. [Arguments and flags of paca project](/docs/cli/commands/project/).

| Command | What it does |
|---|---|
| `paca project activity [project]` | What happened in a project |
| `paca project avatar remove [project]` | Remove a project's picture |
| `paca project avatar set <file>` | Set the project's picture |
| `paca project create` | Create a project |
| `paca project delete [project]` | Delete a project |
| `paca project edit [project]` | Change a project |
| `paca project group create` | Create a project group |
| `paca project group delete <group>` | Delete a project group; its projects stay |
| `paca project group list` | List project groups |
| `paca project group member list <group>` | Who is in a project group |
| `paca project group member set <group> <who>` | Give somebody roles in every project of a group ("--role none" takes them out) |
| `paca project group rename <group>` | Rename a project group |
| `paca project jev set [project]` | Configure the project's Jev model |
| `paca project jev test [project]` | Test the project's Jev model |
| `paca project list` | List projects |
| `paca project move [project]` | Move a project to a group ("none" takes it out) |
| `paca project shortlist` | The projects you starred or opened lately |
| `paca project star [project]` | Star or unstar a project |
| `paca project stats` | Task counts across projects |
| `paca project trend` | Created and completed tasks over time |
| `paca project view [project]` | Show a project |

## paca repo

Linked repositories. [Arguments and flags of paca repo](/docs/cli/commands/repo/).

| Command | What it does |
|---|---|
| `paca repo assign <repo> <kind> <number>` | Set assignees |
| `paca repo clone <repo> [directory]` | Clone a linked repository |
| `paca repo comment <repo> <kind> <number>` | Comment |
| `paca repo comments <repo> <kind> <number>` | Comments (kind: issue or change_request) |
| `paca repo credential read <repo>` | A short-lived read credential |
| `paca repo credential write <repo>` | A short-lived push credential |
| `paca repo edit <repo>` | Change its description |
| `paca repo file <repo>` | Read a file of the repository |
| `paca repo label <repo> <kind> <number>` | Add labels |
| `paca repo link` | Link a repository |
| `paca repo list` | Linked repositories |
| `paca repo reconnect <repo>` | Use another connection |
| `paca repo search <repo>` | Search the code |
| `paca repo unlink <repo>` | Unlink a repository |
| `paca repo webhook <repo>` | Register its webhook |

## paca role

Roles. [Arguments and flags of paca role](/docs/cli/commands/role/).

| Command | What it does |
|---|---|
| `paca role actions` | Actions a project role can grant |
| `paca role attributes` | Attributes a condition can use |
| `paca role create` | Create a role |
| `paca role delete <role>` | Delete a role |
| `paca role edit <role>` | Change a role |
| `paca role list` | List project roles |
| `paca role simulate` | What a policy would allow |
| `paca role validate` | Check a policy |
| `paca role view <role>` | Show a role |

## paca search

Search projects, tasks and documents. [Arguments and flags of paca search](/docs/cli/commands/search/).

| Command | What it does |
|---|---|
| `paca search` | Search projects, tasks and documents |

## paca self

What the signed-in agent can see. [Arguments and flags of paca self](/docs/cli/commands/self/).

| Command | What it does |
|---|---|
| `paca self conversation <conversation>` | A conversation the agent can read |
| `paca self events <conversation>` | Its messages |
| `paca self permissions` | The signed-in agent's global permissions |
| `paca self projects` | Projects the signed-in agent is in |

## paca server

About the server. [Arguments and flags of paca server](/docs/cli/commands/server/).

| Command | What it does |
|---|---|
| `paca server branding` | Workspace name and colours |
| `paca server health` | Whether the server is up |
| `paca server releases` | Release notes |
| `paca server version` | Server version and updates |

## paca sprint

Sprints. [Arguments and flags of paca sprint](/docs/cli/commands/sprint/).

| Command | What it does |
|---|---|
| `paca sprint complete <sprint>` | Complete a sprint |
| `paca sprint create` | Create a sprint |
| `paca sprint delete <sprint>` | Delete a sprint |
| `paca sprint edit <sprint>` | Change a sprint |
| `paca sprint list` | List sprints |
| `paca sprint view <sprint>` | Show a sprint |

## paca status

Task statuses. [Arguments and flags of paca status](/docs/cli/commands/status/).

| Command | What it does |
|---|---|
| `paca status create` | Create a status |
| `paca status delete <status>` | Delete a status |
| `paca status edit <status>` | Change a status |
| `paca status list` | List task statuses |
| `paca status reorder` | Set the order of statuses |
| `paca status set-default <status>` | Make a status the default |

## paca task

Tasks. [Arguments and flags of paca task](/docs/cli/commands/task/).

| Command | What it does |
|---|---|
| `paca task activity <task>` | Comments and history of a task |
| `paca task attach <task> <file>...` | Attach files to a task |
| `paca task attachment delete <task> <attachment>` | Delete an attachment |
| `paca task attachment download <task> <attachment>` | Save a task attachment to a file (--output, else its name) |
| `paca task attachment folders <task>` | The folders of a task's attachments |
| `paca task attachment list <task>` | Files attached to a task, or in one of its folders |
| `paca task attachment mkdir <task>` | Create a folder for a task's attachments |
| `paca task attachment read <task> <attachment>` | Print an attachment |
| `paca task attachment url <task> <attachment>` | A download link |
| `paca task attachment view <task> <attachment>` | Show an attachment |
| `paca task board` | Tasks as a view groups them |
| `paca task bulk-delete` | Delete several tasks |
| `paca task bulk-edit` | Change several tasks |
| `paca task columns` | List the columns a board has by assignee, reporter, tags or a custom field |
| `paca task comment add <task>` | Comment on a task |
| `paca task comment delete <task> <comment>` | Delete a comment |
| `paca task comment edit <task> <comment>` | Change a comment |
| `paca task count` | Count tasks |
| `paca task create` | Create a task |
| `paca task delete <task>` | Delete a task |
| `paca task edit <task>` | Change a task ("none" clears a field) |
| `paca task git create-branch <task>` | Create a branch for a task |
| `paca task git link-branch <task>` | Link a branch |
| `paca task git link-pr <task>` | Link a pull request |
| `paca task git unlink-branch <task>` | Unlink a branch |
| `paca task git unlink-pr <task> <number>` | Unlink a pull request |
| `paca task git view <task>` | Pull requests and branches of a task |
| `paca task initiatives <task>` | Initiatives a task belongs to |
| `paca task key <key>` | Show a task by its key, in any project |
| `paca task link add <task>` | Link a task to another |
| `paca task link all` | Every link of one type between the project's tasks |
| `paca task link list <task>` | Links of a task |
| `paca task link remove <task> <link>` | Remove a link |
| `paca task list` | List tasks |
| `paca task mine` | Tasks assigned to you, in every project |
| `paca task number <number>` | Show a task by its number |
| `paca task tags` | List the tags in use |
| `paca task view <task>` | Show a task (id, number or KEY-12) |
| `paca task waiting` | Tasks waiting on you |
| `paca task write-with-ai <task>` | Ask an agent to write the description |

## paca type

Task types. [Arguments and flags of paca type](/docs/cli/commands/type/).

| Command | What it does |
|---|---|
| `paca type create` | Create a task type |
| `paca type delete <tasktype>` | Delete a task type |
| `paca type edit <tasktype>` | Change a task type |
| `paca type list` | List task types |
| `paca type set-default <tasktype>` | Make a task type the default |

## paca view

Views. [Arguments and flags of paca view](/docs/cli/commands/view/).

| Command | What it does |
|---|---|
| `paca view bulk-move <view>` | Move several tasks |
| `paca view config reset <view>` | Drop your own settings of a view |
| `paca view config set <view>` | Save your own settings of a view |
| `paca view create` | Create a view |
| `paca view delete <view>` | Delete a view |
| `paca view edit <view>` | Change a view |
| `paca view list` | List views |
| `paca view move <view> <task>` | Move a task |
| `paca view positions <view>` | Manual task order of a view |
| `paca view reorder` | Set the order of views |
| `paca view view <view>` | Show a view |

## paca workspace-file

Workspace files. [Arguments and flags of paca workspace-file](/docs/cli/commands/workspace-file/).

| Command | What it does |
|---|---|
| `paca workspace-file download <file>` | Save a file (--output, else its name) |
| `paca workspace-file edit <node>` | Rename or move |
| `paca workspace-file list` | List workspace files |
| `paca workspace-file mkdir` | Create a folder |
| `paca workspace-file opened <node>` | Record that you opened a file |
| `paca workspace-file path <node>` | A file and its parents |
| `paca workspace-file purge <node>` | Delete for good |
| `paca workspace-file recent` | Recently opened files |
| `paca workspace-file relations <node>` | Where a file is used |
| `paca workspace-file restore <node>` | Restore from the trash |
| `paca workspace-file roots` | The file areas you can see |
| `paca workspace-file star <node>` | Star or unstar |
| `paca workspace-file starred` | Starred files |
| `paca workspace-file trash <node>` | Move to the trash |
| `paca workspace-file trashed` | Files in the trash |
| `paca workspace-file upload <file>...` | Upload files to the workspace |
| `paca workspace-file url <node>` | A download link |
| `paca workspace-file view <node>` | Show a file or folder |
