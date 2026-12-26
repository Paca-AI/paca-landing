/* ============================================================
   Paca Landing — interactions & GSAP orchestration
   ============================================================ */
(function () {
  "use strict";

  const hasGsap = typeof window.gsap !== "undefined";
  if (hasGsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    if (window.Flip) gsap.registerPlugin(Flip);
  }

  const $ = (s, root) => (root || document).querySelector(s);
  const $$ = (s, root) => Array.from((root || document).querySelectorAll(s));

  /* ============================================
     Always-on features (no motion required)
     ============================================ */

  // Nav background on scroll
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 12);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = $("#nav-burger");
  const setMenu = (open) => {
    nav.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("no-scroll", open);
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  $$(".mobile-menu a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false))
  );

  // Header menus. Without this they still open and close on click; this adds opening on hover
  // with a mouse, and closing on Escape, on a click elsewhere and when focus moves on.
  const menus = $$(".nav-menu");
  const closeMenus = (except) => menus.forEach((m) => { if (m !== except) m.open = false; });
  menus.forEach((menu) => {
    let byHover = false;
    let timer;
    menu.addEventListener("pointerenter", (event) => {
      if (event.pointerType !== "mouse") return;
      clearTimeout(timer);
      if (menu.open) return;
      closeMenus(menu);
      menu.open = byHover = true;
    });
    menu.addEventListener("pointerleave", (event) => {
      if (event.pointerType !== "mouse") return;
      timer = setTimeout(() => { if (byHover) menu.open = byHover = false; }, 180);
    });
    $("summary", menu).addEventListener("click", (event) => {
      // a click on a menu that hovering has just opened keeps it open
      if (menu.open && byHover) event.preventDefault();
      else closeMenus(menu);
      byHover = false;
    });
    menu.addEventListener("focusout", (event) => {
      if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
    });
    $$("a", menu).forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".nav-menu")) closeMenus();
  });
  document.addEventListener("keydown", (event) => {
    const open = event.key === "Escape" && menus.find((m) => m.open);
    if (!open) return;
    if (open.contains(document.activeElement)) $("summary", open).focus();
    open.open = false;
  });

  // Copy buttons
  $$(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(btn.dataset.copy);
        btn.classList.add("copied");
        const label = $(".copy-label", btn);
        if (label) label.textContent = "Copied";
        setTimeout(() => {
          btn.classList.remove("copied");
          if (label) label.textContent = "Copy";
        }, 1600);
      } catch (e) {
        /* clipboard unavailable — ignore */
      }
    });
  });

  // GitHub stars and contributors, read from data/github.json. A daily GitHub
  // Action keeps that file current (.github/workflows/update-github-data.yml).
  (function () {
    const set = (sel, text) => $$(sel).forEach((el) => { el.textContent = text; });

    function person({ login, id }) {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = "https://github.com/" + encodeURIComponent(login);
      a.target = "_blank";
      a.rel = "noopener";
      a.title = login;
      const img = document.createElement("img");
      img.src = "https://avatars.githubusercontent.com/u/" + Number(id) + "?s=112&v=4";
      img.alt = "";
      img.width = img.height = 56;
      img.loading = "lazy";
      const name = document.createElement("span");
      name.textContent = login;
      a.append(img, name);
      li.append(a);
      return li;
    }

    function render({ stars, contributors, downloads }) {
      set("[data-stars]", stars.toLocaleString("en-US"));
      set("[data-stars-short]", stars >= 1000 ? (stars / 1000).toFixed(1).replace(/\.0$/, "") + "k" : String(stars));
      set("[data-contributors]", String(contributors.length));
      if (downloads) set("[data-downloads]", downloads.total.toLocaleString("en-US"));
      const list = $("#people");
      if (list) {
        list.replaceChildren(...contributors.map(person));
        list.hidden = false;
        $("#people-status").hidden = true;
      }
      const have = { stars, contributors: contributors.length, downloads };
      $$("[data-needs]").forEach((el) => { el.hidden = !el.dataset.needs.split(" ").every((k) => have[k]); });
    }

    function fail() {
      document.documentElement.classList.add("no-stars");
      if (!$("#people-status")) return;
      const link = document.createElement("a");
      link.className = "wn-link";
      link.href = "https://github.com/Paca-AI/paca/graphs/contributors";
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = "See every contributor on GitHub";
      $("#people-status").replaceChildren(link);
    }

    fetch("/data/github.json", { cache: "no-cache" })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(render)
      .catch(fail);
  })();

  // Page scrollbar drawn over the page, so each section shows through behind it.
  // (A native scrollbar keeps its own strip, which stays white beside dark sections.)
  // Touch devices already overlay theirs; without JS the native one remains.
  if (window.matchMedia("(pointer: fine)").matches) {
    const root = document.documentElement;
    const bar = document.createElement("div");
    bar.className = "scrollbar";
    bar.setAttribute("aria-hidden", "true");
    const thumb = document.createElement("div");
    thumb.className = "scrollbar-thumb";
    bar.append(thumb);
    document.body.append(bar);
    root.classList.add("own-scrollbar");

    const size = () => {
      const view = window.innerHeight;
      const track = bar.clientHeight;
      const range = root.scrollHeight - view;
      const length = Math.max(48, (track * view) / root.scrollHeight);
      return { view, range, length, travel: track - length };
    };
    const draw = () => {
      const { range, length, travel } = size();
      bar.hidden = range <= 0;
      if (range <= 0) return;
      thumb.style.height = length + "px";
      thumb.style.transform = "translateY(" + (Math.min(1, window.scrollY / range) * travel) + "px)";
    };
    const jump = (top) => window.scrollTo({ top, behavior: "instant" });

    let drag = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      if (e.target !== thumb) { // click on the track: move one screen
        const down = e.clientY > thumb.getBoundingClientRect().top;
        window.scrollBy({ top: (down ? 1 : -1) * window.innerHeight * 0.9 });
        return;
      }
      drag = { y: e.clientY, from: window.scrollY };
      bar.setPointerCapture(e.pointerId);
      bar.classList.add("dragging");
    });
    bar.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const { range, travel } = size();
      jump(drag.from + ((e.clientY - drag.y) * range) / travel);
    });
    const stop = () => { drag = null; bar.classList.remove("dragging"); };
    bar.addEventListener("pointerup", stop);
    bar.addEventListener("pointercancel", stop);

    window.addEventListener("scroll", draw, { passive: true });
    window.addEventListener("resize", draw);
    new ResizeObserver(draw).observe(document.body);
    draw();
  }

  // Feature index: mark the area currently being read
  const areaLinks = $$(".fx-index a");
  if (areaLinks.length) {
    const areas = areaLinks.map((a) => $(a.getAttribute("href")));
    let current = null;
    const markArea = () => {
      let next = 0;
      areas.forEach((el, i) => { if (el.getBoundingClientRect().top < window.innerHeight * 0.35) next = i; });
      if (next === current) return;
      current = next;
      areaLinks.forEach((a, i) => a.setAttribute("aria-current", String(i === next)));
      // keep the active item in view in the horizontal (mobile) strip
      const list = areaLinks[next].closest("ul");
      list.scrollTo({ left: areaLinks[next].offsetLeft - 24 });
    };
    window.addEventListener("scroll", markArea, { passive: true });
    markArea();
  }

  if (!hasGsap) return; // static page still fully works

  /* ============================================
     Motion (respects prefers-reduced-motion)
     ============================================ */

  // P·A·C·A orbit — handles its own breakpoints & reduced motion
  if (window.initCycle) window.initCycle();

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    /* ---------- Board simulation ---------- */
    let boardTl = null;
    if (window.initBoardDemo) boardTl = window.initBoardDemo();

    /* ---------- Feature demos ---------- */
    let wnTls = null;
    if (window.initWhatsNewDemos) wnTls = window.initWhatsNewDemos();

    /* ---------- Terminal typing ---------- */
    const CMD =
      "curl -fsSL https://github.com/Paca-AI/paca/releases/latest/download/install.sh | bash";
    const cmdEl = $("#term-cmd");
    const outLines = $$(".term-out-line");

    if (cmdEl) {
      cmdEl.textContent = CMD;
      cmdEl.parentElement.style.minHeight = cmdEl.parentElement.offsetHeight + "px";
      cmdEl.textContent = "";
      gsap.set(outLines, { autoAlpha: 0, x: -8 });

      ScrollTrigger.create({
        trigger: ".term",
        start: "top 78%",
        once: true,
        onEnter: () => {
          const proxy = { i: 0 };
          gsap.to(proxy, {
            i: CMD.length,
            duration: CMD.length * 0.022,
            ease: "none",
            onUpdate: () => {
              cmdEl.textContent = CMD.slice(0, Math.round(proxy.i));
            },
            onComplete: () => {
              gsap.to(outLines, {
                autoAlpha: 1,
                x: 0,
                duration: 0.45,
                stagger: 0.38,
                ease: "power2.out",
                delay: 0.35,
              });
            },
          });
        },
      });
    }

    /* ---------- cleanup on context revert ---------- */
    return () => {
      if (boardTl) boardTl.kill();
      if (wnTls) wnTls.forEach((t) => t.kill());
    };
  });

})();
