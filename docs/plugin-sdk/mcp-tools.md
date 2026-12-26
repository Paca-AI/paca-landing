---
title: Add MCP tools from a plugin
nav: MCP tools
description: Ship MCP tools with a Paca plugin: the PluginMCPEntry interface, calling your routes, adding context to core tools and building the bundle.
updated: 2026-12-25
---

A plugin can give AI clients new tools. The [Paca MCP server](/docs/mcp-server/) loads your module when it starts and lists your tools beside its own.

```bash
npm install @paca-ai/plugin-sdk-mcp
```

## The entry module

The default export describes the tools and handles the calls:

```ts
import type { PluginMCPEntry } from "@paca-ai/plugin-sdk-mcp";
import { PluginAPIClient, textResult, errorResult } from "@paca-ai/plugin-sdk-mcp";

const entry: PluginMCPEntry = {
  tools: [
    {
      name: "time_sheet_list_entries",
      description: "List the time logged on a task.",
      inputSchema: {
        type: "object",
        properties: {
          project_id: { type: "string" },
          task_id: { type: "string" },
        },
        required: ["project_id", "task_id"],
      },
    },
  ],

  async handleToolCall(name, args, context) {
    const api = new PluginAPIClient(context);
    const { project_id, task_id } = args as { project_id: string; task_id: string };

    try {
      const entries = await api.pluginGet(`projects/${project_id}/tasks/${task_id}/entries`);
      return textResult(JSON.stringify(entries, null, 2));
    } catch (err) {
      return errorResult(err instanceof Error ? err.message : String(err));
    }
  },
};

export default entry;
```

Tool names must match `[a-z][a-z0-9_]*` and be unique across installed plugins, so start them with your plugin's name.

`PluginAPIClient` has `pluginGet`, `pluginPost`, `pluginPatch` and `pluginDelete` for your routes, and `coreGet` for the [Paca API](/docs/api/). It signs requests with the MCP server's credential, so a tool can do what that account can do.

## Add to what core tools answer

A module can append text to the result of a core tool such as `get_task`, so an assistant sees your data without asking for it:

```ts
async getToolContext(toolId, args, context) {
  if (toolId !== "get_task") return null;
  const { projectId, taskId } = args as { projectId: string; taskId: string };
  const api = new PluginAPIClient(context);
  const entries = await api.pluginGet<{ minutes: number }[]>(
    `projects/${projectId}/tasks/${taskId}/entries`,
  );
  return entries.length ? `## Time logged\n\n${entries.length} entries` : null;
},
```

Name the tools in the manifest as well, or the method is never called:

```json
"mcp": {
  "remoteEntryUrl": "/plugins-mcp/com.acme.time-sheet/mcp.js",
  "toolContextHooks": ["get_task"]
}
```

## Build a single file

The MCP server downloads your module and imports it on its own, so the bundle cannot import packages at run time. Bundle everything, the SDK included:

```ts
// vite.config.ts
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: { entry: "./src/index.ts", formats: ["es"], fileName: () => "mcp.js" },
    target: "es2022",
    rollupOptions: { external: [] },
  },
});
```

`remoteEntryUrl` is a path under `/plugins-mcp/` or an `https://` URL. The server does not follow redirects, refuses private addresses other than Paca's own, and refuses a module over 10 MiB.

## When something fails

A module that cannot be loaded is skipped with a warning, and the core tools keep working. The module runs inside the MCP server process with no sandbox. Restart the MCP server, or your AI client, to pick up a new version.
