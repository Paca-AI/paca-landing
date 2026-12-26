---
title: Automate work in Paca
nav: Automation
description: Build Trigger, Condition and Action flows that update tasks, call an API or send an AI agent to work, with a step-by-step history of every run.
updated: 2026-12-25
---

An automation is a graph: a **trigger** starts it, **conditions** choose a branch and **actions** do the work. You draw it on the project's **Automation** page and can read every run step by step.

## Triggers

| Group | Triggers |
|---|---|
| Tasks | Task created, status changed, assignee changed, priority changed, tag added, field changed, comment added, link added, attachment added, subtask changed |
| Time | Due date reached, cron schedule (UTC) |
| Dependencies | Predecessors done |
| Sprints | Sprint created, started, completed, deleted |
| Outside | Webhook with a secret token |

[Plugins](/docs/plugins/) can add their own.

## Actions

Update a task, create a subtask, link tasks, add a comment, send a notification, update or complete a sprint, wait, call an HTTP API or trigger an AI agent with your own prompt. An action can reach related work, such as a task's parent, subtasks or the tasks it blocks.

## Read what happened

**Run history** shows each step of every run. The **Dependency map** shows how automations connect tasks across the project.

## Permissions to grant with care

Automations run with the system's authority: they are not checked against anyone's roles. Whoever holds `workflows:write` can change tasks and sprints, start any agent in the project and send HTTP requests from your server. Grant it as carefully as the access it opens.

## Build one from a description

With the [MCP server](/docs/mcp-server/) connected, the `/paca-automation` [skill](/docs/agent-skills/) designs and fixes automations from a plain-English request. From a terminal, see [`paca automation`](/docs/cli/commands/#paca-automation).
