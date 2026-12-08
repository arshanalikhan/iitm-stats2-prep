/* ---------- Week pages, after the GATE site's subject pages ----------
   Each week has four views: Overview (#w5/overview), Notes (#w5), Formulae (#w5/formulae) and Past papers (#w5/quizzes).
   In the notes every heading gets a priority line from the past papers (SEC_PAT), a "Mark studied" button and,
   at the end of its section, recall cards (RECALL). Self-test hides each section (or formula) until revealed.
   Recall ratings follow the GATE site: Forgot / Hard / Knew it set the next review after 1, 3, 7… days, never
   later than the day before the quiz. Everything is saved in this browser only. */
const STUDIED_KEY = KEY + "-studied", RECALL_KEY = KEY + "-recall";
let studied = loadJSON(STUDIED_KEY, {}), recallSt = loadJSON(RECALL_KEY, {});
const WEEK_TABS = [["overview", "Overview"], ["notes", "Notes"], ["formulae", "Formulae"], ["quizzes", "Past papers"]];
const WEEK_ROUTE = /^(w(?:[0-9]|1[0-2]))(?:\/(overview|notes|formulae|quizzes))?$/;
const PAT_BY = { 3: new Map(PAT3.patterns.map(p => [p.c, p])), 2: new Map(PAT2.patterns.map(p => [p.c, p])), 1: new Map(PAT.patterns.map(p => [p.c, p])) };
const QZ_NAME = { 1: "Quiz 1", 2: "Quiz 2", 3: "end-term" };
const secCodes = sp => [...new Set([...(sp.q1 || []), ...(sp.q2 || []), ...(sp.q3 || [])])];   // every code a section covers
const RC_STEPS = [1, 3, 7, 14, 30], RC_RATINGS = [[0, "Forgot"], [1, "Hard"], [2, "Knew it"]];
const QUIZ_ISO = new Date(QUIZ_DATE).toISOString().slice(0, 10);
const MON3 = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EYE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6 0 9.5 7 9.5 7a17.7 17.7 0 0 1-3.2 4.1M6.6 6.6C4 8.4 2.5 12 2.5 12s3.5 7 9.5 7c1.7 0 3.2-.5 4.5-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
let curTab = "overview";
const weekFootPaint = {};   // repaint functions of the "Mark week as reviewed" buttons (notes.js)

/* dates (IST days as YYYY-MM-DD) and the review schedule */
function addDaysIso(iso, n) { const d = new Date(iso + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function fmtDay(iso) { return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }); }
function rcReschedule(item, r) {
  const fresh = item.box == null;
  const box = r === 0 ? 0 : r === 1 ? (fresh ? 0 : item.box) : (fresh ? 1 : Math.min(item.box + 1, RC_STEPS.length - 1));
  const now = istToday(), lastSlot = addDaysIso(QUIZ_ISO, -1);
  let due = addDaysIso(now, RC_STEPS[box]);
  if (due > lastSlot) due = now < lastSlot ? lastSlot : addDaysIso(now, 1);
  return { box, due, last: now, r, reps: (item.reps || 0) + 1, lapses: (item.lapses || 0) + (r === 0 ? 1 : 0) };
}
function rcStatus(st) {
  if (!st || !st.due) return { text: "New", due: false };
  const t = istToday();
  if (st.due <= t) return { text: st.due < t ? "Overdue" : "Due today", due: true };
  return { text: "Next review " + fmtDay(st.due), due: false };
}

/* priority line under a heading: how often past papers asked what the section covers */
function patSpan(qn, codes) {
  const P = qn === 3 ? PAT3 : qn === 2 ? PAT2 : PAT, dates = new Set(), ps = [];
  let marks = 0;
  (codes || []).forEach(c => { const p = PAT_BY[qn].get(c); if (!p) return; ps.push(p); Object.entries(p.m).forEach(([d, m]) => { dates.add(d); marks += m; }); });
  return { ps, n: dates.size, of: P.sittings.length, marks: Math.round(marks * 10) / 10 };
}
function prioLine(key) {
  const sp = SEC_PAT[key]; if (!sp) return null;
  const wn = +key.slice(1, key.indexOf("-"));
  const et = patSpan(3, secCodes(sp)), q2 = wn >= 1 && wn <= 8 ? patSpan(2, sp.q2) : null;
  const lv = et.n >= 6 ? "A" : et.n >= 2 ? "B" : "C";
  const p = el("p", "prio"), badge = el("span", "prio-badge prio-" + lv, "Priority " + lv);
  badge.title = "A: asked in at least half of the " + et.of + " past end-term papers. B: in 2 to 5 of them. C: in at most one.";
  p.appendChild(badge);
  const bits = [et.n ? "end-term papers: asked in " + et.n + " of " + et.of + ", " + et.marks + (et.marks === 1 ? " mark" : " marks") + " in all" : "not asked in past end-term papers"];
  if (q2 && q2.n) bits.push("Quiz 2: " + q2.n + " of " + q2.of);
  p.appendChild(document.createTextNode(" · " + bits.join(" · ")));
  const lead = et.ps[0] || (q2 && q2.ps[0]), d = lead && DRILLS.find(x => x.id === lead.drill);
  if (d) { p.appendChild(document.createTextNode(" · practise: ")); const a = el("a", null, d.name + " drill →"); a.href = "#d-" + d.id; p.appendChild(a); }
  return p;
}

/* "Mark studied" next to each heading; when every section of a week is studied, the week counts as reviewed */
function weekSections(w) { return [...document.querySelectorAll("#" + w + " .nsec")].map(s => s.dataset.sec); }
function sectionEl(key) { return document.querySelector('#notes .nsec[data-sec="' + key + '"]'); }
function studyBtn(key) {
  const b = el("button", "mark-studied"); b.type = "button";
  const paint = () => { const on = !!studied[key]; b.textContent = on ? "✓ Studied" : "Mark studied"; b.setAttribute("aria-pressed", String(on)); };
  b.addEventListener("click", () => {
    if (studied[key]) delete studied[key]; else studied[key] = istToday();
    saveJSON(STUDIED_KEY, studied); paint();
    const w = key.slice(0, key.indexOf("-"));
    if (studied[key] && !reviewed[w] && weekSections(w).every(k => studied[k])) { reviewed[w] = true; saveJSON(WEEKS_KEY, reviewed); paintWeekNav(); if (weekFootPaint[w]) weekFootPaint[w](); }
    refreshWeekProgress();
  });
  paint();
  return b;
}

/* self-test: a switch at the top of a view, and a reveal button per section (notes) or per formula */
function selfTestBar(pane, kind) {
  const bar = el("div", "st-bar"), b = el("button", "st-toggle"); b.type = "button"; b.setAttribute("aria-pressed", "false");
  b.innerHTML = EYE_OFF + "<span>Self-test</span>";
  const hint = el("span", "st-hint", kind === "formulae" ? "Hides every formula. Recall each one from its name, then reveal it to check."
    : "Hides every section. Recall what it says from the heading, then reveal it. The recall cards stay visible.");
  b.addEventListener("click", () => {
    const on = !pane.classList.contains("self-test");
    pane.classList.toggle("self-test", on); b.setAttribute("aria-pressed", String(on));
    pane.querySelectorAll(".st-open").forEach(x => x.classList.remove("st-open"));
    pane.querySelectorAll(".st-reveal").forEach(r => { r.setAttribute("aria-expanded", "false"); r.textContent = r.dataset.show; });
  });
  bar.append(b, hint);
  return bar;
}
function revealBtn(host, show, hide) {
  const r = el("button", "st-reveal", show); r.type = "button"; r.dataset.show = show; r.setAttribute("aria-expanded", "false");
  r.addEventListener("click", () => { const open = !host.classList.contains("st-open"); host.classList.toggle("st-open", open); r.setAttribute("aria-expanded", String(open)); r.textContent = open ? hide : show; });
  return r;
}

/* recall card: pick an option (or show the answer), read why, then rate how it went */
function recallCard(c) {
  const box = el("div", "recall"); box.id = "rc-" + c.id;
  const head = el("div", "recall-label"), status = el("span", "recall-status");
  head.append(el("span", "recall-kicker", "Recall"), status);
  const inner = el("div", "recall-in");
  box.append(head, inner);
  const q = { t: "mcq", q: c.q, o: c.o, a: [c.a], e: c.e };
  let st = { sel: [], done: false };
  const paint = () => { const s = rcStatus(recallSt[c.id]); status.textContent = s.text; status.classList.toggle("due", s.due); };
  const rateRow = () => {
    const row = el("div", "recall-rate"), mine = recallSt[c.id];
    if (mine && mine.last === istToday()) row.appendChild(el("span", "recall-ask", "Saved · " + rcStatus(mine).text + "."));
    else {
      row.appendChild(el("span", "recall-ask", "How did it go?"));
      RC_RATINGS.forEach(([v, t]) => {
        const b = el("button", "btn rate rate-" + v, t); b.type = "button";
        b.addEventListener("click", () => { recallSt[c.id] = rcReschedule(recallSt[c.id] || {}, v); saveJSON(RECALL_KEY, recallSt); paint(); draw(); refreshWeekProgress(); });
        row.appendChild(b);
      });
    }
    const again = el("button", "linkbtn", "Try again"); again.type = "button";
    again.addEventListener("click", () => { st = { sel: [], done: false }; draw(); });
    row.appendChild(again);
    return row;
  };
  const draw = () => {
    inner.innerHTML = "";
    const extra = [];
    if (!st.done) {
      const sh = el("button", "btn", "Show answer"); sh.type = "button";
      sh.addEventListener("click", () => { st = { sel: [], done: true, rev: true }; draw(); });
      extra.push(sh, el("span", "recall-hint", "Work it out first, then pick an option."));
    }
    inner.appendChild(questionCard(q, st, { show: st.done, meta: [], extra, onPick(k) { st = { sel: [k], done: true, ok: k === c.a }; draw(); } }));
    if (st.done) inner.appendChild(rateRow());
  };
  paint(); draw();
  return box;
}

/* boot: split each week's notes into sections, add the tabs and the empty Formulae / Past quizzes views */
// Sidebar: shade each week's number by its average share of past end-term marks (PAT3), darkest = most.
function shadeNavWeeks() {
  const ds = Object.keys(PAT3.weeks), share = {};
  ds.forEach(d => { const tot = Object.values(PAT3.weeks[d]).reduce((a, b) => a + b, 0) || 1; for (const w in PAT3.weeks[d]) share[w] = (share[w] || 0) + PAT3.weeks[d][w] / tot / ds.length * 100; });
  document.querySelectorAll(".nav-week[data-week]").forEach(a => {
    const v = share[a.dataset.week.slice(1)] || 0, t = v >= 20 ? 1 : v >= 10 ? 2 : v >= 5 ? 3 : v >= 3 ? 4 : 5;
    a.classList.add("wt" + t); a.title = "About " + Math.round(v) + "% of past end-term marks";
  });
}
function initWeekPages() {
  shadeNavWeeks();
  document.querySelectorAll("#notes .week").forEach(art => {
    const w = art.id, body = art.querySelector(".body");
    if (!body || body.querySelector(".wk-pane")) return;
    const notes = el("div", "wk-pane wk-notes"); notes.dataset.tab = "notes";
    while (body.firstChild) notes.appendChild(body.firstChild);
    [...notes.querySelectorAll(":scope > h3")].forEach((h, i) => {
      const key = w + "-" + (i + 1), sec = el("section", "nsec"), head = el("div", "nsec-head"), inner = el("div", "nsec-body");
      sec.dataset.sec = key;
      h.before(sec);
      let n = h.nextSibling;
      while (n && !(n.nodeType === 1 && n.tagName === "H3")) { const nx = n.nextSibling; inner.appendChild(n); n = nx; }
      head.append(h, studyBtn(key));
      sec.appendChild(head);
      const pl = prioLine(key); if (pl) sec.appendChild(pl);
      sec.append(revealBtn(sec, "Reveal section", "Hide section"), inner);
      RECALL.filter(c => c.s === key).forEach(c => sec.appendChild(recallCard(c)));
    });
    notes.prepend(selfTestBar(notes, "notes"));
    const f = el("div", "wk-pane wk-formulae"), q = el("div", "wk-pane wk-quizzes"), o = el("div", "wk-pane wk-overview");
    f.dataset.tab = "formulae"; q.dataset.tab = "quizzes"; o.dataset.tab = "overview"; f.hidden = q.hidden = o.hidden = true;
    const tabs = el("nav", "wk-tabs"); tabs.setAttribute("aria-label", weekLabel(w) + " views");
    WEEK_TABS.forEach(([t, label]) => { const a = el("a", "wk-tab", label); a.href = "#" + w + (t === "overview" ? "" : "/" + t); a.dataset.tab = t; tabs.appendChild(a); });
    body.append(tabs, o, notes, f, q, el("div", "wk-progress-inline"));
  });
}

/* called by showWeek (notes.js) on every route to a week */
function setWeekTab(w, tab) {
  curTab = WEEK_TABS.some(([t]) => t === tab) ? tab : "overview";
  const art = document.getElementById(w); if (!art) return;
  const h2 = document.querySelector("#notes .sec-head h2"), lecs = art.querySelector(".rail .lecs");
  if (h2) h2.textContent = weekLabel(w) + (lecs ? ": " + lecs.lastChild.textContent.trim() : "");
  if (curTab === "formulae") buildFormulaePane(art, w);
  if (curTab === "quizzes") buildQuizzesPane(art, w);
  if (curTab === "overview") buildOverviewPane(art, w);
  art.querySelectorAll(".wk-pane").forEach(p => { p.hidden = p.dataset.tab !== curTab; });
  art.querySelectorAll(".wk-tab").forEach(a => { const on = a.dataset.tab === curTab; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  const host = art.querySelector(".wk-progress-inline"); if (host) { host.innerHTML = ""; host.appendChild(progressCard(w)); }
}

/* Formulae view: this week's cards from the formula sheet, with their own self-test */
function buildFormulaePane(art, w) {
  const pane = art.querySelector(".wk-formulae"); if (!pane || pane.dataset.built) return;
  pane.dataset.built = "1";
  const re = new RegExp("\\bWeek " + w.slice(1) + "\\b");
  const cards = [...document.querySelectorAll("#formulas .fcard")].filter(c => { const s = c.querySelector("h3 small"); return s && re.test(s.textContent); });
  if (!cards.length) { pane.appendChild(html("p", "callout", '<b>Week 0 is a recap.</b> Its formulas are the table of Stats 1 distributions in the <a href="#' + w + '">notes</a>.')); return; }
  pane.appendChild(selfTestBar(pane, "formulae"));
  const grid = el("div", "fgrid");
  cards.forEach(c => {
    const k = c.cloneNode(true);
    k.removeAttribute("id"); k.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
    k.querySelectorAll(".fl > li").forEach(li => {
      const name = li.querySelector(":scope > span"), m = el("div", "f-math");
      [...li.childNodes].forEach(x => { if (x !== name) m.appendChild(x); });
      li.append(revealBtn(li, "Show formula", "Hide formula"), m);
    });
    grid.appendChild(k);
  });
  pane.append(grid, html("p", "wk-more", 'Every week on one page, with what the exam paper prints for you: <a href="#formulas">Formula sheet →</a>'));
  typeset(pane);
}

/* Past quizzes view: the week's patterns from the past papers, then the week's practice questions */
function weekShare(P, n) {
  let sum = 0, cnt = 0;
  P.sittings.forEach(d => { const v = P.weeks[d][n] || 0; sum += v * P.total / P.tot[d]; if (v) cnt++; });
  return { avg: sum / P.sittings.length, cnt, of: P.sittings.length };
}
const half = x => Math.round(x * 2) / 2;
function patCard(p, P, qn) {
  const dates = Object.keys(p.m).sort(), last = dates[dates.length - 1], c = el("div", "pat-card");
  const top = el("div", "pat-top"); top.append(el("span", "pat-code", p.c), el("h4", null, p.name)); c.appendChild(top);
  const bits = ["asked in " + dates.length + " of " + P.sittings.length + " " + QZ_NAME[qn] + " papers"];
  if (last) bits.push("last " + MON3[+last.slice(5, 7) - 1] + " " + last.slice(0, 4));
  if (p.avg) bits.push("about " + half(p.avg) + (P.total === 100 ? "% of the marks when asked" : " marks when asked"));
  if (qn === 3) bits.push("chance on " + QUIZZES[3].when.replace(/ \d{4}$/, "") + " ≈ " + Math.round(p.ch * 100) + "%");
  c.appendChild(el("p", "pat-meta", bits.join(" · ")));
  if (p.desc) c.appendChild(el("p", "pat-desc", p.desc));
  if (p.trap) { const t = el("p", "pat-trap"); t.append(el("b", null, "Trap: "), document.createTextNode(p.trap)); c.appendChild(t); }
  const d = DRILLS.find(x => x.id === p.drill);
  if (d) { const act = el("div", "pat-act"), a = el("a", "btn", "Drill: " + d.name + " →"); a.href = "#d-" + d.id; act.appendChild(a); c.appendChild(act); }
  return c;
}
function weekQScore(w) {
  const sc = document.getElementById("wqs-" + w); if (!sc) return;
  const n = +w.slice(1); let tried = 0, ok = 0, tot = 0;
  QS.forEach((q, i) => { if (q.w !== n) return; tot++; const s = store[QIDS[i]]; if (s && s.done) { tried++; if (s.ok) ok++; } });
  sc.innerHTML = "<b>" + tried + "</b>/" + tot + " answered · <b>" + ok + "</b> correct";
}
function weekQCard(i, k) {
  const q = QS[i], id = QIDS[i], st = store[id] || { sel: [], val: "", done: false };
  const card = questionCard(q, st, {
    show: st.done, meta: ["Q" + k],
    onPick(j) {
      if (q.t === "mcq") { st.sel = [j]; st.done = true; st.ok = j === q.a[0]; }
      else st.sel = st.sel.includes(j) ? st.sel.filter(x => x !== j) : st.sel.concat(j);
      store[id] = st; savePractice(); redrawWeekQ(i);
    },
    onVal(v) { st.val = v; store[id] = st; },
    onCheck() { st.done = true; st.ok = isCorrect(q, st); store[id] = st; savePractice(); redrawWeekQ(i); }
  });
  card.id = "wq" + i; card.dataset.k = k;
  return card;
}
function redrawWeekQ(i) {
  const old = document.getElementById("wq" + i); if (old) old.replaceWith(weekQCard(i, +old.dataset.k));
  weekQScore("w" + QS[i].w); buildChips(); refreshWeekProgress();
}
function buildQuizzesPane(art, w) {
  const pane = art.querySelector(".wk-quizzes"); if (!pane || pane.dataset.built) return;
  pane.dataset.built = "1";
  const n = +w.slice(1), s3 = weekShare(PAT3, n), wl = weekLabel(w);
  pane.appendChild(el("h3", null, "What past end-term papers asked from " + wl));
  const lead = el("p", "wk-lead");
  lead.textContent = "In the " + s3.of + " past end-term papers (August 2022 to September 2026), " + wl + " came up in " + (s3.cnt === s3.of ? "all " + s3.of : s3.cnt + " of them") + " and carried about " + Math.round(s3.avg) + "% of the marks on average. Each pattern is described in our own words, with no question copied. The papers themselves are on ";
  const qp = el("a", null, "quizpractice.space"); qp.href = "https://quizpractice.space/"; qp.target = "_blank"; qp.rel = "noopener";
  lead.append(qp, document.createTextNode("."));
  pane.appendChild(lead);
  const grid = (list, P, qn) => { const g = el("div", "pat-grid"); list.forEach(p => g.appendChild(patCard(p, P, qn))); return g; };
  const l3 = PAT3.patterns.filter(p => p.w === n).sort((a, b) => b.ch - a.ch);
  pane.appendChild(l3.length ? grid(l3, PAT3, 3) : el("p", "wk-note", "No past end-term paper asked this week on its own."));
  const l2 = n <= 8 ? PAT2.patterns.filter(p => p.w === n).sort((a, b) => b.ch - a.ch) : [];
  if (l2.length) { pane.appendChild(el("h3", null, "In Quiz 2 papers")); pane.appendChild(grid(l2, PAT2, 2)); }
  const l1 = n >= 1 && n <= 4 ? PAT.patterns.filter(p => p.w === n).sort((a, b) => Object.keys(b.m).length - Object.keys(a.m).length) : [];
  if (l1.length) { pane.appendChild(el("h3", null, "In Quiz 1 papers")); pane.appendChild(grid(l1, PAT, 1)); }
  const idx = QS.map((q, i) => i).filter(i => QS[i].w === n);
  pane.appendChild(el("h3", null, "Practise " + wl + " in the exam style"));
  pane.appendChild(el("p", "wk-lead", idx.length + " original questions in the shapes above, with full working. Answers given here and on the Practice page are the same record."));
  const score = el("p", "wk-score"); score.id = "wqs-" + w;
  const list = el("div", "qlist wk-qlist");
  idx.forEach((i, k) => list.appendChild(weekQCard(i, k + 1)));
  pane.append(score, list);
  weekQScore(w);
  pane.appendChild(el("h3", null, "More for " + wl));
  const more = el("div", "wk-links"), add = (href, label) => { const a = el("a", "btn", label); a.href = href; more.appendChild(a); };
  DRILLS.filter(d => d.w === n).forEach(d => add("#d-" + d.id, "Drill: " + d.name));
  if (n >= 1) add("#worked", "Worked examples");
  if (GA.some(g => g.w === n && g.items.length)) add("#ga" + n, "Graded assignment " + n + " notes");
  add("#patterns", "Every past-paper pattern");
  pane.appendChild(more);
}

/* progress card: in the "On this page" column on wide screens, under the week's content otherwise */
function progressCard(w) {
  const n = +w.slice(1), secs = weekSections(w), cards = RECALL.filter(c => c.s.slice(0, c.s.indexOf("-")) === w);
  let tried = 0, ok = 0, tot = 0;
  QS.forEach((q, i) => { if (q.w !== n) return; tot++; const s = store[QIDS[i]]; if (s && s.done) { tried++; if (s.ok) ok++; } });
  const drills = DRILLS.filter(d => d.w === n), due = cards.filter(c => rcStatus(recallSt[c.id]).due);
  const box = el("div", "wk-progress");
  box.appendChild(el("p", "toc-title", "Your progress · " + weekLabel(w)));
  const row = (label, a, b, note, link) => {
    const r = el("div", "wp-row"), top = el("div", "wp-top");
    top.append(el("span", "wp-l", label), el("b", "wp-v", a + " / " + b));
    const bar = el("div", "wp-bar"), fill = el("i"); fill.style.width = (b ? Math.round(a * 100 / b) : 0) + "%"; bar.appendChild(fill);
    r.append(top, bar);
    if (note || link) { const p = el("p", "wp-note"); if (note) p.appendChild(document.createTextNode(note + (link ? " " : ""))); if (link) p.appendChild(link); r.appendChild(p); }
    return r;
  };
  const jump = (text, w2, tab, target) => {
    const a = el("a", null, text); a.href = "#" + w2 + (tab && tab !== "overview" ? "/" + tab : "");
    a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); go(w2 + (tab && tab !== "overview" ? "/" + tab : "")); if (target) setTimeout(() => { const t = target(); if (t) t.scrollIntoView({ block: "start", behavior: "instant" }); }, 80); });
    return a;
  };
  const next = secs.find(k => !studied[k]);
  box.appendChild(row("Sections studied", secs.filter(k => studied[k]).length, secs.length, next ? "Next:" : "All studied.",
    next ? jump(sectionTitle(next), w, "notes", () => sectionEl(next)) : null));
  if (cards.length) box.appendChild(row("Recall cards rated", cards.filter(c => recallSt[c.id]).length, cards.length,
    due.length ? due.length + " due for review:" : "Rate them as you read.", due.length ? jump("go to the first", w, "notes", () => document.getElementById("rc-" + due[0].id)) : null));
  box.appendChild(row("Practice questions", tried, tot, ok + " correct.", jump("Past papers view →", w, "quizzes")));
  if (drills.length) box.appendChild(row("Drills mastered", drills.filter(d => drillStats(d.id).best >= 3).length, drills.length, "Three right in a row masters a drill."));
  box.appendChild(el("p", "wp-foot", "Saved in this browser only."));
  return box;
}
function sectionTitle(key) { const s = sectionEl(key), h = s && s.querySelector("h3"); return h ? headText(h).replace(/^\d+\.\s*/, "") : key; }
function refreshWeekProgress() {
  const t = document.querySelector("#toc .wk-progress"); if (t) t.replaceWith(progressCard(curWeek));
  const host = document.querySelector("#" + curWeek + " .wk-progress-inline"); if (host) { host.innerHTML = ""; host.appendChild(progressCard(curWeek)); }
}

/* Overview view, like a GATE subject's overview: what the week covers, its weight in past Quiz 2 papers,
   a plan table (priority, section, how often asked, study then practise) and the week's lectures */
function buildOverviewPane(art, w) {
  const pane = art.querySelector(".wk-overview"); if (!pane || pane.dataset.built) return;
  pane.dataset.built = "1";
  const n = +w.slice(1), s3 = weekShare(PAT3, n), wl = weekLabel(w), lecs = art.querySelector(".rail .lecs");
  const vals = PAT3.sittings.map(d => (PAT3.weeks[d][n] || 0) * 100 / PAT3.tot[d]);
  pane.appendChild(el("h3", null, wl + (lecs ? ": " + lecs.lastChild.textContent.trim() : "")));
  pane.appendChild(el("p", "wk-lead", "About " + Math.round(s3.avg) + "% of the end-term marks (" + Math.round(Math.min(...vals)) + "% to " + Math.round(Math.max(...vals)) + "% across the " + s3.of + " past papers; asked in " + s3.cnt + " of them)."));
  pane.appendChild(el("h3", null, "Plan"));
  const tw = el("div", "tbl"), t = el("table", "plan-tbl");
  t.innerHTML = "<thead><tr><th>Priority</th><th>Topic</th><th>Past end-term papers</th><th>Study, then practise</th></tr></thead>";
  const tb = el("tbody");
  weekSections(w).forEach(key => {
    const sp = SEC_PAT[key] || {}, q2 = patSpan(3, secCodes(sp)), lv = q2.n >= 6 ? "A" : q2.n >= 2 ? "B" : "C", tr = el("tr");
    tr.appendChild(el("td", "prio-" + lv, lv));
    const td = el("td"), a = el("a", null, sectionTitle(key)); a.href = "#" + w + "/notes";
    a.addEventListener("click", e => { e.preventDefault(); e.stopPropagation(); go(w + "/notes"); setTimeout(() => { const x = sectionEl(key); if (x) x.scrollIntoView({ block: "start", behavior: "instant" }); }, 80); });
    td.appendChild(a); tr.appendChild(td);
    tr.appendChild(el("td", null, q2.n ? q2.marks + " marks · " + q2.n + " papers" : "not asked"));
    const pr = el("td"), lead = q2.ps[0] || patSpan(1, sp.q1).ps[0], d = lead && DRILLS.find(x => x.id === lead.drill);
    if (d) { const b = el("a", null, d.name + " drill →"); b.href = "#d-" + d.id; pr.appendChild(b); } else pr.textContent = "recall cards";
    tr.appendChild(pr); tb.appendChild(tr);
  });
  t.appendChild(tb); tw.appendChild(t); pane.appendChild(tw);
  pane.appendChild(html("p", "wk-note", "<b>A</b>: master it and do every drill and practice question. <b>B</b>: learn the method, then practise. <b>C</b>: read once and keep its recall cards."));
  const lec = document.getElementById("lec-" + w);
  if (lec && lec.nextElementSibling) { pane.appendChild(el("h3", null, "Lectures")); const ul = lec.nextElementSibling.cloneNode(true); ul.querySelectorAll("[id]").forEach(x => x.removeAttribute("id")); pane.appendChild(ul); }
  const go2 = el("div", "wk-links");
  [["#" + w + "/notes", "Read the notes →"], ["#" + w + "/formulae", "Formulae"], ["#" + w + "/quizzes", "Past papers"]].forEach(([h, l], i) => { const a = el("a", i ? "btn" : "btn primary", l); a.href = h; go2.appendChild(a); });
  pane.appendChild(go2);
}
