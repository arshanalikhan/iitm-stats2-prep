/* ---------- Week 12 drills: chi-square test for a variance ---------- */
DRILLS.push(
  { id: "chivar", w: 12, name: "Chi-square test for a variance", desc: "The statistic (n − 1)S²/σ₀², and the cutoff on S² for a given size",
    gen(r) {
      const [n, chi] = pk(r, [[10, 16.919], [16, 24.996], [21, 31.41], [25, 36.415]]), v0 = pk(r, [4, 9, 16, 25]);
      if (r() < 0.5) {
        const s2 = nf(v0 * pk(r, [0.6, 0.8, 1.2, 1.5, 1.8]), 2), v = (n - 1) * s2 / v0;
        return { w: 12, q: "A sample of " + n + " from a normal population has sample variance $s^2=" + s2 + "$. Find the test statistic for $H_0:\\sigma^2=" + v0 + "$. " + dpText(2), v, dp: 2,
          steps: ["Under $H_0$, $\\dfrac{(n-1)S^2}{\\sigma_0^2}\\sim\\chi^2_{n-1}=\\chi^2_{" + (n - 1) + "}$.", "Statistic $=\\dfrac{" + (n - 1) + "\\cdot" + s2 + "}{" + v0 + "}=" + nf(v, 4) + "$."] };
      }
      const v = v0 * chi / (n - 1);
      return { w: 12, q: "With " + n + " samples from a normal population, we test $H_0:\\sigma^2=" + v0 + "$ against $H_A:\\sigma^2\\gt" + v0 + "$ and reject when $S^2\\gt c$. Find $c$ for a test of size 0.05, given that the 95th percentile of $\\chi^2_{" + (n - 1) + "}$ is " + chi + ". " + dpText(2), v, dp: 2,
        steps: ["'More variable' is the right tail: reject when $\\dfrac{(n-1)S^2}{\\sigma_0^2}\\gt\\chi^2_{" + (n - 1) + ",\\,0.95}$.", "$c=\\dfrac{\\sigma_0^2\\,\\chi^2_{0.95}}{n-1}=\\dfrac{" + v0 + "\\cdot" + chi + "}{" + (n - 1) + "}=" + nf(v, 4) + "$."] };
    } }
);
