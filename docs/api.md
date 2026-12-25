---
title: Paca REST API, API keys and service accounts
nav: API and keys
description: Authenticate to the Paca REST API with personal API keys or service accounts, and call any endpoint with curl or paca api.
updated: 2026-12-25
---

Everything in Paca goes through its REST API under `/api/v1`. Scripts and integrations authenticate with an API key, and are limited by the roles of the account that owns it.

## Get a key

| Key | Create it in | Acts as |
|---|---|---|
| Personal | **Account → API keys** | You |
| Service account | **Administration → Service Accounts** | A non-human account with its own roles, for CI and integrations |

A key is shown once. Give it an expiry where you can.

## Call the API

Send the key in the `X-API-Key` header, or as `Authorization: ApiKey <key>`.

```bash
curl -H "X-API-Key: $PACA_API_KEY" https://paca.example.com/api/v1/users/me
```

The same call with the [CLI](/docs/cli/):

```bash
paca api GET /users/me
```

Successful responses wrap the result:

```json
{ "success": true, "data": {}, "request_id": "..." }
```

Errors carry `success: false`, an `error_code` and a message. `403` means no role on the account allows the action.

## Give a service account access to a project

1. Create the service account in **Administration**.
2. Give it a role, and add it to each project it needs.
3. Create a key for it and store it as a secret in your CI.

An API key cannot create or list other keys, so a leaked key cannot mint more.

## Reference

The endpoints are described in the [HTTP API design](https://github.com/Paca-AI/paca/blob/master/docs/api/http-design.md). For most tasks the [command reference](/docs/cli/commands/) is quicker.
