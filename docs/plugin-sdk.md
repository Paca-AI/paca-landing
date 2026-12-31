---
title: Paca Plugin SDK
nav: Overview
description: Build Paca plugins: a Go backend that runs as WebAssembly, React screens, MCP tools and agent skills, described by one plugin.json.
updated: 2026-12-25
---

A Paca plugin adds features without forking Paca. It is one [`plugin.json` manifest](/docs/plugin-sdk/manifest/) plus any of four parts, so you build only what you need.

| Part | What it adds | Written with |
|---|---|---|
| [Backend](/docs/plugin-sdk/backend/) | HTTP routes, database tables, event handlers, automation nodes | Go compiled to WebAssembly, `github.com/Paca-AI/plugin-sdk-go` |
| [Screens](/docs/plugin-sdk/frontend/) | Panels, tabs, views and pages in the web app | React, `@paca-ai/plugin-sdk-react` |
| [MCP tools](/docs/plugin-sdk/mcp-tools/) | Tools that AI clients can call | TypeScript, `@paca-ai/plugin-sdk-mcp` |
| [Agent skills](/docs/plugin-sdk/skills/) | Instructions that agents load | `SKILL.md` files, no code |

A [Git provider](/docs/plugin-sdk/git-providers/) is a special kind of backend that connects another source-control platform to Paca.

## Start from the example

[paca-plugin-example](https://github.com/Paca-AI/paca-plugin-example) uses every part of the SDK and installs as it is. [Build your first plugin](/docs/plugin-sdk/quickstart/) starts from it.

## Where plugins appear

| Extension point | Where it renders |
|---|---|
| `sidebar.general.section` | The main sidebar |
| `sidebar.project.section` | A project's sidebar |
| `task.detail.section` | Below a task's description |
| `task.detail.tab` | A tab next to Activity on a task |
| `view` | A view of a project, next to the board and table views |
| `project.settings.tab` | A tab in project settings |
| `user.settings.tab` | A person's own preferences |
| `project.page` | A full page in a project's sidebar |
| `admin.page` | A full page in the administration sidebar |
| `app.page` | A page reached only by its address, for sign-in callbacks |

## What installing a plugin trusts it with

Install only plugins whose authors you trust.

- **Backend code** runs as WebAssembly. It has no access to the server's files and no direct network access. Outbound requests go through Paca, to the hosts its manifest lists.
- **It is not limited to one project.** A plugin can read core data across every project, and it writes only to its own tables. Sensitive columns such as password hashes come back as `***`, unless the manifest asks for them in `requestedSensitiveFields`.
- **Screens** run in the signed-in web app, in the same page as Paca.
- **MCP modules** run inside the MCP server process, with no sandbox.

Before installing a plugin that is not in the [marketplace catalog](https://github.com/Paca-AI/paca-plugins), read its `plugin.json`.

## Questions

### What language are Paca plugins written in?

The backend is Go, compiled to WebAssembly. Screens are React with TypeScript, MCP tools are TypeScript, and agent skills are Markdown.

### Does a plugin need all four parts?

No. A plugin can be a folder of skills with a manifest, or screens with no backend.

### Can I use a plugin without publishing it?

Yes. Install it on your own instance from a folder. Publishing to the [marketplace](/docs/plugin-sdk/publish/) is a separate step.
