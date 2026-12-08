// Validates the practice bank, the mock papers, the pattern statistics and the graded-assignment notes.
// Run: node tests/check_data.js
const load = require("./load");
const { QS, MOCKS, PAT, PAT2, PAT3, GA, RECALL, SEC_PAT } = load();
const fs = require("fs"), path = require("path");
const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

function checkQuestion(q, where) {
  if (!(Number.isInteger(q.w) && q.w >= 0 && q.w <= 12)) fail(where, `bad week ${q.w}`);
  if (!q.q || typeof q.q !== "string") fail(where, "missing question text");
  if (!q.e) fail(where, "missing explanation");
  if (/undefined|NaN/.test(q.q + (q.c || "") + q.e)) fail(where, "text contains undefined/NaN");
  if (q.t === "num") {
    if (!Array.isArray(q.n) || q.n.length !== 2 || !isFinite(q.n[0]) || !(q.n[1] > 0)) fail(where, "numeric answer must be [value, tolerance > 0]");
  } else if (q.t === "mcq" || q.t === "msq") {
    if (!Array.isArray(q.o) || q.o.length < 2) fail(where, "needs at least two options");
    if (!Array.isArray(q.a) || !q.a.length || q.a.some(k => k < 0 || k >= q.o.length)) fail(where, "answer index out of range");
    if (q.t === "mcq" && q.a.length !== 1) fail(where, "an MCQ has exactly one answer");
  } else fail(where, `unknown type ${q.t}`);
}

QS.forEach((q, i) => checkQuestion(q, `QS[${i}] (week ${q.w})`));
const seen = new Map();
QS.forEach((q, i) => { const key = q.w + "|" + (q.c || "") + "|" + q.q; if (seen.has(key)) fail(`QS[${i}]`, `duplicate of QS[${seen.get(key)}] (progress is keyed on content)`); seen.set(key, i); });

MOCKS.forEach(m => {
  m.items.forEach((q, i) => { checkQuestion(q, `Mock ${m.id} item ${i + 1}`); if (!(q.m > 0)) fail(`Mock ${m.id} item ${i + 1}`, "missing marks"); });
  const total = m.items.reduce((a, q) => a + q.m, 0);
  if (total !== (m.total || 40)) fail(`Mock ${m.id}`, `totals ${total} marks, expected ${m.total || 40}`);
});

[["PAT", PAT], ["PAT2", PAT2], ["PAT3", PAT3]].forEach(([name, P]) => {
  if (!P || !Array.isArray(P.sittings) || !P.patterns.length) { fail(name, "pattern data missing"); return; }
  P.patterns.forEach(p => {
    Object.keys(p.m).forEach(d => { if (!P.sittings.includes(d)) fail(`${name} ${p.c}`, `unknown sitting ${d}`); });
    if (p.n !== Object.keys(p.m).length) fail(`${name} ${p.c}`, "count does not match sittings");
  });
});

// Graded assignments: answers may only exist once the deadline has passed (the repo is public).
const now = Date.now();
GA.forEach(w => {
  const where = `GA week ${w.w}`;
  const due = Date.parse(w.due);
  if (!isFinite(due) || !/\+05:30$/.test(w.due)) fail(where, "due must be an ISO date in IST, e.g. 2026-10-25T23:59:00+05:30");
  if (w.items.length && now < due) fail(where, `has answers before its deadline (${w.due}); remove them until it passes`);
  if (w.items.length && w.tentative) fail(where, "has answers but its due date is still marked tentative");
  w.items.forEach((it, i) => {
    const at = `${where} item ${i + 1} (Q${it.q})`;
    ["q", "topic", "idea", "work", "ans"].forEach(k => { if (!it[k]) fail(at, `missing ${k}`); });
    if (!(it.mk >= 0)) fail(at, "missing marks");
    if (it.p && !PAT.patterns.concat(PAT2.patterns, PAT3.patterns).some(p => p.c === it.p)) fail(at, `unknown pattern ${it.p}`);
    if (/undefined|NaN/.test(it.idea + it.work + it.ans)) fail(at, "text contains undefined/NaN");
    if (it.twin) { checkQuestion(it.twin, `${at} twin`); if (it.twin.w !== w.w) fail(at, "twin week does not match"); }
  });
});

// Week pages: every notes section has a SEC_PAT entry with real codes of its own week, and every recall card points
// at a section that exists (sections are counted from the <h3> headings of each week in 02-notes.html).
const notesHtml = fs.readFileSync(path.join(__dirname, "..", "src", "pages", "02-notes.html"), "utf8");
const secCount = {};
notesHtml.split('<article class="week" id="').slice(1).forEach(part => { const id = part.slice(0, part.indexOf('"')); secCount[id] = (part.split("</article>")[0].match(/<h3>/g) || []).length; });
Object.entries(secCount).forEach(([w, n]) => { for (let i = 1; i <= n; i++) if (!SEC_PAT[w + "-" + i]) fail("SEC_PAT", `no entry for section ${w}-${i}`); });
Object.entries(SEC_PAT).forEach(([key, sp]) => {
  const m = /^w(\d{1,2})-(\d+)$/.exec(key);
  if (!m || !secCount["w" + m[1]] || +m[2] > secCount["w" + m[1]]) { fail("SEC_PAT", `${key} is not a notes section`); return; }
  [["q2", PAT2], ["q1", PAT], ["q3", PAT3]].forEach(([k, P]) => (sp[k] || []).forEach(c => {
    const p = P.patterns.find(x => x.c === c);
    if (!p) fail(`SEC_PAT ${key}`, `unknown ${k} code ${c}`); else if (p.w !== +m[1]) fail(`SEC_PAT ${key}`, `${c} is a Week ${p.w} pattern`);
  }));
});
const rcIds = new Set();
const balanced = t => (t.match(/\\\(/g) || []).length === (t.match(/\\\)/g) || []).length;
RECALL.forEach((c, i) => {
  const where = `RECALL[${i}] ${c.id}`;
  if (!c.id || rcIds.has(c.id)) fail(where, "missing or duplicate id");
  rcIds.add(c.id);
  if (!SEC_PAT[c.s]) fail(where, `unknown section ${c.s}`);
  if (!c.q || !c.e) fail(where, "needs a question and an explanation");
  if (!Array.isArray(c.o) || c.o.length !== 4 || new Set(c.o).size !== 4) fail(where, "needs four different options");
  if (!(Number.isInteger(c.a) && c.a >= 0 && c.a < 4)) fail(where, "answer index must be 0 to 3");
  [c.q, c.e].concat(c.o || []).forEach(t => {
    if (!balanced(t)) fail(where, "unbalanced \\( \\) in: " + t.slice(0, 50));
    if (/undefined|NaN|</.test(t)) fail(where, "text contains undefined, NaN or a raw < (use \\lt)");
  });
});

const byWeek = QS.reduce((a, q) => (a[q.w] = (a[q.w] || 0) + 1, a), {});
if (errors.length) { console.error(errors.join("\n")); console.error(`\n${errors.length} problem(s)`); process.exit(1); }
console.log(`OK: ${QS.length} practice questions ${JSON.stringify(byWeek)}, ${MOCKS.length} mocks, ${PAT.patterns.length} + ${PAT2.patterns.length} patterns over ${PAT.sittings.length} + ${PAT2.sittings.length} sittings (Quiz 1 + Quiz 2), GA notes for weeks [${GA.filter(w => w.items.length).map(w => w.w)}] with ${GA.reduce((a, w) => a + w.items.filter(i => i.twin).length, 0)} twins, ${RECALL.length} recall cards over ${Object.keys(SEC_PAT).length} notes sections`);
