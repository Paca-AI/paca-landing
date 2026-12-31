---
title: Roles and permissions in Paca
nav: Roles and permissions
description: Paca uses IAM-style role policies with Allow and Deny statements and conditions, for people, AI agents and service accounts, platform-wide or per project.
updated: 2026-12-25
---

Nothing is allowed in Paca unless a role allows it. A role is a policy made of statements that allow or deny actions on resources, the same model for people, agents and service accounts.

## The rules

1. Permissions are the sum of what each of your roles allows.
2. A `Deny` limits only the role that contains it.
3. Role names mean nothing; only the policy counts.
4. A change applies on the next request.

## Where a role applies

| Attached | Where you set it | Reaches |
|---|---|---|
| Platform-wide | Administration | Everything the role's resources name |
| To one project | The project's **Team** page | That project only |

New projects come with **Admin**, **Editor**, **Analyst** and **Viewer** roles. The workspace starts with `SUPER_ADMIN`, `ADMIN` and `USER`.

## A policy

Edit roles as a permission list, or as JSON with autocomplete and validation.

```json
{
  "version": "2026-10-01",
  "statements": [
    { "effect": "Allow",
      "actions": ["tasks:read", "sprints:read"],
      "resources": ["project/<projectId>/*"] },
    { "effect": "Deny",
      "actions": ["environments:connect"],
      "resources": ["project/*/environment/*"] }
  ]
}
```

Actions are written `domain:verb`, such as `tasks:write` or `docs:read`. Conditions narrow a statement, for example to one sprint.

## Treat these as full access

`roles:write`, `roles:assign` (unscoped), `settings.sso:write` and `settings.security:write` let their holder give themselves anything.

## Read more

- [Writing roles and policies](https://github.com/Paca-AI/paca/blob/master/docs/guides/roles-and-policies.md), with worked examples such as read-only access or restricting an agent.
- [How a request is decided](https://github.com/Paca-AI/paca/blob/master/docs/guides/iam-authorization.md), with every action and resource.
