/* ---------- Week 8 drills: moment generating functions and the central limit theorem ---------- */
DRILLS.push(
  { id: "mgf", w: 8, name: "Moment generating functions", desc: "MGF of a PMF, of a sum, of X̄; spot the distribution from its MGF",
    gen(r) {
      const type = ri(r, 0, 4);
      if (type <= 1) {
        const vals = pk(r, [[0, 1, 2, 3], [0, 1, 2], [-1, 0, 1], [1, 2, 3]]), u = parts(r, vals.length, 10, 1, 6), ps = u.map(x => x / 10);
        const M1 = ps.reduce((a, p, i) => a + p * Math.pow(2, vals[i]), 0), tbl = pmfTable(vals, ps.map(p => nf(p)));
        const terms = ps.map((p, i) => nf(p) + "e^{" + (vals[i] === 0 ? "0" : cf(vals[i]) + "\\lambda") + "}").join("+").replace(/\+-/g, "-");
        if (type === 0) return { w: 8, q: "$X$ has the PMF below. Find $M_X(\\ln 2)$, where $M_X(\\lambda)=E[e^{\\lambda X}]$." + tbl + dpText(3), v: M1, dp: 3,
          steps: ["$M_X(\\lambda)=\\sum_x P(X=x)e^{\\lambda x}=" + terms + "$.", "At $\\lambda=\\ln2$, $e^{\\lambda x}=2^x$: $\\sum P(X=x)2^x=" + ps.map((p, i) => nf(p) + "\\cdot2^{" + vals[i] + "}").join("+") + "=" + nf(M1, 4) + "$."] };
        const n = pk(r, [2, 3]), v = Math.pow(M1, n);
        return { w: 8, q: "$X$ has the PMF below and $Y=" + (n === 2 ? "X_1+X_2" : "X_1+X_2+X_3") + "$ for i.i.d. copies $X_i$ of $X$. Find $M_Y(\\ln 2)$." + tbl + dpText(3), v, dp: 3,
          steps: ["For independent terms the MGF of the sum is the product: $M_Y(\\lambda)=\\big(M_X(\\lambda)\\big)^{" + n + "}$ (not " + n + " times $M_X$).", "$M_X(\\ln2)=\\sum P(X=x)2^x=" + nf(M1, 4) + "$.", "$M_Y(\\ln2)=" + nf(M1, 4) + "^{" + n + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const kind = ri(r, 0, 4);
        if (kind === 0) { const n = pk(r, [5, 10, 20]), p = pk(r, [0.2, 0.3, 0.5]), q = +(1 - p).toFixed(1), v = n * p * q;
          return { w: 8, q: "A random variable has MGF $M_X(\\lambda)=(" + q + "+" + p + "e^{\\lambda})^{" + n + "}$. Find $\\mathrm{Var}(X)$. " + dpText(2), v, dp: 2, steps: ["$(1-p+pe^\\lambda)^n$ is the MGF of Binomial$(n,p)$: here Binomial$(" + n + "," + p + ")$.", "$\\mathrm{Var}(X)=np(1-p)=" + nf(v, 4) + "$."] }; }
        if (kind === 1) { const mu = pk(r, [0, 1, 2, 3]), s2 = pk(r, [1, 2, 4, 6]);
          return { w: 8, q: "A random variable has MGF $M_X(\\lambda)=e^{" + (mu ? cf(mu) + "\\lambda+" : "") + cf(s2 / 2) + "\\lambda^2}$. Find $\\mathrm{Var}(X)$.", v: s2, dp: 0, steps: ["$e^{\\mu\\lambda+\\sigma^2\\lambda^2/2}$ is the MGF of Normal$(\\mu,\\sigma^2)$.", "Match the $\\lambda^2$ term: $\\sigma^2/2=" + nf(s2 / 2) + "$, so $\\mathrm{Var}(X)=" + s2 + "$" + (mu ? " (and the mean is " + mu + ")" : "") + "."] }; }
        if (kind === 2) { const th = pk(r, [2, 3, 5, 7]);
          return { w: 8, q: "A random variable has MGF $M_X(\\lambda)=e^{" + th + "(e^{\\lambda}-1)}$. Find $\\mathrm{Var}(X)$.", v: th, dp: 0, steps: ["$e^{\\theta(e^\\lambda-1)}$ is the MGF of Poisson$(\\theta)$.", "Poisson: variance = mean = $" + th + "$."] }; }
        if (kind === 3) { const l = pk(r, [2, 4, 5]), v = 1 / (l * l);
          return { w: 8, q: "A random variable has MGF $M_X(\\lambda)=\\dfrac{" + l + "}{" + l + "-\\lambda}$ for $\\lambda\\lt" + l + "$. Find $\\mathrm{Var}(X)$. " + dpText(3), v, dp: 3, steps: ["$\\frac{\\theta}{\\theta-\\lambda}$ is the MGF of Exp$(\\theta)$: here Exp$(" + l + ")$.", "$\\mathrm{Var}(X)=\\tfrac1{\\theta^2}=\\tfrac1{" + l * l + "}=" + nf(v, 4) + "$."] }; }
        const a = pk(r, [0, 0, 1, 2]), b = a + pk(r, [1, 2, 3, 4]), v = (b - a) * (b - a) / 12;
        const num = a === 0 ? "e^{" + cf(b) + "\\lambda}-1" : "e^{" + cf(b) + "\\lambda}-e^{" + cf(a) + "\\lambda}";
        return { w: 8, q: "A random variable has MGF $M_X(\\lambda)=\\dfrac{" + num + "}{" + cf(b - a) + "\\lambda}$ for $\\lambda\\ne0$. Find $\\mathrm{Var}(X)$. " + dpText(3), v, dp: 3, steps: ["$\\frac{e^{b\\lambda}-e^{a\\lambda}}{(b-a)\\lambda}$ is the MGF of Uniform$[a,b]$: here Uniform$[" + a + "," + b + "]$.", "$\\mathrm{Var}(X)=\\tfrac{(b-a)^2}{12}=\\tfrac{" + (b - a) * (b - a) + "}{12}=" + nf(v, 4) + "$."] };
      }
      if (type === 3) {
        const vals = pk(r, [[0, 1, 2, 3], [1, 2, 4, 6], [-1, 0, 1, 2]]), u = parts(r, 4, 10, 1, 5), ps = u.map(x => x / 10);
        const M = ps.map((p, i) => nf(p) + (vals[i] === 0 ? "" : "e^{" + cf(vals[i]) + "\\lambda}")).join("+").replace(/\+-/g, "-");
        if (r() < 0.5) { const v = ps.reduce((a, p, i) => a + p * vals[i], 0);
          return { w: 8, q: "$X$ has MGF $M_X(\\lambda)=" + M + "$. Find $E[X]$. " + dpText(2), v, dp: 2, steps: ["Each term $p\\,e^{x\\lambda}$ says $P(X=x)=p$; also $E[X]=M_X'(0)$.", "$E[X]=" + ps.map((p, i) => nf(p) + "\\cdot" + (vals[i] < 0 ? "(" + vals[i] + ")" : vals[i])).join("+") + "=" + nf(v, 4) + "$."] }; }
        const v = ps.reduce((a, p, i) => a + p * vals[i] * vals[i], 0);
        return { w: 8, q: "$X$ has MGF $M_X(\\lambda)=" + M + "$. Find $E[X^2]$. " + dpText(2), v, dp: 2, steps: ["$E[X^2]=M_X''(0)=\\sum_x x^2P(X=x)$, reading $P(X=x)$ off the coefficients.", "$=" + ps.map((p, i) => nf(p) + "\\cdot" + vals[i] * vals[i]).join("+") + "=" + nf(v, 4) + "$."] };
      }
      const p = pk(r, [0.2, 0.25, 0.4, 0.5]), n = pk(r, [2, 3, 4]), v = Math.pow(1 + p, n);
      return { w: 8, q: "$" + seq(n) + "\\sim$ i.i.d. Bernoulli$(" + p + ")$ and $\\overline X$ is their mean. Find $M_{\\overline X}(" + n + "\\ln 2)$. " + dpText(3), v, dp: 3,
        steps: ["$M_{\\overline X}(\\lambda)=\\big(M_X(\\lambda/n)\\big)^n$ with $M_X(t)=1-p+pe^{t}$.", "At $\\lambda=" + n + "\\ln2$: $\\lambda/" + n + "=\\ln2$, so $M_X(\\ln2)=1-" + p + "+" + p + "\\cdot2=" + nf(1 + p) + "$.", "$M_{\\overline X}=" + nf(1 + p) + "^{" + n + "}=" + nf(v, 4) + "$."] };
    } },

  { id: "clt", w: 8, name: "Central limit theorem", desc: "Normal approximation for sums, means and counts; solve for a or n",
    gen(r) {
      const type = ri(r, 0, 4);
      if (type === 0) {
        const n = pk(r, [16, 25, 36, 49, 64, 100]), expo = r() < 0.5, sg = expo ? pk(r, [2, 5, 10]) : pk(r, [2, 3, 4, 5, 10]), mu = expo ? sg : pk(r, [10, 20, 50, 100]), sd = sg * Math.sqrt(n), z = pk(r, [0.5, 1, 1.5, 2]), s0 = n * mu + z * sd, v = 1 - FZ[String(z)];
        const what = expo ? "Service times (minutes) of " + n + " customers are i.i.d. exponential with mean " + mu + ". Using the CLT, find the approximate probability that the total time exceeds " + nf(s0) + " minutes. " : "$S$ is the sum of " + n + " i.i.d. variables with mean " + mu + " and standard deviation " + sg + ". Using the CLT, find $P(S\\gt" + nf(s0) + ")$ approximately. ";
        return { w: 8, q: what + fzGiven(z) + " " + dpText(4), v, dp: 4,
          steps: [(expo ? "Exponential with mean " + mu + " has SD " + mu + ". " : "") + "$S\\approx$ Normal$(n\\mu,n\\sigma^2)$ = Normal$(" + n * mu + "," + nf(sd * sd) + ")$, SD $=" + nf(sd) + "$.", "$z=\\dfrac{" + nf(s0) + "-" + n * mu + "}{" + nf(sd) + "}=" + z + "$.", "$P(S\\gt" + nf(s0) + ")\\approx1-F_Z(" + z + ")=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const n = pk(r, [4, 16, 25, 64, 100]), sg = pk(r, [2, 4, 5, 10, 20, 40]), mu = pk(r, [50, 100, 800, 1200]), z = pk(r, [0.5, 1, 1.5, 2]), c = z * sg / Math.sqrt(n), v = 2 * FZ[String(z)] - 1;
        return { w: 8, q: "The sample mean $\\overline X$ of " + n + " i.i.d. observations with mean " + mu + " and standard deviation " + sg + ". Using the CLT, find $P(" + nf(mu - c) + "\\lt\\overline X\\lt" + nf(mu + c) + ")$ approximately. " + fzGiven(z) + " " + dpText(4), v, dp: 4,
          steps: ["$\\overline X\\approx$ Normal$(\\mu,\\sigma^2/n)$, SD $=\\dfrac{" + sg + "}{\\sqrt{" + n + "}}=" + nf(sg / Math.sqrt(n), 4) + "$.", "The interval is $\\mu\\pm" + nf(c) + "$, i.e. $z=\\pm" + z + "$.", "$P\\approx F_Z(" + z + ")-F_Z(-" + z + ")=2F_Z(" + z + ")-1=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const [n, p, sd] = pk(r, [[100, 0.5, 5], [400, 0.1, 6], [400, 0.2, 8], [900, 0.1, 9], [100, 0.2, 4], [625, 0.2, 10], [400, 0.5, 10], [2500, 0.1, 15]]), z = pk(r, [0.5, 1, 1.5, 2]), x0 = n * p + z * sd, v = 1 - FZ[String(z)];
        return { w: 8, q: "Each of " + n + " bits is received in error with probability " + p + ", independently. Using the CLT, find the approximate probability of more than " + nf(x0) + " errors. " + fzGiven(z) + " " + dpText(4), v, dp: 4,
          steps: ["Errors $X\\sim$ Binomial$(" + n + "," + p + ")$: mean $" + nf(n * p) + "$, variance $" + nf(n * p * (1 - p)) + "$, SD $" + sd + "$.", "$z=\\dfrac{" + nf(x0) + "-" + nf(n * p) + "}{" + sd + "}=" + z + "$.", "$P(X\\gt" + nf(x0) + ")\\approx1-F_Z(" + z + ")=" + nf(v, 4) + "$."] };
      }
      if (type === 3) {
        const n = pk(r, [25, 36, 100, 200, 400]), mu = pk(r, [1, 2, 5]), sg = n === 200 ? pk(r, [Math.SQRT1_2]) : pk(r, [1, 2, 3]), sd = sg * Math.sqrt(n), z = pk(r, [1, 1.5, 2]), a = n * mu + z * sd, tail = +(1 - FZ[String(z)]).toFixed(4);
        const sgTxt = n === 200 ? "variance 0.5" : "standard deviation " + sg;
        return { w: 8, q: "$Y$ is the sum of " + n + " i.i.d. variables with mean " + mu + " and " + sgTxt + ". Using the CLT, $P(Y\\gt a)\\approx" + tail + "$. Find $a$. (" + fzGiven(z).replace(/^Use /, "Use ") + ")", v: Math.round(a * 100) / 100, dp: 0,
          steps: ["$Y\\approx$ Normal$(" + n * mu + "," + nf(sd * sd) + ")$, SD $=" + nf(sd) + "$.", "$1-F_Z(z)=" + tail + "$ gives $z=" + z + "$.", "$a=" + n * mu + "+" + z + "\\times" + nf(sd) + "=" + nf(a) + "$."] };
      }
      const [z, sg, c] = pk(r, [[1.5, 180, 30], [2, 50, 10], [1, 40, 5], [2, 15, 5], [1.5, 20, 5], [1, 12, 2], [2, 24, 6], [1.5, 40, 10]]), k = z * sg / c, n = k * k, mu = pk(r, [100, 500, 1200]), tail = +(1 - FZ[String(z)]).toFixed(4);
      return { w: 8, q: "A population has mean " + mu + " and standard deviation " + sg + ". Using the CLT, the probability that the mean of a random sample exceeds " + (mu + c) + " is about " + tail + ". Find the sample size $n$. (" + fzGiven(z) + ")", v: n, dp: 0,
        steps: ["$\\overline X\\approx$ Normal$(" + mu + "," + sg + "^2/n)$, so $P(\\overline X\\gt" + (mu + c) + ")=1-F_Z\\!\\left(\\dfrac{" + c + "}{" + sg + "/\\sqrt n}\\right)$.", "$1-F_Z(z)=" + tail + "$ gives $z=" + z + "$: $\\dfrac{" + c + "\\sqrt n}{" + sg + "}=" + z + "$.", "$\\sqrt n=\\dfrac{" + z + "\\times" + sg + "}{" + c + "}=" + k + "$, so $n=" + n + "$."] };
    } }
);
