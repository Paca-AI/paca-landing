---
title: Single sign-on (OpenID Connect) in Paca
nav: Single sign-on
description: Let people sign in to self-hosted Paca with Google, Microsoft Entra ID, Okta, Keycloak or any OpenID Connect provider, restrict by group and enforce SSO only.
updated: 2026-12-25
---

Paca signs people in with any OpenID Connect identity provider: Google Workspace, Microsoft Entra ID, Okta, Keycloak, Authentik, Auth0, GitLab and others. Password sign-in keeps working unless you turn on SSO-only mode.

## Before you start

Set `PUBLIC_URL` to the address people use and `ENCRYPTION_KEY` so client secrets are encrypted. Adding providers needs `settings.sso:write`, which only `SUPER_ADMIN` holds by default.

## Add a provider

1. Go to **Administration → Settings → Single sign-on (SSO)**, choose **Add provider** and name it.
2. Copy the callback URL shown, `{PUBLIC_URL}/api/v1/auth/sso/{slug}/callback`.
3. At your identity provider, create an OpenID Connect web application with that redirect URI.
4. Enter the issuer URL, client ID and client secret in Paca and save.

| Provider | Issuer URL |
|---|---|
| Google | `https://accounts.google.com` |
| Microsoft Entra ID | `https://login.microsoftonline.com/{tenant-id}/v2.0` |
| Okta | `https://{your-org}.okta.com` |
| Keycloak | `https://{host}/realms/{realm}` |
| GitLab | `https://gitlab.com` |

## Options

| Option | Effect |
|---|---|
| Create accounts automatically | A first-time user gets an account with the default role |
| Link existing accounts by email | A verified email that matches signs in as that account. Only for providers you fully trust |
| Allowed email domains | Limits who may sign in |
| Require a group or role | Only people whose ID token carries an allowed group may sign in |

Microsoft Entra ID does not send `email_verified`. Add the `email` and `xms_edov` optional claims to the ID token, or emails are treated as unverified.

## SSO-only mode

Turn it on under **Administration → Settings → Login security**. Password sign-in is then refused for every account except the default administrator, who signs in at `/?admin=1` if your identity provider is down.

## Errors

A failed sign-in returns to the sign-in page with `?sso_error=` and a code such as `exchange_failed` (usually a wrong secret or redirect URI) or `no_account`. Every code is listed in the [SSO guide](https://github.com/Paca-AI/paca/blob/master/docs/guides/sso-oidc.md).
