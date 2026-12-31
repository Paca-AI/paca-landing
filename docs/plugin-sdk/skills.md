---
title: Ship agent skills with a plugin
nav: Agent skills
description: Add SKILL.md files to a Paca plugin so built-in agents and CLI users learn your feature: manifest fields, naming rules and routing.
updated: 2026-12-25
---

A skill teaches an agent how to do something with your plugin. It is a `SKILL.md` file in the [AgentSkills format](https://agentskills.io/specification), with no code to build.

## Layout

```
skills/
  paca-time-report/
    SKILL.md
```

```markdown
---
name: paca-time-report
description: Summarizes the time logged on a project. Use when asked who spent time on what.
triggers:
  - /paca-time-report
---

# Time report

1. Find the project.
2. List its entries with `time_sheet_list_entries`.
3. Report totals by member and by task.
```

## Manifest

```json
"skills": {
  "baseUrl": "/plugins-skills/com.acme.time-sheet",
  "names": ["paca-time-report"],
  "routes": [
    { "skill": "paca-time-report", "when": "Report the time logged on a project" }
  ]
}
```

| Field | Rule |
|---|---|
| `names` | Every skill folder. Lowercase words joined by hyphens, starting with `paca-` and not with `paca-trigger-`. Each must match the `name` in its `SKILL.md`. |
| `routes` | Optional. Each row tells the core `paca` skill when to use one of yours. |
| `routes[].when` | Finishes "If the user wants to…": one line, at most 200 characters, without `\|` or backticks |

With `triggers`, a skill is loaded when the agent or a person chooses it. Without, its text is part of every conversation, so keep such a skill short.

## How skills reach agents

Paca serves the skills of installed, enabled plugins:

- built-in agents pick up a change on a following conversation,
- people using the [CLI or a coding agent](/docs/agent-skills/) get them when they install or update skills.

A skill becomes part of the model's context as written. Install plugins only from authors you trust.
