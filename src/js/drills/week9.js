/* ---------- Week 9 drills: estimators (bias, variance, risk), method of moments, maximum likelihood ---------- */
// Small data helpers for this week: a random sample as a list, and its mean.
function sampleOf(r, n, lo, hi) { const a = []; for (let i = 0; i < n; i++) a.push(ri(r, lo, hi)); return a; }
const meanOf = a => a.reduce((s, x) => s + x, 0) / a.length;
// Two PMF models with an unknown theta, used by the moment and likelihood drills.
// A: P(0) = 1 - t, P(1) = t/2, P(2) = t/2 (E[X] = 1.5t).  B: P(0) = t/3, P(1) = 1 - t, P(2) = 2t/3 (E[X] = 1 + t/3).
const PMF_MODELS = [
  { tbl: "\\begin{array}{c|ccc}x&0&1&2\\\\\\hline P(X=x)&1-\\theta&\\theta/2&\\theta/2\\end{array}", mean: "\\tfrac32\\theta", mom: m => m / 1.5, momStep: m => "\\theta=\\tfrac{2}{3}\\overline x=" + nf(m / 1.5, 4), mleExp: "(1-\\theta)^{n_0}\\theta^{n_1+n_2}", mle: (c) => (c[1] + c[2]) / (c[0] + c[1] + c[2]), mleStep: "\\hat\\theta=\\dfrac{n_1+n_2}{n}" },
  { tbl: "\\begin{array}{c|ccc}x&0&1&2\\\\\\hline P(X=x)&\\theta/3&1-\\theta&2\\theta/3\\end{array}", mean: "1+\\tfrac{\\theta}{3}", mom: m => 3 * (m - 1), momStep: m => "\\theta=3(\\overline x-1)=" + nf(3 * (m - 1), 4), mleExp: "\\theta^{n_0+n_2}(1-\\theta)^{n_1}", mle: (c) => (c[0] + c[2]) / (c[0] + c[1] + c[2]), mleStep: "\\hat\\theta=\\dfrac{n_0+n_2}{n}" }
];
function countsFor(r, model) {
  // counts n0, n1, n2 for a sample of 10 drawn so that the estimates land inside (0, 1)
  for (;;) { const n0 = ri(r, 1, 6), n1 = ri(r, 1, 7 - n0 + 2), n2 = 10 - n0 - n1; if (n2 < 1) continue;
    const c = [n0, n1, n2], m = (n1 + 2 * n2) / 10, t = model.mom(m), s = model.mle(c); if (t > 0.05 && t < 0.95 && s > 0.05 && s < 0.95) return c; }
}

DRILLS.push(
  { id: "estbias", w: 9, name: "Bias, variance and risk", desc: "Unbiased or not, variance of a combination, risk = variance + bias²",
    gen(r) {
      const type = ri(r, 0, 2);
      if (type === 0) {
        const ws = pk(r, [[1, 2, 1], [1, 1, 2], [2, 1, 1], [1, 3, 1], [3, 1, 1]]), d = ws[0] + ws[1] + ws[2], s2 = pk(r, [4, 6, 8, 9, 12]);
        const v = s2 * ws.reduce((a, x) => a + x * x, 0) / (d * d);
        const est = "\\dfrac{" + ws.map((a, i) => (a === 1 ? "" : a) + "X_" + (i + 1)).join("+") + "}{" + d + "}";
        return { w: 9, q: "$X_1,X_2,X_3$ are i.i.d. with mean $\\mu$ and variance " + s2 + ". The estimator $\\hat\\mu=" + est + "$ is unbiased for $\\mu$. Find its variance (its risk). " + dpText(3), v, dp: 3,
          steps: ["Weights $" + ws.map(a => fr(a, d)).join(",") + "$ add to 1, so $E[\\hat\\mu]=\\mu$: unbiased, and risk = variance.", "$\\mathrm{Var}(\\hat\\mu)=\\sigma^2\\sum a_i^2=" + s2 + "\\cdot\\dfrac{" + ws.map(a => a * a).join("+") + "}{" + d * d + "}=" + nf(v, 4) + "$, more than $\\mathrm{Var}(\\overline X)=" + nf(s2 / 3, 4) + "$."] };
      }
      if (type === 1) {
        const th = pk(r, [4, 6, 10, 12]), n = pk(r, [3, 5, 10, 12]), k = pk(r, [1, 1.5, 2, 3]);
        const bias = th * (k / 2 - 1), vr = k * k * th * th / (12 * n), v = bias * bias + vr;
        return { w: 9, q: "$" + seq(n) + "$ are i.i.d. Uniform$[0,\\theta]$ with $\\theta=" + th + "$, and $\\hat\\theta=" + k + "\\,\\overline X$. Find the risk $E[(\\hat\\theta-\\theta)^2]$. " + dpText(3), v, dp: 3,
          steps: ["$E[\\overline X]=\\theta/2$, so $E[\\hat\\theta]=" + k + "\\theta/2$ and the bias is $" + nf(k / 2 - 1) + "\\theta=" + nf(bias) + "$.", "$\\mathrm{Var}(\\hat\\theta)=" + k + "^2\\cdot\\dfrac{\\theta^2}{12n}=" + nf(vr, 4) + "$.", "Risk $=$ Var $+$ Bias$^2=" + nf(vr, 4) + "+" + nf(bias * bias, 4) + "=" + nf(v, 4) + "$."] };
      }
      const a = pk(r, [0.5, 2, 3]), b = pk(r, [-2, -1, 1, 2]), mu = pk(r, [2, 4, 5]), s2 = pk(r, [4, 9, 16]), n = pk(r, [4, 8, 16]);
      const bias = (a - 1) * mu + b, vr = a * a * s2 / n, v = bias * bias + vr;
      return { w: 9, q: "$" + seq(n) + "$ are i.i.d. with mean $\\mu=" + mu + "$ and variance $\\sigma^2=" + s2 + "$. The estimator is $\\hat\\mu=" + a + "\\,\\overline X" + plus(b) + "$. Find its risk $E[(\\hat\\mu-\\mu)^2]$. " + dpText(3), v, dp: 3,
        steps: ["Bias $=E[\\hat\\mu]-\\mu=(a-1)\\mu+b=" + nf(bias) + "$.", "$\\mathrm{Var}(\\hat\\mu)=a^2\\sigma^2/n=" + nf(vr, 4) + "$.", "Risk $=" + nf(vr, 4) + "+" + nf(bias, 4) + "^2=" + nf(v, 4) + "$."] };
    } },

  { id: "mom", w: 9, name: "Method of moments", desc: "Match the sample mean to E[X] and solve: exponential, uniform, Poisson, a PMF with θ",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const xs = sampleOf(r, 5, 2, 20), m = meanOf(xs), v = 1 / m;
        return { w: 9, q: "Waiting times (minutes) are i.i.d. Exp$(\\lambda)$. A sample gave " + xs.join(", ") + ". Find the method of moments estimate of $\\lambda$. " + dpText(3), v, dp: 3,
          steps: ["$E[X]=1/\\lambda$; set it equal to $\\overline x=" + nf(m) + "$.", "$\\hat\\lambda=1/\\overline x=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const c = pk(r, [0, 0, 5, 10]), xs = sampleOf(r, 5, c + 1, c + 15), m = meanOf(xs), v = 2 * m - c;
        return { w: 9, q: "$X\\sim$ Uniform$[" + c + ",\\theta]$. A sample gave " + xs.join(", ") + ". Find the method of moments estimate of $\\theta$. " + dpText(2), v, dp: 2,
          steps: ["$E[X]=\\dfrac{" + c + "+\\theta}{2}$; set it equal to $\\overline x=" + nf(m) + "$.", "$\\hat\\theta=2\\overline x-" + c + "=" + nf(v, 4) + "$." + (v < Math.max(...xs) ? " (It is below the largest value " + Math.max(...xs) + ", a known weakness of this estimator.)" : "")] };
      }
      if (type === 2) {
        const xs = sampleOf(r, 8, 0, 6), m = meanOf(xs);
        return { w: 9, q: "Daily complaints are i.i.d. Poisson$(\\lambda)$. Over 8 days: " + xs.join(", ") + ". Find the method of moments estimate of $\\lambda$. " + dpText(3), v: m, dp: 3,
          steps: ["$E[X]=\\lambda$, so $\\hat\\lambda=\\overline x$.", "$\\overline x=" + xs.reduce((a, x) => a + x, 0) + "/8=" + nf(m, 4) + "$."] };
      }
      const M = pk(r, PMF_MODELS), c = countsFor(r, M), m = (c[1] + 2 * c[2]) / 10, v = M.mom(m);
      return { w: 9, q: "$X$ has the PMF $" + M.tbl + "$ with an unknown $\\theta$. In 10 i.i.d. samples the values 0, 1, 2 occur " + c.join(", ") + " times. Find the method of moments estimate of $\\theta$. " + dpText(3), v, dp: 3,
        steps: ["$E[X]=" + M.mean + "$.", "$\\overline x=\\dfrac{0\\cdot" + c[0] + "+1\\cdot" + c[1] + "+2\\cdot" + c[2] + "}{10}=" + nf(m) + "$.", "Solve $" + M.mean + "=" + nf(m) + "$: $" + M.momStep(m) + "$."] };
    } },

  { id: "mle", w: 9, name: "Maximum likelihood", desc: "Write the likelihood, take logs, set the derivative to 0; Uniform[0, θ] is the maximum",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const m = pk(r, [3, 4, 5]), n = pk(r, [4, 5, 6]), xs = sampleOf(r, n, 0, m), S = xs.reduce((a, x) => a + x, 0), v = S / (n * m);
        return { w: 9, q: "$" + seq(n) + "$ are i.i.d. Binomial$(" + m + ",p)$. The sample is " + xs.join(", ") + ". Find the maximum likelihood estimate of $p$. " + dpText(3), v, dp: 3,
          steps: ["$L(p)\\propto p^{\\sum x_i}(1-p)^{" + m + "n-\\sum x_i}$; $\\frac{d}{dp}\\log L=0$ gives $\\hat p=\\dfrac{\\sum x_i}{" + m + "n}$.", "$\\hat p=\\dfrac{" + S + "}{" + m * n + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const kind = pk(r, ["exp", "geo", "pois"]), xs = kind === "exp" ? sampleOf(r, 5, 1, 12) : kind === "geo" ? sampleOf(r, 6, 1, 6) : sampleOf(r, 6, 0, 7), m = meanOf(xs);
        if (kind === "pois") return { w: 9, q: "$X\\sim$ Poisson$(\\lambda)$ and a sample is " + xs.join(", ") + ". Find the maximum likelihood estimate of $\\lambda$. " + dpText(3), v: m, dp: 3,
          steps: ["$\\log L=-n\\lambda+\\left(\\sum x_i\\right)\\log\\lambda+$ const; the derivative is 0 at $\\hat\\lambda=\\overline x$.", "$\\hat\\lambda=" + nf(m, 4) + "$."] };
        const v = 1 / m;
        return { w: 9, q: (kind === "exp" ? "$X\\sim$ Exp$(\\lambda)$" : "$X\\sim$ Geometric$(p)$ (trials up to the first success)") + " and a sample is " + xs.join(", ") + ". Find the maximum likelihood estimate of " + (kind === "exp" ? "$\\lambda$" : "$p$") + ". " + dpText(3), v, dp: 3,
          steps: [kind === "exp" ? "$L(\\lambda)=\\lambda^ne^{-\\lambda\\sum x_i}$; $\\frac{n}{\\lambda}-\\sum x_i=0$ gives $\\hat\\lambda=1/\\overline x$." : "$L(p)=p^n(1-p)^{\\sum x_i-n}$; $\\frac{n}{p}-\\frac{\\sum x_i-n}{1-p}=0$ gives $\\hat p=1/\\overline x$.", "$\\overline x=" + nf(m, 4) + "$, so the estimate is $" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const M = pk(r, PMF_MODELS), c = countsFor(r, M), v = M.mle(c);
        return { w: 9, q: "$X$ has the PMF $" + M.tbl + "$ with an unknown $\\theta$. In 10 i.i.d. samples the values 0, 1, 2 occur " + c.join(", ") + " times. Find the maximum likelihood estimate of $\\theta$. " + dpText(3), v, dp: 3,
          steps: ["$L(\\theta)\\propto" + M.mleExp + "$ (constants such as $\\tfrac12$ or $\\tfrac13$ do not move the maximum).", "Setting $\\frac{d}{d\\theta}\\log L=0$: $" + M.mleStep + "=" + nf(v, 4) + "$."] };
      }
      const xs = sampleOf(r, 5, 2, 15), v = Math.max(...xs);
      return { w: 9, q: "$X\\sim$ Uniform$[0,\\theta]$ and a sample is " + xs.join(", ") + ". Find the maximum likelihood estimate of $\\theta$.", v, dp: 0,
        steps: ["$L(\\theta)=\\theta^{-n}$ when $\\theta\\ge$ every $x_i$, and 0 otherwise. It falls as $\\theta$ grows, so take the smallest allowed $\\theta$.", "$\\hat\\theta=\\max x_i=" + v + "$ (setting a derivative to 0 does not work here)."] };
    } }
);
