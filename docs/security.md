---
title: Account security in Paca
nav: Account security
description: Two-step verification, passkeys, signed-in devices, connected apps, API keys and IP allow-lists for self-hosted Paca accounts.
updated: 2026-12-25
---

Each person protects their account under **Account → Security**, and administrators can require the protections for chosen roles.

## Protect your account

| Feature | What it does |
|---|---|
| Two-step verification | A code from an authenticator app after your password, with one-time recovery codes |
| Passkeys | Fingerprint, face, screen lock or security key as the second step |
| Signed-in devices | Every browser and device signed in to your account; sign any of them out |
| Connected apps | Apps you let use Paca with OAuth, including MCP clients, the CLI and agents on your computers; disconnect any of them |
| API keys | Keys for scripts, under **Account → API keys** |

## Require it for a team

In **Administration → Settings → Login security**, choose the protected roles and:

- require two-step verification before password sign-in;
- limit password sign-in to an IP allow-list;
- turn on [SSO-only sign-in](/docs/single-sign-on/).

Sign-in attempts are rate limited, and accounts lock after repeated failures.

## Protect the server

- Serve Paca over [HTTPS](/docs/install/#https).
- Keep `ENCRYPTION_KEY` set and backed up.
- Do not expose the database, cache or object storage.

## Report a vulnerability

Follow the [security policy](https://github.com/Paca-AI/paca/blob/master/SECURITY.md). Please do not open a public issue.
