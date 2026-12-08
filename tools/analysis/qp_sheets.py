"""Build labelled contact sheets of past quiz questions for visual tagging.
Usage: python tools/analysis/qp_sheets.py [1|2]          (quiz number, default 1)
Reads raw/qp{,2}/stats2-quizpractice-q<N>.json + raw/qp{,2}/img/, writes raw/qp{,2}/items.json (one record per unique
marked question, with its comprehension setup) and raw/qp{,2}/sheets/*.png (stems only, about 2300 px tall each).
Maths written as inline data-URI images (2026 papers) is drawn in place."""
import base64, html, io, json, os, re, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

QUIZ = sys.argv[1] if len(sys.argv) > 1 else "1"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QP = os.path.join(ROOT, "raw", "qp" if QUIZ == "1" else "qp" + QUIZ)
d = json.load(open(os.path.join(QP, f"stats2-quizpractice-q{QUIZ}.json"), encoding="utf-8"))

byid, items, seen = {}, [], set()
for p in d["papers"]:
    for q in p["questions"]:
        byid[q["id"]] = q
for p in sorted(d["papers"], key=lambda p: (p["date"], p["name"] or "")):
    for q in sorted(p["questions"], key=lambda q: q["question_number"] or 0):
        if float(q["total_mark"] or 0) <= 0 or q["hash"] in seen:
            continue
        seen.add(q["hash"])
        if q["question_type"] == "SA":
            ans = q["value_start"] if not q["value_end"] else f'{q["value_start"]} to {q["value_end"]}'
        else:
            ans = ",".join("ABCDEFGHIJKLMNOPQRST"[i] for i, o in enumerate(q["options"]) if o.get("is_correct"))
        par = byid.get(q["parent_question_id"])
        items.append({"k": len(items), "id": q["id"], "date": p["date"], "paper": p["name"], "type": q["question_type"],
                      "marks": float(q["total_mark"]), "ans": ans, "parent": q["parent_question_id"],
                      "text": " ".join(t for t in (q.get("question_texts") or []) if t) or (q.get("question_text_1") or ""),
                      "imgs": [os.path.basename(u) for u in (q.get("question_image_url") or [])],
                      "pimgs": [os.path.basename(u) for u in ((par or {}).get("question_image_url") or [])],
                      "ptext": " ".join(t for t in ((par or {}).get("question_texts") or []) if t),
                      "opts": [{"n": o.get("option_number"), "t": o.get("option_text"), "img": os.path.basename(o["option_image_url"]) if isinstance(o.get("option_image_url"), str) else None, "ok": bool(o.get("is_correct"))} for o in q["options"]]})
# Content de-duplication: the same question is often re-uploaded under new image names.
def fp(names):
    out = []
    for n in names:
        path = os.path.join(QP, "img", n)
        if os.path.exists(path) and os.path.getsize(path) > 0:
            im = Image.open(path).convert("L").resize((24, 12))
            px = list(im.getdata()); m = sum(px) / len(px)
            out.append("".join("1" if v > m else "0" for v in px))
    return out
def same_fp(a, b):
    return len(a) == len(b) and all(sum(x != y for x, y in zip(u, v)) <= 12 for u, v in zip(a, b))
reps = []
for it in items:
    f = (it["text"].strip().lower() + "|" + it["ptext"].strip().lower(), fp(it["imgs"]) + fp(it["pimgs"]))
    it["dup_of"] = None
    for r in reps:
        if r[1][0] == f[0] and same_fp(r[1][1], f[1]) and (f[0] or f[1]):
            it["dup_of"] = r[0]; break
    if it["dup_of"] is None:
        reps.append((it["k"], f))
print("distinct after content dedupe:", sum(1 for it in items if it["dup_of"] is None))
json.dump(items, open(os.path.join(QP, "items.json"), "w", encoding="utf-8"), indent=0)

W, MAXH = 1000, 2300
try:
    font = ImageFont.truetype("arial.ttf", 22)
except OSError:
    font = ImageFont.load_default()
os.makedirs(os.path.join(QP, "sheets"), exist_ok=True)
for f in os.listdir(os.path.join(QP, "sheets")):
    os.remove(os.path.join(QP, "sheets", f))


def load(name, maxw=W - 20):
    path = os.path.join(QP, "img", name)
    if not os.path.exists(path) or os.path.getsize(path) == 0:
        return None
    try:
        im = Image.open(path).convert("RGB")
    except Exception:
        return None   # a broken or missing download: draw the item without it
    if im.width > maxw:
        im = im.resize((maxw, int(im.height * maxw / im.width)))
    if im.height > 700:
        im = im.crop((0, 0, im.width, 700))
    return im


DATA_IMG = re.compile(r'(<img[^>]*src="data:image/[a-z]+;base64,[^"]+"[^>]*>)')


def text_img(t, width=W - 20, max_lines=16):
    """Draw question text; inline data-URI images (maths) are pasted where they occur."""
    if not t:
        return None
    toks = []
    for part in DATA_IMG.split(t):
        m = re.match(r'<img[^>]*src="data:image/[a-z]+;base64,([^"]+)"', part)
        if m:
            try:
                im = Image.open(io.BytesIO(base64.b64decode(m.group(1)))).convert("RGB")
            except Exception:
                continue
            h = 26 if im.height <= 64 else min(im.height, 220)
            im = im.resize((max(1, int(im.width * h / im.height)), h))
            if im.width > width - 10:
                im = im.resize((width - 10, max(1, int(im.height * (width - 10) / im.width))))
            toks.append(("img", im))
            continue
        txt = re.sub(r"<br\s*/?>|</p>|</div>|</li>", "\n", part, flags=re.I)
        txt = html.unescape(re.sub(r"<[^>]+>", " ", txt))
        for i, seg in enumerate(txt.split("\n")):
            if i:
                toks.append(("br", None))
            toks += [("word", w) for w in seg.split()]
    lines, x = [[]], 0
    for kind, v in toks:
        if kind == "br":
            if lines[-1]:
                lines.append([]); x = 0
            continue
        wpx = font.getlength(v + " ") if kind == "word" else v.width + 6
        if x + wpx > width - 8 and lines[-1]:
            lines.append([]); x = 0
        lines[-1].append((kind, v)); x += wpx
    lines = [ln for ln in lines if ln][:max_lines]
    if not lines:
        return None
    hs = [max([28] + [v.height + 4 for k, v in ln if k == "img"]) for ln in lines]
    im = Image.new("RGB", (width, sum(hs) + 6), (248, 248, 252))
    dr = ImageDraw.Draw(im)
    y = 3
    for ln, h in zip(lines, hs):
        x = 4
        for k, v in ln:
            if k == "word":
                dr.text((x, y + (h - 24) // 2), v, fill=(20, 20, 20), font=font); x += font.getlength(v + " ")
            else:
                im.paste(v, (int(x), y + (h - v.height) // 2)); x += v.width + 6
        y += h
    return im


blocks, last_parent = [], None
for it in items:
    if it["dup_of"] is not None:
        continue
    parts = []
    if it["parent"] and it["parent"] != last_parent:
        parts += [text_img(it["ptext"])] + [load(n) for n in it["pimgs"]]
    last_parent = it["parent"]
    parts += [text_img(it["text"])] + [load(n) for n in it["imgs"]]
    if it["type"] != "SA":
        if any(o["img"] for o in it["opts"]):
            for i, o in enumerate(it["opts"]):
                oi = load(o["img"], maxw=W - 80) if o["img"] else None
                if oi is not None:
                    tag = text_img("ABCDEFGHIJKLMNOPQRST"[i] + ")", width=60, max_lines=1)
                    row = Image.new("RGB", (W - 20, max(oi.height, tag.height)), "white")
                    row.paste(tag, (0, 0)); row.paste(oi, (64, 0)); parts.append(row)
        else:
            parts.append(text_img("  ".join("ABCDEFGHIJKLMNOPQRST"[i] + ") " + (o["t"] or "")[:4000] for i, o in enumerate(it["opts"]))))
    parts = [x for x in parts if x]
    label = f'#{it["k"]}  {it["date"]}  {it["type"]} {it["marks"]:g}m  ans={it["ans"]}'
    h = 30 + sum(x.height + 4 for x in parts) + 8
    blk = Image.new("RGB", (W, max(h, 40)), "white")
    dr = ImageDraw.Draw(blk)
    dr.rectangle([0, 0, W, 28], fill=(225, 220, 245))
    dr.text((8, 3), label, fill=(30, 20, 80), font=font)
    y = 30
    for x in parts:
        if y + x.height > blk.height:
            break
        blk.paste(x, (10, y)); y += x.height + 4
    blocks.append((it, blk))

sheet, y, n, first = None, 0, 0, None
def flush():
    global sheet, n
    if sheet is not None:
        sheet.crop((0, 0, W, y)).save(os.path.join(QP, "sheets", f"s{n:03d}_{first}.png")); n += 1
for it, blk in blocks:
    if sheet is None or y + blk.height > MAXH:
        flush(); sheet, y, first = Image.new("RGB", (W, max(MAXH, blk.height)), "white"), 0, it["k"]
    sheet.paste(blk, (0, y)); y += blk.height + 6
flush()
print(len(items), "items,", n, "sheets")
