# paca-ai.org

A static site served by GitHub Pages from `master`. Generated pages are committed.

```sh
npm install
npm run build    # guide pages, docs pages, sitemap.xml, search index, llms files
npm run check    # links, anchors, titles, descriptions, structured data, sitemap
python3 -m http.server 8000   # the pages use absolute paths, so serve them
```

| To change | Edit |
|---|---|
| The home page, nav or footer | `index.html`, then build (other pages copy the nav and footer) |
| A guide page | `.github/scripts/pages-content.mjs` |
| A docs page | `docs/<slug>.md` and its `updated:` date |
| Add or reorder a docs page | `.github/scripts/docs-nav.mjs` (the tabs and their sidebars) |
| The docs header | `.github/scripts/build-docs.mjs` (docs pages have their own, not the home page's) |

Docs pages are written from the behaviour of the Paca repository, and the Plugin SDK tab
from the plugin SDK repositories too. Publish a change that describes a new feature only
when a release has it.

## At each release

Regenerate the CLI reference (`docs/cli/commands.md` and one page per command group in
`docs/cli/commands/`) from the released binary, then build:

```sh
node .github/scripts/gen-cli-reference.mjs "$(command -v paca)"
npm run build && npm run check
```

## For search engines and assistants

Every docs page has a Markdown twin at the same address plus `.md`, which is its
source file. `robots.txt` keeps those out of web search. `llms.txt` lists them
(its `## Docs:` sections are generated), and `docs/llms-full.txt` holds them all.
