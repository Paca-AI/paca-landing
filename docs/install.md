---
title: Install Paca with Docker Compose
nav: Install
description: Install Paca on any Linux server with Docker using one script, interactively or unattended. Requirements, ports, first sign-in and building from source.
updated: 2026-12-25
---

The install script is the quickest way to self-host Paca. It downloads the Compose file and Caddyfile of the latest release, writes a `.env` with strong random secrets and starts the stack. You do not need to clone the repository.

## Requirements

- A Linux server with Docker and Docker Compose.
- For HTTPS on a public domain: DNS pointing at the server, with ports 80 and 443 reachable from the internet.

## Run the installer

```bash
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install.sh -o install.sh
bash install.sh
```

The installer asks about the database, storage, address and HTTPS, and AI agents. It installs into `./paca` and prints the web address and admin username at the end. If it generated the admin password or encryption key, it prints them too.

> **Save your encryption key.** `ENCRYPTION_KEY` in `.env` encrypts stored API keys and plugin secrets. You need the same key to restore or move the database.

Next: [sign in and create your first project](/docs/quickstart/).

## Unattended install

Set `PACA_YES=1` to skip every prompt. It is required for CI, scripts and AI agents, because without it the script waits for keyboard input.

```bash
PACA_YES=1 bash <(curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install.sh)
```

Set variables to change the defaults:

```bash
PACA_YES=1 \
PACA_ADDRESS=paca.example.com \
ADMIN_PASSWORD='a-strong-password' \
bash install.sh
```

| Variable | What it sets | Default |
|---|---|---|
| `PACA_DIR` | Installation directory | `./paca` |
| `PACA_VERSION` | Release to install | `latest` |
| `PACA_ADDRESS` | Domain or IP address Paca is reached at | `localhost` |
| `PACA_HTTPS` | `yes` or `no` (ignored for `localhost`) | `yes` |
| `ADMIN_USERNAME` | First administrator | `admin` |
| `ADMIN_PASSWORD` | Its password, at least 8 characters | generated |
| `DATABASE_URL` | Use an external PostgreSQL | bundled PostgreSQL |
| `REDIS_URL` | Use an external Redis or Valkey | bundled Valkey |
| `STORAGE_PROVIDER` | `rustfs` or `s3` for files | `rustfs` |
| `PACA_AGENT_RUNNER` | Include the service that runs agents | `yes` |
| `PACA_REMOTE_MCP` | Serve `/mcp` for [Claude connectors](/docs/mcp-server/) | `yes` |

Every other setting is listed in [configuration](/docs/configuration/).

## HTTPS

Give the installer a real domain and Caddy gets and renews a Let's Encrypt certificate. For an IP address or a private name, Caddy signs one with its own local authority, and browsers will warn that it is not trusted. Choose plain HTTP when another proxy in front of Paca already handles TLS.

## Manual Docker Compose setup

Use this if you prefer to write `.env` yourself. Download the two files:

```bash
mkdir -p paca/caddy && cd paca
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/docker-compose.yml -o docker-compose.yml
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/Caddyfile -o caddy/Caddyfile
```

Create `.env` next to them. Generate each secret with `openssl rand -hex 32`.

```bash
JWT_SECRET=
ADMIN_PASSWORD=
POSTGRES_PASSWORD=
VALKEY_PASSWORD=
STORAGE_ACCESS_KEY_ID=
STORAGE_SECRET_ACCESS_KEY=
INTERNAL_API_KEY=
ENCRYPTION_KEY=
PUBLIC_URL=http://your-domain-or-ip
```

Start the stack:

```bash
docker compose --env-file .env up -d
```

To leave a bundled service out, scale it to zero, for example with an external database and no agents:

```bash
docker compose --env-file .env up -d --scale postgres=0 --scale agent-runner=0
```

## Questions

### How do I install Paca without answering prompts?

Run the installer with `PACA_YES=1`. Every unset value gets a safe default and random secrets are generated.

### Where does the installer keep my settings?

In `.env` inside the installation directory (`./paca` unless you set `PACA_DIR`). Running the installer again keeps that file.

### Does Paca run on ARM servers?

Yes. Release images are built for amd64 and ARM64.
