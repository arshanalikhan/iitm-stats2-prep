/* ---------- Week 11-12 drills: size and power of a test, z-test p-values and critical values, t and two-sample tests ---------- */
DRILLS.push(
  { id: "testsize", w: 11, name: "Size and power of a test", desc: "Significance level and power for a z-test with a cutoff c; size of a binomial test",
    gen(r) {
      const type = ri(r, 0, 2);
      if (type <= 1) {
        const mu0 = pk(r, [20, 50, 100]), sg = pk(r, [4, 6, 10, 12]), n = pk(r, [16, 36, 64, 100]), se = sg / Math.sqrt(n), up = r() < 0.5;
        const z = pk(r, [1, 1.5, 2]), c = up ? mu0 + z * se : mu0 - z * se;
        if (type === 0) { const v = 1 - FZ[String(z)];
          return { w: 11, q: "$X\\sim$ Normal$(\\mu," + sg * sg + ")$. To test $H_0:\\mu=" + mu0 + "$ against $H_A:\\mu" + (up ? "\\gt" : "\\lt") + mu0 + "$ with " + n + " samples, we reject $H_0$ if $\\overline X" + (up ? "\\gt" : "\\lt") + nf(c) + "$. Find the significance level. " + fzGiven(z) + " " + dpText(4), v, dp: 4,
            steps: ["Size $=P(\\text{reject}\\mid H_0)$. Under $H_0$, $\\overline X\\sim$ Normal$(" + mu0 + ",\\ " + sg * sg + "/" + n + ")$, SD $" + nf(se, 4) + "$.", "$z=\\dfrac{" + nf(c) + "-" + mu0 + "}{" + nf(se, 4) + "}=" + (up ? "" : "-") + z + "$.", "Size $=" + (up ? "1-F_Z(" + z + ")" : "F_Z(-" + z + ")=1-F_Z(" + z + ")") + "=" + nf(v, 4) + "$."] }; }
        const z2 = pk(r, [0.5, 1, 1.5]), mu1 = up ? c + z2 * se : c - z2 * se, v = FZ[String(z2)];
        return { w: 11, q: "$X\\sim$ Normal$(\\mu," + sg * sg + ")$. With " + n + " samples we reject $H_0:\\mu=" + mu0 + "$ if $\\overline X" + (up ? "\\gt" : "\\lt") + nf(c) + "$. Find the power of the test when $\\mu=" + nf(mu1) + "$. " + fzGiven(z2) + " " + dpText(4), v, dp: 4,
          steps: ["Power $=P(\\text{reject}\\mid\\mu=" + nf(mu1) + ")$; now $\\overline X\\sim$ Normal$(" + nf(mu1) + ",\\ " + sg * sg + "/" + n + ")$, SD $" + nf(se, 4) + "$.", "$z=\\dfrac{" + nf(c) + "-" + nf(mu1) + "}{" + nf(se, 4) + "}=" + (up ? "-" : "") + z2 + "$.", "Power $=" + (up ? "P(Z\\gt-" + z2 + ")" : "P(Z\\lt" + z2 + ")") + "=F_Z(" + z2 + ")=" + nf(v, 4) + "$."] };
      }
      const n = pk(r, [8, 10, 12]), p0 = pk(r, [0.1, 0.2, 0.25, 0.3]), low = r() < 0.5, k = low ? 0 : pk(r, [3, 4]);
      let v = 0; if (low) v = Math.pow(1 - p0, n); else for (let j = k; j <= n; j++) v += C(n, j) * Math.pow(p0, j) * Math.pow(1 - p0, n - j);
      return { w: 11, q: "A supplier claims the defect rate is $p=" + p0 + "$. " + (low ? "Suspecting it is lower, a buyer checks " + n + " items and rejects the claim if none is defective." : "Suspecting it is higher, a buyer checks " + n + " items and rejects the claim if " + k + " or more are defective.") + " Find the significance level of this test. " + dpText(4), v, dp: 4,
        steps: ["$H_0:p=" + p0 + "$, $H_A:p" + (low ? "\\lt" : "\\gt") + p0 + "$. Under $H_0$ the count is Binomial$(" + n + "," + p0 + ")$.", low ? "Size $=P(X=0)=" + nf(1 - p0) + "^{" + n + "}=" + nf(v, 4) + "$." : "Size $=P(X\\ge" + k + ")=1-\\sum_{j=0}^{" + (k - 1) + "}\\binom{" + n + "}{j}" + p0 + "^j" + nf(1 - p0) + "^{" + n + "-j}=" + nf(v, 4) + "$."] };
    } },

  { id: "ztest", w: 11, name: "z-tests and t-tests", desc: "p-values, critical values, two-sample z, the t critical value",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type <= 1) {
        const mu0 = pk(r, [12, 20, 60, 98]), sg = pk(r, [1.2, 2, 3.5, 5, 6]), n = pk(r, [25, 36, 49, 64, 100]), se = sg / Math.sqrt(n), z = pk(r, [1, 1.5, 2]), two = type === 1;
        const xb = mu0 + (r() < 0.5 ? 1 : -1) * z * se, v = two ? 2 * (1 - FZ[String(z)]) : 1 - FZ[String(z)], up = xb > mu0;
        return { w: 11, q: "A claim says $\\mu=" + mu0 + "$, with known $\\sigma=" + sg + "$. A sample of " + n + " has mean " + nf(xb, 3) + ". Test $H_0:\\mu=" + mu0 + "$ against $H_A:\\mu" + (two ? "\\ne" : up ? "\\gt" : "\\lt") + mu0 + "$. Find the p-value. " + fzGiven(z) + " " + dpText(4), v, dp: 4,
          steps: ["$z=\\dfrac{\\overline x-\\mu_0}{\\sigma/\\sqrt n}=\\dfrac{" + nf(xb, 3) + "-" + mu0 + "}{" + nf(se, 4) + "}=" + (up ? "" : "-") + z + "$.", two ? "Two-sided: p-value $=2\\,(1-F_Z(" + z + "))=" + nf(v, 4) + "$." : "One-sided in the direction of $H_A$: p-value $=1-F_Z(" + z + ")=" + nf(v, 4) + "$.", "Reject $H_0$ at level $\\alpha$ exactly when p-value $\\le\\alpha$."] };
      }
      if (type === 2) {
        const [n1, s1] = pk(r, [[16, 9], [25, 16], [20, 12]]), [n2, s2] = pk(r, [[9, 18], [25, 9], [16, 8]]), se = Math.sqrt(s1 / n1 + s2 / n2), z = pk(r, [1, 1.5, 2]), diff = z * se, v = 2 * (1 - FZ[String(z)]);
        return { w: 12, q: "Two independent normal samples: " + n1 + " values with known variance " + s1 + " and " + n2 + " values with known variance " + s2 + ". The sample means differ by " + nf(diff, 3) + ". Find the p-value for $H_0:\\mu_1=\\mu_2$ against $H_A:\\mu_1\\ne\\mu_2$. " + fzGiven(z) + " " + dpText(4), v, dp: 4,
          steps: ["$\\overline X-\\overline Y\\sim$ Normal$\\left(\\mu_1-\\mu_2,\\ \\tfrac{" + s1 + "}{" + n1 + "}+\\tfrac{" + s2 + "}{" + n2 + "}\\right)$, SD $" + nf(se, 4) + "$ (the variances add).", "$z=" + nf(diff, 3) + "/" + nf(se, 4) + "=" + z + "$; p-value $=2(1-F_Z(" + z + "))=" + nf(v, 4) + "$."] };
      }
      const [n, t] = pk(r, [[16, 1.753], [25, 1.711], [10, 1.833], [21, 1.725]]), mu0 = pk(r, [50, 9.5, 100]), s = pk(r, [2, 3, 4, 8]), v = mu0 + t * s / Math.sqrt(n);
      return { w: 12, q: "$X\\sim$ Normal$(\\mu,\\sigma^2)$ with $\\sigma$ unknown. A sample of " + n + " has standard deviation $s=" + s + "$. We reject $H_0:\\mu=" + mu0 + "$ in favour of $H_A:\\mu\\gt" + mu0 + "$ if $\\overline X\\gt c$. Find $c$ at the 5% level, using $t_{" + (n - 1) + "}$'s 95th percentile $" + t + "$. " + dpText(2), v, dp: 2,
        steps: ["$\\sigma$ is unknown, so use $T=\\dfrac{\\overline X-\\mu_0}{S/\\sqrt n}\\sim t_{n-1}=t_{" + (n - 1) + "}$.", "$c=\\mu_0+t_{0.95}\\,\\dfrac{s}{\\sqrt n}=" + mu0 + "+" + t + "\\cdot\\dfrac{" + s + "}{\\sqrt{" + n + "}}=" + nf(v, 4) + "$."] };
    } }
);
