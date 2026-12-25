// Checks the built site: internal links and #anchors resolve, every page has a title,
// description and canonical address of its own, JSON-LD parses, and the sitemap lists real pages.
//   npm run check
import { readFile, readdir, stat } from "node:fs/promises";

const ROOT = new URL("../../", import.meta.url);
const SITE = "https://paca-ai.org";
const problems = [];

const files = (await readdir(ROOT, { recursive: true }))
  .map((f) => f.replace(/\\/g, "/"))
  .filter((f) => !/^(node_modules|\.git)\//.test(f));
const pages = files.filter((f) => f.endsWith(".html"));
const html = new Map(await Promise.all(pages.map(async (f) => [f, await readFile(new URL(f, ROOT), "utf8")])));

const exists = async (path) => (await stat(new URL(path, ROOT)).catch(() => null))?.isFile();
/** The file a site path is served from. */
const fileOf = (path) => (path.endsWith("/") ? path.slice(1) + "index.html" : path.slice(1));
const idsOf = (source) => new Set(Array.from(source.matchAll(/\sid="([^"]+)"/g), (m) => m[1]));

async function checkLink(from, href) {
  const url = new URL(href.replace(/&amp;/g, "&"), `${SITE}/${from.replace(/index\.html$/, "")}`);
  if (url.origin !== SITE) return;
  const file = fileOf(url.pathname);
  if (!(await exists(file))) return problems.push(`${from}: ${href} does not exist`);
  const anchor = decodeURIComponent(url.hash.slice(1));
  if (anchor && anchor !== "top" && html.has(file) && !idsOf(html.get(file)).has(anchor)) {
    problems.push(`${from}: ${href} has no #${anchor}`);
  }
}

const seen = { title: new Map(), description: new Map(), canonical: new Map() };
for (const [file, source] of html) {
  const markup = source.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<pre[\s\S]*?<\/pre>/g, "");
  for (const [, href] of markup.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    if (href && !/^(mailto:|data:|javascript:)/.test(href)) await checkLink(file, href);
  }
  if (file === "404.html") continue;
  const found = {
    title: source.match(/<title>([^<]*)<\/title>/)?.[1],
    description: source.match(/<meta name="description" content="([^"]*)"/)?.[1],
    canonical: source.match(/<link rel="canonical" href="([^"]*)"/)?.[1],
  };
  for (const [key, value] of Object.entries(found)) {
    if (!value) problems.push(`${file}: no ${key}`);
    else if (seen[key].has(value)) problems.push(`${file}: same ${key} as ${seen[key].get(value)}`);
    else seen[key].set(value, file);
  }
  if ((found.description?.length ?? 0) > 200) problems.push(`${file}: description is ${found.description.length} characters`);
  if ((markup.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${file}: needs exactly one h1`);
  for (const [, block] of source.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(block);
    } catch (error) {
      problems.push(`${file}: JSON-LD does not parse (${error.message})`);
    }
  }
}

const sitemap = await readFile(new URL("sitemap.xml", ROOT), "utf8");
const listed = Array.from(sitemap.matchAll(/<loc>([^<]*)<\/loc>/g), (m) => m[1]);
for (const loc of listed) await checkLink("sitemap.xml", loc);
for (const [canonical, file] of seen.canonical) {
  if (!listed.includes(canonical)) problems.push(`${file}: ${canonical} is not in sitemap.xml`);
}
for (const name of ["llms.txt", "docs/llms-full.txt"]) {
  const text = await readFile(new URL(name, ROOT), "utf8");
  for (const [, url] of text.matchAll(/\]\((https:\/\/paca-ai\.org[^)]*)\)/g)) await checkLink(name, url);
}

if (problems.length) {
  console.error(problems.join("\n"));
  console.error(`\n${problems.length} problem(s)`);
  process.exit(1);
}
console.log(`Checked ${html.size} pages and ${listed.length} sitemap entries: no problems`);
