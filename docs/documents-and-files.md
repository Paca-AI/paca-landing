---
title: Documents and files in Paca
nav: Documents and files
description: Write documents together in Paca, keep specs and uploads in one file drive, add BDD acceptance criteria and edit docs as local Markdown files.
updated: 2026-12-25
---

Specs, designs and uploads live in the same project as the work, where people and agents can read them. Documents and files share one folder tree.

## Documents

Several people and agents can edit one document at once. Documents support Mermaid diagrams, keep earlier versions you can return to and record a history of changes. Keeping system design documents here gives agents the context they need before they act.

## Work on documents as local files

The [CLI](/docs/cli/) mirrors documents to Markdown so you can use your own editor. Paca detects conflicting edits instead of overwriting them.

```bash
paca doc read Guides/Deploying
paca doc write Notes/Today --file notes.md
paca doc pull      # mirror the project's documents to Markdown files
```

`doc pull`, `push`, `edit` and `grep` need Node.js 22 or later.

## Files

Open **Files** in a project, or the global **Files** page for everything you may read. You can:

- upload files and folders by drag and drop, up to 5 GiB per file;
- preview PDF, Office, image, text, code, video and audio files in the browser (files over 50 MiB download instead);
- search by name and type, star files and find recent ones;
- restore deleted files from the trash for 30 days.

Each project has locked folders for task attachments, document files and annotation screenshots, so every upload can be found. Deleting a file that a task or document still uses removes it for good, after Paca asks you to confirm.

## Permissions

`docs:read` and `docs:write` control documents, `files:read` and `files:write` control files. See [roles and permissions](/docs/roles-and-permissions/).
