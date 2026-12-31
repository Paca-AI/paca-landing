// Renders docs/**/*.md into docs/<slug>/index.html, plus the search index, docs/llms-full.txt
// and the documentation sections of llms.txt. Called by build-pages.mjs, which writes sitemap.xml.
//
// The Markdown files are the source and are also served as they are, so assistants can read
// https://paca-ai.org/docs/install.md instead of the HTML.
import { readFile, writeFile, mkdir, readdir } from "node:fs/promises";
import { Marked } from "marked";
import { tabs, commandGroups } from "./docs-nav.mjs";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const unescape = (s) =>
  s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");
/** The words of a piece of HTML, for structured data and search. */
const plain = (html) =>
  unescape(html.replace(/<button[\s\S]*?<\/button>/g, "").replace(/<a class="anchor"[\s\S]*?<\/a>/g, "").replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .replace(/ ([.,:;!?)])/g, "$1")
    .trim();
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");
const slugify = (text) =>
  unescape(text.replace(/<[^>]+>/g, ""))
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-");
const longDate = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function parse(source, file) {
  const match = source.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error(file + " has no front matter");
  const meta = Object.fromEntries(
    match[1].split("\n").map((line) => {
      const colon = line.indexOf(":");
      return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
    }),
  );
  for (const key of ["title", "nav", "description", "updated"]) {
    if (!meta[key]) throw new Error(`${file} has no "${key}"`);
  }
  return { ...meta, body: match[2].trim() + "\n" };
}

/** Markdown to HTML, noting the headings for the page's table of contents. */
function render(body) {
  const headings = [];
  const seen = new Map();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const base = slugify(html) || "section";
        const n = seen.get(base) || 0;
        seen.set(base, n + 1);
        const id = n ? `${base}-${n}` : base;
        if (depth === 2 || depth === 3) headings.push({ id, depth, text: plain(html) });
        return `<h${depth} id="${id}">${html}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${depth}>\n`;
      },
      // a flag must not break after its dashes
      codespan({ text }) {
        return `<code${text.startsWith("-") ? ' class="flag"' : ""}>${esc(text)}</code>`;
      },
      code({ text }) {
        return `<div class="code"><pre><code>${esc(text)}</code></pre><button class="copy-btn" type="button" data-copy="${esc(text)}"><span class="copy-label">Copy</span></button></div>\n`;
      },
      link({ href, tokens }) {
        const html = this.parser.parseInline(tokens);
        const outside = /^https?:/.test(href) && !href.startsWith("https://paca-ai.org");
        return `<a href="${esc(href)}"${outside ? ' target="_blank" rel="noopener"' : ""}>${html}</a>`;
      },
    },
  });
  const html = marked
    .parse(body)
    // a table with a "Flags" column is a command list: it stacks on small screens and each command has an anchor
    .replace(/<table>([\s\S]*?)<\/table>/g, (_, inner) => {
      const commands = inner.includes("<th>Flags</th>");
      const rows = commands
        ? inner.replace(/<tr>(\s*<td><code>([\s\S]*?)<\/code>)/g, (row, cell, usage) => `<tr id="${slugify(usage.split(/ (?=\[|&lt;)/)[0])}">${cell}`)
        : inner;
      return `<div class="table-scroll" tabindex="0"><table${commands ? ' class="stack"' : ""}>${rows}</table></div>`;
    });
  return { html, headings };
}

/** The pieces of a page between its h2 and h3 headings. */
function chunks(html) {
  return html.split(/(?=<h[23] id=")/).map((part) => {
    const head = part.match(/^<h([23]) id="([^"]+)">([\s\S]*?)<\/h\1>/);
    return {
      depth: head ? Number(head[1]) : 0,
      id: head ? head[2] : "",
      heading: head ? plain(head[3]) : "",
      text: plain(head ? part.slice(head[0].length) : part),
    };
  });
}

/** One search entry for each row of a command list, linking to the row. */
const commandsOf = (page) =>
  [...page.html.matchAll(/<tr id="([^"]+)">\s*<td>([\s\S]*?)<\/td>\s*<td>([\s\S]*?)<\/td>\s*<td>([\s\S]*?)<\/td>/g)].map(
    ([, id, usage, what, flags]) => ({ u: `${page.path}#${id}`, t: page.title, h: plain(usage), x: `${plain(what)} ${plain(flags)}`.trim() }),
  );

/** Questions under a "## Questions" heading become FAQPage data, so they match what is shown. */
function faqOf(parts) {
  const faq = [];
  let inside = false;
  for (const part of parts) {
    if (part.depth === 2) inside = part.heading === "Questions";
    else if (inside && part.depth === 3) faq.push([part.heading, part.text]);
  }
  return faq;
}

const GITHUB_ICON = `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .96-.31 3.16 1.18a11 11 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.23 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.66.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`;

/** The docs header: logo and search, then the tabs. main.js finds it by the ids "nav" and "nav-burger". */
const header = (tabs, page) => `  <header class="nav night docs-header" id="nav">
    <div class="docs-bar">
      <div class="docs-brand">
        <a class="brand" href="/" aria-label="Paca home">
          <img src="/assets/paca-logo.svg" alt="" width="28" height="28" />
          <span class="brand-name">Paca</span>
        </a>
        <a class="docs-word" href="/docs/">Docs</a>
      </div>
      <div class="docs-search">
        <label class="sr-only" for="docs-q">Search the docs</label>
        <input id="docs-q" type="search" placeholder="Search docs" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="docs-results" aria-autocomplete="list" />
        <kbd aria-hidden="true">Ctrl K</kbd>
        <ul id="docs-results" role="listbox" aria-label="Search results" hidden></ul>
      </div>
      <div class="docs-actions">
        <a class="docs-gh" href="https://github.com/Paca-AI/paca" target="_blank" rel="noopener" aria-label="Paca on GitHub">
          ${GITHUB_ICON}
          <span>Paca-AI/paca</span>
          <span class="docs-stars" data-needs="stars" hidden>★ <span data-stars-short></span></span>
        </a>
        <a class="btn btn-lime btn-sm docs-install" href="/docs/install/">Install</a>
        <button class="nav-burger" id="nav-burger" type="button" aria-label="Pages menu" aria-expanded="false" aria-controls="docs-side">
          <svg class="ic-menu" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>
          <svg class="ic-close" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>
        </button>
      </div>
    </div>
    <nav class="docs-tabs" aria-label="Documentation sections">
      <ul>${tabs
        .map((t) => `<li><a href="${t.path}"${t === page.tab ? ` aria-current="${t.path === page.path ? "page" : "true"}"` : ""}>${esc(t.name)}</a></li>`)
        .join("")}</ul>
    </nav>
  </header>`;

export async function buildDocs({ root, site, footer }) {
  const dir = new URL("docs/", root);
  const listed = tabs.flatMap((t) => t.sections.flatMap((s) => s.pages));
  const found = (await readdir(dir, { recursive: true }))
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\\/g, "/").slice(0, -3));
  const orphans = found.filter((slug) => !listed.includes(slug));
  if (orphans.length) throw new Error("not in docs-nav.mjs: " + orphans.join(", "));

  const pages = [];
  for (const slug of listed) {
    const file = `docs/${slug}.md`;
    const meta = parse(await readFile(new URL(file, root), "utf8"), file);
    const path = slug === "index" ? "/docs/" : `/docs/${slug}/`;
    const tab = tabs.find((t) => t.sections.some((s) => s.pages.includes(slug)));
    const group = commandGroups.includes(slug);
    pages.push({ ...meta, slug, path, tab, group, url: site + path, md: `/docs/${slug}.md`, ...render(meta.body) });
  }
  const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
  // a tab opens on its first page
  for (const tab of tabs) tab.path = bySlug[tab.sections[0].pages[0]].path;

  const sidebar = (tab, current) =>
    tab.sections
      .map(
        (s) => `<div class="docs-group"><p>${esc(s.title)}</p><ul>${s.pages
          .map((slug) => {
            const p = bySlug[slug];
            return `<li><a href="${p.path}"${slug === current ? ' aria-current="page"' : ""}>${esc(p.nav)}</a></li>`;
          })
          .join("")}</ul></div>`,
      )
      .join("\n");

  for (const p of pages) {
    const hub = p.slug === "index";
    // previous and next stay within the tab
    const inTab = pages.filter((q) => q.tab === p.tab);
    const i = inTab.indexOf(p);
    const crumbs = [
      ["Paca", "/"],
      ["Docs", "/docs/"],
      ...(p.tab === tabs[0] ? [] : [[p.tab.name, p.tab.path]]),
      ...(p.group ? [[bySlug["cli/commands"].nav, bySlug["cli/commands"].path]] : []),
      ...(p.path === p.tab.path ? [] : [[p.nav, p.path]]),
    ];
    const title = hub ? "Paca documentation: install, AI agents, CLI and MCP" : `${p.title} | ${p.title.includes("Paca") ? "Docs" : "Paca Docs"}`;
    const faq = faqOf(chunks(p.html));
    const graph = [
      { "@type": "Organization", "@id": site + "/#org", name: "Paca", url: site + "/", logo: site + "/assets/paca-logo-512.png" },
      {
        "@type": hub ? "CollectionPage" : "TechArticle",
        "@id": p.url + "#article",
        url: p.url,
        mainEntityOfPage: p.url,
        headline: p.title,
        name: p.title,
        description: p.description,
        inLanguage: "en",
        dateModified: p.updated,
        image: site + "/assets/og-image.png",
        author: { "@id": site + "/#org" },
        publisher: { "@id": site + "/#org" },
        isPartOf: { "@id": site + "/#website" },
        about: { "@id": site + "/#software" },
        ...(hub ? { hasPart: pages.filter((q) => q !== p && !q.group).map((q) => ({ "@type": "TechArticle", headline: q.title, url: q.url })) } : {}),
      },
      {
        "@type": "BreadcrumbList",
        "@id": p.url + "#breadcrumb",
        itemListElement: crumbs.map(([name, href], n) => ({ "@type": "ListItem", position: n + 1, name, item: site + href })),
      },
      ...(faq.length
        ? [{
            "@type": "FAQPage",
            "@id": p.url + "#faq",
            mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
          }]
        : []),
    ];

    const trail = crumbs
      .map(([name, href], n) =>
        n === crumbs.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`)
      .join("");
    const toc = p.headings.length > 1
      ? `<nav aria-labelledby="toc-title"><p id="toc-title">On this page</p><ul>${p.headings
          .map((h) => `<li class="toc-${h.depth}"><a href="#${h.id}">${esc(h.text)}</a></li>`)
          .join("")}</ul></nav>`
      : "";
    const pager = [inTab[i - 1], inTab[i + 1]]
      .map((q, n) =>
        q ? `<a class="pager-${n ? "next" : "prev"}" href="${q.path}"><span>${n ? "Next" : "Previous"}</span>${esc(q.nav === "Overview" ? "Documentation" : q.nav)}</a>` : "")
      .join("");

    const html = `<!doctype html>
<!-- Generated from ${p.md} by .github/scripts/build-docs.mjs. Edit the Markdown, then run: npm run build -->
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(p.description)}" />
  <link rel="canonical" href="${p.url}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <meta name="author" content="The Paca contributors" />
  <meta name="theme-color" content="#0a100a" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(p.description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Paca" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content="${p.url}" />
  <meta property="og:image" content="${site}/assets/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Paca, the AI-native project management tool: non-profit, community-owned, open-source and free." />
  <meta property="article:modified_time" content="${p.updated}" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(p.description)}" />
  <meta name="twitter:image" content="${site}/assets/og-image.png" />
  <link rel="alternate" type="text/markdown" href="${p.md}" title="This page as Markdown" />
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable project summary" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="icon" type="image/svg+xml" href="/assets/paca-logo.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
  <link rel="apple-touch-icon" href="/assets/paca-logo-192.png" />
  <script type="application/ld+json">
${json({ "@context": "https://schema.org", "@graph": graph })}
  </script>
  <link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/css/styles.css" />
  <link rel="stylesheet" href="/css/docs.css" />
  <script>document.documentElement.classList.add("js")</script>
</head>
<body id="top" class="docs-page">
<a class="skip-link" href="#content">Skip to content</a>

${header(tabs, p)}
  <div class="docs">
    <aside class="docs-side" id="docs-side">
      <nav aria-label="${esc(p.tab.name)} pages">
${sidebar(p.tab, p.slug)}
      </nav>
      <ul class="docs-side-links">
        <li><a href="/">paca-ai.org</a></li>
        <li><a href="/docs/install/">Install Paca</a></li>
        <li><a href="https://github.com/Paca-AI/paca" target="_blank" rel="noopener">GitHub</a></li>
      </ul>
    </aside>
    <main class="docs-main" id="content">
      <nav class="crumbs" aria-label="Breadcrumb"><ol>${trail}</ol></nav>
      <article class="prose">
        <div class="page-head">
          <h1>${esc(p.title)}</h1>
          <button class="copy-page" type="button" data-md="${p.md}" title="Copy this page as Markdown">Copy page</button>
        </div>
${p.group && !p.html.includes("<h2") ? p.html.replace("</p>", '</p>\n<h2 class="sr-only">Commands</h2>') : p.html}      </article>
      <p class="docs-meta">
        <span>Last updated <time datetime="${p.updated}">${longDate(p.updated)}</time></span>
        <a href="${p.md}">View as Markdown</a>
        <a href="https://github.com/Paca-AI/paca-landing/edit/master/docs/${p.slug}.md" target="_blank" rel="noopener">Edit on GitHub</a>
      </p>
      <nav class="docs-pager" aria-label="Previous and next page">${pager}</nav>
    </main>
    <aside class="docs-toc">${toc}</aside>
  </div>

${footer}

  <script src="/js/main.js"></script>
  <script src="/js/docs.js"></script>
</body>
</html>
`;
    const out = new URL(`.${p.path}`, root);
    await mkdir(out, { recursive: true });
    await writeFile(new URL("index.html", out), html);
  }

  // search index: one entry for each section of each page, or for each command of a command group
  const index = pages.flatMap((p) =>
    (p.group
      ? [{ u: p.path, t: p.title, h: "", x: p.description }, ...commandsOf(p)]
      : chunks(p.html)
          .filter((c) => (c.text || c.heading) && !(p.slug === "cli/commands" && c.heading.startsWith("paca ")))
          .map((c) => ({ u: c.id ? `${p.path}#${c.id}` : p.path, t: p.title, h: c.heading, x: c.id ? c.text : `${p.description} ${c.text}` }))
    ).map((entry) => ({ ...entry, s: p.tab.name })),
  );
  await writeFile(new URL("search.json", dir), JSON.stringify(index));

  // every page in one file, with full addresses so links survive being copied elsewhere
  const full = [
    "# Paca documentation",
    "",
    `> Every page of ${site}/docs/ in one file. Paca is a free, open-source (Apache-2.0), self-hosted project management platform where AI agents and humans work as one team.`,
    ...pages.flatMap((p) => ["", "---", "", `# ${p.title}`, "", `Source: ${p.url} (last updated ${p.updated})`, "", (p.slug === "cli/commands" ? p.body.split(/^## paca /m)[0] : p.body).replace(/\]\(\//g, `](${site}/`).trim()]),
    "",
  ].join("\n");
  await writeFile(new URL("llms-full.txt", dir), full);

  // llms.txt: the "## Docs: …" sections are generated, the rest is written by hand
  const llmsUrl = new URL("llms.txt", root);
  const llms = await readFile(llmsUrl, "utf8");
  const [intro, ...rest] = llms.split(/^(?=## )/m);
  const byHand = rest.filter((s) => !s.startsWith("## Docs: "));
  // the command groups are one line here rather than one for each
  const line = (slug) => `- [${bySlug[slug].title}](${site}${bySlug[slug].md}): ${bySlug[slug].description}`;
  const generated = tabs.flatMap((t) => t.sections.map((s) => ({ ...s, title: t === tabs[0] ? s.title : `${t.name}: ${s.title}` }))).map((s) => {
    const listed = s.pages.filter((slug) => !bySlug[slug].group);
    const note = s.pages.includes("cli/commands")
      ? `\n- [One command group, for example paca task](${site}${bySlug["cli/commands/task"].md}): arguments and flags; every group has its own page at /docs/cli/commands/<group>.md`
      : "";
    return `## Docs: ${s.title}\n${listed.map(line).join("\n")}${note}\n\n`;
  });
  const at = byHand.findIndex((s) => s.startsWith("## Community"));
  if (at < 0) throw new Error('llms.txt no longer has a "## Community" section');
  byHand.splice(at, 0, ...generated);
  await writeFile(llmsUrl, intro + byHand.join(""));

  return pages.map((p) => ({ path: p.path, updated: p.updated, hub: p.slug === "index" }));
}
