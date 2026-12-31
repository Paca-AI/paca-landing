// The documentation's tabs, and the pages in each tab's sidebar. A slug is the path of
// the Markdown file under docs/ without ".md". A tab opens on its first page.
import { readdirSync } from "node:fs";

/** One page for each command group of the CLI, written by gen-cli-reference.mjs. */
export const commandGroups = readdirSync(new URL("../../docs/cli/commands/", import.meta.url))
  .filter((f) => f.endsWith(".md"))
  .sort()
  .map((f) => `cli/commands/${f.slice(0, -3)}`);

export const tabs = [
  {
    name: "Guide",
    sections: [
      { title: "Get started", pages: ["index", "quickstart"] },
      { title: "Using Paca", pages: ["tasks-and-sprints", "documents-and-files", "automation", "keyboard-shortcuts", "browser-extension"] },
      { title: "Administration", pages: ["roles-and-permissions", "single-sign-on", "security", "plugins"] },
    ],
  },
  {
    name: "Self-hosting",
    sections: [
      { title: "Deploy", pages: ["install", "kubernetes", "configuration"] },
      { title: "Operate", pages: ["upgrade-and-backup", "troubleshooting"] },
    ],
  },
  {
    name: "AI agents",
    sections: [
      { title: "Agents", pages: ["agents", "coding-agents", "environments", "git-integration"] },
      { title: "Connect your tools", pages: ["mcp-server", "agent-skills", "api"] },
    ],
  },
  {
    name: "CLI",
    sections: [
      { title: "Command line", pages: ["cli", "cli/scripting"] },
      { title: "Commands", pages: ["cli/commands", ...commandGroups] },
    ],
  },
  {
    name: "Plugin SDK",
    sections: [
      { title: "Get started", pages: ["plugin-sdk", "plugin-sdk/quickstart", "plugin-sdk/manifest"] },
      { title: "Build", pages: ["plugin-sdk/backend", "plugin-sdk/frontend", "plugin-sdk/mcp-tools", "plugin-sdk/skills", "plugin-sdk/git-providers"] },
      { title: "Ship", pages: ["plugin-sdk/publish"] },
    ],
  },
];
