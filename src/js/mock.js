/* ---------- Mock quizzes ---------- */
// Quiz 2 papers first (predicted, fixed, random), then the Quiz 1 papers for revision. Mocks without a quiz field are Quiz 1.
const mockQuiz = m => m.quiz || 1;
const PAPERS = [
  { id: "P3", quiz: 3, name: "Predicted End Term", note: "Built from the end-term pattern analysis: the likeliest patterns, weighted like past end-term papers (Weeks 9–12 about 70%), with fresh numbers", marks: 100 }
].concat(MOCKS.filter(m => mockQuiz(m) === 3).map(m => ({ id: m.id, quiz: 3, name: m.name, note: m.note })), [
  { id: "R3", quiz: 3, name: "Random End Term paper", note: "20 fresh drill questions: 14 from Weeks 9–12 and 6 from Weeks 1–8, new numbers every time", marks: 100 },
  { id: "P2", quiz: 2, name: "Predicted Quiz 2", note: "Built from the Quiz 2 pattern analysis: the most likely patterns, weighted to the usual week split, with fresh numbers" }
], MOCKS.filter(m => mockQuiz(m) === 2).map(m => ({ id: m.id, quiz: 2, name: m.name, note: m.note })), [
  { id: "R2", quiz: 2, name: "Random Quiz 2 paper", note: "12 fresh drill questions from Weeks 5–8 and 2 from Weeks 1–4, new numbers every time" },
  { id: "P", quiz: 1, name: "Predicted Quiz 1", note: "Built from the Quiz 1 pattern analysis (Weeks 1–4)" }
], MOCKS.filter(m => mockQuiz(m) === 1).map(m => ({ id: m.id, quiz: 1, name: m.name, note: m.note })), [
  { id: "R", quiz: 1, name: "Random Quiz 1 paper", note: "14 fresh drill questions from Weeks 1–4" }
]);
const MODES = { learn: "Practice mode", exam: "Exam mode" };
const EXAM_KEY = KEY + "-exam", BEST_KEY = KEY + "-best";
let exam = loadJSON(EXAM_KEY, null);
let best = loadJSON(BEST_KEY, {});
let reviewAll = false, mockDur = loadJSON(KEY + "-dur", 60);
function buildRandomItems(qn) {
  const r = rng(newSeed());
  let picks;
  if (qn === 3) {
    const late = shuf(DRILLS.filter(d => d.w >= 9), r), early = shuf(DRILLS.filter(d => d.w <= 8), r);
    picks = late.concat(shuf(late, r)).slice(0, 14).concat(early.slice(0, 6));
    return picks.map(d => { const q = drillToQ(d, d.gen(rng(newSeed()))); q.m = 5; return q; }).sort((a, b) => a.w - b.w);
  }
  if (qn === 2) {
    const late = shuf(DRILLS.filter(d => d.w >= 5), r), early = shuf(DRILLS.filter(d => d.w <= 4), r);
    picks = late.concat(shuf(late, r)).slice(0, 12).concat(early.slice(0, 2));
  } else picks = shuf(DRILLS.filter(d => d.w <= 4), r).slice(0, 14);
  const items = picks.map(d => { const q = drillToQ(d, d.gen(rng(newSeed()))); q.m = (qn === 2 ? d.w >= 5 : picks.indexOf(d) < 12) ? 3 : 2; return q; });
  return items.sort((a, b) => a.w - b.w);
}
function examItems(ex) { return ex.items || (MOCKS.find(m => m.id === ex.id) || MOCKS[0]).items; }
function fmt(sec) { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60; return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s).padStart(2, "0"); }
function remaining() { return exam && exam.dur ? exam.dur - (Date.now() - exam.start) / 1000 : Infinity; }
function paperName(id) { const p = PAPERS.find(p => p.id === id); return p ? p.name : id; }
function itemSt(pos) { return exam.st[pos] || (exam.st[pos] = { sel: [], val: "", done: false }); }
function itemRight(pos) { const st = exam.st[pos]; if (!st || st.rev) return false; const q = examItems(exam)[pos]; return q.t === "num" ? numOk(q.n, parseAns(st.val)) : (st.sel || []).length > 0 && same(st.sel, q.a); }
function answered(pos) { const st = exam.st[pos]; if (!st) return false; return examItems(exam)[pos].t === "num" ? isFinite(parseAns(st.val)) : (st.sel || []).length > 0; }
function score(ex) {
  const items = examItems(ex); let got = 0, total = 0, right = 0; const byWeek = {};
  items.forEach((q, pos) => { const ok = itemRight(pos); total += q.m; if (ok) { got += q.m; right++; } byWeek[q.w] = byWeek[q.w] || [0, 0]; byWeek[q.w][1] += q.m; if (ok) byWeek[q.w][0] += q.m; });
  return { got, total, right, n: items.length, pct: Math.round(got * 100 / total), byWeek };
}
function startExam(id, mode) {
  exam = { id, mode, st: {}, flag: {}, cur: 0, start: Date.now(), dur: mockDur ? mockDur * 60 : 0, done: false };
  if (id === "R" || id === "R2" || id === "R3") exam.items = buildRandomItems(id === "R3" ? 3 : id === "R2" ? 2 : 1);
  if (id === "P" || id === "P2" || id === "P3") exam.items = buildPredictedItems(id === "P3" ? 3 : id === "P2" ? 2 : 1);
  saveJSON(EXAM_KEY, exam); renderMock(); focusQuestion();
}
// timeUp: the timer ran out (the reader may be on another page, or come back to an expired paper)
function submitExam(timeUp) {
  if (!exam || exam.done) return;
  exam.done = true; exam.end = Date.now(); if (timeUp === true) exam.timeUp = true;
  const s = score(exam), k = exam.id + "|" + exam.mode;
  if (!best[k] || s.got > best[k].got) { best[k] = { got: s.got, total: s.total, at: exam.end }; saveJSON(BEST_KEY, best); }
  saveJSON(EXAM_KEY, exam); reviewAll = false; renderMock();
  if (currentPage !== "mock") { mockNotice(); return; }   // leave the page they are reading where it is
  window.scrollTo({ top: 0, behavior: "instant" });
  if (s.pct >= 70 && window.confetti && !REDUCE) setTimeout(() => window.confetti({ particleCount: 140, spread: 80, startVelocity: 42, origin: { y: 0.3 } }), 250);
}
function mockNotice() {
  let n = document.getElementById("mockNotice"); if (n) n.remove();
  n = el("div", "toast"); n.id = "mockNotice"; n.setAttribute("role", "status");
  const a = el("a", null, "See your score"); a.href = "#mock";
  const x = el("button", "toast-x", "×"); x.type = "button"; x.setAttribute("aria-label", "Dismiss");
  [a, x].forEach(b => b.addEventListener("click", () => n.remove()));
  n.append(el("span", null, "Time is up on your mock paper, so it was submitted."), a, x);
  document.body.appendChild(n);
}
function persist() { saveJSON(EXAM_KEY, exam); renderMock(); }
function focusQuestion() {
  const go = () => {
    const c = document.querySelector("#mockArea .q"); if (!c) return;
    const bar = document.querySelector(".exambar");
    const off = (document.querySelector(".topbar") || { offsetHeight: 0 }).offsetHeight + (bar ? bar.offsetHeight : 0) + 12;
    const top = c.getBoundingClientRect().top;
    if (top < off || top > window.innerHeight * 0.5) window.scrollTo({ top: Math.max(0, window.scrollY + top - off), behavior: "instant" });
  };
  go(); requestAnimationFrame(go);
}
function renderMock() {
  const root = document.getElementById("mockArea"); if (!root) return;
  if (currentPage === "mock") { const n = document.getElementById("mockNotice"); if (n) n.remove(); }
  root.innerHTML = "";
  if (!exam) root.appendChild(renderPapers());
  else if (!exam.done) root.appendChild(renderExam());
  else root.appendChild(renderResult());
}
function renderPapers() {
  const wrap = el("div", "result");
  const dp = el("div", "durpick"); dp.appendChild(el("span", null, "Timer:"));
  [[45, "45 min"], [60, "60 min"], [90, "90 min"], [0, "No timer"]].forEach(([v, l]) => {
    const b = el("button", "chip", l); b.type = "button"; b.setAttribute("aria-pressed", String(mockDur === v));
    b.addEventListener("click", () => { mockDur = v; saveJSON(KEY + "-dur", v); renderMock(); });
    dp.appendChild(b);
  });
  const papers = el("div");
  [[3, "End-term papers · Sun 10 Jan"], [2, "Quiz 2 papers · Weeks 1–8, for revision"], [1, "Quiz 1 papers · Weeks 1–4, for revision"]].forEach(([qn, title]) => {
    papers.appendChild(el("h3", "papers-h", title));
    const grid = el("div", "papers");
    PAPERS.filter(p => p.quiz === qn).forEach(p => {
      const c = el("div", "paper");
      const items = MOCKS.find(m => m.id === p.id); const isP = p.id[0] === "P", isR = p.id[0] === "R" && p.id.length <= 2;
      const n = items ? items.items.length : isP ? patBlueprint(p.quiz).length : p.quiz === 3 ? 20 : 14;
      c.append(el("p", "eyebrow", p.name), el("h3", null, isR ? "Fresh paper from the drills" : isP ? "What " + (p.quiz === 3 ? "the end term" : p.quiz === 2 ? "Quiz 2" : "Quiz 1") + " will most likely ask" : "Fixed paper " + p.id), el("p", "src", p.note), el("p", "meta", n + " items · " + (p.marks || 40) + " marks"));
      ["learn", "exam"].forEach(m => {
        const b = best[p.id + "|" + m], bl = el("p", "best");
        bl.append(document.createTextNode(MODES[m] + ": "));
        if (b) bl.append(el("b", null, "best " + b.got + "/" + b.total)); else bl.append(document.createTextNode("not attempted"));
        c.appendChild(bl);
      });
      const row = el("div", "startrow");
      const l = el("button", "btn primary", "Practice mode"); l.type = "button"; l.addEventListener("click", () => startExam(p.id, "learn"));
      const x = el("button", "btn", "Exam mode"); x.type = "button"; x.addEventListener("click", () => startExam(p.id, "exam"));
      row.append(l, x); c.appendChild(row); grid.appendChild(c);
    });
    papers.appendChild(grid);
  });
  wrap.append(dp, papers);
  wrap.appendChild(html("p", "callout", "<b>Also do Seek's own mocks.</b> Watch the course page for the \"Mock for End Term\" this term, and use past end-term papers on quizpractice as timed practice."));
  return wrap;
}
function renderExam() {
  const learn = exam.mode === "learn", items = examItems(exam), N = items.length;
  const box = el("div", "result");
  const bar = el("div", "exambar");
  const timer = el("span", "timer"); timer.id = "timer"; timer.textContent = exam.dur ? fmt(remaining()) : "No timer";
  const prog = el("span", "who", learn ? Object.keys(exam.st).filter(k => exam.st[k].done).length + "/" + N + " checked" : items.filter((_, i) => answered(i)).length + "/" + N + " answered");
  const sub = el("button", "btn primary", "Finish & see score"); sub.type = "button";
  armButton(sub, "Finish & see score", "Tap again to finish", submitExam);
  bar.append(el("span", "who name", paperName(exam.id) + " · " + MODES[exam.mode]), timer, prog, sub);
  const grid = el("div", "exam-grid");
  const pos = exam.cur, q = items[pos], st = itemSt(pos);
  const locked = learn && st.done;
  const card = questionCard(q, st, {
    show: locked,
    meta: ["Question " + (pos + 1) + " of " + N, ["mk", q.m + (q.m === 1 ? " mark" : " marks")], "Week " + q.w].concat(q.pat ? [["pq", q.pat]] : []).concat(exam.flag[pos] ? [["k", "Marked for review"]] : []),
    checkLabel: learn ? "Check" : "Save",
    onPick(k) {
      if (q.t === "mcq") { st.sel = st.sel.includes(k) && !learn ? [] : [k]; if (learn) { st.done = true; st.ok = itemRight(pos); } }
      else st.sel = st.sel.includes(k) ? st.sel.filter(x => x !== k) : st.sel.concat(k);
      persist();
    },
    onVal(v) { st.val = v; saveJSON(EXAM_KEY, exam); },
    onCheck() { if (learn) { st.done = true; st.ok = itemRight(pos); } persist(); }
  });
  if (learn && !locked) {
    const foot = card.querySelector(".q-foot") || card.appendChild(el("div", "q-foot"));
    const rv = el("button", "btn", "Reveal answer"); rv.type = "button";
    rv.addEventListener("click", () => { st.done = true; st.rev = true; st.ok = false; persist(); });
    foot.appendChild(rv);
  }
  if (!learn && q.t === "num") { const hint = el("p", "hintfmt", "Your typed answer is kept automatically; you can change it until you finish."); card.appendChild(hint); }
  const nav = el("div", "navbtns"), left = el("div"), rgt = el("div");
  const prev = el("button", "btn", "← Previous"); prev.type = "button"; prev.disabled = pos === 0;
  prev.addEventListener("click", () => { exam.cur--; persist(); focusQuestion(); });
  const flag = el("button", "btn", exam.flag[pos] ? "Unmark" : "Mark for review"); flag.type = "button";
  flag.addEventListener("click", () => { exam.flag[pos] = !exam.flag[pos]; persist(); });
  left.append(prev, flag);
  if (!locked) { const clr = el("button", "btn", "Clear"); clr.type = "button"; clr.addEventListener("click", () => { exam.st[pos] = { sel: [], val: "", done: false }; persist(); }); left.appendChild(clr); }
  const next = el("button", "btn primary", "Next →"); next.type = "button"; next.disabled = pos === N - 1;
  next.addEventListener("click", () => { exam.cur++; persist(); focusQuestion(); });
  rgt.append(next); nav.append(left, rgt); card.appendChild(nav);
  const side = el("div", "side");
  side.appendChild(el("p", "eyebrow", "Questions"));
  const pal = el("div", "palette");
  items.forEach((_, i) => {
    const b = el("button", "pal", String(i + 1)); b.type = "button";
    const s = exam.st[i];
    if (learn && s && s.done) b.classList.add(s.rev ? "rev" : itemRight(i) ? "ok" : "no");
    else if (answered(i)) b.classList.add("ans");
    if (exam.flag[i]) b.classList.add("flag");
    if (i === pos) { b.classList.add("cur"); b.setAttribute("aria-current", "true"); }
    b.addEventListener("click", () => { exam.cur = i; persist(); focusQuestion(); });
    pal.appendChild(b);
  });
  const lg = el("p", "legend");
  (learn ? ["Teal = right", "Red = wrong", "Gold = revealed", "Solid green = answered", "Outline = current"] : ["Solid green = answered", "Gold underline = marked", "Outline = current"]).forEach(t => lg.appendChild(el("span", null, t)));
  const quit = el("button", "btn", "Quit paper"); quit.type = "button";
  armButton(quit, "Quit paper", "Tap again to discard", () => { exam = null; saveJSON(EXAM_KEY, null); renderMock(); });
  side.append(pal, lg, quit);
  grid.append(card, side); box.append(bar, grid);
  return box;
}
function renderResult() {
  const s = score(exam), items = examItems(exam);
  const box = el("div", "result");
  box.appendChild(el("p", "eyebrow", paperName(exam.id) + " · " + MODES[exam.mode] + (exam.timeUp ? " · time ran out, submitted automatically" : " · finished")));
  const tiles = el("div", "tiles");
  const t = (v, l) => { const d = el("div", "tile"); d.append(el("span", "l", l), el("span", "v", v)); return d; };
  const used = ((exam.end || Date.now()) - exam.start) / 1000;
  tiles.append(t(s.got + "/" + s.total, "Marks"), t(s.pct + "%", "Score"), t(s.right + "/" + s.n, "Items right"), t(fmt(exam.dur ? Math.min(exam.dur, used) : used), "Time used"));
  const verdict = el("p");
  verdict.append(el("span", "pill " + (s.pct >= 60 ? "ok" : "no"), s.pct >= 80 ? "Quiz-ready" : s.pct >= 60 ? "Good" : "Keep practising"),
    document.createTextNode(s.pct >= 60 ? "  Review the misses below, then try another paper." : "  Redo the weeks with the lowest score below, then retake."));
  const wk = el("div", "tbl"), tb = document.createElement("table");
  tb.innerHTML = "<thead><tr><th>Week</th><th>Marks</th><th>Share</th></tr></thead>";
  const body = document.createElement("tbody");
  Object.keys(s.byWeek).map(Number).sort((a, b) => a - b).forEach(w => {
    const [g, n] = s.byWeek[w], tr = document.createElement("tr");
    ["Week " + w, g + "/" + n, Math.round(g / n * 100) + "%"].forEach(v => tr.appendChild(el("td", null, v)));
    body.appendChild(tr);
  });
  tb.appendChild(body); wk.appendChild(tb);
  const acts = el("div", "navbtns"), a1 = el("div");
  const again = el("button", "btn primary", /^[RP]2?$/.test(exam.id) ? "New paper, fresh numbers" : "Retake this paper"); again.type = "button";
  again.addEventListener("click", () => startExam(exam.id, exam.mode));
  const back = el("button", "btn", "Back to papers"); back.type = "button";
  back.addEventListener("click", () => { exam = null; saveJSON(EXAM_KEY, null); renderMock(); });
  const tog = el("button", "btn", reviewAll ? "Show only mistakes" : "Show all questions"); tog.type = "button";
  tog.addEventListener("click", () => { reviewAll = !reviewAll; renderMock(); });
  a1.append(again, back); acts.append(a1, tog);
  const list = el("div", "qlist");
  items.forEach((q, pos) => {
    const ok = itemRight(pos); if (ok && !reviewAll) return;
    const st = Object.assign({ sel: [], val: "" }, exam.st[pos] || {}); st.done = true; st.ok = ok;
    list.appendChild(questionCard(q, st, { show: true, meta: ["Q" + (pos + 1), ["mk", q.m + (q.m === 1 ? " mark" : " marks")], "Week " + q.w, answered(pos) ? (ok ? "" : "") : ["k", "Not answered"]].filter(Boolean) }));
  });
  if (!list.childNodes.length) list.appendChild(el("p", "callout", "No mistakes on this paper."));
  box.append(tiles, verdict, wk, acts, list);
  return box;
}
setInterval(() => {
  if (!exam || exam.done || !exam.dur) return;
  const r = remaining(), tEl = document.getElementById("timer");
  if (tEl) { tEl.textContent = fmt(r); tEl.classList.toggle("low", r < 300); }
  if (r <= 0) submitExam(true);
}, 1000);
