"""Turn the hand tags of past quiz questions into the pattern statistics the site shows.
Usage: python tools/analysis/qp_stats.py [1|2]          (quiz number, default 1)
Inputs: raw/qp{,2}/items.json (from qp_sheets.py) and raw/qp{,2}/tags.tsv (k <TAB> code <TAB> note, one line per
distinct question; code DUP marks a near-duplicate the image check missed, FB a fill-in-the-blank set).
Output: src/data/patterns-data.js (PAT, Quiz 1) or src/data/patterns2-data.js (PAT2, Quiz 2):
  { sittings, papers, distinct, fb, patterns: [{c, w, name, desc, trap, drill, m: {date: marks}, n}], weeks: {date: {week: marks}} }
Only counts and my own pattern descriptions are published; no question text."""
import collections, json, os, sys

QUIZ = sys.argv[1] if len(sys.argv) > 1 else "1"
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
QP = os.path.join(ROOT, "raw", "qp" if QUIZ == "1" else "qp" + QUIZ)
items = json.load(open(os.path.join(QP, "items.json"), encoding="utf-8"))
tags, notes = {}, {}
for line in open(os.path.join(QP, "tags.tsv"), encoding="utf-8"):
    k, c, note = line.rstrip("\n").split("\t")
    tags[int(k)], notes[int(k)] = c, note
# fill-in-the-blank sets: count them under the topic they test (key = first item of the set)
FB_TOPIC = {"1": {572: "J1", 681: "M1", 710: "P2"}, "2": {575: "U1", 592: "L1"}, "3": {}}[QUIZ]   # end term: fill-in blanks tagged with their topic directly

CAT = {
    "J1": (1, "Probability from a joint table", "Read event, marginal or conditional probabilities off a joint PMF table; often fill missing cells from given marginals first.", "Divide by the probability of the condition, not of the event.", "jointcond"),
    "J2": (1, "Joint PMF given by a formula", "f(x,y) = (ax + by)/k on a small grid: find k, pick the matching table, then a marginal or conditional.", "Build the full table before answering; k cancels in conditionals.", "formulak"),
    "J3": (1, "Joint PMF of a counting experiment", "Coins, dice, cards, balls, two-digit numbers or a two-stage choice: write down the joint PMF or one value of it.", "Count the 'everything else' items; without replacement means hypergeometric.", "counting"),
    "J4": (1, "Conditional distribution", "Conditional PMF or probability given X = x or given an event, from a table or a formula.", "The conditional range can be smaller than the full range.", "jointcond"),
    "J5": (1, "Chain rule with three variables", "Given a joint value, a marginal and a conditional, find the missing conditional.", "Only split f_YZ into f_Y f_Z if Y and Z are independent.", "chain"),
    "J6": (1, "Random number of trials (two-stage)", "A Poisson or random count N, then binomial successes: conditional binomial, Poisson splitting, P(X = Y).", "The split count is Poisson(λp); f_NX(n, k) = 0 when k > n.", "poisson"),
    "I1": (2, "Independence check", "Decide independence from a table, or find the unknown that makes X and Y independent.", "One failing cell proves dependence; one matching cell proves nothing.", "indep"),
    "F1": (2, "Function of one variable", "Range and PMF of g(X).", "Add the probabilities of every x that maps to the same value.", "funcsum"),
    "F2": (2, "Function of two variables", "PMF or range of X + Y, X − Y, |X − Y|, XY, X²Y and similar, from a table or independent PMFs.", "List every pair; check the PMF adds to 1.", "funcsum"),
    "F3": (2, "Sum of independent named variables", "Poisson + Poisson, binomial + binomial, geometric + geometric.", "Geometric + geometric is not geometric: P(S = n) = (n − 1)p²(1 − p)^(n−2).", "funcsum"),
    "F4": (2, "Conditioning on a sum", "X given X + Y = n for independent Poissons (binomial) or Bernoullis.", "Use λ₁/(λ₁ + λ₂) for the share of X, not of Y.", "bernsum"),
    "M1": (2, "Max, min and i.i.d. samples", "CDF/PMF of the max or min of dice, uniforms, binomials or geometrics; 'exactly one sample equals…'.", "P(max = k) = F(k)ⁿ − F(k − 1)ⁿ; min uses tails.", "maxmin"),
    "E1": (3, "Expectation from a PMF", "E[X], E[g(X)], E[XY] from a PMF, table, bar chart or a game; unknown probability from a given mean.", "E[g(X)] = Σ g(x)p(x); do not plug E[X] into g.", "expvar"),
    "E2": (3, "Linearity and indicators", "Expected prize from coupons, expected count of girls/ones/matches, E[aX + bY].", "Linearity works with dependence and without replacement.", "linearity"),
    "V1": (3, "Variance", "Var of binomial/uniform/die, Var(aX + b), Var(XY) for independent variables, E[(X + Y)²], n and p from mean and variance.", "Var(aX + b) = a²Var(X); for independent X, Y, Var(XY) = E[X²]E[Y²] − (E[X]E[Y])².", "varcomb"),
    "C1": (3, "Covariance or correlation from a table", "Cov(X, Y) or ρ from a joint table, or the unknown cell that makes Cov = 0.", "Cov = 0 does not mean independent.", "jointcov"),
    "C2": (3, "Covariance algebra and properties", "Cov(aX + bY, cY + dZ) from given covariances; true/false property statements.", "Expand term by term; watch the signs.", "covalg"),
    "B1": (3, "Markov's inequality", "Upper bound P(X ≥ c) ≤ μ/c; sometimes the reverse (find μ from the bound).", "For integer X, P(X > 74) = P(X ≥ 75).", "bounds"),
    "B2": (3, "Chebyshev's inequality", "Lower bound on P(a < X < b) symmetric about μ, the 2σ rule, or the n needed for a sample proportion.", "Use σ² / c² with c the distance from the mean.", "bounds"),
    "D1": (4, "Discrete CDF", "Read PMF values from a CDF, or fill unknowns in a PMF/CDF pair.", "P(X = a) is the jump of F at a.", "discretecdf"),
    "P1": (4, "Normalising a PDF", "Find k, c or an end point a so that a PDF integrates to 1 (polynomial, piecewise, exponential, triangle from a graph).", "Set the area to 1, not the height.", "pdfk"),
    "P2": (4, "Probability from a PDF or CDF", "Interval or conditional probability from a PDF/CDF; pick the PDF that matches a CDF.", "P(A | B) with A inside B is P(A)/P(B).", "pdfprob"),
    "P3": (4, "Uniform, exponential, normal", "Exponential tails, memorylessness and percentiles; uniform conditionals; normal probabilities through F_Z.", "Mean 50 means λ = 1/50.", "named"),
    "P5": (4, "Mean or variance of a continuous variable", "E[X] or Var(X) by integrating x f(x) (rare in Quiz 1).", "Var = E[X²] − (E[X])².", "pdfk"),
    "W0": (0, "Week 0 distributions", "Geometric range, PMF or tail; a PMF with an unknown constant.", "Geometric starts at 1: P(X > k) = (1 − p)^k.", "maxmin"),
}
# Weeks 5-8 patterns (Quiz 2). Quiz 2 also tests Weeks 1-4, using the codes above.
CAT2 = {
    "T1": (5, "PDF or CDF of g(X)", "Density or CDF of aX + b, X², √X, 1/X, −log X or a capped X, for a uniform, exponential or polynomial X; pick the matching formula.", "Find the range of Y first; for a decreasing g, P(Y ≤ y) = P(X ≥ g⁻¹(y)).", "transform"),
    "X1": (5, "Mean and variance of a continuous variable", "E[X], Var(X) or E[g(X)] by integrating against the PDF (polynomial, piecewise, uniform), often right after finding k.", "Var = E[X²] − (E[X])²; E[g(X)] = ∫ g(x) f(x) dx, not g(E[X]).", "contexp"),
    "H1": (5, "Mixed discrete and continuous (Bayes with densities)", "X picks a group (Bernoulli or uniform on {1, 2}); Y given X is normal, exponential or uniform. Find the density of Y, or P(X = x | Y = y).", "The marginal is Σ p(x) f(y | x); in Bayes the √(2π) factors cancel but different σ's do not.", "mixbayes"),
    "K1": (6, "Joint density: constant and region probability", "Find k so a joint PDF integrates to 1 (cxy, x + cy², c(x + y), e^−(ax+by)), then P(X < Y), P(X + Y < 1) or a rectangle probability.", "Draw the region; on a triangle the inner limits depend on the outer variable.", "jointk"),
    "K2": (6, "Marginal density", "f_X(x) = ∫ f(x, y) dy from a joint PDF on a square or triangle; read exponential parameters off a factorised PDF.", "Integrate over y only where f(x, y) > 0; the answer is a function of x with its own range.", "jointk"),
    "K3": (6, "Independence of continuous variables", "Decide independence from a joint PDF or a uniform region; a PDF that factorises on a rectangle means independent.", "A triangle or disc region is never independent, even if the formula factorises.", "jointk"),
    "K4": (6, "Conditional density", "f_{X|Y}(x | y) = f(x, y)/f_Y(y), then P(X < a | Y = y), from a polynomial joint PDF.", "Fix y first, then the conditional range in x may shrink (e.g. 0 < x < 1 − y).", "condpdf"),
    "U1": (6, "Uniform on a region", "(X, Y) uniform on a rectangle, triangle, staircase or quarter disc: joint density 1/area, marginals, conditionals and region probabilities by areas.", "P(A) = area(A ∩ D)/area(D); the marginal of a triangle or disc is not uniform.", "uniregion"),
    "S1": (7, "Sums and sample means of i.i.d. samples", "E and Var of X̄, of a sum, of a linear combination such as 3X₁ − 2X₂ + X₃, of X̄₁ − X̄₂; how Var(X̄) = σ²/n changes with n.", "Var adds with squared coefficients and never subtracts: Var(X₁ − X₂) = 2σ².", "samplemean"),
    "S2": (7, "Empirical distribution of a sample", "Empirical PMF, sample mean and distribution mean from a small data set.", "The sample mean uses the data; the distribution mean uses the model.", "samplemean"),
    "S3": (7, "Distribution of a sum", "Name the distribution of a count or sum (Binomial(n, p) for successes, a normal for a linear combination of independent normals) and use it.", "Count what the question counts: 'without error' means p = 0.9, not 0.1.", "normsum"),
    "S4": (7, "Chebyshev and the weak law for the sample mean", "Bound P(|X̄ − μ| ≥ c) ≤ σ²/(nc²), a lower bound for P(|X̄ − μ| < c), or the smallest n for a target probability.", "Use Var(X̄) = σ²/n, not σ²; round n up.", "chebyn"),
    "G1": (8, "Moment generating functions", "MGF of a PMF, PMF from an MGF, moments from M(λ), MGF of a sum (product of MGFs) or of X̄ (M(λ/n)ⁿ); recognise a normal MGF.", "M_{X+Y} = M_X M_Y only for independent variables; for aX + b it is e^{bλ} M_X(aλ).", "mgf"),
    "L1": (8, "Central limit theorem", "Approximate a sum, mean, count or proportion by a normal; P(sum > a), P(a < X̄ < b), or solve for a or n from a given probability.", "Sum: mean nμ, variance nσ²; mean: μ and σ²/n. Standardise before using F_Z.", "clt"),
}
# Weeks 9-12 patterns (end term; Week 8's normal-sample facts too). The end term tests Weeks 1-12 with all codes.
CAT3 = {
    "G2": (8, "Samples from a normal: chi-square, t and F", "Which statistic has a chi-square, t or F distribution for normal samples: (n − 1)S²/σ², (X̄ − μ)/(S/√n), ratios of sample variances.", "With σ known it is Z; with S in place of σ it is t with n − 1 degrees of freedom.", "testsize"),
    "N1": (9, "Bias, variance and risk of an estimator", "Is an estimator unbiased; bias, variance and risk (MSE = bias² + variance) of combinations such as aX̄ + b, (X₁ + X₂)/2 or k·X̄ for a uniform; make an estimator unbiased.", "Risk = Var + Bias²; Var(Σ aᵢXᵢ) = σ² Σ aᵢ², so dropping samples raises the variance.", "estbias"),
    "N2": (9, "Method of moments", "Set the sample mean (and if needed the second moment) equal to the distribution's and solve: exponential, uniform end points, a PMF or density with a parameter.", "Match E[X] to the sample mean of the data given, not to its median or the largest value.", "mom"),
    "N3": (9, "Maximum likelihood", "Write the likelihood, take logs, differentiate: Bernoulli, binomial, Poisson, exponential, normal mean, a PMF table with θ; for Uniform[0, θ] the answer is the sample maximum.", "For Uniform[0, θ] the derivative never vanishes: the likelihood 1/θⁿ is largest at θ = max Xᵢ.", "mle"),
    "Y1": (10, "Bayesian estimation (conjugate priors)", "Beta prior with Bernoulli, binomial or geometric data; gamma prior with Poisson or exponential data: posterior parameters, posterior mean, prior parameters from a prior mean.", "Beta(α, β) + k successes in n trials → Beta(α + k, β + n − k); Gamma(α, β) + Poisson total S over n → Gamma(α + S, β + n).", "bayespost"),
    "Z1": (11, "Hypotheses, size and power", "State H₀ and H_A; significance level (size) and power of a test with a given cutoff, for a normal mean or a binomial count; type I and II error statements; pick the right test.", "Size = P(reject | H₀); power = P(reject | H_A); the alternative's direction follows the suspicion, not the data.", "testsize"),
    "Z2": (11, "z-test: p-value, critical value, decision", "Normal mean with known σ: test statistic, p-value, critical value at α, reject or accept at two levels, sample size from a rule.", "Use σ/√n, and match the tail to H_A: one-sided p-value = 1 − F_Z(z) for '>'.", "ztest"),
    "Z3": (12, "t-test", "Normal mean with σ unknown: statistic (X̄ − μ₀)/(S/√n) with n − 1 degrees of freedom; critical value or size in terms of c.", "Degrees of freedom n − 1, and use S, the sample SD.", "ztest"),
    "Z4": (12, "Chi-square test for a variance", "Test σ against σ₀ with (n − 1)S²/σ₀² ~ χ²(n − 1): which tail, the size in terms of c, the decision.", "The statistic uses S² and n − 1 degrees of freedom; 'more variable' is the right tail.", "testsize"),
    "Z5": (12, "Two-sample tests", "Compare two means with known variances (two-sample z: X̄ − Ȳ ~ N(μ₁ − μ₂, σ₁²/n₁ + σ₂²/n₂)), critical values and p-values; the F-test for two variances.", "Variances of the two means add; they never subtract.", "ztest"),
}
if QUIZ == "2":
    CAT = {**CAT, **CAT2}
if QUIZ == "3":
    CAT = {**CAT, **CAT2, **CAT3}

dates = sorted({it["date"] for it in items})
marks = collections.defaultdict(lambda: collections.defaultdict(float))
weeks = collections.defaultdict(lambda: collections.defaultdict(float))
fb_dates = set()
if QUIZ == "1":
    # Quiz 1 (published Oct 2026): each distinct question counts once, in the first sitting it appeared in.
    cur_fb = None
    for it in items:
        if it["dup_of"] is not None:
            continue
        c = tags[it["k"]]
        if c == "FB":
            fb_dates.add(it["date"])
            if it["k"] in FB_TOPIC:
                cur_fb = FB_TOPIC[it["k"]]
            c = cur_fb
        marks[c][it["date"]] += it["marks"]
        weeks[it["date"]][CAT[c][0]] += it["marks"]
else:
    # Each sitting is counted from its own paper sets: a question repeated in a later sitting (same hash or same
    # content) counts there too, under the tag of its first appearance. Fill-in blanks take the topic of their
    # sitting's fill-in set. The site scales every sitting to 40 marks.
    raw = json.load(open(os.path.join(QP, f"stats2-quizpractice-q{QUIZ}.json"), encoding="utf-8"))
    order = sorted(raw["papers"], key=lambda p: (p["date"], p["name"] or ""))
    hash_k, seen = {}, set()
    for p in order:  # same enumeration as qp_sheets.py, so k matches items.json
        for q in sorted(p["questions"], key=lambda q: q["question_number"] or 0):
            if float(q["total_mark"] or 0) <= 0 or q["hash"] in seen:
                continue
            seen.add(q["hash"]); hash_k[q["hash"]] = len(hash_k)
            assert items[hash_k[q["hash"]]]["id"] == q["id"], "items.json is out of date: rerun qp_sheets.py"
    dup_to = {k: int(notes[k].split("#")[1].split()[0]) for k, c in tags.items() if c == "DUP"}
    fb_topic = {items[k]["date"]: t for k, t in FB_TOPIC.items()}
    per = collections.defaultdict(dict)
    for p in order:
        for q in p["questions"]:
            mk = float(q["total_mark"] or 0)
            if mk <= 0:
                continue
            k = hash_k[q["hash"]]
            r = items[k]["dup_of"] if items[k]["dup_of"] is not None else k
            r = dup_to.get(r, r)
            per[p["date"]][r] = max(per[p["date"]].get(r, 0), mk)
    for d, reps in per.items():
        for r, mk in reps.items():
            c = tags[r]
            if c == "FB":
                fb_dates.add(d)
                c = fb_topic[d]
            marks[c][d] += mk
            weeks[d][CAT[c][0]] += mk

pats = []
for c, (w, name, desc, trap, drill) in CAT.items():
    m = {d: marks[c][d] for d in dates if marks[c].get(d)}
    if QUIZ in ("2", "3") and not m:
        continue
    pats.append({"c": c, "w": w, "name": name, "desc": desc, "trap": trap, "drill": drill, "m": m, "n": len(m)})
pats.sort(key=lambda p: (-p["n"], -sum(p["m"].values())))
papers = len(json.load(open(os.path.join(QP, f"stats2-quizpractice-q{QUIZ}.json"), encoding="utf-8"))["papers"])
out = {"sittings": dates, "papers": papers,
       "distinct": sum(1 for it in items if it["dup_of"] is None and tags[it["k"]] != "DUP"), "fb": sorted(fb_dates),
       "patterns": pats, "weeks": {d: dict(weeks[d]) for d in dates}}
span = f"{len(dates)} sittings, {dates[0][:7]} to {dates[-1][:7]}"
name, var, fname = (("Quiz 1", "PAT", "patterns-data.js") if QUIZ == "1" else ("End term" if QUIZ == "3" else f"Quiz {QUIZ}", f"PAT{QUIZ}", f"patterns{QUIZ}-data.js"))
js = (f"/* ---------- Past {name} pattern statistics ---------- */\n"
      f"// Generated by tools/analysis/qp_stats.py {QUIZ} from hand-tagged past papers ({span}). Counts only.\n"
      f"const {var} = " + json.dumps(out, ensure_ascii=False, separators=(",", ":")) + ";\n")
open(os.path.join(ROOT, "src", "data", fname), "w", encoding="utf-8").write(js)
for p in pats:
    print(f'{p["c"]:3} w{p["w"]} {p["n"]:2}/{len(dates)}  {sum(p["m"].values()):5.1f}  {p["name"]}')
print("marks per sitting by week:")
for d in dates:
    print(" ", d, {w: round(v, 1) for w, v in sorted(weeks[d].items())}, "total", round(sum(weeks[d].values()), 1))
