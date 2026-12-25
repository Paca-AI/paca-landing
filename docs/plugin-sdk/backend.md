---
title: Plugin backends in Go
nav: Backend
description: The Paca Go plugin SDK: routes, database, key-value store, events, outbound requests, automation nodes, limits and tests for WebAssembly backends.
updated: 2026-12-25
---

A backend is a Go program compiled to WebAssembly. Paca loads it, serves its routes, delivers events to it and gives it a database schema of its own.

```bash
go get github.com/Paca-AI/plugin-sdk-go
```

## Entry point

Implement `Init` and `Shutdown`, and call `plugin.Run` from `init()`:

```go
//go:build wasip1

package main

import plugin "github.com/Paca-AI/plugin-sdk-go"

type timeSheet struct {
    db  *plugin.DB
    log *plugin.Logger
}

func (p *timeSheet) Init(ctx *plugin.Context) error {
    p.db = ctx.DB()
    p.log = ctx.Log()

    ctx.Route("GET", "/entries", p.list)
    ctx.On("task.deleted", p.onTaskDeleted)
    return nil
}

func (p *timeSheet) Shutdown() {}

func init() { plugin.Run(&timeSheet{}) }
func main() {}
```

Build it with TinyGo:

```bash
tinygo build -target=wasip1 -buildmode=c-shared -o backend.wasm .
```

`-buildmode=c-shared` is required. Without it the plugin compiles but fails on its first call. Standard Go also works (`GOOS=wasip1 GOARCH=wasm go build -buildmode=c-shared`) when TinyGo lacks a part of the standard library you need, at the cost of a much larger module and more memory on the server.

## Routes, requests and responses

Declare each route in the [manifest](/docs/plugin-sdk/manifest/#route-policy) and register it with `ctx.Route`. It is served at `/api/v1/plugins/{pluginId}/{path}`. A handler registered as `/entries` also answers `/projects/:projectId/entries`.

```go
func (p *timeSheet) list(req *plugin.Request, res *plugin.Response) {
    rows, err := p.db.Query(
        "SELECT id, minutes FROM entries WHERE project_id = $1",
        req.Caller.ProjectID,
    )
    if err != nil {
        p.log.Error("list entries: " + err.Error())
        res.Error(500, "could not list entries")
        return
    }
    res.JSON(200, map[string]any{"success": true, "data": rows.Rows})
}
```

| On the request | Gives you |
|---|---|
| `req.PathParam("id")` | A `:id` path parameter |
| `req.QueryParam("from")` | A query parameter |
| `plugin.JSONBody[T](req)` | The body decoded into `T` |
| `req.Caller` | `UserID`, `CallerID` (the project member), `CallerRole` and `ProjectID` |

`Caller.ProjectID` is filled in on routes with a project-scoped `requireActions`. Answer with `res.JSON`, `res.Text`, `res.NoContent` or `res.Error`.

## Database

Your plugin has its own PostgreSQL schema, and table names without a schema resolve there first.

- `db.Query(sql, args...)` returns `Columns` and `Rows`. It runs read-only.
- `db.Exec(sql, args...)` returns the number of rows changed, and can write only to your own tables.
- Use `$1`, `$2` placeholders for every value.
- Core tables can be read, with sensitive columns masked.

A query is not limited to the current project, so filter by `project_id` yourself.

### Migrations

Put numbered SQL files in `backend/migrations/`, for example `0001_create_entries.sql`. Paca runs new ones when the plugin is installed or upgraded. A migration may create tables, indexes and types in your schema, with foreign keys to `public.projects`, `public.tasks` and `public.project_members`. Functions, triggers, views and row-level security are refused.

```sql
CREATE TABLE entries (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL,
  task_id    UUID NOT NULL,
  minutes    INT  NOT NULL
);
CREATE INDEX ON entries (project_id);
```

## Key-value store and cache

- `ctx.KV()` keeps strings with no expiry: `Get`, `Set`, `Delete`.
- `ctx.Cache()` keeps strings for a time: `Set(key, value, ttl)`. A `Get` can miss at any moment, so be able to compute the value again.

## Events

List the names in `backend.eventSubscriptions` and handle each with `ctx.On`. `plugin.JSONPayload[T](evt)` decodes the payload.

| Area | Events |
|---|---|
| Tasks | `task.created`, `task.updated`, `task.deleted`, `task.attachment.added`, `task.attachment.removed`, `task.comment.added`, `task.comment.updated`, `task.comment.deleted` |
| Documents | `doc.created`, `doc.updated`, `doc.moved`, `doc.deleted`, `doc.comment.added`, `doc.comment.updated`, `doc.comment.deleted` |
| Accounts | `user.created`, `user.password_reset` |

Sprint changes are not delivered to plugins.

### Notification events

These are published once for each recipient, so a plugin can deliver them by email or chat: `notification.assigned`, `notification.mentioned`, `notification.task_description_mentioned`, `notification.doc_mentioned`, `notification.question` and `notification.automation`.

Each payload has `recipient_account_id`, `recipient_email`, `recipient_name`, `actor_name`, `link_url` and `entity_title`. Questions and automation messages add `message`. Send them only to the recipient.

### Publish your own

`plugin.EmitEvent("time_sheet.entry_added", payload)` sends an event to open browsers and can start an automation. The name has to start with your plugin id or its short namespace.

## Outbound requests

```go
res, err := plugin.Fetch("GET", "https://api.example.com/rates", map[string]string{"Accept": "application/json"}, "")
```

The host must be in `allowedOutboundDomains`, the URL must be `https`, and private network addresses are blocked. An operator can open specific internal hosts with `PLUGIN_FETCH_PRIVATE_HOSTS`.

## Settings, permissions and logs

- `ctx.Config().Get("PUBLIC_URL")` reads a host setting listed in `allowedConfigKeys`. Only `PUBLIC_URL` and `ENCRYPTION_KEY` exist. Keep your own settings in your tables.
- `ctx.Permissions().Check("time_sheet:manage")` tells you whether the caller may do something.
- `ctx.Log()` has `Debug`, `Info`, `Warn` and `Error`.

## Automation nodes

A plugin can add conditions and actions to [automations](/docs/automation/). Declare them under `automation` in the manifest, then register a handler for each type:

```go
ctx.Action("time_sheet.start_timer", func(req *plugin.ActionRequest) plugin.ActionResult {
    // req.Config is the node's form, req.Task the task, req.ProjectID the project
    return plugin.ActionResult{Applied: true}
})
ctx.Condition("time_sheet.over_budget", func(req *plugin.ConditionRequest) plugin.ConditionResult {
    return plugin.ConditionResult{Matched: false}
})
```

`req.IdempotencyKey` is stable for one node in one run. Store it if repeating the action would do harm.

## Concurrency and limits

A plugin runs one instance, so calls queue. Set `backend.concurrency` to run several at once, if nothing one call needs is left in memory by another.

| Limit | Default | Setting |
|---|---|---|
| Time for one call | 5 seconds | `PLUGINS_MAX_CALL_DURATION` |
| Memory per instance | 64 MiB | `PLUGINS_MAX_MEMORY_PAGES` |
| Request body or event payload | 1 MiB | `PLUGINS_MAX_REQUEST_BODY_BYTES` |
| Instances per plugin | 4 | `PLUGINS_MAX_INSTANCES` |

## Tests

`plugintest.NewContext(t)` runs your plugin with in-memory backends, on your machine, with no WebAssembly. Seed rows with `tc.DB.SeedRows`, call a route with `tc.Call`, and run nodes with `tc.RunAction` and `tc.EvaluateCondition`. [Build your first plugin](/docs/plugin-sdk/quickstart/#test-the-backend-without-paca) has a complete test.
