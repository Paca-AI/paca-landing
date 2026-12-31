/* Documentation pages: search, "Copy page", the menu on small screens and the "On this page"
   highlight. The menu button itself is handled by main.js. Every page reads fine without this file. */
(function () {
  "use strict";

  const input = document.getElementById("docs-q");
  const list = document.getElementById("docs-results");
  let index;
  let active = -1;

  const load = () =>
    (index ||= fetch("/docs/search.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .catch(() => {
        index = undefined; // try again on the next keystroke
        return [];
      }));

  function close() {
    list.hidden = true;
    active = -1;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  }

  function select(next) {
    const options = list.querySelectorAll("[role=option]");
    if (!options.length) return;
    active = (next + options.length) % options.length;
    options.forEach((o, i) => o.setAttribute("aria-selected", String(i === active)));
    input.setAttribute("aria-activedescendant", options[active].id);
    options[active].scrollIntoView({ block: "nearest" });
  }

  function el(tag, text) {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }

  function snippet(text, term) {
    const at = text.toLowerCase().indexOf(term);
    const from = Math.max(0, at - 40);
    return (from ? "…" : "") + text.slice(from, from + 120) + (from + 120 < text.length ? "…" : "");
  }

  function search(entries, terms) {
    return entries
      .map((e) => {
        const title = e.t.toLowerCase();
        const heading = e.h.toLowerCase();
        const all = `${title} ${heading} ${e.x.toLowerCase()}`;
        if (!terms.every((t) => all.includes(t))) return null;
        const score = terms.reduce((n, t) => n + (heading.includes(t) ? 6 : 0) + (title.includes(t) ? 4 : 0) + 1, e.h ? 0 : 1);
        return { e, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .slice(0, 8);
  }

  function show(results, query, terms) {
    list.replaceChildren(
      ...(results.length
        ? results.map(({ e }, i) => {
            const li = document.createElement("li");
            li.role = "option";
            li.id = "docs-result-" + i;
            li.setAttribute("aria-selected", "false");
            const a = document.createElement("a");
            a.href = e.u;
            a.append(el("strong", e.h || e.t));
            a.append(el("span", e.h ? `${e.s} / ${e.t}` : e.s));
            a.append(el("small", snippet(e.x, terms[0])));
            li.append(a);
            return li;
          })
        : [Object.assign(el("li", `No page mentions “${query}”.`), { className: "none" })]),
    );
    list.hidden = false;
    active = -1;
    input.setAttribute("aria-expanded", "true");
  }

  async function update() {
    const query = input.value.trim();
    const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return close();
    const entries = await load();
    if (input.value.trim() !== query) return; // a newer keystroke is being handled
    show(search(entries, terms), query, terms);
  }

  if (input && list) {
    input.addEventListener("focus", () => {
      load();
      update();
    });
    input.addEventListener("input", update);
    input.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        select(active + (event.key === "ArrowDown" ? 1 : -1));
      } else if (event.key === "Enter") {
        const option = list.querySelectorAll("[role=option] a")[Math.max(active, 0)];
        if (option && !list.hidden) {
          close(); // a heading of this page does not reload it
          location.assign(option.href);
        }
      } else if (event.key === "Escape") {
        input.value = "";
        close();
      }
    });
    // a link to a heading of the page you are on does not reload it
    list.addEventListener("click", close);
    document.addEventListener("click", (event) => {
      if (!event.target.closest(".docs-search")) close();
    });
    // Ctrl+K or ⌘K anywhere, or "/" outside a text field
    document.addEventListener("keydown", (event) => {
      const typing = event.target.closest("input, textarea, select, [contenteditable=true]");
      const chord = event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey);
      if (chord || (event.key === "/" && !typing && !event.metaKey && !event.ctrlKey)) {
        event.preventDefault();
        input.focus();
        input.select();
      }
    });
    const hint = document.querySelector(".docs-search kbd");
    if (hint && /Mac|iPhone|iPad/.test(navigator.platform)) hint.textContent = "⌘ K";
  }

  // "Copy page" puts the page's Markdown on the clipboard, to paste into an assistant
  const copy = document.querySelector(".copy-page");
  if (copy) {
    copy.addEventListener("click", async () => {
      const markdown = fetch(copy.dataset.md).then((r) => (r.ok ? r.text() : Promise.reject(r.status)));
      try {
        // Safari only lets the clipboard be written during the click, so hand it the promise
        if (window.ClipboardItem && navigator.clipboard.write) {
          await navigator.clipboard.write([new ClipboardItem({ "text/plain": markdown.then((t) => new Blob([t], { type: "text/plain" })) })]);
        } else {
          await navigator.clipboard.writeText(await markdown);
        }
        copy.textContent = "Copied";
      } catch (e) {
        copy.textContent = "Could not copy";
      }
      setTimeout(() => (copy.textContent = "Copy page"), 1600);
    });
  }

  // the menu over the page closes on Escape, and when the window grows wide enough not to need it
  const burger = document.getElementById("nav-burger");
  const closeMenu = () => {
    if (burger && burger.getAttribute("aria-expanded") === "true") burger.click();
  };
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
  window.matchMedia("(min-width: 881px)").addEventListener("change", closeMenu);

  // keep the current tab in view where the tabs scroll sideways
  const tabs = document.querySelector(".docs-tabs ul");
  const tab = tabs && tabs.querySelector("[aria-current]");
  if (tab && tabs.scrollWidth > tabs.clientWidth) {
    tabs.scrollLeft = tab.getBoundingClientRect().left - tabs.getBoundingClientRect().left - 24;
  }

  // keep the current page in view in a long sidebar, without scrolling the page itself
  const side = document.querySelector(".docs-side");
  const current = side && side.querySelector('[aria-current="page"]');
  if (current && side.scrollHeight > side.clientHeight) {
    side.scrollTop = current.getBoundingClientRect().top - side.getBoundingClientRect().top - side.clientHeight / 2;
  }

  // mark the heading being read
  const links = new Map(
    Array.from(document.querySelectorAll(".docs-toc a"), (a) => [decodeURIComponent(a.hash.slice(1)), a]),
  );
  if (links.size) {
    const headings = Array.from(links.keys(), (id) => document.getElementById(id)).filter(Boolean);
    const box = document.querySelector(".docs-toc");
    let queued = false;
    let marked;
    const mark = () => {
      queued = false;
      const passed = headings.filter((h) => h.getBoundingClientRect().top < 180);
      const here = passed.length ? passed[passed.length - 1] : headings[0];
      if (here === marked) return;
      marked = here;
      links.forEach((a, id) => a.classList.toggle("active", id === here.id));
      // a long list scrolls with the reader
      const a = links.get(here.id).getBoundingClientRect();
      const view = box.getBoundingClientRect();
      if (a.top < view.top || a.bottom > view.bottom) box.scrollTop += a.top - view.top - box.clientHeight / 2;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(mark);
        }
      },
      { passive: true },
    );
    mark();
  }
})();
