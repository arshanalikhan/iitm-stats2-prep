/* ---------- Shell: theme, phone helpers, page routing and boot. Loaded last. ---------- */
let currentPage = null;
const PAGE_ORDER = ["home", "notes", "ga", "formulas", "worked", "patterns", "practice", "drills", "mock", "traps", "resources"];
const PAGE_NAMES = { home: "Home", notes: "Week notes", ga: "Graded assignments", formulas: "Formula sheet", worked: "Worked examples", patterns: "Past paper patterns", practice: "Practice", drills: "Number drills", mock: "Mock papers", traps: "Last-minute traps", resources: "Resources" };
const ALIAS = { plan: ["home", "plan"], about: ["home", "about"] };
const MORE_PAGES = ["ga", "formulas", "worked", "patterns", "traps", "resources"];

/* ---------- Light / dark toggle ---------- */
(function themeToggle() {
  const btns = [...document.querySelectorAll(".themebtn")], root = document.documentElement;
  const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
  const current = () => { const t = root.getAttribute("data-theme"); if (t === "light" || t === "dark") return t; return mq && mq.matches ? "dark" : "light"; };
  function paint() { const dark = current() === "dark"; btns.forEach(b => { b.innerHTML = (dark ? SUN : MOON) + "<span>" + (dark ? "Light mode" : "Dark mode") + "</span>"; b.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode"); }); }
  btns.forEach(b => b.addEventListener("click", () => { const n = current() === "dark" ? "light" : "dark"; root.setAttribute("data-theme", n); try { localStorage.setItem("s2prep-theme", n); } catch (e) {} paint(); document.dispatchEvent(new Event("themechange")); }));
  if (mq && mq.addEventListener) mq.addEventListener("change", () => { paint(); document.dispatchEvent(new Event("themechange")); });
  paint();
})();

/* ---------- Reading settings (Aa): font, text size and spacing, saved in this browser ----------
   The head script in build_site.py applies them before first paint. A reader who already chose a font on the
   GATE site (same origin, key "gate-reading") starts with that choice. Serif loads Literata on demand. */
const READ_KEY = "s2prep-reading";
const LITERATA_URL = "https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400..700&display=swap";
const READ_OPTS = {
  font: [["hyper", "Hyperlegible"], ["serif", "Serif"], ["system", "System"]],
  size: [["xs", "XS"], ["s", "S"], ["m", "M"], ["l", "L"], ["xl", "XL"]],
  spacing: [["normal", "Normal"], ["wide", "Wide"]]
};
const READ_FONT = { hyper: '"Atkinson Hyperlegible Next", sans-serif', serif: '"Literata", Georgia, serif', system: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' };
(function readingSettings() {
  const root = document.documentElement, btn = document.getElementById("readBtn"), panel = document.getElementById("readPanel");
  if (!btn || !panel) return;
  const read = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const set = { font: "hyper", size: "m", spacing: "normal" };
  const own = read(READ_KEY), saved = own || read("gate-reading") || {};
  Object.keys(set).forEach(k => { const v = saved && saved[k] != null ? String(saved[k]) : ""; if (READ_OPTS[k].some(o => o[0] === v)) set[k] = v; });
  if (!own) { try { const old = localStorage.getItem("s2prep-size"); if (READ_OPTS.size.some(o => o[0] === old)) set.size = old; } catch (e) {} }
  function apply() {
    root.dataset.font = set.font; root.dataset.size = set.size; root.dataset.spacing = set.spacing;
    root.style.removeProperty("--reading-scale");
    if (set.font === "serif" && !document.getElementById("font-literata")) { const l = document.createElement("link"); l.id = "font-literata"; l.rel = "stylesheet"; l.href = LITERATA_URL; document.head.appendChild(l); }
  }
  function build() {
    panel.innerHTML = "";
    panel.appendChild(el("p", "rp-title", "Reading settings"));
    [["font", "Font"], ["size", "Text size"], ["spacing", "Spacing"]].forEach(([k, legend]) => {
      const fs = el("fieldset", "seg"), row = el("div", "seg-row");
      fs.appendChild(el("legend", null, legend));
      READ_OPTS[k].forEach(([v, label]) => {
        const lab = el("label", "seg-opt"), inp = el("input"), id = "rp-" + k + "-" + v;
        inp.type = "radio"; inp.name = "rp-" + k; inp.id = id; inp.value = v; inp.checked = set[k] === v; lab.htmlFor = id;
        inp.addEventListener("change", () => { if (!inp.checked) return; set[k] = v; try { localStorage.setItem(READ_KEY, JSON.stringify(set)); } catch (e) {} apply(); window.dispatchEvent(new Event("resize")); });
        const sp = el("span", null, label); if (k === "font") sp.style.fontFamily = READ_FONT[v];
        lab.append(inp, sp); row.appendChild(lab);
      });
      fs.appendChild(row); panel.appendChild(fs);
    });
    panel.appendChild(el("p", "rp-note", "Saved in this browser. Hyperlegible keeps 1, l, I and 0, O apart; Serif uses Literata."));
  }
  const close = () => { if (panel.hidden) return; panel.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  btn.addEventListener("click", e => {
    e.stopPropagation();
    if (!panel.hidden) { close(); return; }
    build(); panel.hidden = false; btn.setAttribute("aria-expanded", "true");
    const c = panel.querySelector("input:checked"); if (c) c.focus();
  });
  document.addEventListener("click", e => { if (!panel.hidden && !panel.contains(e.target)) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !panel.hidden) { close(); btn.focus(); } });
  apply();
})();

/* ---------- Focus mode (wide screens): hide the menus, show reading progress and minutes studied ---------- */
(function focusMode() {
  const root = document.documentElement, btn = document.getElementById("focusBtn"), chip = document.getElementById("focusChip");
  const time = document.getElementById("focusTime"), exit = document.getElementById("focusExit"), bar = document.getElementById("readProgress");
  if (!btn || !chip) return;
  let on = false, start = 0, timer = 0;
  const progress = () => { if (!on || !bar) return; const max = root.scrollHeight - window.innerHeight; bar.firstElementChild.style.transform = "scaleX(" + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ")"; };
  const tick = () => { time.textContent = Math.floor((Date.now() - start) / 60000) + " min"; };
  function setFocus(v) {
    on = v; root.classList.toggle("focus-mode", v); btn.setAttribute("aria-pressed", String(v)); chip.hidden = !v;
    clearInterval(timer);
    if (v) { start = Date.now(); tick(); timer = setInterval(tick, 20000); progress(); }
    window.dispatchEvent(new Event("resize"));
  }
  btn.addEventListener("click", () => setFocus(!on));
  exit.addEventListener("click", () => { setFocus(false); btn.focus(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && on && document.getElementById("readPanel").hidden && !/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName)) setFocus(false); });
  window.addEventListener("scroll", progress, { passive: true });
  window.addEventListener("resize", progress);
})();

/* ---------- On this page (wide screens): the open page's section headings, highlighted while scrolling ---------- */
const tocEl = document.getElementById("toc");
let tocHeads = [], tocLinks = [], tocRaf = 0;
// Plain text of a heading: typeset maths goes back to its TeX, then TeX becomes plain text (\overline X → X̄)
function texPlain(s) { return s.replace(/\\\(|\\\)|\$/g, "").replace(/\\overline\s*\{?\s*([A-Za-z])\s*\}?/g, "$1̄").replace(/\\[a-zA-Z]+/g, "").replace(/[{}]/g, "").replace(/\s+/g, " ").trim(); }
function headText(h) {
  const c = h.cloneNode(true);
  c.querySelectorAll(".katex").forEach(k => { const a = k.querySelector("annotation"); k.replaceWith(document.createTextNode(a ? "\\(" + a.textContent + "\\)" : k.textContent)); });
  c.querySelectorAll("small").forEach(x => x.remove());
  return texPlain(c.textContent);
}
function slugify(s) { return s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48) || "section"; }
function tocCandidates(page) {
  const sec = document.getElementById(page); if (!sec) return [];
  let list;
  if (page === "notes") { const pane = sec.querySelector(".week:not([hidden]) .wk-pane:not([hidden])"); list = pane ? [...pane.querySelectorAll("h3")].filter(h => !h.closest(".q, .recall")) : []; }
  else if (page === "home") list = [...sec.querySelectorAll(".sec-head h2")];
  else list = [...sec.querySelectorAll(".sec-head h2, .wrap > h3, .wgroup > h3, .fcard > h3, .ga-head > h3")].filter((h, i, all) => !(h.matches(".sec-head h2") && h === all[0]));
  return list.filter(h => h.getClientRects().length);
}
function buildToc(page) {
  if (!tocEl) return;
  tocHeads = tocCandidates(page); tocLinks = []; tocEl.innerHTML = "";
  const weekPage = page === "notes";   // week pages also carry the progress card (study.js)
  if (tocHeads.length < 2 && !weekPage) { tocEl.classList.add("empty"); return; }
  tocEl.classList.remove("empty");
  if (tocHeads.length >= 2) {
    tocEl.appendChild(el("p", "toc-title", "On this page"));
    const ul = el("ul"), sub = ".fcard > h3, .wgroup > h3, .ga-head > h3", mixed = tocHeads.some(h => !h.matches(sub));   // indent only under a parent entry
    tocHeads.forEach(h => {
      const label = headText(h);
      if (!h.id) { const base = page + "-" + slugify(label); let id = base, n = 2; while (document.getElementById(id)) id = base + "-" + n++; h.id = id; }
      const li = el("li", mixed && h.matches(sub) ? "l3" : null), a = el("a", null, label);
      a.href = "#" + h.id;
      a.addEventListener("click", e => { e.preventDefault(); h.scrollIntoView({ behavior: REDUCE ? "auto" : "smooth", block: "start" }); });
      li.appendChild(a); ul.appendChild(li); tocLinks.push(a);
    });
    tocEl.appendChild(ul); tocSpy();
  }
  if (weekPage) tocEl.appendChild(progressCard(curWeek));
}
function tocSpy() {
  if (!tocLinks.length) return;
  const line = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--navh")) || 58) + 90;
  let cur = 0; tocHeads.forEach((h, i) => { if (h.getBoundingClientRect().top < line) cur = i; });
  tocLinks.forEach((a, i) => { a.classList.toggle("current", i === cur); if (i === cur) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
}
window.addEventListener("scroll", () => { if (tocRaf) return; tocRaf = requestAnimationFrame(() => { tocRaf = 0; tocSpy(); }); }, { passive: true });

/* ---------- Search: pages, week-note sections, formulas, traps, worked examples, drills, patterns and GA notes ---------- */
(function siteSearch() {
  const input = document.getElementById("search"), box = document.getElementById("searchResults"), btn = document.getElementById("searchBtn"), bar = document.querySelector(".topbar");
  if (!input || !box) return;
  let index = null, results = [], sel = -1;
  const plain = s => String(s || "").replace(/<[^>]+>/g, " ").replace(/\\[a-zA-Z]+/g, " ").replace(/[${}^_\\]/g, "").replace(/\s+/g, " ").trim();
  const textOf = n => n ? plain(n.textContent) : "";
  function build() {
    index = [];
    const add = (title, where, route, node, extra) => { const t = plain(title); if (t) index.push({ t, w: where, r: route, n: node || null, s: (t + " " + plain(extra) + " " + where).toLowerCase() }); };
    PAGE_ORDER.forEach(p => add(PAGE_NAMES[p], "Page", p));
    document.querySelectorAll("#notes .week").forEach(a => {
      const wl = weekLabel(a.id);
      a.querySelectorAll(".nsec").forEach(sc => { const h = sc.querySelector(".nsec-head > h3"); if (h) add(textOf(h), wl + " notes", a.id, h, textOf(sc.querySelector(".nsec-body")).slice(0, 240)); });
      a.querySelectorAll(".notes > li").forEach(li => { const b = li.querySelector("b"); if (b) add(textOf(b).replace(/[:.]$/, ""), wl + " notes", a.id, li, textOf(li)); });
    });
    ["home", "ga", "formulas", "worked", "patterns", "practice", "drills", "mock", "traps", "resources"].forEach(p => {
      const s = document.getElementById(p); if (!s) return;
      s.querySelectorAll(".wrap > h3, .wgroup > h3").forEach(h => add(textOf(h), PAGE_NAMES[p], p, h));
    });
    document.querySelectorAll("#formulas .fcard").forEach(c => { const h = c.querySelector("h3"); if (h) add(headText(h), "Formula sheet", "formulas", c, [...c.querySelectorAll(".fl li > span")].map(textOf).join(" · ")); });
    document.querySelectorAll("#traps .traps li").forEach(li => { const b = li.querySelector("b"); add(b ? textOf(b) : textOf(li).slice(0, 70), "Last-minute traps", "traps", li, textOf(li)); });
    document.querySelectorAll("#worked .wx").forEach(wx => { const h = wx.querySelector("h4"); if (h) add(textOf(h), "Worked examples", "worked", wx, textOf(wx.querySelector(".wq"))); });
    DRILLS.forEach(d => add(d.name, "Drill · Week " + d.w, "d-" + d.id, null, d.desc));
    PAT3.patterns.forEach(p => add(p.name, "End-term pattern · Week " + p.w, "patterns", null, p.desc));
    PAT2.patterns.forEach(p => add(p.name, "Quiz 2 pattern · Week " + p.w, "patterns", null, p.desc));
    PAT.patterns.forEach(p => add(p.name, "Quiz 1 pattern · Week " + p.w, "patterns", null, p.desc));
    GA.forEach(w => w.items.forEach(it => add(it.topic, "GA" + w.w + " · Q" + it.q, "ga" + w.w, null, it.idea)));
  }
  const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const mark = (text, words) => words.filter(w => w.length > 1).reduce((h, w) => h.replace(new RegExp("(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "\u0001$1\u0002"), text)
    .split(/(\u0001[^\u0002]*\u0002)/).map(p => p.startsWith("\u0001") ? "<mark>" + esc(p.slice(1, -1)) + "</mark>" : esc(p)).join("");
  function close() { box.hidden = true; input.setAttribute("aria-expanded", "false"); input.removeAttribute("aria-activedescendant"); results = []; sel = -1; }
  function highlight() {
    [...box.querySelectorAll(".sr-item")].forEach((a, i) => a.setAttribute("aria-selected", String(i === sel)));
    if (sel >= 0) { input.setAttribute("aria-activedescendant", "sr" + sel); const a = document.getElementById("sr" + sel); if (a) a.scrollIntoView({ block: "nearest" }); }
  }
  function openResult(e) {
    close(); input.value = ""; input.blur(); bar.classList.remove("searching"); btn.setAttribute("aria-expanded", "false");
    go(e.r);
    if (e.n) reveal(e.n, 12);
  }
  // A page change runs inside a view transition, so the target may still be hidden for a frame or two: wait for it,
  // open a closed <details> around it, then jump (instant: a smooth scroll can stall in a background tab)
  function reveal(n, tries) {
    const pane = n.closest(".wk-pane"), art = n.closest(".week");   // a week opens on Overview: switch to the tab that holds the hit
    if (pane && pane.hidden && art) { history.replaceState(null, "", "#" + art.id + "/" + pane.dataset.tab); setWeekTab(art.id, pane.dataset.tab); }
    if (!n.getClientRects().length) {
      const d = n.closest("details"); if (d && !d.open && n.closest("section.page:not([hidden])")) d.open = true;
      if (!n.getClientRects().length) { if (tries > 0) setTimeout(() => reveal(n, tries - 1), 50); return; }
    }
    n.scrollIntoView({ block: "start", behavior: "instant" });
    n.classList.remove("sr-flash"); void n.offsetWidth; n.classList.add("sr-flash");
    setTimeout(() => n.classList.remove("sr-flash"), 1800);
  }
  function render(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { close(); return; }
    if (!index) build();
    const ql = q.toLowerCase();
    results = index.filter(e => words.every(w => e.s.includes(w)))
      .map(e => { const t = e.t.toLowerCase(); let sc = t.includes(ql) ? 4 : 0; if (t.startsWith(words[0])) sc += 2; words.forEach(w => { if (t.includes(w)) sc++; }); return [sc, e]; })
      .sort((a, b) => b[0] - a[0]).slice(0, 12).map(x => x[1]);
    box.innerHTML = ""; sel = results.length ? 0 : -1;
    if (!results.length) box.appendChild(el("p", "sr-empty", "No matches. Try one word, such as CLT, marginal or Chebyshev."));
    results.forEach((e, i) => {
      const a = el("a", "sr-item"); a.href = "#" + e.r; a.id = "sr" + i; a.setAttribute("role", "option");
      const t = el("span", "sr-t"); t.innerHTML = mark(e.t, words);
      a.append(t, el("span", "sr-w", e.w));
      a.addEventListener("mousedown", ev => ev.preventDefault());
      a.addEventListener("click", ev => { ev.preventDefault(); ev.stopPropagation(); openResult(e); });
      box.appendChild(a);
    });
    box.hidden = false; input.setAttribute("aria-expanded", "true"); highlight();
  }
  input.addEventListener("input", () => render(input.value.trim()));
  input.addEventListener("focus", () => { if (input.value.trim()) render(input.value.trim()); });
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!results.length) return; e.preventDefault(); sel = (sel + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length; highlight(); }
    else if (e.key === "Enter") { if (results[sel]) { e.preventDefault(); openResult(results[sel]); } }
    else if (e.key === "Escape") { e.preventDefault(); input.value = ""; close(); input.blur(); bar.classList.remove("searching"); btn.setAttribute("aria-expanded", "false"); }
  });
  // leaving the field always restores the phone top bar (phones have no Escape key); the typed words stay for next time
  input.addEventListener("blur", () => setTimeout(() => { if (document.activeElement === input) return; close(); bar.classList.remove("searching"); btn.setAttribute("aria-expanded", "false"); }, 150));
  document.addEventListener("keydown", e => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const a = document.activeElement; if (a && (/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) || a.isContentEditable)) return;
    e.preventDefault(); bar.classList.add("searching"); input.focus();
  });
  btn.addEventListener("click", () => { bar.classList.add("searching"); btn.setAttribute("aria-expanded", "true"); input.focus(); });
})();

/* Skip link: focus the page content (a non-route hash would send the router home) */
(function skipLink() {
  const s = document.getElementById("skipLink"); if (!s) return;
  s.addEventListener("click", e => { e.preventDefault(); const m = document.getElementById("main"); m.tabIndex = -1; m.focus(); });
})();

/* ---------- Phone helpers ---------- */
(function phoneHelpers() {
  const nav = document.querySelector(".topbar");
  const setNavH = () => document.documentElement.style.setProperty("--navh", nav.offsetHeight + "px");
  setNavH(); window.addEventListener("resize", setNavH);
  const up = document.getElementById("totop");
  const onScroll = () => up.classList.toggle("show", window.scrollY > 900 && !(exam && !exam.done && currentPage === "mock"));
  window.addEventListener("scroll", onScroll, { passive: true });
  up.addEventListener("click", () => window.scrollTo({ top: 0 }));
  onScroll();
})();


function renderPager(page) {
  let nav = document.getElementById("pager");
  if (!nav) { nav = el("nav", "wrap pager"); nav.id = "pager"; nav.setAttribute("aria-label", "Next and previous page"); document.querySelector("main").appendChild(nav); }
  nav.innerHTML = "";
  const i = PAGE_ORDER.indexOf(page);
  if (i > 0) { const p = el("a", "pg prev"); p.href = "#" + PAGE_ORDER[i - 1]; p.append(el("span", "l", "Previous"), el("span", "n", "← " + PAGE_NAMES[PAGE_ORDER[i - 1]])); nav.appendChild(p); }
  if (i < PAGE_ORDER.length - 1) { const n = el("a", "pg next"); n.href = "#" + PAGE_ORDER[i + 1]; n.append(el("span", "l", "Next"), el("span", "n", PAGE_NAMES[PAGE_ORDER[i + 1]] + " →")); nav.appendChild(n); }
}
function hashNow() { try { return decodeURIComponent((location.hash || "").slice(1)); } catch (e) { return ""; } }
function isRoute(h) { return PAGE_ORDER.includes(h) || !!ALIAS[h] || WEEK_ROUTE.test(h) || /^d-[a-z]+$/.test(h) || /^ga([1-9]|1[0-2])$/.test(h); }
function go(h) {
  const fromSheet = sheetEntry; sheetEntry = false;   // a page opened from the More sheet takes over the sheet's history entry
  route(h);
  try {
    if (hashNow() !== h) history[fromSheet ? "replaceState" : "pushState"]({ h }, "", "#" + h);
    else if (fromSheet) { skipPop = true; history.back(); }
  } catch (e) {}
}
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a) return;
  const h = a.getAttribute("href").slice(1); if (!isRoute(h)) return;
  e.preventDefault(); go(h);
});

/* ---------- More sheet (phones): opens above the tab bar; closes with More, ×, the backdrop, a swipe down, Esc or Back ---------- */
const sheetEl = document.getElementById("moreSheet"), sheetPanel = sheetEl.querySelector(".sheet-panel"), moreBtn = document.getElementById("moreBtn");
let sheetEntry = false, skipPop = false;   // sheetEntry: a history entry was pushed, so the phone's Back button closes the sheet
function openSheet() {
  sheetEl.hidden = false; moreBtn.setAttribute("aria-expanded", "true"); document.body.classList.add("sheet-open");
  sheetPanel.scrollTop = 0;
  try { history.pushState({ sheet: true }, ""); sheetEntry = true; } catch (e) {}
}
// how: "nav" (a page is opening and go() reuses the history entry), "pop" (Back already removed it), or nothing (dismissed: remove it)
function closeSheet(how) {
  if (sheetEl.hidden) return;
  sheetEl.hidden = true; sheetPanel.style.transform = ""; sheetPanel.style.transition = "";
  moreBtn.setAttribute("aria-expanded", "false"); document.body.classList.remove("sheet-open");
  if (sheetEntry && !how) { skipPop = true; try { history.back(); } catch (e) { skipPop = false; } }
  sheetEntry = false;
}
moreBtn.addEventListener("click", () => { sheetEl.hidden ? openSheet() : closeSheet(); });
sheetEl.addEventListener("click", e => { if (e.target === sheetEl) closeSheet(); });
document.getElementById("sheetClose").addEventListener("click", () => closeSheet());
document.addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
(function sheetSwipe() {
  let y0 = null, dy = 0;
  sheetPanel.addEventListener("touchstart", e => {
    if (sheetPanel.scrollTop > 0 || e.touches.length > 1) { y0 = null; return; }
    y0 = e.touches[0].clientY; dy = 0; sheetPanel.style.transition = "none";
  }, { passive: true });
  sheetPanel.addEventListener("touchmove", e => {
    if (y0 == null) return;
    dy = e.touches[0].clientY - y0;
    if (dy > 0) { sheetPanel.style.transform = "translateY(" + dy + "px)"; if (e.cancelable) e.preventDefault(); }
  }, { passive: false });
  const end = () => {
    if (y0 == null) return;
    y0 = null; sheetPanel.style.transition = "";
    if (dy > 80) closeSheet(); else sheetPanel.style.transform = "";
  };
  sheetPanel.addEventListener("touchend", end);
  sheetPanel.addEventListener("touchcancel", () => { dy = 0; end(); });
})();


let routedHash = null;   // the hash last routed, so Back (popstate, then hashchange) renders the page once
function route(hIn) {
  const h = hIn == null ? hashNow() : hIn;
  routedHash = h;
  let page = h || "home", target = null, week = null, tab = null, drill = null;
  const wm = WEEK_ROUTE.exec(h);
  if (wm) { page = "notes"; week = wm[1]; tab = wm[2] || "overview"; }
  else if (/^d-[a-z]+$/.test(h)) { page = "drills"; drill = h.slice(2); }
  else if (/^ga([1-9]|1[0-2])$/.test(h)) { page = "ga"; target = h; }
  else if (ALIAS[h]) [page, target] = ALIAS[h];
  if (!PAGE_ORDER.includes(page)) page = "home";
  const pageChanged = currentPage !== page;
  const useVT = pageChanged && currentPage !== null && !!document.startViewTransition && !REDUCE && document.visibilityState === "visible";
  let applied = false;
  const apply = () => {
    if (applied) return; applied = true;
    if (page === "notes") showWeek(week || curWeek, tab);
    if (drill && DRILLS.some(d => d.id === drill)) { dstate.cur = drill; saveDrills(); }
    document.querySelectorAll("main > section.page").forEach(s => { const on = s.id === page; s.hidden = !on; if (on && pageChanged && !useVT) { s.classList.remove("enter"); void s.offsetWidth; s.classList.add("enter"); } });
    document.querySelectorAll("[data-page]").forEach(a => { const on = a.dataset.page === page; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    document.querySelectorAll(".nav-week").forEach(a => { const on = page === "notes" && a.dataset.week === curWeek; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    const mb = document.getElementById("moreBtn"); if (mb) mb.classList.toggle("on", MORE_PAGES.includes(page));
    const tt = document.getElementById("topTitle"); if (tt) tt.textContent = PAGE_NAMES[page];
    closeSheet("nav"); renderPager(page);
    currentPage = page;
    typesetPage(page);
    if (page === "home") renderHome();
    if (page === "practice") renderPractice();
    if (page === "drills") { renderDrillGrid(); renderDrill(false); }
    if (page === "mock") renderMock();
    if (page === "patterns") renderPatterns();
    if (page === "ga") renderGA();
    heroAnim(page === "home");
    document.title = (page === "home" ? "" : PAGE_NAMES[page] + " · ") + "Stats 2 End Term Prep";
    const t = target ? document.getElementById(target) : null;
    // jump straight there when arriving from another page or a shared link; glide only within the same page
    if (t) t.scrollIntoView({ behavior: pageChanged ? "instant" : "smooth" }); else window.scrollTo({ top: 0, behavior: "instant" });
    buildToc(page);
  };
  if (useVT) { try { const vt = document.startViewTransition(apply); [vt.ready, vt.finished, vt.updateCallbackDone].forEach(pr => pr && pr.catch(() => {})); setTimeout(() => { if (!applied) { try { vt.skipTransition(); } catch (e) {} apply(); } }, 400); } catch (e) { apply(); } }
  else apply();
}


/* ---------- Boot ---------- */
initWeekPages();   // study.js: sections, recall cards, tabs (before the footers are added)
buildWeekFooters();
buildChips();
updateCountdowns();
window.addEventListener("hashchange", () => { if (hashNow() !== routedHash) route(); });
window.addEventListener("popstate", () => {
  if (skipPop) { skipPop = false; return; }       // our own history.back() after dismissing the sheet
  if (!sheetEl.hidden) { closeSheet("pop"); return; }   // Back closes the sheet before leaving the page
  if (hashNow() !== routedHash) route();
});
route();
window.s2Icons && window.s2Icons();
