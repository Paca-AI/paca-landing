---
title: Write a Git provider plugin
nav: Git providers
description: Connect another source-control platform to Paca with a plugin: the provider interface, webhooks, credentials and the conformance suite.
updated: 2026-12-25
---

A Git provider connects one source-control platform to Paca's [Git integration](/docs/git-integration/). GitHub, GitLab, Gitea or Forgejo, and Bitbucket Cloud already have one. Paca handles triggers, runs, status comments, audit, MCP tools and the screens. Your plugin only answers questions about its platform.

## Skeleton

```go
package main

import (
    plugin "github.com/Paca-AI/plugin-sdk-go"
    "github.com/Paca-AI/plugin-sdk-go/gitprovider/serve"
)

type gitPlugin struct{}

func (p *gitPlugin) Init(ctx *plugin.Context) error {
    serve.Register(ctx, newProvider(ctx)) // routes only Paca can call
    return nil
}

func (p *gitPlugin) Shutdown() {}

func init() { plugin.Run(&gitPlugin{}) }
func main() {}
```

`newProvider` returns your implementation of `gitprovider.Provider`. Add `"capabilities": ["git-provider"]` to the manifest.

## What you implement

| Area | Methods |
|---|---|
| Description and sign-in | `Describe`, `BeginIdentitySetup`, `CompleteIdentitySetup` |
| Repositories | `ListRepositories`, `ResolveRepository` |
| Webhooks | `VerifyAndParseWebhook` |
| Credentials and rules | `MintCredential`, `GetActorPermission`, `GetBranchProtection` |
| Reading | `GetChangeRequest`, `ListChangedFiles`, `GetDiff`, `ListThreads`, `ListComments`, `GetIssue`, `GetChecks`, `GetCheckLogs` |
| Writing | `OpenChangeRequest`, `UpdateChangeRequest`, `Comment`, `ReplyThread`, `SubmitReview`, `SetStatus` |

Extras such as merging, labels, branches or registering webhooks are separate interfaces. Implement one only if your platform has the feature, and report the matching capability in `Describe`.

## Rules to follow

- **Capabilities are honest.** A capability without its interface, or the reverse, fails conformance.
- **Webhooks** with a bad signature are rejected and produce no events. Give each event a stable id, because Paca removes duplicates by it.
- **Errors** are `*gitprovider.Error` with one of the fixed codes, and never contain tokens or raw payloads.
- **Credentials** that are minted per use set `ExpiresAt`, and clone URLs carry no credentials.
- **Reads** visit every item exactly once when paged, and say when a result was cut short.
- **Writes** validate their input and refuse duplicates.

## Test against the conformance suite

The SDK ships a suite in `gitprovider/conformance` and an example fake provider in `gitprovider/fakeprovider`. Run your provider against recorded webhook deliveries and API responses from your platform. A provider that passes is one Paca can drive safely.

The [full provider guide](https://github.com/Paca-AI/paca/blob/master/docs/plugins/git-provider-spi.md) covers identity kinds, webhook scopes and access grants.
