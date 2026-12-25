---
title: Extend Paca with plugins
nav: Plugins
description: Install Paca plugins from the in-app Marketplace for Git providers, BDD, checklists, dashboards, time logging, webhooks and email.
updated: 2026-12-25
---

Paca keeps a small core and adds the rest through plugins. A plugin can add views and panels, API routes, automation nodes, MCP tools and agent skills.

## Install a plugin

Open **Administration → Plugins → Marketplace** and install the plugin you want. If it asks for the key that decrypts stored secrets, you are asked to approve that first.

## Official plugins

| Plugin | Adds |
|---|---|
| GitHub | GitHub App or token connections, repository access and webhooks |
| GitLab | Access-token identities, project access and webhooks |
| Gitea / Forgejo | Access-token identities and repository access |
| Bitbucket Cloud | API-token and access-token identities and repository access |
| BDD Scenarios | Given, When, Then acceptance criteria on tasks |
| Checklist | Named checklists on tasks |
| Dashboard | Panels with charts, tables and text |
| Time Logging | Time on tasks, with totals per member |
| Webhooks | HTTP webhooks on task activity |
| SMTP Email | Invites, assignments and mentions through your mail server |

## What a plugin can reach

Install only plugins you trust. Backend code runs as WebAssembly with no access to the server's files and no direct network access, but it is not limited to one project: it can read data across all of them. Screens run in the web app itself. A plugin cannot reach private network addresses unless you list the host in `PLUGIN_FETCH_PRIVATE_HOSTS`.

[What installing a plugin trusts it with](/docs/plugin-sdk/#what-installing-a-plugin-trusts-it-with) has the details.

## Build one

The [Plugin SDK](/docs/plugin-sdk/) docs take you from the example plugin to the marketplace.
