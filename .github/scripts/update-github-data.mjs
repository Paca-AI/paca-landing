// Writes data/github.json (stars, contributors and image downloads) for the landing page.
// Run by .github/workflows/update-github-data.yml, or locally:
//   GITHUB_TOKEN=$(gh auth token) node .github/scripts/update-github-data.mjs
import { mkdir, readFile, writeFile } from "node:fs/promises";

const API = "https://api.github.com/repos/Paca-AI/paca";
const FILE = new URL("../../data/github.json", import.meta.url);
const token = process.env.GITHUB_TOKEN;

// any failed request throws, so a partial answer never replaces good data
async function get(url) {
  const res = await fetch(url, {
    headers: {
      accept: "application/vnd.github+json",
      "user-agent": "paca-landing",
      ...(token && { authorization: `Bearer ${token}` }),
    },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} from ${url}`);
  return res.json();
}

const previous = await readFile(FILE, "utf8").then(JSON.parse).catch(() => null);
const { stargazers_count: stars } = await get(API);

// Downloads of the API image, which every install pulls, from both registries. Each
// source may fail on its own (GHCR has no API for this, so its package page is read);
// then the last known figure is kept, because both counts only ever grow.
const IMAGE = "paca-api";
const hubFigure = () =>
  fetch(`https://hub.docker.com/v2/repositories/pacaai/${IMAGE}/`, { headers: { "user-agent": "paca-landing" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
    .then((j) => j.pull_count);
const ghcrFigure = () =>
  fetch(`https://github.com/Paca-AI/paca/pkgs/container/${IMAGE}`, { headers: { "user-agent": "paca-landing" } })
    .then((r) => (r.ok ? r.text() : Promise.reject(new Error(String(r.status)))))
    .then((html) => {
      const m = html.match(/Total downloads<\/span>\s*<h3 title="(\d+)"/);
      if (!m) throw new Error("page layout changed");
      return Number(m[1]);
    });
async function figure(name, read) {
  try {
    const n = await read();
    if (Number.isInteger(n) && n >= 0) return n;
  } catch (e) {
    console.warn(`::warning::${name} download count unavailable (${e.message}); keeping the last one`);
  }
  return previous?.downloads?.[name] ?? null;
}
const dockerHub = await figure("dockerHub", hubFigure);
const ghcr = await figure("ghcr", ghcrFigure);
const downloads = dockerHub !== null && ghcr !== null ? { total: dockerHub + ghcr, dockerHub, ghcr } : null;

const all = [];
for (let page = 1; ; page++) {
  const batch = await get(`${API}/contributors?per_page=100&page=${page}`);
  all.push(...batch);
  if (batch.length < 100) break;
}
const contributors = all.filter((c) => c.type === "User").map(({ login, id }) => ({ login, id }));

if (!Number.isInteger(stars) || !contributors.length) throw new Error("GitHub returned no data");

if (previous && previous.stars === stars && JSON.stringify(previous.downloads) === JSON.stringify(downloads) && JSON.stringify(previous.contributors) === JSON.stringify(contributors)) {
  console.log("No change");
} else {
  await mkdir(new URL(".", FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify({ updatedAt: new Date().toISOString(), stars, downloads, contributors }, null, 2) + "\n");
  console.log(`Wrote ${stars} stars, ${downloads ? downloads.total : "no"} downloads, ${contributors.length} contributors`);
}
