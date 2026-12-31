// Builds the guide pages (<slug>/index.html), the docs pages (see build-docs.mjs) and sitemap.xml.
//   npm run build
// Content: .github/scripts/pages-content.mjs. The nav and footer come from index.html,
// so edit them there and run this again. The generated files are committed.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { UPDATED, pages, hub } from "./pages-content.mjs";
import { buildDocs } from "./build-docs.mjs";

const ROOT = new URL("../../", import.meta.url);
const SITE = "https://paca-ai.org";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const json = (o) => JSON.stringify(o, null, 2).replace(/</g, "\\u003c");

const home = await readFile(new URL("index.html", ROOT), "utf8");
const between = (from, to, withEnd) => {
  const a = home.indexOf(from);
  const b = home.indexOf(to, a);
  if (a < 0 || b < 0) throw new Error("index.html no longer contains " + from);
  return home.slice(a, b + (withEnd ? to.length : 0));
};
// links that point inside the home page must now point at it from other pages
const rebase = (html) =>
  html
    .replace(/href="#top"/g, 'href="/"')
    .replace(/href="#(\w+)"/g, 'href="/#$1"')
    .replace(/src="assets\//g, 'src="/assets/');
const header = rebase(between("  <header class=\"nav night\"", "  <main>"));
const footer = rebase(between("  <footer class=\"footer night\">", "</footer>", true));

const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
const url = (slug) => `${SITE}/${slug}/`;

/* ---------- section parts ---------- */
const para = (t) => `<p>${esc(t)}</p>`;
const items = (list) =>
  `<dl class="flist">${list.map(([t, d]) => `<div><dt>${esc(t)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>`;
const code = (c) => `<pre class="code-block"><code>${esc(c)}</code></pre>`;
const steps = (list) =>
  `<ol class="steps">${list.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("")}</ol>`;
const table = ({ other, rows }) => `<div class="cmp-scroll"><table class="cmp cmp-named">
<thead><tr><th scope="col"><span class="sr-only">Aspect</span></th><th scope="col">${esc(other)}</th><th scope="col" class="cmp-paca-col"><span class="cmp-paca-head"><img src="/assets/paca-logo.svg" alt="" width="18" height="18" /> Paca</span></th></tr></thead>
<tbody>${rows
  .map(([a, o, p]) => `<tr><th scope="row">${esc(a)}</th><td data-l="${esc(other)}">${esc(o)}</td><td class="cmp-paca-col" data-l="Paca">${esc(p)}</td></tr>`)
  .join("")}</tbody></table></div>`;

function section(s) {
  const body = [
    ...(s.paras || []).map(para),
    s.items && items(s.items),
    s.more && para(s.more),
    s.code && code(s.code),
    ...(s.after || []).map(para),
    s.code2 && code(s.code2),
    s.steps && steps(s.steps),
    s.link && `<p><a class="wn-link" href="${esc(s.link[0])}"${s.external ? ' target="_blank" rel="noopener"' : ""}>${esc(s.link[1])}</a></p>`,
  ].filter(Boolean).join("\n");
  const head = `<div class="sec-head"><h2 class="sec-title">${esc(s.h2)}</h2>${s.intro ? `<p class="sec-sub">${esc(s.intro)}</p>` : ""}</div>`;
  if (s.table) {
    return `<section class="doc doc-wide section"><div class="container">${head}${table(s.table)}${body ? `<div class="doc-body">${body}</div>` : ""}</div></section>`;
  }
  return `<section class="doc section"><div class="container split">${head}<div class="doc-body">${body}</div></div></section>`;
}

const faqHtml = (faq) => `<section class="faq doc section"><div class="container split">
<div class="sec-head"><h2 class="sec-title">Questions, answered.</h2></div>
<div class="faq-list">${faq
  .map(([q, a]) => `<details class="faq-item"><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`)
  .join("")}</div></div></section>`;

const related = (slugs) => `<section class="doc section"><div class="container split">
<div class="sec-head"><h2 class="sec-title">Keep reading</h2></div>
<dl class="flist">${slugs
  .map((s) => `<div><dt><a class="wn-link" href="/${s}/">${esc(bySlug[s].name)}</a></dt><dd>${esc(bySlug[s].blurb)}</dd></div>`)
  .join("")}</dl></div></section>`;

const cta = `<section class="cta section"><div class="container"><div class="cta-panel">
<h2 class="cta-title">Give your agents a seat at the table.</h2>
<div class="cta-actions">
<a class="btn btn-dark btn-lg" href="/#install">Install Paca</a>
<a class="btn btn-outline-dark btn-lg" href="https://github.com/Paca-AI/paca" target="_blank" rel="noopener">View on GitHub</a>
</div></div></div></section>`;

/* ---------- page shell ---------- */
function render(p, { crumbs, extra = "" }) {
  const link = url(p.slug);
  const graph = [
    {
      "@type": "WebPage",
      "@id": link + "#webpage",
      url: link,
      name: p.title,
      description: p.description,
      inLanguage: "en",
      dateModified: UPDATED,
      isPartOf: { "@id": SITE + "/#website" },
      about: { "@id": SITE + "/#software" },
      breadcrumb: { "@id": link + "#breadcrumb" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": link + "#breadcrumb",
      itemListElement: crumbs.map(([name, href], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: SITE + href,
      })),
    },
    {
      "@type": "FAQPage",
      "@id": link + "#faq",
      mainEntity: p.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    },
  ];
  const trail = crumbs
    .map(([name, href], i) =>
      i === crumbs.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${href}">${esc(name)}</a></li>`)
    .join("");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(p.title)}</title>
  <meta name="description" content="${esc(p.description)}" />
  <link rel="canonical" href="${link}" />
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />
  <meta name="author" content="The Paca contributors" />
  <meta name="theme-color" content="#0a100a" />
  <meta property="og:title" content="${esc(p.title)}" />
  <meta property="og:description" content="${esc(p.description)}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Paca" />
  <meta property="og:locale" content="en_US" />
  <meta property="og:url" content="${link}" />
  <meta property="og:image" content="${SITE}/assets/og-image.png" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Paca, the AI-native project management tool: non-profit, community-owned, open-source and free." />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(p.title)}" />
  <meta name="twitter:description" content="${esc(p.description)}" />
  <meta name="twitter:image" content="${SITE}/assets/og-image.png" />
  <link rel="manifest" href="/site.webmanifest" />
  <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM-readable project summary" />
  <link rel="icon" type="image/svg+xml" href="/assets/paca-logo.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/assets/favicon-32.png" />
  <link rel="apple-touch-icon" href="/assets/paca-logo-192.png" />
  <script type="application/ld+json">
${json({ "@context": "https://schema.org", "@graph": graph })}
  </script>
  <link rel="preload" href="/assets/fonts/bricolage-grotesque-latin.woff2" as="font" type="font/woff2" crossorigin />
  <link rel="stylesheet" href="/css/styles.css" />
</head>
<body id="top">

${header}
  <main>
    <section class="page-hero night">
      <div class="container">
        <nav class="crumbs" aria-label="Breadcrumb"><ol>${trail}</ol></nav>
        <h1 class="page-title">${esc(p.h1)}</h1>
        <p class="page-lead">${esc(p.lead)}</p>
        <div class="page-actions">
          <a class="btn btn-lime btn-lg" href="/#install">Install Paca</a>
          <a class="btn btn-line btn-lg" href="https://github.com/Paca-AI/paca" target="_blank" rel="noopener">View on GitHub <span class="star-pill" data-needs="stars" hidden>★ <span data-stars-short></span></span></a>
        </div>
      </div>
    </section>
${p.sections.map(section).join("\n")}
${extra}
${faqHtml(p.faq)}
${related(p.related)}
${cta}
  </main>

${footer}

  <script src="/js/main.js"></script>
</body>
</html>
`;
}

/* ---------- write ---------- */
const write = async (slug, html) => {
  await mkdir(new URL(slug + "/", ROOT), { recursive: true });
  await writeFile(new URL(slug + "/index.html", ROOT), html);
};

for (const p of pages) {
  const isAlt = p.slug.endsWith("-alternative");
  const crumbs = [["Paca", "/"], ...(isAlt ? [[hub.name, "/alternatives/"]] : []), [p.name, `/${p.slug}/`]];
  await write(p.slug, render(p, { crumbs }));
}

const list = `<section class="doc section"><div class="container split">
<div class="sec-head"><h2 class="sec-title">Pick a guide</h2></div>
<dl class="flist">${hub.list
  .map((s) => `<div><dt><a class="wn-link" href="/${s}/">${esc(bySlug[s].name)}</a></dt><dd>${esc(bySlug[s].blurb)}</dd></div>`)
  .join("")}</dl></div></section>`;
await write(hub.slug, render(hub, { crumbs: [["Paca", "/"], [hub.name, "/alternatives/"]], extra: list }));

const docs = await buildDocs({ root: ROOT, site: SITE, footer });

const urls = [
  ["/", "1.0", UPDATED, true],
  ["/alternatives/", "0.8", UPDATED],
  ...pages.map((p) => [`/${p.slug}/`, p.slug.endsWith("-alternative") ? "0.8" : "0.7", UPDATED]),
  ...docs.map((d) => [d.path, d.hub ? "0.9" : "0.7", d.updated]),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(([path, prio, updated, withImage]) =>
    `  <url><loc>${SITE}${path}</loc><lastmod>${updated}</lastmod><changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq><priority>${prio}</priority>${withImage ? `<image:image><image:loc>${SITE}/assets/og-image.png</image:loc></image:image>` : ""}</url>`)
  .join("\n")}
  <url><loc>${SITE}/llms.txt</loc><lastmod>${UPDATED}</lastmod></url>
  <url><loc>${SITE}/llms-full.txt</loc><lastmod>${UPDATED}</lastmod></url>
</urlset>
`;
await writeFile(new URL("sitemap.xml", ROOT), sitemap);
console.log(`Wrote ${pages.length + 1} guide pages, ${docs.length} docs pages and sitemap.xml`);
