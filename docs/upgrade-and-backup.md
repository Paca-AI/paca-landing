---
title: Upgrade, back up and restore Paca
nav: Upgrades and backups
description: Upgrade a self-hosted Paca with upgrade.sh, pin a release, schedule PostgreSQL backups and restore them. Database migrations run automatically.
updated: 2026-12-25
---

Upgrade with the `upgrade.sh` script of the release you want. It saves copies of your Compose file, Caddyfile and `.env`, fetches the new ones, pulls images and restarts. Database migrations run automatically when the API starts.

## Upgrade

Back up first, then run this in the directory that holds `docker-compose.yml` and `.env`:

```bash
curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/upgrade.sh -o upgrade.sh
bash upgrade.sh
```

| Do this | Command |
|---|---|
| Upgrade to a given release | `PACA_VERSION=v1.2.3 bash upgrade.sh` |
| Upgrade without prompts | `PACA_YES=1 bash upgrade.sh` |
| See current and target version, change nothing | `PACA_YES=1 PACA_PROCEED=no bash upgrade.sh` |

The script re-applies your earlier choices, such as an external database or no agent runner, so you do not pass `--scale` again.

> Read the [release notes](https://github.com/Paca-AI/paca/releases) and the [upgrade notes](https://github.com/Paca-AI/paca/blob/master/docs/deployment/README.md) before moving across several releases.

## Upgrade on Kubernetes

```bash
helm upgrade paca oci://ghcr.io/paca-ai/charts/paca -n paca -f my-values.yaml
```

## Backups

A `db-backup` service writes a compressed `pg_dump` on a schedule and deletes old dumps. It works with the bundled or an external PostgreSQL.

```bash
BACKUP_ENABLED=true
BACKUP_DIR=./backups
BACKUP_CRON=0 2 * * *      # every day at 02:00 UTC
BACKUP_RETENTION_DAYS=7
```

The dumps cover the database only. Also back up your object storage (the uploaded files) and `.env`, which holds `ENCRYPTION_KEY`.

## Restore

With the bundled PostgreSQL:

```bash
gunzip -c backups/paca-<timestamp>.sql.gz | docker compose exec -T postgres psql -U paca -d paca
```

With an external database:

```bash
gunzip -c backups/paca-<timestamp>.sql.gz | psql "$DATABASE_URL"
```
