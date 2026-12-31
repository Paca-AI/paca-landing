---
title: Deploy Paca on Kubernetes with Helm
nav: Kubernetes (Helm)
description: Deploy Paca on Kubernetes with the official Helm chart: required secrets, ingress, external database and object storage, agent sandboxes and upgrades.
updated: 2026-12-25
---

The Paca Helm chart deploys the same services as the Docker Compose stack: PostgreSQL, Valkey, object storage, the API, web and realtime services, a gateway and the agent runner. It is published as an OCI artifact, so you do not need the repository.

## Install the chart

1. Create a values file with your address and secrets. The chart refuses to render without them.

```yaml
publicUrl: "https://paca.example.com"

secrets:
  jwtSecret: "<openssl rand -hex 32>"
  adminPassword: "<a strong password>"
  encryptionKey: "<openssl rand -hex 32>"       # exactly 64 hex characters
  internalApiKey: "<openssl rand -hex 32>"
  postgresPassword: "<a strong password>"
  valkeyPassword: "<openssl rand -hex 32>"
  oauthHmacSecret: "<openssl rand -base64 48>"  # lets the CLI sign in with OAuth

rustfs:
  secret:
    rustfs:
      access_key: "<access key>"
      secret_key: "<secret key>"
```

2. Install into its own namespace.

```bash
kubectl create namespace paca
helm install paca oci://ghcr.io/paca-ai/charts/paca -n paca -f my-values.yaml
```

Add `--version` with a [release number](https://github.com/Paca-AI/paca/releases) without the leading `v` to pin a version.

3. Expose it: set `ingress.enabled: true` with `ingress.host`, or set `gateway.service.type: LoadBalancer`.

## Use your own database, cache or storage

| Service | Turn off the bundled one | Point at yours |
|---|---|---|
| PostgreSQL | `postgres.enabled: false` | `externalDatabaseUrl` |
| Valkey or Redis | `valkey.enabled: false` | `externalRedisUrl` |
| Object storage | `rustfs.enabled: false` and `storage.provider: s3` | `storage.endpoint` and storage credentials |

## Agent sandboxes

On Kubernetes, each agent conversation runs as a Job in a dedicated namespace (`<release-name>-sandbox` by default), and the chart grants the agent runner access to that namespace only. Sandbox containers run as root, so the namespace needs the Baseline Pod Security Standard or looser. Agents that are allowed to run Docker need a privileged sidecar; set `agentRunner.sandbox.dockerInSandbox: false` if your cluster forbids it.

## Remote MCP

Set `mcp.enabled: true` to serve `/mcp` for [Claude connectors](/docs/mcp-server/). It needs an https `publicUrl` and `secrets.oauthHmacSecret`.

## Backups

The chart has no backup job. Use your cluster's own tooling for PostgreSQL and object storage, and keep a copy of `encryptionKey`.

## Reference

Every value is documented in the [chart's README](https://github.com/Paca-AI/paca/blob/master/deploy/helm/README.md) and listed on [Artifact Hub](https://artifacthub.io/packages/helm/paca/paca).
