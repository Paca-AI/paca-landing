// Writes the command reference from the CLI's own --help, so it matches the binary:
// docs/cli/commands.md lists every command, docs/cli/commands/<group>.md adds each group's flags.
// Run at each release:  node .github/scripts/gen-cli-reference.mjs /path/to/paca
// then:                 npm run build
import { execFile } from "node:child_process";
import { mkdtemp, writeFile, mkdir, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const run = promisify(execFile);
const paca = process.argv[2];
if (!paca) {
  console.error("usage: node .github/scripts/gen-cli-reference.mjs /path/to/paca");
  process.exit(2);
}

// an empty config directory and no PACA_* variables: the help must not depend on who runs this
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("PACA_")));
env.PACA_CONFIG_DIR = await mkdtemp(join(tmpdir(), "paca-help-"));

async function help(path) {
  const { stdout, stderr } = await run(paca, [...path, "--help"], { env, cwd: env.PACA_CONFIG_DIR });
  return stdout || stderr;
}

/** The lines of one "Heading:" block of a help text. */
function block(text, heading) {
  const lines = text.split("\n");
  const start = lines.indexOf(heading);
  if (start < 0) return [];
  const out = [];
  for (const line of lines.slice(start + 1)) {
    if (line && !/^\s/.test(line)) break;
    if (line.trim()) out.push(line);
  }
  return out;
}

const flagsOf = (text) =>
  block(text, "Flags:")
    // the bridge parses its own flags and prints them with one dash
    .map((line) => line.match(/^\s+(?:-\w, )?--?([a-z][a-z-]+)/))
    .filter(Boolean)
    .map((m) => m[1])
    .filter((name) => !["help", "version", "query", "field", "data"].includes(name));

async function walk(path, summary) {
  const text = await help(path);
  const children = block(text, "Available Commands:")
    .map((line) => line.trim().match(/^(\S+)\s+(.*)$/))
    .filter((m) => m && !["help", "completion"].includes(m[1]));
  const usage = (block(text, "Usage:")[0] || "").trim().replace(/ \[flags\].*$/, "");
  const node = { path, summary, usage, flags: flagsOf(text), children: [] };
  // a group that also does something itself has two usage lines
  // `paca mcp` starts the server itself and also has subcommands; other groups only group
  node.runs = children.length === 0 || path.join(" ") === "mcp";
  for (const [, name, short] of children) node.children.push(await walk([...path, name], short));
  return node;
}

const root = await walk([], "");
const cell = (s) => s.replace(/\|/g, "\\|");

function rows(node) {
  const own = node.runs && node.path.length ? [node] : [];
  return [...own, ...node.children.flatMap(rows)];
}

const groups = root.children.map((group) => ({
  name: group.path[0],
  summary: group.summary,
  commands: rows(group).map((c) => ({ usage: c.usage || `paca ${c.path.join(" ")}`, summary: c.summary, flags: c.flags })),
}));
const count = groups.reduce((n, g) => n + g.commands.length, 0);
const today = new Date().toISOString().slice(0, 10);
const front = (title, nav, description) =>
  `---\ntitle: ${title}\nnav: ${nav}\ndescription: ${description}\nupdated: ${today}\n---\n\n`;

const index = `${front(
  "Paca CLI command reference",
  "All commands",
  "Every command of the paca CLI on one page, grouped by what it acts on: tasks, sprints, documents, automations, agents, Git and administration.",
)}The \`paca\` command line has ${count} commands in ${groups.length} groups: \`paca <noun> <verb>\`. This page lists every one, and each group has a page with its arguments and flags. Both come from the CLI's own help, which \`paca <command> --help\` shows on your machine.

New to the CLI? Start with [installing and signing in](/docs/cli/).

## Flags every command takes

| Flag | What it does |
|---|---|
| \`--server\` | Paca server URL (or \`PACA_API_URL\`) |
| \`-p\`, \`--project\` | Project id, key or name (or \`PACA_PROJECT_ID\`) |
| \`--json\` | Print the API's data as JSON |
| \`-o\`, \`--output\` | Write the result to a file |
| \`-y\`, \`--yes\` | Do not ask for confirmation |
| \`--agent\` | Act as an agent signed in on this computer (or \`PACA_AGENT_ID\`) |

Commands that send a body also take \`--field key=value\` and \`--data @file\`, and \`--query key=value\` adds a query parameter, so no API field is out of reach.

${groups
  .map(
    (g) => `## paca ${g.name}

${g.summary}. [Arguments and flags of paca ${g.name}](/docs/cli/commands/${g.name}/).

| Command | What it does |
|---|---|
${g.commands.map((c) => `| \`${cell(c.usage)}\` | ${cell(c.summary)} |`).join("\n")}
`,
  )
  .join("\n")}`;

const groupPage = (g) => `${front(
  `paca ${g.name} commands`,
  `paca ${g.name}`,
  `${g.summary}. Every paca ${g.name} command in the Paca CLI, with its arguments and flags.`,
)}${g.summary}. Every command also takes the [common flags](/docs/cli/commands/#flags-every-command-takes), such as \`--json\` and \`--project\`.

| Command | What it does | Flags |
|---|---|---|
${g.commands.map((c) => `| \`${cell(c.usage)}\` | ${cell(c.summary)} | ${c.flags.map((f) => `\`--${f}\``).join(" ")} |`).join("\n")}
`;

const cli = new URL("../../docs/cli/", import.meta.url);
const dir = new URL("commands/", cli);
await mkdir(dir, { recursive: true });
// a group the CLI no longer has must not leave its pages behind
for (const file of await readdir(dir)) {
  const name = file.match(/^(.+)\.md$/)?.[1];
  if (name && !groups.some((g) => g.name === name)) {
    await rm(new URL(file, dir));
    await rm(new URL(name + "/", dir), { recursive: true, force: true });
  }
}
for (const g of groups) await writeFile(new URL(`${g.name}.md`, dir), groupPage(g));
await writeFile(new URL("commands.md", cli), index);
console.log(`Wrote ${count} commands in ${groups.length} groups to docs/cli/commands.md and docs/cli/commands/`);
