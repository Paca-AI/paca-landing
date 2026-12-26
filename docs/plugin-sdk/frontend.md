---
title: Plugin screens in React
nav: Screens (React)
description: Build Paca plugin screens with React and Module Federation: extension points and their props, the API client, full pages and callbacks.
updated: 2026-12-25
---

A plugin's screens are React components, built as a Module Federation remote and loaded by the web app when a person first reaches them. Paca uses React 19.

```bash
bun add @paca-ai/plugin-sdk-react @tanstack/react-query
```

## Build setup

This is the setup of the [example plugin](https://github.com/Paca-AI/paca-plugin-example):

```ts
// vite.config.ts
import federation from "@originjs/vite-plugin-federation";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "com_acme_time_sheet",
      filename: "remoteEntry.js",
      exposes: { "./TaskTime": "./src/TaskTime.tsx" },
      shared: {
        react: { requiredVersion: "^19.0.0" },
        "react-dom": { requiredVersion: "^19.0.0" },
        "@tanstack/react-query": { requiredVersion: "^5.0.0" },
      },
    }),
  ],
  build: { target: "esnext", minify: false, cssCodeSplit: false },
});
```

Each name under `exposes`, without `./`, is a `component` you can register in the manifest. Export it as the module's default.

The manifest's `frontend.remoteEntryUrl` must be a path under `/plugins/` or an `https://` URL. `http://localhost` works for a dev server when Paca is also opened on `localhost`.

## What each extension point receives

| Extension point | Props |
|---|---|
| `sidebar.general.section` | none |
| `sidebar.project.section` | `projectId` |
| `task.detail.section`, `task.detail.tab` | `projectId`, `taskId`, `canEdit` |
| `project.settings.tab` | `projectId`, `canEdit` |
| `user.settings.tab` | `userId` |
| `view` | `api`, `ui`, `meta`, `projectId`, `viewId`, `tasks`, `statuses`, `taskTypes`, `canCreate`, `canEdit`, `searchQuery`, `onTaskClick` |
| `project.page` | `api`, `ui`, `meta`, `projectId` |
| `admin.page`, `app.page` | `api`, `ui`, `meta` |

Only views and full pages are given `api`, `ui` and `meta`. Elsewhere, create the client yourself:

```tsx
import { PluginApiClient } from "@paca-ai/plugin-sdk-react";

const api = new PluginApiClient({
  baseUrl: `${window.location.origin}/api/v1`,
  projectId,
  fetch: (url, init) => window.fetch(url, { ...init, credentials: "include" }),
});
```

In `ui`, `navigate` works. `toast` shows nothing yet and `confirm` always answers `false`, so bring your own confirmation dialog.

## API client

| Method | Returns |
|---|---|
| `listTasks(filters?)` | The first page of the project's tasks, up to 200 |
| `listTasksPage(filters?)` | One page with `next_cursor` |
| `getTask(taskId)`, `getProject()` | One task, the current project |
| `listMembers({ search, cursor, pageSize })` | One page of members |
| `pluginGet`, `pluginPost`, `pluginPatch`, `pluginDelete` | Your own routes, as `(pluginId, path)` |

Every method returns the `data` field of the response, so your routes should answer `{ "success": true, "data": … }`. Include `projects/<projectId>/` in the path of a project route.

## Caching with React Query

```tsx
import { PluginQueryClientProvider, usePluginQuery } from "@paca-ai/plugin-sdk-react";

export default function TaskTime({ projectId, taskId }: { projectId: string; taskId: string }) {
  return (
    <PluginQueryClientProvider>
      <Entries projectId={projectId} taskId={taskId} />
    </PluginQueryClientProvider>
  );
}
```

`usePluginQuery(pluginId, key, fn)` is `useQuery` with the key kept under your plugin id, so it cannot collide with Paca's or another plugin's.

## Full pages and callbacks

A page is a component registered at `project.page`, `admin.page` or `app.page`, plus a `navItems` entry that gives it a `slug`.

The `scope` of the entry decides the address and where the page is listed:

- `project`: `/projects/:projectId/plugins/:pluginId/:slug`, in the project sidebar
- `admin`: `/admin/plugins/:pluginId/:slug`, in the administration sidebar
- `app`: `/plugin-pages/:pluginId/:slug`, listed nowhere

Use an `app` page as the return address of an outside service, such as an OAuth sign-in. A redirect to a backend route fails when the person's short-lived session has expired, while a page renews it first. Set a `requiredPermission`, and treat the query string as untrusted.

A project settings tab can be linked to as `#plugin:<pluginId>` or `#plugin:<pluginId>:<component>`.

## Labels and errors

Add `labels` next to a `label` to translate it, for example `"labels": { "vi": "Thời gian" }`. Each component is wrapped in an error boundary, so one that fails shows an error in its own place and leaves the page working.
