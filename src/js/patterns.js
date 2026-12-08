/* ---------- Past quiz patterns (data in patterns-data.js for Quiz 1 and patterns2-data.js for Quiz 2) ---------- */
const SHORT = d => { const [y, m] = d.split("-"); return ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m - 1] + " " + y.slice(2); };
const LONG = d => { const [y, m, dd] = d.split("-"); return +dd + " " + ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][+m - 1] + " " + y; };
// Per quiz: data, blueprint marks per week (from the average split), week-chart segments and filter chips.
const QUIZZES = {
  3: { P: PAT3, name: "End term", when: "10 Jan 2027", total: 100, target: { 1: 3, 2: 3, 3: 4, 4: 5, 6: 7, 8: 4, 9: 25, 10: 16, 11: 24, 12: 6 },
    segs: [["14", "Weeks 1–4", [0, 1, 2, 3, 4]], ["58", "Weeks 5–8", [5, 6, 7, 8]], ["9", "Week 9", [9]], ["10", "Week 10", [10]], ["11", "Week 11", [11]], ["12", "Week 12", [12]]],
    chips: [["all", "All weeks"], ["18", "Weeks 1–8"], ["9", "Week 9"], ["10", "Week 10"], ["11", "Week 11"], ["12", "Week 12"]] },
  2: { P: PAT2, name: "Quiz 2", when: "5 Dec 2026", target: { 2: 2, 4: 3, 5: 7, 6: 10, 7: 10, 8: 8 },
    segs: [["14", "Weeks 1–4", [0, 1, 2, 3, 4]], ["5", "Week 5", [5]], ["6", "Week 6", [6]], ["7", "Week 7", [7]], ["8", "Week 8", [8]]],
    chips: [["all", "All weeks"], ["14", "Weeks 1–4"], ["5", "Week 5"], ["6", "Week 6"], ["7", "Week 7"], ["8", "Week 8"]] },
  1: { P: PAT, name: "Quiz 1", when: "15 Nov 2026", target: { 1: 9, 2: 10, 3: 11, 4: 8 },
    segs: [["1", "Week 1", [1]], ["2", "Week 2", [2]], ["3", "Week 3", [3]], ["4", "Week 4", [4]], ["0", "Week 0", [0]]],
    chips: [["all", "All weeks"], ["1", "Week 1"], ["2", "Week 2"], ["3", "Week 3"], ["4", "Week 4"]] }
};
// Each sitting's marks are scaled to its paper size: 40 for the quizzes, 100 (a percentage) for the end term,
// whose Stats 2 sections on quizpractice hold 37 to 80 marks.
PAT.total = PAT2.total = 40; PAT3.total = 100;
function prepPat(P) {
  P.tot = Object.fromEntries(P.sittings.map(d => [d, Object.values(P.weeks[d]).reduce((a, b) => a + b, 0)]));
  const n = P.sittings.length;
  P.patterns.forEach(p => {
    let num = 0.5, den = 1;   // recency-weighted frequency: the sitting k papers ago has weight 0.85^k
    P.sittings.forEach((d, i) => { const w = Math.pow(0.85, n - 1 - i); den += w; if (p.m[d]) num += w; });
    p.ch = num / den;
    const vals = Object.entries(p.m).map(([d, x]) => x * P.total / P.tot[d]);
    p.avg = vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  });
}
prepPat(PAT); prepPat(PAT2); prepPat(PAT3);
const scale40 = (P, d, x) => x * P.total / P.tot[d];   // name kept: scales to the paper size
let patQuiz = loadJSON(KEY + "-patq3", 3); if (!QUIZZES[patQuiz]) patQuiz = 3;
function patBlueprint(qn) {
  const Q = QUIZZES[qn || 3], out = [], maxM = Q.total === 100 ? 12 : 5;   // end term: shares of 100, so a big pattern can carry more
  Object.keys(Q.target).map(Number).forEach(w => {
    let got = 0;
    Q.P.patterns.filter(p => p.w === w && p.ch >= 0.3).sort((a, b) => b.ch - a.ch).forEach(p => {
      if (got >= Q.target[w]) return;
      const m = Math.max(2, Math.min(maxM, Math.round(p.avg)));
      out.push({ p, m }); got += m;
    });
  });
  const tot = out.reduce((a, x) => a + x.m, 0);
  let diff = (Q.total || 40) - tot; // nudge marks so the paper totals its size (as far as 2-5 marks a pattern allows)
  for (let i = 0; diff !== 0 && i < 200; i++) { const x = out[i % out.length]; if (diff > 0 && x.m < maxM) { x.m++; diff--; } else if (diff < 0 && x.m > 2) { x.m--; diff++; } }
  return out;
}
let patFilterW = "all", patRenderedFor = 0;
function weekTip(box) {
  let tip = box.querySelector(".vtip"); if (!tip) { tip = el("div", "vtip"); tip.hidden = true; box.appendChild(tip); }
  return tip;
}
const segVal = (P, d, ws) => ws.reduce((a, w) => a + scale40(P, d, P.weeks[d][w] || 0), 0);
function renderPatterns() {
  const tiles = document.getElementById("patTiles"); if (!tiles) return;
  const sw = document.getElementById("patQuiz");
  if (sw && !sw.childNodes.length) [3, 2, 1].forEach(q => {
    const b = el("button", "chip", QUIZZES[q].name + " · " + QUIZZES[q].when.replace(/ 202\d$/, "")); b.type = "button"; b.dataset.q = q;
    b.addEventListener("click", () => { patQuiz = q; saveJSON(KEY + "-patq3", q); patFilterW = "all"; renderPatterns(); });
    sw.appendChild(b);
  });
  if (sw) sw.querySelectorAll(".chip").forEach(b => b.setAttribute("aria-pressed", String(+b.dataset.q === patQuiz)));
  document.querySelectorAll("#patterns [data-quiz]").forEach(n => { n.hidden = n.dataset.quiz !== String(patQuiz); });
  if (patRenderedFor !== patQuiz) {
    patRenderedFor = patQuiz;
    const Q = QUIZZES[patQuiz], P = Q.P;
    ["patTiles", "weekChart", "patFilter", "blueprint", "patList"].forEach(id => { const n = document.getElementById(id); if (n) n.innerHTML = ""; });
    const t = (v, l, s) => { const d = el("div", "tile"); d.append(el("span", "l", l), el("span", "v", v), el("span", "s", s)); return d; };
    const avgOf = ws => P.sittings.reduce((a, d) => a + segVal(P, d, ws), 0) / P.sittings.length;
    tiles.append(t(String(P.sittings.length), "Sittings", SHORT(P.sittings[0]) + " to " + SHORT(P.sittings[P.sittings.length - 1])), t(String(P.papers), "Paper sets read", patQuiz === 1 ? "from quizpractice + Seek" : "from quizpractice"), t(String(P.distinct), "Distinct questions", "after merging duplicate sets"));
    if (patQuiz === 3) tiles.append(t(avgOf([9, 10, 11, 12]).toFixed(0) + "%", "Weeks 9–12 marks", "average share of the paper"), t(avgOf([0, 1, 2, 3, 4, 5, 6, 7, 8]).toFixed(0) + "%", "Weeks 1–8 marks", "average share of the paper"));
    else if (patQuiz === 2) tiles.append(t(avgOf([5, 6, 7, 8]).toFixed(1), "Weeks 5–8 marks", "average of 40"), t(avgOf([0, 1, 2, 3, 4]).toFixed(1), "Weeks 1–4 marks", "average of 40"));
    else tiles.append(t(avgOf([3]).toFixed(1), "Week 3 marks", "average of 40"), t(avgOf([4]).toFixed(1), "Week 4 marks", "average of 40"));
    // week chart
    const wc = document.getElementById("weekChart");
    const lg = el("div", "wlegend"); Q.segs.forEach(([k, name]) => { const s = el("span"); const i = el("i"); i.style.background = "var(--w" + k + ")"; s.append(i, document.createTextNode(name)); lg.appendChild(s); });
    const bars = el("div", "wbars"), xl = el("div", "wxl"), tip = weekTip(wc);
    P.sittings.forEach(d => {
      const col = el("div", "wcol"); col.tabIndex = 0;
      const parts = Q.segs.map(([k, name, ws]) => [k, name, segVal(P, d, ws)]).filter(x => x[2] > 0);
      col.setAttribute("aria-label", LONG(d) + ": " + parts.map(([, name, v]) => name + " " + v.toFixed(1)).join(", "));
      parts.forEach(([k, , v]) => { const s = el("div", "seg w" + k, v >= 4 ? String(Math.round(v)) : ""); s.style.background = "var(--w" + k + ")"; s.style.height = (v / P.total * 100) + "%"; col.appendChild(s); });
      const show = () => { tip.innerHTML = "<b>" + LONG(d) + "</b><br>" + parts.map(([, name, v]) => name + ": " + v.toFixed(1)).join("<br>"); tip.hidden = false; const r = col.getBoundingClientRect(), b = wc.getBoundingClientRect(); tip.style.left = Math.min(b.width - tip.offsetWidth - 8, Math.max(8, r.left - b.left + r.width / 2 - tip.offsetWidth / 2)) + "px"; tip.style.top = Math.max(4, r.top - b.top - tip.offsetHeight - 6) + "px"; };
      col.addEventListener("mouseenter", show); col.addEventListener("focus", show);
      col.addEventListener("mouseleave", () => { tip.hidden = true; }); col.addEventListener("blur", () => { tip.hidden = true; });
      bars.appendChild(col); xl.appendChild(el("span", null, SHORT(d)));
    });
    const plot = el("div", "wplot"), scroller = el("div", "wscroll");
    plot.append(bars, xl); scroller.appendChild(plot);
    wc.append(lg, scroller);
    // filter chips
    const fc = document.getElementById("patFilter");
    Q.chips.forEach(([id, l]) => {
      const b = el("button", "chip", l); b.type = "button"; b.dataset.w = id;
      b.addEventListener("click", () => { patFilterW = id; drawHeat(); });
      fc.appendChild(b);
    });
    // blueprint
    const bp = document.getElementById("blueprint"), plan = patBlueprint(patQuiz);
    plan.forEach(({ p, m }) => { const row = el("div", "bprow"); row.append(el("span", "bw", "W" + p.w), el("span", null, p.name), html("span", "bm", "<b>" + m + "</b> marks"), el("span", "bc", Math.round(p.ch * 100) + "% chance")); bp.appendChild(row); });
    bp.appendChild(el("p", "bptot", "Total " + plan.reduce((a, x) => a + x.m, 0) + " marks"));
    // pattern list
    const pl = document.getElementById("patList");
    P.patterns.forEach(p => {
      const d = el("details"), s = el("summary");
      s.append(el("b", null, p.name), el("span", "pmeta", "W" + p.w + " · " + p.n + "/" + P.sittings.length + " sittings · " + Math.round(p.ch * 100) + "% chance"));
      const body = el("div", "pbody");
      body.append(el("p", null, p.desc), el("p", "ptrap", "Trap: " + p.trap));
      const seen = el("span", "seen"); P.sittings.forEach(dd => seen.appendChild(el("span", p.m[dd] ? "on" : null, SHORT(dd)))); body.appendChild(seen);
      const a = el("a", "btn", "Drill this pattern →"); a.href = "#d-" + p.drill; body.appendChild(a);
      d.append(s, body); pl.appendChild(d);
    });
  }
  drawHeat();
}
// Heatmap cells mix the accent into the background. Pick the text colour that reads better on each mix, and
// where neither reaches 4.5:1 (the mid tones), deepen the cell until one does. Uses the current theme's tokens.
function heatShade() {
  const cs = getComputedStyle(document.documentElement);
  const rgb = v => { const h = cs.getPropertyValue(v).trim().replace("#", ""); return h.length === 6 ? [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16) / 255) : null; };
  const acc = rgb("--accent"), bg = rgb("--bg"), ink = rgb("--ink"), on = rgb("--on-accent");
  if (!acc || !bg || !ink || !on) return pct => ({ pct, on: pct >= 55 });
  const lum = c => c.map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4).reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
  const cr = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  return pct => {
    for (let p = pct; ; p++) {
      const mix = acc.map((a, i) => a * p / 100 + bg[i] * (1 - p / 100)), ci = cr(mix, ink), co = cr(mix, on);
      if (Math.max(ci, co) >= 4.5 || p >= 100) return { pct: p, on: co > ci };
    }
  };
}
document.addEventListener("themechange", () => { if (patRenderedFor) drawHeat(); });
function drawHeat() {
  document.querySelectorAll("#patFilter .chip").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.w === patFilterW)));
  const tb = document.getElementById("heat"); if (!tb) return;
  const P = QUIZZES[patQuiz].P, shade = heatShade();
  const inFilter = p => patFilterW === "all" || (patFilterW === "14" ? p.w <= 4 : patFilterW === "18" ? p.w <= 8 : String(p.w) === patFilterW);
  let h = '<thead><tr><th class="pn">Pattern</th>' + P.sittings.map(d => "<th>" + SHORT(d).replace(" ", "<br>") + "</th>").join("") + "<th>Seen</th><th>Chance</th><th></th></tr></thead><tbody>";
  P.patterns.filter(inFilter).forEach(p => {
    h += '<tr><td class="pn">' + p.name + "<small>Week " + p.w + "</small></td>";
    P.sittings.forEach(d => {
      const v = p.m[d] ? scale40(P, d, p.m[d]) : 0;
      const s = shade(Math.round(Math.min(1, v / 8) * 85 + (v ? 15 : 0)));
      h += v ? '<td class="c' + (s.on ? ' on' : '') + '" style="background:color-mix(in srgb, var(--accent) ' + s.pct + '%, var(--bg))" title="' + p.name + ", " + LONG(d) + ": " + v.toFixed(1) + ' marks">' + (Math.round(v * 2) / 2) + "</td>" : '<td class="c" title="' + p.name + ", " + LONG(d) + ': not asked"></td>';
    });
    const c = Math.round(p.ch * 100);
    h += '<td class="seen">' + p.n + "/" + P.sittings.length + '</td><td class="ch ' + (c >= 70 ? "hi" : c >= 40 ? "md" : "lo") + '">' + c + '%</td><td class="dr"><a href="#d-' + p.drill + '">Drill →</a></td></tr>';
  });
  tb.innerHTML = h + "</tbody>";
}
// Some drills mix sub-types; for the predicted paper keep only problems that match the pattern.
const PAT_MATCH = { B1: /Markov/, B2: /Chebyshev/, E1: /E\[(X|\(X)/, V1: /Var|n\$\./, K1: /^(?![\s\S]*marginal)/, K2: /marginal/, S1: /^(?![\s\S]*gave the values)/, S2: /gave the values/ };
function buildPredictedItems(qn) {
  return patBlueprint(qn).map(({ p, m }) => {
    const d = DRILLS.find(x => x.id === p.drill) || DRILLS[0];
    let g = d.gen(rng(newSeed()));
    for (let i = 0; i < 30 && PAT_MATCH[p.c] && !PAT_MATCH[p.c].test(g.q); i++) g = d.gen(rng(newSeed()));
    const q = drillToQ(d, g); q.m = m; q.w = p.w; q.pat = p.name; return q;
  });
}
