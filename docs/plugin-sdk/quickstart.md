---
title: Build your first Paca plugin
nav: Your first plugin
description: Install the example Paca plugin on a local instance, then change its Go route and React panel, and test the backend without a server.
updated: 2026-12-25
---

You will install the example plugin on a local Paca, see it on a task, and learn what to change to make it yours.

## What you need

- Go 1.24 or later and [TinyGo](https://tinygo.org/getting-started/install/), to build the backend
- [Bun](https://bun.sh), to build the screens and MCP tools
- `jq`, which the install script uses
- Paca running locally from a clone of its repository, so the plugin folders are on your machine
- An [API key](/docs/api/) of an account that can manage plugins

```bash
git clone https://github.com/Paca-AI/paca.git
git clone https://github.com/Paca-AI/paca-plugin-example.git
cd paca
docker compose -f deploy/docker-compose.dev.yml up -d
```

This development stack serves Paca at `http://localhost:3000`.

## Install the example

From the `paca` folder:

```bash
./scripts/install-local-plugin.sh ../paca-plugin-example --api-url http://localhost:3000 --api-key <your-api-key>
```

The script builds each part, copies the results into `plugins/local/`, and registers the plugin through the API. Run it again after a change. It asks before updating a plugin that is already installed.

Open a task: a **Hello Task Detail** panel sits below the description. The plugin also adds sidebar sections, a project view and a settings tab.

## What is in the folder

```
paca-plugin-example/
  plugin.json          the manifest
  backend/             Go: main.go, plugin.go, migrations/
  frontend/            React components, built with Module Federation
  mcp/                 MCP tools
  skills/              one folder per skill, each with a SKILL.md
```

## Add a route

A route has to be declared in the manifest and registered in code. Paca refuses a request that matches no declared route.

```json
"backend": {
  "routes": [
    {
      "method": "GET",
      "path": "/projects/:projectId/greeting",
      "middlewares": [
        { "name": "authn" },
        { "name": "requireFreshPassword" },
        { "name": "requireActions", "scope": "project", "actions": ["projects:read"] }
      ]
    }
  ]
}
```

```go
func (p *examplePlugin) Init(ctx *plugin.Context) error {
    ctx.Route("GET", "/greeting", p.greeting) // matches /projects/:projectId/greeting
    return nil
}

func (p *examplePlugin) greeting(req *plugin.Request, res *plugin.Response) {
    res.JSON(200, map[string]any{
        "success": true,
        "data":    "Hello from project " + req.Caller.ProjectID,
    })
}
```

The route answers at `/api/v1/plugins/com.paca.example/projects/<project-id>/greeting`. Wrap results in `success` and `data` as above: the React and MCP clients return what is in `data`.

## Show it on a task

```tsx
import { PluginApiClient } from "@paca-ai/plugin-sdk-react";
import { useEffect, useState } from "react";

export default function Greeting({ projectId }: { projectId: string }) {
  const [text, setText] = useState("");

  useEffect(() => {
    const api = new PluginApiClient({
      baseUrl: `${window.location.origin}/api/v1`,
      projectId,
      fetch: (url, init) => window.fetch(url, { ...init, credentials: "include" }),
    });
    api.pluginGet<string>("com.paca.example", `/projects/${projectId}/greeting`).then(setText);
  }, [projectId]);

  return <p>{text}</p>;
}
```

Export it in `frontend/vite.config.ts` under `exposes`, then add it to `frontend.extensionPoints` in the manifest:

```json
{ "point": "task.detail.section", "component": "Greeting", "order": 20 }
```

## Test the backend without Paca

The `plugintest` package gives your handlers an in-memory database, key-value store and config:

```go
func TestGreeting(t *testing.T) {
    tc := plugintest.NewContext(t)

    var p examplePlugin
    if err := p.Init(tc.PluginContext()); err != nil {
        t.Fatal(err)
    }

    res := tc.Call("GET", "/greeting", plugintest.Request{
        Caller: plugin.CallerIdentity{ProjectID: "proj-1"},
    })
    if res.StatusCode != 200 {
        t.Fatalf("got %d: %s", res.StatusCode, res.BodyString())
    }
}
```

```bash
cd backend && go test ./...
```

## Make it yours

Give the plugin its own id before you publish it. Replace `com.paca.example` everywhere, rename the `example:manage` permission to match the last part of the new id (`com.acme.time-sheet` gives `time_sheet:manage`), and prefix your skills with `paca-`.

Next: the [manifest](/docs/plugin-sdk/manifest/), the [backend](/docs/plugin-sdk/backend/) and the [screens](/docs/plugin-sdk/frontend/).
