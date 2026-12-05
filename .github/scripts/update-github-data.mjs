// Writes data/github.json (stars and contributors) for the landing page.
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

const { stargazers_count: stars } = await get(API);

const all = [];
for (let page = 1; ; page++) {
  const batch = await get(`${API}/contributors?per_page=100&page=${page}`);
  all.push(...batch);
  if (batch.length < 100) break;
}
const contributors = all.filter((c) => c.type === "User").map(({ login, id }) => ({ login, id }));

if (!Number.isInteger(stars) || !contributors.length) throw new Error("GitHub returned no data");

const previous = await readFile(FILE, "utf8").then(JSON.parse).catch(() => null);
if (previous && previous.stars === stars && JSON.stringify(previous.contributors) === JSON.stringify(contributors)) {
  console.log("No change");
} else {
  await mkdir(new URL(".", FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify({ updatedAt: new Date().toISOString(), stars, contributors }, null, 2) + "\n");
  console.log(`Wrote ${stars} stars, ${contributors.length} contributors`);
}
