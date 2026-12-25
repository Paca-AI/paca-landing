---
title: The plugin.json manifest
nav: Manifest
description: Every field of a Paca plugin's plugin.json: routes, events, permissions, extension points, MCP tools, skills and automation nodes.
updated: 2026-12-25
---

`plugin.json` tells Paca what a plugin is and what it adds. Paca reads it when the plugin is installed or updated, and refuses a manifest that breaks the rules below.

```json
{
  "id": "com.acme.time-sheet",
  "displayName": "Time sheet",
  "description": "Weekly time sheets for a project.",
  "version": "0.1.0",
  "minCoreVersion": "0.20.0",

  "customPermissions": [
    { "key": "time_sheet:manage", "label": "Manage time sheets", "scope": "project" }
  ],

  "backend": {
    "routes": [{ "method": "GET", "path": "/projects/:projectId/entries" }],
    "eventSubscriptions": ["task.deleted"]
  },

  "frontend": {
    "remoteEntryUrl": "/plugins/com.acme.time-sheet/assets/remoteEntry.js",
    "extensionPoints": [{ "point": "task.detail.section", "component": "TaskTime", "order": 20 }]
  },

  "mcp": { "remoteEntryUrl": "/plugins-mcp/com.acme.time-sheet/mcp.js" },

  "skills": {
    "baseUrl": "/plugins-skills/com.acme.time-sheet",
    "names": ["paca-time-report"]
  }
}
```

## Identity

| Field | Meaning |
|---|---|
| `id` | Reverse-domain id: dot-separated parts of letters, digits, `_` and `-`, at most 128 characters. It appears in URLs, folder names and the database schema, so keep it stable. |
| `displayName` | The name shown in the app |
| `description` | One line about the plugin |
| `version` | Semantic version of the plugin |
| `minCoreVersion` | Lowest Paca version it works with, as `X.Y.Z`. Older instances refuse the install with `PLUGIN_INCOMPATIBLE_HOST_VERSION`. |
| `capabilities` | Special roles, such as `git-provider` |

## Permissions

| Field | Meaning |
|---|---|
| `customPermissions` | Permissions your plugin adds to the role editor. Each `key` is `<namespace>:<verb>`, where the namespace is the last part of your id with `-` turned into `_`. `scope` is `project` (default), `global` or `both`. |
| `permissions` | Host capabilities. Paca checks two of them: `email.send` and `users.password_set_token.issue`. |

`customPermissions` entries also take `description`, and `labels` and `descriptions` maps with translations.

## Backend

| Field | Meaning |
|---|---|
| `routes` | The HTTP routes Paca serves under `/api/v1/plugins/{id}/`. See [route policy](#route-policy). |
| `eventSubscriptions` | [Event](/docs/plugin-sdk/backend/#events) names your backend receives, exactly as written: no wildcards |
| `allowedOutboundDomains` | Hostnames the backend may call. `*` allows any public HTTPS host. |
| `allowedConfigKeys` | Host settings the backend may read: `PUBLIC_URL`, `ENCRYPTION_KEY`. The key needs an administrator's approval. |
| `sensitiveFields` | Columns of your own tables, by table, that other plugins read as `***` |
| `requestedSensitiveFields` | Masked columns elsewhere that you need, as `table.column` or `pluginId:table.column` |
| `concurrency` | How many [instances](/docs/plugin-sdk/backend/#concurrency-and-limits) may run at once, 0 to 16 |

Database migrations are not listed: Paca runs the SQL files shipped with the plugin.

## Route policy

Each route takes a `method`, a `path` with `:name` parameters, and a `middlewares` chain that Paca applies before your code runs.

| Middleware | Effect |
|---|---|
| `authn` | The caller must be signed in or use an API key |
| `optionalAuthn` | Identifies the caller if it can, and lets anonymous requests through |
| `requireFreshPassword` | Refuses accounts that must change their password |
| `requireJWTAuth` | Refuses API keys |
| `requireActions` | The caller needs every action in `actions`. `scope` is `global` (default) or `project`, and `projectParam` names the path parameter (default `projectId`). |

A route with no `middlewares` gets `authn` and `requireFreshPassword`: any signed-in account can call it. Add `requireActions` whenever a route reads or changes something a role should control. Paths under `/_git` are reserved for [Git providers](/docs/plugin-sdk/git-providers/).

## Frontend

| Field | Meaning |
|---|---|
| `remoteEntryUrl` | The Module Federation entry: a path under `/plugins/`, or an `https://` URL |
| `extensionPoints[]` | `point`, `component`, `label`, `order`, `requiredPermission`, and `labels` for translations |
| `navItems[]` | A sidebar entry and URL for a full page: `scope` (`project`, `admin` or `app`), `slug`, `label`, `icon`, `component`, `order`, `requiredPermission` |

`requiredPermission` is an action such as `tasks:write` or your own `time_sheet:manage`. The app hides the item from people who lack it. Your routes still have to check it.

## MCP and skills

| Field | Meaning |
|---|---|
| `mcp.remoteEntryUrl` | The [MCP module](/docs/plugin-sdk/mcp-tools/) |
| `mcp.toolContextHooks` | Core tools, such as `get_task`, whose results your module adds to |
| `skills.baseUrl`, `skills.names` | Where the [skills](/docs/plugin-sdk/skills/) are served, and their folder names |
| `skills.routes` | Rows that point the core `paca` skill to yours |

## Automation

`automation.triggers`, `automation.conditions` and `automation.actions` add [automation nodes](/docs/plugin-sdk/backend/#automation-nodes). Each entry has a `type` that starts with your namespace and a dot (`time_sheet.entry_added`), a `label`, an optional `configSchema` (JSON Schema for the node's form), and for triggers an `eventTopic`.
