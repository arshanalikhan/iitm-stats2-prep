/* ---------- Week 10 drill: Bayesian estimation with conjugate priors ---------- */
DRILLS.push(
  { id: "bayespost", w: 10, name: "Bayesian posteriors", desc: "Beta and gamma priors, a normal prior for a mean, a two-point prior; posterior mean",
    gen(r) {
      const type = ri(r, 0, 5);
      if (type === 0) {
        const a = pk(r, [1, 2, 3, 4]), b = pk(r, [1, 2, 3, 5]), n = pk(r, [10, 12, 20, 30]), k = ri(r, 1, n - 1), v = (a + k) / (a + b + n);
        return { w: 10, q: "A coin's chance of heads $p$ has prior Beta$(" + a + "," + b + ")$. In " + n + " tosses there were " + k + " heads. Find the posterior mean of $p$. " + dpText(3), v, dp: 3,
          steps: ["Beta prior with binomial data: posterior Beta$(\\alpha+k,\\ \\beta+n-k)$ = Beta$(" + (a + k) + "," + (b + n - k) + ")$.", "Posterior mean $=\\dfrac{\\alpha'}{\\alpha'+\\beta'}=\\dfrac{" + (a + k) + "}{" + (a + b + n) + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const a = pk(r, [2, 3, 4, 5]), b = pk(r, [1, 2, 4]), n = pk(r, [5, 6, 8]), xs = sampleOf(r, n, 0, 7), S = xs.reduce((s, x) => s + x, 0), v = (a + S) / (b + n);
        return { w: 10, q: "Daily counts are i.i.d. Poisson$(\\lambda)$ with prior Gamma$(" + a + "," + b + ")$ (shape, rate). The counts were " + xs.join(", ") + ". Find the posterior mean of $\\lambda$. " + dpText(3), v, dp: 3,
          steps: ["Gamma prior with Poisson data: posterior Gamma$(\\alpha+\\sum x_i,\\ \\beta+n)$ = Gamma$(" + (a + S) + "," + (b + n) + ")$.", "Posterior mean $=\\dfrac{" + (a + S) + "}{" + (b + n) + "}=" + nf(v, 4) + "$ (the MLE would be $\\overline x=" + nf(S / n, 4) + "$)."] };
      }
      if (type === 2) {
        const a = pk(r, [2, 3, 5]), b = pk(r, [1, 2, 4]), xs = sampleOf(r, 5, 1, 9), S = xs.reduce((s, x) => s + x, 0), v = (a + 5) / (b + S);
        return { w: 10, q: "Lifetimes are i.i.d. Exp$(\\lambda)$ with prior Gamma$(" + a + "," + b + ")$ on $\\lambda$. Five lifetimes were " + xs.join(", ") + ". Find the posterior mean of $\\lambda$. " + dpText(3), v, dp: 3,
          steps: ["Likelihood $\\lambda^ne^{-\\lambda\\sum x_i}$ times prior $\\lambda^{\\alpha-1}e^{-\\beta\\lambda}$: posterior Gamma$(\\alpha+n,\\ \\beta+\\sum x_i)$ = Gamma$(" + (a + 5) + "," + (b + S) + ")$.", "Posterior mean $=\\dfrac{" + (a + 5) + "}{" + (b + S) + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 3) {
        const a = pk(r, [2, 3, 4]), b = pk(r, [2, 3, 5]), xs = sampleOf(r, 4, 1, 5), S = xs.reduce((s, x) => s + x, 0), v = (a + 4) / (a + b + S);
        return { w: 10, q: "Attempts until the first success are i.i.d. Geometric$(\\theta)$, with prior Beta$(" + a + "," + b + ")$. Four observations: " + xs.join(", ") + ". Find the posterior mean of $\\theta$. " + dpText(3), v, dp: 3,
          steps: ["Likelihood $\\theta^n(1-\\theta)^{\\sum x_i-n}$: posterior Beta$(\\alpha+n,\\ \\beta+\\sum x_i-n)$ = Beta$(" + (a + 4) + "," + (b + S - 4) + ")$.", "Posterior mean $=\\dfrac{" + (a + 4) + "}{" + (a + b + S) + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 4) {
        const mu0 = pk(r, [50, 100, 200]), s0 = pk(r, [4, 9, 16]), s2 = pk(r, [25, 36, 64, 100]), n = pk(r, [4, 9, 16, 25]), xb = mu0 + pk(r, [-6, -3, 3, 5, 8]);
        const v = (n * s0 * xb + s2 * mu0) / (n * s0 + s2);
        return { w: 10, q: "Measurements are i.i.d. Normal$(\\mu," + s2 + ")$ and the prior on $\\mu$ is Normal$(" + mu0 + "," + s0 + ")$. A sample of " + n + " has mean " + xb + ". Find the posterior mean of $\\mu$. " + dpText(2), v, dp: 2,
          steps: ["Posterior mean $=\\dfrac{n\\sigma_0^2\\,\\overline x+\\sigma^2\\mu_0}{n\\sigma_0^2+\\sigma^2}$, a weighted average of the data and the prior.", "$=\\dfrac{" + n + "\\cdot" + s0 + "\\cdot" + xb + "+" + s2 + "\\cdot" + mu0 + "}{" + n * s0 + "+" + s2 + "}=" + nf(v, 4) + "$."] };
      }
      const [p1, p2] = pick2(r, [0.2, 0.3, 0.5, 0.6, 0.8]), w1 = pk(r, [0.3, 0.5, 0.6, 0.7]), k = ri(r, 1, 4), n = 5;
      const l1 = w1 * Math.pow(p1, k) * Math.pow(1 - p1, n - k), l2 = (1 - w1) * Math.pow(p2, k) * Math.pow(1 - p2, n - k), v = l1 / (l1 + l2);
      return { w: 10, q: "A machine's defect rate $p$ is either " + p1 + " (prior probability " + w1 + ") or " + p2 + " (prior " + nf(1 - w1) + "). Of " + n + " items, " + k + " are defective. Find the posterior probability that $p=" + p1 + "$. " + dpText(3), v, dp: 3,
        steps: ["Posterior $\\propto$ prior $\\times\\ p^{" + k + "}(1-p)^{" + (n - k) + "}$ (the $\\binom{" + n + "}{" + k + "}$ cancels).", "$p=" + p1 + "$: $" + w1 + "\\cdot" + p1 + "^{" + k + "}\\cdot" + nf(1 - p1) + "^{" + (n - k) + "}=" + nf(l1, 5) + "$; $p=" + p2 + "$: $" + nf(1 - w1) + "\\cdot" + p2 + "^{" + k + "}\\cdot" + nf(1 - p2) + "^{" + (n - k) + "}=" + nf(l2, 5) + "$.", "Posterior $=\\dfrac{" + nf(l1, 5) + "}{" + nf(l1, 5) + "+" + nf(l2, 5) + "}=" + nf(v, 4) + "$."] };
    } }
);
