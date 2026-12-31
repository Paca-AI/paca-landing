// Content of the guide pages. build-pages.mjs turns this into <slug>/index.html.
// Claims here follow llms-full.txt, which is checked against each release.
// Comparisons stay structural (source, hosting, pricing model, AI approach) because
// vendors change plans often. Check the vendors' own pages before quoting prices.

export const UPDATED = "2026-12-31";

const INSTALL = "curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install.sh | bash";

const installSteps = [
  ["Install Paca on a Linux server with Docker", "Run the one-line install script, or use the Helm chart on Kubernetes."],
  ["Set up statuses, task types and fields", "Edit them in the project settings, or describe your process to the /paca-board skill and approve what it proposes."],
  ["Invite your team", "Use email invites through your own SMTP server, or single sign-on with OpenID Connect."],
  ["Connect an agent", "Add Claude Code, Codex, Gemini CLI or a built-in agent as a project member and assign it a task."],
];

const noImporter =
  "The released version has no automatic importer. Most teams start new work in Paca and keep the old tool read-only for history, or export a project to CSV and recreate the tasks that are still open.";

const jiraImport =
  "Yes, from Jira Cloud. Paca reads a Jira project into a new Paca project, with its issues, comments, attachments, sprints, custom fields and links, and changes nothing in Jira. Jira Server and Data Center are not supported.";

export const pages = [
  /* ------------------------------------------------------------ */
  {
    slug: "jira-alternative",
    name: "Jira alternative",
    blurb: "Backlog, sprints and boards without per-seat pricing, on your own servers.",
    title: "Open-source Jira alternative with AI agents | Paca",
    description:
      "Free, open-source, self-hosted Jira alternative with backlog, sprints, boards, automation and SSO, where AI agents work on the same board as your team.",
    h1: "A free, open-source Jira alternative for Scrum teams",
    lead:
      "Paca covers what most teams use Jira for: a backlog, sprints, boards, custom workflows and permissions. It runs on your own servers, costs nothing, and lets AI agents work on the same board as your people.",
    sections: [
      {
        h2: "What carries over from Jira",
        intro: "The everyday Scrum tools are all there, and every one of them is free.",
        items: [
          ["Backlog and sprints", "A product backlog per project, with sprints you create, start and complete."],
          ["Boards and other views", "A Scrumban board with drag and drop, plus table, Gantt roadmap, calendar and note views. Grouping, swimlanes, sorting and field visibility are saved per view."],
          ["Your own workflow", "Custom task types, statuses and fields, with epics, subtasks, comments, mentions and attachments."],
          ["Linked tasks", "Mark tasks as blocking, blocked, related or duplicate, and see scheduling conflicts on the roadmap."],
          ["Automation", "Trigger, Condition and Action flows with a step-by-step run history: status changes, due dates, cron schedules and inbound webhooks."],
          ["Permissions and sign-in", "IAM-style roles with explicit Allow and Deny, OpenID Connect single sign-on, multi-factor authentication and IP allow-lists."],
        ],
      },
      {
        h2: "How Paca differs from Jira",
        intro: "Plans and products change, so check Atlassian's current pages for details on their side.",
        table: {
          other: "Jira",
          rows: [
            ["Source", "Proprietary", "Open source under Apache 2.0"],
            ["Hosting", "Atlassian cloud, or the paid Data Center edition for self-managed installs", "Self-hosted with Docker Compose or Helm, on your own servers"],
            ["Pricing", "Per user per month on paid plans", "Free forever, with no paid tiers"],
            ["AI", "Vendor-provided assistant features", "Agents are project members: Claude Code, Codex, Gemini CLI, built-in agents or any MCP client"],
            ["Extending it", "Marketplace apps", "WebAssembly and frontend plugins from the in-app Marketplace"],
            ["Your data", "Stored by the vendor on cloud plans", "PostgreSQL and S3-compatible storage that you control"],
          ],
        },
      },
      {
        h2: "AI agents are the main difference",
        paras: [
          "In Paca an agent is a team member. You assign it a task, mention it in a comment or chat with it, and it updates the status and reports progress on the board like everyone else. It can write BDD scenarios, contribute to design documents, and review or fix pull requests under a bot identity with least-privilege credentials.",
          "Every change leaves a before and after diff with one-click revert, and roles decide exactly what an agent may do, so people stay in control of what it changes.",
        ],
        link: ["/ai-project-management/", "How AI agents work in Paca"],
      },
      {
        h2: "Moving a team over",
        paras: [jiraImport],
        steps: installSteps,
      },
      {
        h2: "When Jira is still the better fit",
        paras: [
          "Paca is younger than Jira. If you depend on a large catalogue of marketplace integrations, or on a vendor-hosted service with no servers to run, Jira may suit you better today. Paca is self-hosted only, so someone on your team needs to run a Linux server or a Kubernetes cluster.",
        ],
      },
    ],
    faq: [
      ["Is Paca a free alternative to Jira?", "Yes. Paca is free forever, open source under Apache 2.0, with no paid tiers and no paywalled features. You host it yourself, so the only cost is the server it runs on."],
      ["Can I import my Jira projects into Paca?", jiraImport],
      ["Does Paca support Scrum like Jira?", "Yes. Paca has a product backlog, sprints you start and complete, a Scrumban board, epics, custom task types and statuses, and Gantt and calendar views."],
      ["Can I self-host Paca?", "Yes, and that is the only way to run it. One install script sets it up with Docker Compose on a Linux server, and a Helm chart covers Kubernetes."],
    ],
    related: ["trello-alternative", "clickup-alternative", "self-hosted-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "trello-alternative",
    name: "Trello alternative",
    blurb: "Drag-and-drop boards that grow into sprints, docs and automation.",
    title: "Open-source Trello alternative with sprints and AI | Paca",
    description:
      "Free, open-source, self-hosted Trello alternative: drag-and-drop boards that grow into backlogs, sprints, Gantt and automation, with AI agents on the team.",
    h1: "An open-source Trello alternative that grows with your team",
    lead:
      "If your team likes Trello's boards but has outgrown them, Paca keeps the drag-and-drop board and adds a backlog, sprints, roadmap, documents and automation. It is free, open source and runs on your own servers.",
    sections: [
      {
        h2: "The board you already know",
        paras: [
          "Paca's shared Scrumban board works the way you expect: columns for statuses, cards you drag between them, comments, mentions, attachments and checklists. You decide the columns, and you can group them by status, assignee or any field, or add swimlanes.",
        ],
        items: [
          ["Cards", "Tasks with custom types, statuses and fields, subtasks, comments, mentions and attachments."],
          ["Checklists", "Named checklists with checkable items on tasks, through the Checklist plugin."],
          ["Calendar", "Month, week and day views with a panel of tasks that have no date yet."],
          ["Real-time updates", "People and agents see changes as they happen."],
        ],
      },
      {
        h2: "What you get once a board is not enough",
        items: [
          ["Backlog and sprints", "Keep a product backlog and plan sprints, instead of one ever-growing board."],
          ["Gantt roadmap", "Dependency arrows, zoom and drag to reschedule."],
          ["Documents and files", "Collaborative documents, a file drive and previews, next to the work that uses them."],
          ["Automation", "Draw what should happen when a status changes or a due date arrives, and watch each run step by step."],
          ["Roles", "Decide exactly who, human or agent, can do what."],
        ],
      },
      {
        h2: "How Paca differs from Trello",
        intro: "Check Atlassian's current plans for details on their side.",
        table: {
          other: "Trello",
          rows: [
            ["Source", "Proprietary", "Open source under Apache 2.0"],
            ["Hosting", "Atlassian cloud", "Self-hosted on your own servers"],
            ["Pricing", "Free plan with limits, paid plans per user", "Free forever, with no paid tiers"],
            ["Model", "Boards of lists and cards", "Backlog, sprints and a board, with table, Gantt, calendar and note views"],
            ["AI", "Vendor-provided assistant features", "Agents are project members that take tasks and report on the board"],
          ],
        },
      },
      {
        h2: "Moving a team over",
        paras: [
          "Start with one project and recreate your lists as statuses. " + noImporter,
        ],
        steps: installSteps,
      },
    ],
    faq: [
      ["Is Paca a free alternative to Trello?", "Yes. Paca is free forever and open source under Apache 2.0. It is self-hosted, so you run it on your own server."],
      ["Does Paca have Kanban boards?", "Yes. The board is a shared Scrumban board with drag and drop, grouping, swimlanes and saved view settings."],
      ["Can I import Trello boards into Paca?", noImporter],
      ["Can I use Paca without sprints?", "Yes. Use the board and backlog as a continuous flow and leave sprints out. Everything is configurable per project."],
    ],
    related: ["jira-alternative", "clickup-alternative", "open-source-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "clickup-alternative",
    name: "ClickUp alternative",
    blurb: "Docs, views, fields and automation in a lighter, open-source core.",
    title: "Open-source ClickUp alternative with AI agents | Paca",
    description:
      "Free, open-source, self-hosted ClickUp alternative with custom fields, views, docs, automation and plugins, plus AI agents that work as team members.",
    h1: "An open-source ClickUp alternative with a lighter core",
    lead:
      "ClickUp teams use it for tasks, custom fields, views, docs and automations. Paca has all of those in a small core that you extend with plugins, runs on your own servers and never charges per seat.",
    sections: [
      {
        h2: "What you would use in ClickUp, and where it lives in Paca",
        items: [
          ["Custom fields and statuses", "Define task types, statuses and fields per project, then filter, group and aggregate by them in saved views."],
          ["Views", "Board, table, Gantt roadmap with dependencies, calendar and note views."],
          ["Docs", "Collaborative documents that several people and agents edit at once, with Mermaid diagrams, version snapshots and System Design Documents."],
          ["Automations", "Trigger, Condition and Action graphs with multi-branch switches, plus a run history and a dependency map."],
          ["Dashboards", "Panel-based dashboards with charts, tables and text, through the Dashboard plugin."],
          ["Time tracking", "Log time on tasks and see totals per member, through the Time Logging plugin."],
        ],
      },
      {
        h2: "A small core instead of feature sprawl",
        paras: [
          "Paca keeps the core lean and moves optional features into plugins you install from the in-app Marketplace: GitHub and GitLab, BDD scenarios, checklists, dashboards, time logging, webhooks and SMTP email. Plugins run in a capability-scoped WebAssembly sandbox and can add views, routes, automation nodes, MCP tools and skills.",
        ],
      },
      {
        h2: "How Paca differs from ClickUp",
        intro: "Check ClickUp's current plans for details on their side.",
        table: {
          other: "ClickUp",
          rows: [
            ["Source", "Proprietary", "Open source under Apache 2.0"],
            ["Hosting", "Vendor cloud", "Self-hosted on your own servers"],
            ["Pricing", "Free plan with limits, paid plans per member", "Free forever, with no paid tiers"],
            ["AI", "A built-in vendor assistant", "Agents are project members, and you bring your own model key or coding agent"],
            ["Extending it", "Integrations and apps from the vendor", "WebAssembly and frontend plugins, MCP tools and Agent Skills"],
            ["Change history", "Activity log", "Before and after diffs with one-click revert"],
          ],
        },
      },
      {
        h2: "Moving a team over",
        paras: [noImporter],
        steps: installSteps,
      },
    ],
    faq: [
      ["Is Paca a free alternative to ClickUp?", "Yes. Paca is free forever and open source under Apache 2.0, with no paid tiers or paywalled features. You self-host it."],
      ["Does Paca have custom fields, docs and automations like ClickUp?", "Yes. Paca has custom task types, statuses and fields, collaborative documents, a file drive, and visual Trigger, Condition and Action automations."],
      ["Can I import from ClickUp?", noImporter],
      ["Is there a hosted version of Paca?", "No. Paca is self-hosted only, so your data stays on infrastructure you control."],
    ],
    related: ["monday-alternative", "jira-alternative", "ai-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "monday-alternative",
    name: "monday.com alternative",
    blurb: "Boards, dashboards and automations for delivery teams, free and self-hosted.",
    title: "Open-source monday.com alternative for delivery teams | Paca",
    description:
      "Free, open-source, self-hosted alternative to monday.com for software teams: boards, dashboards, automation and roles, with AI agents on the team.",
    h1: "An open-source monday.com alternative for delivery teams",
    lead:
      "monday.com is a general work-management tool. Paca is built for teams that deliver software and run Scrum, with boards, dashboards, automations and roles, and with AI agents working beside people. It is free and runs on your own servers.",
    sections: [
      {
        h2: "Who Paca is for",
        paras: [
          "Paca is designed around a Scrum team: a product backlog, sprints, a board, specs, acceptance criteria and pull requests. If you need templates for marketing, sales or HR workflows, a general work-management product may fit better. If your work is building and shipping software, Paca keeps it in one place.",
        ],
      },
      {
        h2: "What carries over from monday.com",
        items: [
          ["Boards and views", "Board, table, Gantt roadmap, calendar and note views, saved per project."],
          ["Custom columns", "Custom task types, statuses and fields."],
          ["Automations", "Trigger, Condition and Action flows: status changes, due-date offsets, cron schedules and inbound webhooks, with a trace of every run."],
          ["Dashboards", "Panel-based dashboards with charts, tables and text, through the Dashboard plugin."],
          ["Permissions", "IAM-style roles, single sign-on with OpenID Connect and multi-factor authentication."],
        ],
      },
      {
        h2: "How Paca differs from monday.com",
        intro: "Check monday.com's current plans for details on their side.",
        table: {
          other: "monday.com",
          rows: [
            ["Source", "Proprietary", "Open source under Apache 2.0"],
            ["Hosting", "Vendor cloud", "Self-hosted on your own servers"],
            ["Pricing", "Paid plans per seat", "Free forever, with no paid tiers"],
            ["Focus", "General work management across departments", "Scrum and software delivery"],
            ["AI", "A built-in vendor assistant", "Agents are project members: Claude Code, Codex, Gemini CLI, built-in agents or any MCP client"],
          ],
        },
      },
      {
        h2: "Moving a team over",
        paras: [noImporter],
        steps: installSteps,
      },
    ],
    faq: [
      ["Is Paca a free alternative to monday.com?", "Yes, for software and delivery teams. Paca is free forever, open source under Apache 2.0 and self-hosted."],
      ["Does Paca have dashboards and automations?", "Yes. Dashboards come from the Dashboard plugin, and automations are visual Trigger, Condition and Action flows with a run history."],
      ["Is Paca suitable for non-software teams?", "Paca is designed for Scrum and software delivery. Other teams can use boards and tasks, but there are no department templates."],
      ["Can I import from monday.com?", noImporter],
    ],
    related: ["clickup-alternative", "jira-alternative", "open-source-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "ai-project-management",
    name: "AI project management",
    blurb: "AI agents as Scrum teammates, with people in control.",
    title: "AI project management where agents join the team | Paca",
    description:
      "How Paca does AI project management: agents are project members that take tasks and review work on the Scrum board, with roles, diffs and one-click revert.",
    h1: "AI project management where agents are part of the team",
    lead:
      "Most tools add an AI assistant next to the board. Paca puts agents on it. They are project members with their own tasks, permissions and history, and people stay in control of what they change.",
    sections: [
      {
        h2: "What agents do on the team",
        items: [
          ["Take tasks", "Assign an agent a task or mention it in a comment. It updates the status and reports progress on the board."],
          ["Draft the work", "A PM and business analyst agent talks a request or bug through, reads the code and drafts tasks in a Refinement status for a human to approve."],
          ["Write acceptance criteria", "Agents write Given, When, Then scenarios on tasks and contribute to System Design Documents."],
          ["Work on pull requests", "Mention an agent on a pull request or issue and it replies, pushes commits, reviews and fixes CI under a bot identity."],
          ["Run on automations", "An automation can send an agent a custom prompt when a task changes or a date arrives."],
        ],
      },
      {
        h2: "Which agents you can use",
        paras: [
          "You are not locked to one model or vendor. Built-in agents run each conversation in its own sandbox container with your LLM API key, skills and MCP servers. You can also connect Claude Code, Codex, Gemini CLI or any Agent Client Protocol server with paca agent bridge from the Paca CLI, using your own local logins, or run a logged-in CLI agent in a persistent environment. Any MCP-compatible agent can read and update Paca through the MCP server.",
        ],
        link: ["/mcp-server/", "Connect an agent with the MCP server"],
      },
      {
        h2: "People stay in control",
        items: [
          ["Roles and policies", "Agents get roles like any member. IAM-style policies list what is allowed, nothing is allowed by default, and an explicit Deny wins."],
          ["Diffs and revert", "Every task and document change shows a before and after diff, with one-click revert."],
          ["Human approval", "The analyst agent drafts in Refinement and a person approves. The optional Jev AI never overwrites a value a person set."],
          ["Run history", "Conversations, task runs and automation runs keep live progress and history, with stop and continue controls."],
        ],
      },
      {
        h2: "The P-A-C-A cycle",
        paras: [
          "Paca describes the working loop as Plan, Act, Check, Adapt. In Plan, product owners, analysts and agents refine the backlog and write acceptance criteria and design docs together. In Act, humans and agents pull tasks and post updates. In Check, QA agents verify and humans review the AI's output. In Adapt, sprint data informs the next cycle and the team holds a retrospective together.",
        ],
      },
    ],
    faq: [
      ["What is AI project management?", "It means using AI to help plan, track and deliver work. In Paca, AI agents are members of the Scrum team who take tasks, write specs and review pull requests, while people approve and decide."],
      ["Which AI agents work with Paca?", "Any MCP-compatible agent, any Agent Client Protocol coding CLI such as Claude Code, Codex or Gemini CLI, CLI agents in persistent environments, and built-in agents that use your own LLM key."],
      ["Can an AI agent change things I do not want it to?", "Only what its role allows. Policies are deny by default, every change has a diff you can revert in one click, and you can limit an agent to one project."],
      ["Does Paca send my data to an AI provider?", "Paca is self-hosted. Built-in agents call the model provider you configure with your own key, so you choose what leaves your servers."],
    ],
    related: ["mcp-server", "jira-alternative", "self-hosted-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "self-hosted-project-management",
    name: "Self-hosted project management",
    blurb: "Run it with Docker Compose or Helm, and keep your data.",
    title: "Self-hosted project management with Docker or Kubernetes | Paca",
    description:
      "Self-hosted project management: install Paca with one script on Docker Compose, or Helm on Kubernetes, with PostgreSQL, S3-compatible storage and SSO.",
    h1: "Self-hosted project management you can run in minutes",
    lead:
      "Paca runs on your servers, so your tasks, documents and agent conversations stay with you. Install it with one script on any Linux server, or deploy it on Kubernetes with Helm.",
    sections: [
      {
        h2: "Install",
        paras: [
          "On a Linux server with Docker, one command downloads and sets everything up. It pins compatible image tags and generates secrets in the expected format.",
        ],
        code: INSTALL,
        after: [
          "For scripts and AI agents there is a non-interactive mode. Set PACA_YES=1 and run the same script. Upgrades use the upgrade script from the latest release, and database migrations run automatically when the API starts.",
        ],
      },
      {
        h2: "Where it runs",
        items: [
          ["Docker Compose", "One install script on any Linux server, with images for amd64 and ARM64."],
          ["Kubernetes", "A Helm chart, including a sandbox backend that runs agent conversations as Kubernetes jobs. The public URL and required secrets must be set, because there are no defaults."],
          ["Your data", "PostgreSQL and S3-compatible object storage that you control, with backup and restore tooling. Valkey handles caching and event streams."],
        ],
      },
      {
        h2: "Built for teams that need control",
        items: [
          ["Single sign-on", "OpenID Connect with Google, Microsoft Entra ID, Okta, Keycloak and others, plus an SSO-only mode limited by group or role."],
          ["Account protection", "Multi-factor authentication, lockout, login throttling and IP allow-lists. See and revoke every signed-in device."],
          ["Access control", "IAM-style roles and policies for people, agents and service accounts."],
          ["Your own email", "Invites, assignments and mentions go through your own SMTP server."],
          ["Branding and export", "Workspace branding, and project export to CSV and Markdown."],
        ],
      },
      {
        h2: "What self-hosted means here",
        paras: [
          "There is no hosted version of Paca. That is deliberate: no company sells it, and nobody else holds your data. The trade-off is that your team runs the server, applies upgrades and keeps backups.",
        ],
      },
    ],
    faq: [
      ["How do I self-host Paca?", "Run the install script on a Linux server with Docker, or install the Helm chart on Kubernetes. The script is covered at paca-ai.org/docs/install/ and the chart at paca-ai.org/docs/kubernetes/."],
      ["Is there a cloud version of Paca?", "No. Paca is self-hosted only, and your data stays on infrastructure you control."],
      ["What does Paca store data in?", "PostgreSQL for data, S3-compatible object storage for files, and Valkey for caching and event streams."],
      ["How do I upgrade Paca?", "Download upgrade.sh from the latest release and run it in the directory that holds docker-compose.yml and .env. Database migrations run automatically on API startup."],
    ],
    related: ["open-source-project-management", "mcp-server", "jira-alternative"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "mcp-server",
    name: "MCP server",
    blurb: "Let Claude Code and other MCP clients read and update your projects.",
    title: "Project management MCP server for AI agents | Paca",
    description:
      "Connect Claude Code, Cursor or any MCP client to Paca with the @paca-ai/paca-mcp package: projects, tasks, sprints, documents and Agent Skills.",
    h1: "A project management MCP server for your AI agents",
    lead:
      "The @paca-ai/paca-mcp package gives any MCP client access to your Paca projects, tasks, sprints, documents, members, views and automations, so agents work from the real backlog instead of a pasted summary.",
    sections: [
      {
        h2: "Connect a client",
        paras: [
          "Create an API key in Settings, then add the server to your MCP client. This is the configuration for clients that read an mcpServers block:",
        ],
        code:
          '{\n  "mcpServers": {\n    "paca": {\n      "command": "npx",\n      "args": ["-y", "@paca-ai/paca-mcp"],\n      "env": {\n        "PACA_API_KEY": "<key from Settings, API Keys>",\n        "PACA_API_URL": "http://localhost:8080"\n      }\n    }\n  }\n}',
        after: ["For Claude Code, one command does the same:"],
        code2: "claude mcp add paca --env PACA_API_KEY=<key> --env PACA_API_URL=<url> -- npx -y @paca-ai/paca-mcp",
        link: ["/docs/mcp-server/", "Read the MCP server docs, including sign-in without an API key"],
      },
      {
        h2: "What the tools cover",
        items: [
          ["Projects and tasks", "Create, read, update and search projects and tasks, task types, statuses, views and custom fields."],
          ["Sprints and planning", "Plan sprints and move work through the backlog."],
          ["Documents", "Read and write project documents and attachments."],
          ["People and access", "Members and roles."],
          ["Activity", "Comments and activity history."],
          ["Plugins", "Installed plugins can register their own tools, for example the BDD plugin for acceptance criteria."],
        ],
      },
      {
        h2: "Agent Skills",
        paras: [
          "Skills are slash commands served by your own Paca instance, so they always match its version. Install them into Claude Code, Gemini CLI, Cursor or any tool that reads AGENTS.md.",
        ],
        items: [
          ["/paca", "Do anything in plain English."],
          ["/paca-analyst", "Turn an idea or bug into draft tasks for approval."],
          ["/paca-sprint", "Plan a sprint from the backlog."],
          ["/paca-do", "Carry out a task end to end."],
          ["/paca-review", "Review a pull request against a task."],
          ["/paca-setup", "Connect the MCP server."],
        ],
        more: "There are more than a dozen others, including /paca-epic, /paca-breakdown, /paca-estimate, /paca-prioritize, /paca-test, /paca-retro and /paca-automation.",
      },
      {
        h2: "More ways to bring an agent in",
        paras: [
          "MCP lets an outside agent use Paca. You can also make an agent a project member: connect Claude Code, Codex, Gemini CLI or any Agent Client Protocol server with paca agent bridge from the Paca CLI, or use the built-in agents. Members take assigned tasks and report progress on the board.",
        ],
        link: ["/ai-project-management/", "How AI agents work in Paca"],
      },
    ],
    faq: [
      ["What is the Paca MCP server?", "It is the @paca-ai/paca-mcp npm package. It lets any Model Context Protocol client work with your Paca projects, tasks, sprints, documents, members, views and automations."],
      ["Does Claude Code work with Paca?", "Yes. Add the server with one claude mcp add command. Claude Code can also join a project as a Paca agent through paca agent bridge, part of the Paca CLI."],
      ["Where do I get an API key?", "Create a personal API key in your Paca settings. Service accounts are available for CI and integrations."],
      ["Do I need to host Paca to use the MCP server?", "Yes. The server talks to your own Paca instance through PACA_API_URL."],
    ],
    related: ["ai-project-management", "self-hosted-project-management", "open-source-project-management"],
  },

  /* ------------------------------------------------------------ */
  {
    slug: "open-source-project-management",
    name: "Open-source project management",
    blurb: "Apache 2.0, no paid tiers, and no open-core switch.",
    title: "Open-source project management, free forever | Paca",
    description:
      "Open-source project management under Apache 2.0, built by contributors, with no paid tiers and no open-core switch. Free forever and self-hosted.",
    h1: "Open-source project management that stays free",
    lead:
      "Paca is licensed under Apache 2.0 and run by its community, not a company. There is no Pro, Team or Enterprise edition, and no feature will move behind a paywall.",
    sections: [
      {
        h2: "The promise",
        items: [
          ["No paid tiers", "There will never be a Pro, Team or Enterprise edition."],
          ["No paywalled features", "Every feature, today and in the future, is free for everyone."],
          ["No open-core switch", "Existing features will not move behind a paywall or a license change."],
          ["Not a business", "No company sells Paca. Sponsors help cover infrastructure costs, and direction stays with the community."],
        ],
      },
      {
        h2: "Built in the open",
        paras: [
          "Paca is built by contributors and for its users. Direction is shaped in public through issues, discussions and pull requests. Code, documentation, translations, plugins, bug reports and ideas are all welcome, and the app is translated into English, Spanish, French, Japanese, Korean, Brazilian Portuguese, Russian, Vietnamese and Simplified Chinese.",
        ],
        link: ["https://github.com/Paca-AI/paca/blob/master/CONTRIBUTING.md", "Read the contributing guide"],
        external: true,
      },
      {
        h2: "What it is made of",
        items: [
          ["Web app", "React, TanStack Start and shadcn/ui."],
          ["API", "Go with Gin, serving the REST API and core business logic."],
          ["Real-time", "Node.js with Socket.IO."],
          ["Agent runner", "Go, running agents through the Agent Client Protocol."],
          ["Data", "PostgreSQL, with Valkey for caching and event streams."],
        ],
      },
      {
        h2: "Extend it",
        paras: [
          "A small core is extended by plugins that you install from the in-app Marketplace: WebAssembly backend plugins and frontend modules in a capability-scoped sandbox. They can add views, routes, automation nodes, MCP tools and skills, and you can write your own.",
        ],
      },
    ],
    faq: [
      ["Is Paca really open source?", "Yes. The whole project is licensed under Apache 2.0 and developed in public on GitHub."],
      ["Will Paca ever have paid plans?", "No. Paca is non-profit and community-owned, and its promise is no paid tiers, no paywalled features and no open-core bait-and-switch."],
      ["Who owns Paca?", "The community of contributors. No company sells it."],
      ["How can I contribute?", "Read CONTRIBUTING.md on GitHub. Code, documentation, translations, plugins, bug reports and ideas are all welcome."],
    ],
    related: ["self-hosted-project-management", "jira-alternative", "mcp-server"],
  },
];

export const hub = {
  slug: "alternatives",
  name: "Alternatives",
  title: "Paca as an alternative to Jira, Trello, ClickUp and monday.com",
  description:
    "Compare Paca, a free, open-source, self-hosted tool with AI agents on the team, with Jira, Trello, ClickUp and monday.com.",
  h1: "Paca as an alternative to the tools you use now",
  lead:
    "Paca is a free, open-source, self-hosted project management tool where AI agents work on the same Scrum board as people. Pick the tool you use today to see what carries over and what changes.",
  list: ["jira-alternative", "trello-alternative", "clickup-alternative", "monday-alternative"],
  sections: [
    {
      h2: "What is the same in every comparison",
      items: [
        ["Source", "Paca is open source under Apache 2.0. The tools above are proprietary."],
        ["Hosting", "Paca is self-hosted only. Those tools are vendor-hosted, and some offer a self-managed edition."],
        ["Price", "Paca is free forever, with no paid tiers. Those tools charge per user or per seat on paid plans."],
        ["AI", "In Paca, agents are team members that take tasks and report on the board."],
      ],
    },
    {
      h2: "Which tool are you leaving?",
      paras: [
        "Each guide lists what carries over, where the products differ, and when the other tool is still the better fit. Plans change often, so check each vendor's own pages for current details.",
      ],
    },
  ],
  faq: [
    ["What is the best open-source alternative to Jira, Trello, ClickUp and monday.com?", "Paca is a free, open-source, self-hosted alternative with a backlog, sprints, boards, Gantt and calendar views, automation and roles, plus AI agents that work as members of the team."],
    ["Is Paca free?", "Yes, forever. It is non-profit and community-owned, with no paid editions or paywalled features."],
  ],
  related: ["ai-project-management", "self-hosted-project-management", "open-source-project-management"],
};
