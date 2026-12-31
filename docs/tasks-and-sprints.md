---
title: Tasks, sprints and views in Paca
nav: Tasks and sprints
description: Plan work in Paca with a product backlog, sprints, task types, statuses and custom fields, and see it as a board, table, Gantt chart or calendar.
updated: 2026-12-25
---

Each project has a product backlog, sprints and a shared set of tasks. People and agents work on the same tasks, and changes appear on every open screen as they happen.

## Tasks

A task has a type, a status, assignees, a priority, dates, story points, tags and your own custom fields. It can have:

- an **epic** and **subtasks**;
- **comments** with @mentions of people and agents;
- **attachments**;
- **links** to other tasks: blocking, blocked, related or duplicate;
- **branches and pull requests**, once the project has a [linked repository](/docs/git-integration/).

Every change to a task is kept in its activity history, with a before and after comparison and one-click revert.

## Backlog and sprints

The **product backlog** holds work that is not in a sprint. Create a sprint, move tasks into it, start it and complete it when it ends. The **timeline** shows tasks across dates, with dependencies.

## Views

Add as many views as you need to the backlog, the timeline or a sprint. Each one saves its own settings.

| Layout | Use it for |
|---|---|
| Board | Moving work through columns by drag and drop |
| Table | Reading and editing many fields at once |
| Gantt | A roadmap with dependency arrows; drag to reschedule |
| Calendar | Month, week and day, with a panel for undated tasks |
| Note | A single document inside the view |
| Plugin | A layout added by a [plugin](/docs/plugins/) |

In view settings, choose what to **column by**, add **swimlanes**, **sort by** a field, total a number field, choose which fields show and filter with quick filters.

## Shape it to your process

In the project's **Settings**, edit **Task Types**, **Task Statuses** and **Custom Fields**. Each status belongs to a category, which is how Paca knows what is still being refined, what is in progress and what is done. Automations and roles can use these.

The `/paca-board` [agent skill](/docs/agent-skills/) can propose a setup from a description of how your team works.

## Across projects

**Home** and **My work** collect your tasks from every project. **Initiatives** group outcomes that work in several projects contributes to.

The **Projects** page lists the projects you can open, and project groups keep related ones together. With the right permissions you can create, rename and delete groups, and move a project into one from its menu; deleting a group keeps its projects. Stars are your own: a project you star appears under **Starred** for you alone.

## Faster ways to work

- [Keyboard shortcuts](/docs/keyboard-shortcuts/) move between pages and act on the task under your pointer.
- [`paca task`](/docs/cli/commands/#paca-task) lists, creates and edits tasks from a terminal.
- [Automations](/docs/automation/) update tasks when something happens.
