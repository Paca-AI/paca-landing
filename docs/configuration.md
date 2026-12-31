---
title: Paca configuration reference
nav: Configuration
description: Set up a self-hosted Paca: the public URL and TLS, an external database or S3 storage, email, sign-in, agent sandboxes and login throttling.
updated: 2026-12-25
---

A Docker Compose install reads its settings from `.env` in the installation directory. Edit the file, then apply it with `docker compose --env-file .env up -d`. Helm uses [values](/docs/kubernetes/) for the same settings.

## Address and HTTPS

| Variable | What it does |
|---|---|
| `PUBLIC_URL` | The address people use, with no trailing slash. Sign-in callbacks, passkeys and OAuth are built from it |
| `SITE_ADDRESS` | Domain or IP address Caddy should serve with HTTPS. Unset or `:80` serves plain HTTP |
| `COOKIE_SECURE` | `true` when Paca is served over HTTPS |
| `CORS_ORIGINS` | Extra origins allowed to open the live-update connection with your session, for example when the web app is served from elsewhere |
| `GIT_WEBHOOK_PUBLIC_URL` | Where Git platforms send webhooks, if it differs from `PUBLIC_URL` |
| `PASSKEY_RP_ID` | Set only to share passkeys across subdomains. Changing it invalidates registered passkeys |

## Secrets

| Variable | What it does |
|---|---|
| `JWT_SECRET` | Signs sessions |
| `ENCRYPTION_KEY` | 64 hex characters. Encrypts model API keys and plugin secrets at rest. Back it up |
| `INTERNAL_API_KEY` | Shared between the API and the agent runner. Required even without the agent runner |
| `ADMIN_USERNAME`, `ADMIN_PASSWORD` | The first administrator. Changing the password here does not change an existing account |

## Database, cache and storage

| Variable | What it does |
|---|---|
| `DATABASE_URL` | External PostgreSQL. Scale the bundled `postgres` to 0 |
| `POSTGRES_PASSWORD` | Password of the bundled PostgreSQL |
| `REDIS_URL` | External Redis 6.2+ or Valkey. Scale the bundled `valkey` to 0 |
| `VALKEY_PASSWORD` | Password of the bundled Valkey |
| `STORAGE_PROVIDER` | `rustfs` (bundled) or `s3` |
| `STORAGE_BUCKET`, `STORAGE_REGION` | Where files go |
| `STORAGE_ACCESS_KEY_ID`, `STORAGE_SECRET_ACCESS_KEY` | Storage credentials. With S3, leave both empty to use the server's IAM role |
| `BACKUP_ENABLED`, `BACKUP_DIR`, `BACKUP_CRON`, `BACKUP_RETENTION_DAYS` | [Database backups](/docs/upgrade-and-backup/) |

## OAuth sign-in and remote MCP

The install and upgrade scripts turn OAuth on when `PUBLIC_URL` is https or a loopback address. It is how the [CLI](/docs/cli/), agents on your computer and Claude connectors sign in.

| Variable | What it does |
|---|---|
| `PACA_OAUTH` | `no` keeps OAuth off. API keys and bridge tokens keep working |
| `OAUTH_ENABLED` | Turns OAuth on in the API |
| `OAUTH_HMAC_SECRET` | Signs OAuth tokens, at least 32 bytes (`openssl rand -base64 48`) |
| `OAUTH_HMAC_SECRET_PREVIOUS` | Retired secrets still accepted while you rotate |
| `PACA_REMOTE_MCP` | `yes` or `no`: serve `/mcp` for [Claude connectors](/docs/mcp-server/) |

With `OAUTH_ENABLED=true`, a plain http `PUBLIC_URL` on a real host or a short secret stops the API from starting.

## Agent environments

| Variable | What it does | Default |
|---|---|---|
| `SSH_BASTION_PORT_RANGE_START`, `_END` | Host ports for SSH into [environments](/docs/environments/) | off |
| `PORT_FORWARD_RANGE_START`, `_END` | Host ports for port forwards | off |
| `PORT_FORWARD_HOST` | Host name shown for forwarded ports | your public host |
| `ENVIRONMENT_ALLOWED_IMAGES` | Custom images people may use, comma-separated | any |
| `ENVIRONMENT_MAX_CPU` | Largest CPU limit | `8` |
| `ENVIRONMENT_MAX_MEMORY` | Largest memory limit | `16Gi` |
| `ENVIRONMENT_MAX_DISK_GB` | Largest disk (enforced on Kubernetes) | `100` |

## Private network access

Plugins and Jev AI cannot reach private addresses unless you list the host.

| Variable | What it does |
|---|---|
| `PLUGIN_FETCH_PRIVATE_HOSTS` | Hosts plugins may reach, such as a self-hosted GitLab |
| `JEV_PRIVATE_HOSTS` | Hosts allowed as a Jev AI base URL |

The full list, with the reasoning behind each, is in the [deployment guide](https://github.com/Paca-AI/paca/blob/master/deploy/README.md).
