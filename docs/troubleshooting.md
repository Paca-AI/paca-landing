---
title: Troubleshoot Paca
nav: Troubleshooting
description: Fix common Paca problems, including an API that will not start, sign-in loops, CLI and OAuth errors, an agent bridge that stays offline and missing webhooks.
updated: 2026-12-25
---

Start with the logs of the service that fails:

```bash
docker compose logs --tail 100 api
```

## Questions

### Why won't the API start?

Check the log for the named setting. Common causes are a missing `JWT_SECRET`, `ADMIN_PASSWORD` or `INTERNAL_API_KEY`, or OAuth turned on with a plain http `PUBLIC_URL` on a real host, or an `OAUTH_HMAC_SECRET` shorter than 32 bytes.

### Why does signing in send me back to the sign-in page?

Over plain http, the browser drops a secure cookie. Serve Paca over HTTPS, or set `COOKIE_SECURE=false` if it really is plain http.

### Why does my browser warn about the certificate?

You reach Paca by IP address or a private name, so Caddy signed the certificate itself. Use a public domain to get a Let's Encrypt certificate.

### Why does `paca auth login` fail with an OAuth error?

The server has OAuth off, usually because it is plain http. Sign in with an API key instead: `paca auth login --server <url> --with-api-key`.

### What do the CLI's exit codes mean?

`2` is a conflict, `3` means the server is unreachable and `4` means you are not signed in. See [scripting](/docs/cli/scripting/).

### Why does my agent show as not connected?

`paca agent bridge` must be running on the computer. Run it again and read its output. If the sign-in was removed under **Connected apps** or a new bridge token was generated, run `paca agent login` again.

### Why can't my agent or API key do something?

A `403` means none of the account's roles allows the action. See [roles and permissions](/docs/roles-and-permissions/).

### Why don't pull requests show up on tasks?

The repository must be linked to the project, and the branch name or title must contain the task key. Check that the platform can reach `PUBLIC_URL`, or set `GIT_WEBHOOK_PUBLIC_URL`, and look for a webhook warning on the repository under **Settings → Git**.

### Why is live updating not working behind my proxy?

The proxy must pass WebSocket connections and keep the `Host` header. If it rewrites it, or the web app is on another origin, add that origin to `CORS_ORIGINS`.

## Still stuck?

Search or open an [issue on GitHub](https://github.com/Paca-AI/paca/issues). Include your Paca version, how you installed it and the log lines, with secrets removed.
