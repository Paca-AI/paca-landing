---
title: Static environments for agents in Paca
nav: Environments
description: Persistent containers in Paca where agent CLIs stay signed in and dev servers keep running, with a terminal, SSH, port forwards and previews.
updated: 2026-12-25
---

A static environment is a named container that stays. Files and running processes survive from one chat to the next, unlike the throwaway sandbox a built-in agent normally gets.

## What you can do with one

- Let agents work in it across many conversations, with several folders or repositories.
- Open a **terminal in the browser**.
- Connect over **SSH** to pair with an agent.
- **Forward ports** to open a dev server running inside it.
- Run **Provider CLI** agents, whose sign-in has to persist.

Create one under **Environments** in a project, then pick it when you start a chat or set it as an agent's default environment.

## Turn on SSH and port forwards

Both are off by default. On Docker Compose, give each a port range in `.env`:

```bash
SSH_BASTION_PORT_RANGE_START=2200
SSH_BASTION_PORT_RANGE_END=2299
PORT_FORWARD_RANGE_START=2300
PORT_FORWARD_RANGE_END=2399
```

Add your public key on the environment's page, then connect with the port it shows:

```bash
ssh -p <port> root@your-paca-host
```

After you add or remove a port forward on Docker, restart the environment to apply it.

## Limit what people can create

Anyone with `environments:write` chooses a new environment's image and size, and gets a shell in it. Bound that with `ENVIRONMENT_ALLOWED_IMAGES`, `ENVIRONMENT_MAX_CPU` and `ENVIRONMENT_MAX_MEMORY` ([configuration](/docs/configuration/)). `environments:connect` is the permission for a shell or SSH key.

## Comment on a running preview

The [browser extension](/docs/browser-extension/) lets you pin comments to elements of a forwarded page and turn them into tasks.
