/* ---------- Week 7 drills: statistics from i.i.d. samples, sums of independent variables ---------- */
// Common distributions with their mean and variance, for sample-mean questions.
function sampleDist(r) {
  return pk(r, [
    () => { const b = pk(r, [1, 2, 6, 12]); return { txt: "\\text{Uniform}[0," + b + "]", mu: b / 2, s2: b * b / 12, why: "\\tfrac{(" + b + "-0)^2}{12}" }; },
    () => { const l = pk(r, [0.5, 2, 4]); return { txt: "\\text{Exp}(" + l + ")", mu: 1 / l, s2: 1 / (l * l), why: "\\tfrac1{" + l + "^2}" }; },
    () => { const l = pk(r, [2, 3, 4, 9]); return { txt: "\\text{Poisson}(" + l + ")", mu: l, s2: l, why: "\\lambda=" + l }; },
    () => { const p = pk(r, [0.2, 0.5, 0.6]); return { txt: "\\text{Bernoulli}(" + p + ")", mu: p, s2: p * (1 - p), why: p + "(1-" + p + ")" }; }
  ])();
}
DRILLS.push(
  { id: "samplemean", w: 7, name: "Sums and sample means", desc: "E and Var of X̄, of sums and linear combinations; σ from Var(X̄₁ − X̄₂); sample data",
    gen(r) {
      const type = ri(r, 0, 5);
      if (type === 0) {
        const D = sampleDist(r), n = pk(r, [4, 8, 10, 16, 25, 50, 100]), v = D.s2 / n;
        return { w: 7, q: "$" + seq(n) + "\\sim$ i.i.d. $" + D.txt + "$ and $\\overline X$ is their sample mean. Find $\\mathrm{Var}(\\overline X)$. " + dpText(4), v, dp: 4,
          steps: ["$\\mathrm{Var}(X)=" + D.why + "=" + nf(D.s2, 5) + "$.", "$\\mathrm{Var}(\\overline X)=\\dfrac{\\sigma^2}{n}=\\dfrac{" + nf(D.s2, 5) + "}{" + n + "}=" + nf(v, 6) + "$."] };
      }
      if (type === 1) {
        const k = ri(r, 3, 4), cs = []; while (cs.length < k) { const c = ri(r, -3, 4); if (c) cs.push(c); }
        const d = pk(r, [0, 2, 5, -4]), mu = pk(r, [2, 5, 10]), s2 = pk(r, [1, 2, 4, 9]);
        const Y = cs.map((c, i) => (i && c > 0 ? "+" : "") + cf(c) + "X_" + (i + 1)).join("") + plus(d), sc = cs.reduce((a, c) => a + c, 0), sq = cs.reduce((a, c) => a + c * c, 0);
        const q0 = "$" + seq(k) + "$ are i.i.d. with mean $" + mu + "$ and variance $" + s2 + "$. Let $Y=" + Y + "$. ";
        if (r() < 0.5) return { w: 7, q: q0 + "Find $\\mathrm{Var}(Y)$.", v: s2 * sq, dp: 0, steps: ["Independent terms: variances add with squared coefficients, and the constant drops out.", "$\\mathrm{Var}(Y)=(" + cs.map(c => c + "^2").join("+") + ")\\cdot" + s2 + "=" + sq + "\\cdot" + s2 + "=" + s2 * sq + "$."] };
        return { w: 7, q: q0 + "Find $E[Y]$.", v: mu * sc + d, dp: 0, steps: ["Linearity: $E[Y]=(" + cs.join("+").replace(/\+-/g, "-") + ")\\cdot" + mu + plus(d) + "$.", "$=" + sc + "\\cdot" + mu + plus(d) + "=" + (mu * sc + d) + "$."] };
      }
      if (type === 2) {
        const s = pk(r, [5, 10, 15, 20, 30, 60]), n = pk(r, [25, 50, 100]), V = 2 * s * s / n;
        return { w: 7, q: "Two independent random samples, each of size " + n + ", are drawn from the same population with variance $\\sigma^2$. Their sample means satisfy $\\mathrm{Var}(\\overline X_1-\\overline X_2)=" + nf(V) + "$. Find $\\sigma$.", v: s, dp: 0,
          steps: ["$\\mathrm{Var}(\\overline X_1-\\overline X_2)=\\mathrm{Var}(\\overline X_1)+\\mathrm{Var}(\\overline X_2)=\\dfrac{\\sigma^2}{" + n + "}+\\dfrac{\\sigma^2}{" + n + "}$ (variances add even for a difference).", "$\\dfrac{2\\sigma^2}{" + n + "}=" + nf(V) + "\\Rightarrow\\sigma^2=" + s * s + "\\Rightarrow\\sigma=" + s + "$."] };
      }
      if (type === 3) {
        const mu = pk(r, [2, 3, 5, 10]), s2 = pk(r, [1, 4, 9, 25]), n = pk(r, [5, 8, 10]);
        return { w: 7, q: "$" + seq(n) + "$ are i.i.d. with mean $" + mu + "$ and variance $" + s2 + "$. Find $E\\!\\left[\\dfrac{X_1^2+\\cdots+X_{" + n + "}^2}{" + n + "}\\right]$.", v: s2 + mu * mu, dp: 0,
          steps: ["Each term has $E[X_i^2]=\\mathrm{Var}(X_i)+(E[X_i])^2=" + s2 + "+" + mu + "^2=" + (s2 + mu * mu) + "$.", "The average of " + n + " equal expectations is the same value: $" + (s2 + mu * mu) + "$."] };
      }
      if (type === 4) {
        const n = pk(r, [5, 6, 8]), xs = []; for (let i = 0; i < n; i++) xs.push(ri(r, 0, 9));
        if (new Set(xs).size === 1) xs[0] = (xs[0] + 3) % 10;
        const m = xs.reduce((a, x) => a + x, 0) / n, ss = xs.reduce((a, x) => a + (x - m) * (x - m), 0), S2 = ss / (n - 1);
        if (r() < 0.4) return { w: 7, q: "A sample of size " + n + " gave the values " + xs.join(", ") + ". Find the sample mean. " + dpText(2), v: m, dp: 2, steps: ["$\\overline x=\\dfrac{" + xs.join("+") + "}{" + n + "}=\\dfrac{" + xs.reduce((a, x) => a + x, 0) + "}{" + n + "}=" + nf(m, 4) + "$."] };
        return { w: 7, q: "A sample of size " + n + " gave the values " + xs.join(", ") + ". Find the sample variance $S^2=\\frac{1}{n-1}\\sum_i (x_i-\\overline x)^2$. " + dpText(2), v: S2, dp: 2,
          steps: ["$\\overline x=" + nf(m, 4) + "$.", "$\\sum(x_i-\\overline x)^2=" + nf(ss, 4) + "$.", "Divide by $n-1=" + (n - 1) + "$: $S^2=" + nf(S2, 4) + "$."] };
      }
      const n = pk(r, [10, 16, 20]), k = n / 2, c = pk(r, [2, 3]), D = sampleDist(r), E = D.mu * (k + c * (n - k)), V = D.s2 * (k + c * c * (n - k));
      const q0 = "$X_1,\\dots,X_{" + n + "}\\sim$ i.i.d. $" + D.txt + "$. Let $Y=\\sum_{i=1}^{" + k + "}X_i+" + c + "\\sum_{i=" + (k + 1) + "}^{" + n + "}X_i$. ";
      if (r() < 0.5) return { w: 7, q: q0 + "Find $E[Y]$. " + dpText(2), v: E, dp: 2, steps: ["$E[X]=" + nf(D.mu, 4) + "$.", "$E[Y]=" + k + "\\cdot" + nf(D.mu, 4) + "+" + c + "\\cdot" + (n - k) + "\\cdot" + nf(D.mu, 4) + "=" + nf(E, 4) + "$."] };
      return { w: 7, q: q0 + "Find $\\mathrm{Var}(Y)$. " + dpText(2), v: V, dp: 2, steps: ["$\\mathrm{Var}(X)=" + nf(D.s2, 5) + "$.", "$\\mathrm{Var}(Y)=" + k + "\\cdot\\mathrm{Var}(X)+" + c + "^2\\cdot" + (n - k) + "\\cdot\\mathrm{Var}(X)=" + (k + c * c * (n - k)) + "\\cdot" + nf(D.s2, 5) + "=" + nf(V, 4) + "$."] };
    } },

  { id: "chebyn", w: 7, name: "Chebyshev for the sample mean", desc: "Bounds on P(|X̄ − μ| ≥ c) and the smallest n (weak law of large numbers)",
    gen(r) {
      const src = pk(r, [0, 1, 2]);
      let s2, mu, txt;
      if (src === 0) { mu = pk(r, [10, 40, 50, 150]); s2 = pk(r, [1, 4, 9, 16, 25, 100]); txt = "with mean $" + mu + "$ and variance $" + s2 + "$"; }
      else if (src === 1) { mu = pk(r, [4, 9, 16]); s2 = mu; txt = "Poisson(" + mu + ")"; }
      else { const m = pk(r, [2, 3, 5]); mu = m; s2 = m * m; txt = "exponential with mean " + m; }
      const c = pk(r, [0.2, 0.25, 0.4, 0.5, 1, 2].filter(x => x <= Math.sqrt(s2))), type = ri(r, 0, 2);
      const why = src === 1 ? "Poisson: variance $=\\lambda=" + s2 + "$." : src === 2 ? "Exponential: variance $=\\text{mean}^2=" + s2 + "$." : "Variance $" + s2 + "$.";
      if (type === 2) {
        const dl = pk(r, [0.05, 0.1, 0.2]), x = s2 / (dl * c * c), n = Math.ceil(x - 1e-9);
        return { w: 7, q: "$X_1,X_2,\\dots,X_n$ are i.i.d. " + txt + ". Using Chebyshev's inequality, find the smallest $n$ such that $P(|\\overline X-" + mu + "|\\lt" + c + ")\\ge" + nf(1 - dl) + "$.", v: n, dp: 0,
          steps: [why, "Chebyshev on $\\overline X$: $P(|\\overline X-\\mu|\\ge c)\\le\\dfrac{\\sigma^2}{nc^2}$, so we need $\\dfrac{" + s2 + "}{n\\cdot" + nf(c * c) + "}\\le" + dl + "$.", "$n\\ge\\dfrac{" + s2 + "}{" + dl + "\\cdot" + nf(c * c) + "}=" + nf(x, 3) + "$, so $n=" + n + "$ (round up)."] };
      }
      let n = pk(r, [25, 50, 64, 100, 200, 400]); while (s2 / (n * c * c) > 0.9) n *= 2;
      const b = s2 / (n * c * c);
      if (type === 0) return { w: 7, q: "$X_1,\\dots,X_{" + n + "}$ are i.i.d. " + txt + ". Using Chebyshev's inequality, find an upper bound for $P(|\\overline X-" + mu + "|\\ge" + c + ")$. " + dpText(3), v: b, dp: 3,
        steps: [why, "$\\mathrm{Var}(\\overline X)=\\dfrac{" + s2 + "}{" + n + "}=" + nf(s2 / n, 5) + "$.", "$P(|\\overline X-\\mu|\\ge" + c + ")\\le\\dfrac{" + nf(s2 / n, 5) + "}{" + nf(c * c) + "}=" + nf(b, 4) + "$."] };
      return { w: 7, q: "$X_1,\\dots,X_{" + n + "}$ are i.i.d. " + txt + ". Using Chebyshev's inequality, find a lower bound for $P(" + nf(mu - c) + "\\lt\\overline X\\lt" + nf(mu + c) + ")$. " + dpText(3), v: 1 - b, dp: 3,
        steps: [why, "The interval is $|\\overline X-" + mu + "|\\lt" + c + "$, and $\\mathrm{Var}(\\overline X)=\\dfrac{" + s2 + "}{" + n + "}$.", "$P\\ge1-\\dfrac{" + s2 + "}{" + n + "\\cdot" + nf(c * c) + "}=1-" + nf(b, 4) + "=" + nf(1 - b, 4) + "$."] };
    } },

  { id: "normsum", w: 7, name: "Distribution of a sum", desc: "Linear combinations of normals, P(X > Y), binomial counts, Poisson sums",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const cs = pk(r, [[2, 1, 2], [1, 1, 1, 1], [3, 4], [1, 2, 2], [2, 3, 6], [1, 2, 2, 4], [4, 4, 2]]), sq = cs.reduce((a, c) => a + c * c, 0), rt = Math.round(Math.sqrt(sq));
        const mu = pk(r, [1, 2, 5, 10]), sg = pk(r, [1, 2, 3]), M = mu * cs.reduce((a, c) => a + c, 0), SD = sg * rt, z = pk(r, [-1.5, -1, -0.5, 0.5, 1, 1.5, 2]), y0 = M + z * SD;
        const Y = cs.map((c, i) => (i ? "+" : "") + cf(c) + "X_" + (i + 1)).join(""), v = z > 0 ? FZ[String(z)] : 1 - FZ[String(-z)];
        return { w: 7, q: "$" + seq(cs.length) + "\\sim$ i.i.d. Normal$(" + mu + "," + sg * sg + ")$. Find $P(" + Y + "\\le" + nf(y0) + ")$. " + fzGiven(Math.abs(z)) + " " + dpText(4), v, dp: 4,
          steps: ["A linear combination of independent normals is normal: mean $" + mu + "\\cdot" + cs.reduce((a, c) => a + c, 0) + "=" + M + "$, variance $" + sg * sg + "\\cdot(" + cs.map(c => c + "^2").join("+") + ")=" + sg * sg * sq + "$, so SD $=" + SD + "$.", "$z=\\dfrac{" + nf(y0) + "-" + M + "}{" + SD + "}=" + z + "$.", z > 0 ? "$P=F_Z(" + z + ")=" + nf(v, 4) + "$." : "$P=F_Z(" + z + ")=1-F_Z(" + (-z) + ")=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const [s1, s2, sd] = pk(r, [[3, 4, 5], [6, 8, 10], [5, 12, 13]]), z = pk(r, [-1, -0.5, 0.5, 1, 1.5, 2]), m2 = pk(r, [20, 50, 100]), m1 = m2 + z * sd, v = z > 0 ? FZ[String(z)] : 1 - FZ[String(-z)];
        return { w: 7, q: "$X\\sim$ Normal$(" + nf(m1) + "," + s1 * s1 + ")$ and $Y\\sim$ Normal$(" + m2 + "," + s2 * s2 + ")$ are independent. Find $P(X\\gt Y)$. " + fzGiven(Math.abs(z)) + " " + dpText(4), v, dp: 4,
          steps: ["$D=X-Y$ is normal with mean $" + nf(m1) + "-" + m2 + "=" + nf(m1 - m2) + "$ and variance $" + s1 * s1 + "+" + s2 * s2 + "=" + sd * sd + "$ (variances add), SD $" + sd + "$.", "$P(X\\gt Y)=P(D\\gt0)=1-F_Z\\!\\left(\\tfrac{0-(" + nf(m1 - m2) + ")}{" + sd + "}\\right)=F_Z(" + z + ")$.", "$=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const n = pk(r, [50, 100, 200, 400, 500]), q = pk(r, [0.05, 0.1, 0.2]), p = +(1 - q).toFixed(2);
        if (r() < 0.5) return { w: 7, q: "Each of " + n + " items is defective with probability " + q + ", independently. Let $X$ be the number of items <b>without</b> a defect. Find $E[X]$.", v: n * p, dp: 0, steps: ["$X\\sim\\text{Binomial}(" + n + "," + p + ")$: count what the question counts (non-defective, so $p=" + p + "$).", "$E[X]=np=" + nf(n * p) + "$."] };
        const V = n * p * q;
        return { w: 7, q: "Each of " + n + " items is defective with probability " + q + ", independently. Let $X$ be the number of items <b>without</b> a defect. Find $\\mathrm{Var}(X)$. " + dpText(2), v: V, dp: 2, steps: ["$X\\sim\\text{Binomial}(" + n + "," + p + ")$.", "$\\mathrm{Var}(X)=np(1-p)=" + n + "\\cdot" + p + "\\cdot" + q + "=" + nf(V, 4) + "$ (the same as for the defective count)."] };
      }
      const l1 = pk(r, [0.5, 1, 1.5, 2]), l2 = pk(r, [0.5, 1, 2, 3]), L = l1 + l2, k = ri(r, 0, 4), v = pois(L, k);
      return { w: 7, q: "$X\\sim\\text{Poisson}(" + l1 + ")$ and $Y\\sim\\text{Poisson}(" + l2 + ")$ are independent. Find $P(X+Y=" + k + ")$. " + dpText(3), v, dp: 3,
        steps: ["The sum of independent Poissons is Poisson with the rates added: $X+Y\\sim\\text{Poisson}(" + nf(L) + ")$.", "$P(X+Y=" + k + ")=e^{-" + nf(L) + "}\\dfrac{" + nf(L) + "^{" + k + "}}{" + k + "!}=" + nf(v, 4) + "$."] };
    } }
);
