/* ---------- Week 5 drills: functions of a continuous variable, expectations, mixed discrete-continuous ---------- */
DRILLS.push(
  { id: "transform", w: 5, name: "PDF or CDF of g(X)", desc: "Distribution of aX + b, X², (X − m)², Xᵏ and a capped X",
    gen(r) {
      const type = ri(r, 0, 4);
      if (type === 0) {
        const l = pk(r, [0.5, 2, 3, 4]), a = pk(r, [2, 3, 4, 5]), b = pk(r, [0, 1, 2, 3, 5]), u = pk(r, [0.25, 0.5, 1, 1.5]), y0 = b + a * u;
        const v = l / a * Math.exp(-l * u);
        return { w: 5, q: "$X\\sim\\text{Exp}(" + l + ")$, so $f_X(x)=" + l + "e^{-" + l + "x}$ for $x\\gt0$. Let $Y=" + a + "X" + plus(b) + "$. Find $f_Y(" + nf(y0) + ")$. " + dpText(3), v, dp: 3,
          steps: ["$y=" + a + "x" + plus(b) + "$ is increasing and $Y\\gt" + b + "$, so $f_Y(y)=\\dfrac1{" + a + "}f_X\\!\\left(\\dfrac{y" + plus(-b) + "}{" + a + "}\\right)$.",
            "At $y=" + nf(y0) + "$: $\\dfrac{" + nf(y0) + plus(-b) + "}{" + a + "}=" + u + "$.",
            "$f_Y(" + nf(y0) + ")=\\dfrac{" + l + "}{" + a + "}e^{-" + nf(l * u) + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const c = pk(r, [2, 3, 4, 5, 10]), t = ri(r, 1, c * c - 1);
        if (r() < 0.5) { const v = Math.sqrt(t) / c;
          return { w: 5, q: "$X\\sim\\text{Uniform}[0," + c + "]$ and $Y=X^2$. Find $P(Y\\le" + t + ")$. " + dpText(3), v, dp: 3,
            steps: ["$Y$ takes values in $[0," + c * c + "]$ and $X\\ge0$, so $Y\\le y\\iff X\\le\\sqrt y$.", "$F_Y(y)=\\dfrac{\\sqrt y}{" + c + "}$.", "$P(Y\\le" + t + ")=\\dfrac{\\sqrt{" + t + "}}{" + c + "}=" + nf(v, 4) + "$."] }; }
        const v = 1 / (2 * c * Math.sqrt(t));
        return { w: 5, q: "$X\\sim\\text{Uniform}[0," + c + "]$ and $Y=X^2$. Find the PDF of $Y$ at $y=" + t + "$. " + dpText(3), v, dp: 3,
          steps: ["$F_Y(y)=P(X\\le\\sqrt y)=\\dfrac{\\sqrt y}{" + c + "}$ for $0\\le y\\le" + c * c + "$.", "Differentiate: $f_Y(y)=\\dfrac{1}{2\\cdot" + c + "\\sqrt y}$.", "$f_Y(" + t + ")=\\dfrac1{" + 2 * c + "\\sqrt{" + t + "}}=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const L = pk(r, [4, 5, 6, 8, 10]), m = ri(r, 1, L - 1), s = pk(r, [0.5, 1, 1.5, 2, 2.5, 3]), t = s * s;
        const lo = Math.max(0, m - s), hi = Math.min(L, m + s), v = (hi - lo) / L;
        return { w: 5, q: "$X\\sim\\text{Uniform}[0," + L + "]$ and $Y=(X-" + m + ")^2$. Find $P(Y\\le" + nf(t) + ")$. " + dpText(2), v, dp: 2,
          steps: ["$(X-" + m + ")^2\\le" + nf(t) + "\\iff |X-" + m + "|\\le" + s + "\\iff " + nf(m - s) + "\\le X\\le" + nf(m + s) + "$.",
            "Only $[" + nf(lo) + "," + nf(hi) + "]$ lies inside $[0," + L + "]$" + (lo !== m - s || hi !== m + s ? " (cut at the ends)" : "") + ".",
            "$P=\\dfrac{" + nf(hi - lo) + "}{" + L + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 3) {
        const n = ri(r, 1, 3), k = pk(r, [2, 3, 4]), t = pk(r, [0.1, 0.2, 0.3, 0.5, 0.8]), v = Math.pow(t, (n + 1) / k);
        const fx = (n + 1) + "x" + (n > 1 ? "^{" + n + "}" : "");
        return { w: 5, q: "$f_X(x)=" + fx + "$ for $0\\le x\\le1$ and 0 otherwise. Let $Y=X^{" + k + "}$. Find $P(Y\\le" + t + ")$. " + dpText(3), v, dp: 3,
          steps: ["On $[0,1]$, $y=x^{" + k + "}$ is increasing, so $P(Y\\le" + t + ")=P(X\\le" + t + "^{1/" + k + "})$.", "$F_X(x)=x^{" + (n + 1) + "}$ on $[0,1]$.", "$P=" + t + "^{" + (n + 1) + "/" + k + "}=" + nf(v, 4) + "$."] };
      }
      const a = pk(r, [-3, -2, 0]), b = pk(r, [2, 3, 4, 5]), c = ri(r, a + 1, b - 1), L = b - a;
      if (r() < 0.5) { const v = (b - c) / L;
        return { w: 5, q: "$X\\sim\\text{Uniform}[" + a + "," + b + "]$. Define $Y=X$ if $X\\le" + c + "$ and $Y=" + c + "$ if $X\\gt" + c + "$. Find $P(Y=" + c + ")$. " + dpText(2), v, dp: 2,
          steps: ["$Y=" + c + "$ happens exactly when $X\\ge" + c + "$ (the point $X=" + c + "$ has probability 0).", "$P(Y=" + c + ")=P(X\\gt" + c + ")=\\dfrac{" + b + plus(-c) + "}{" + L + "}=" + nf(v, 4) + "$.", "So the CDF of $Y$ jumps by this amount at $" + c + "$: $Y$ is neither discrete nor continuous."] }; }
      const y0 = c - 0.5, v = (y0 - a) / L;
      return { w: 5, q: "$X\\sim\\text{Uniform}[" + a + "," + b + "]$. Define $Y=X$ if $X\\le" + c + "$ and $Y=" + c + "$ if $X\\gt" + c + "$. Find $F_Y(" + y0 + ")$. " + dpText(2), v, dp: 2,
        steps: ["Below $" + c + "$, $Y$ equals $X$, so $F_Y(y)=F_X(y)=\\dfrac{y" + plus(-a) + "}{" + L + "}$ for $" + a + "\\le y\\lt" + c + "$.", "$F_Y(" + y0 + ")=\\dfrac{" + nf(y0 - a) + "}{" + L + "}=" + nf(v, 4) + "$."] };
    } },

  { id: "contexp", w: 5, name: "Mean and variance (continuous)", desc: "E[X], Var(X) and E[g(X)] by integrating against the PDF",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const n = ri(r, 1, 3), B = ri(r, 1, 4), D = Math.pow(B, n + 1), E = (n + 1) * B / (n + 2), E2 = (n + 1) * B * B / (n + 3), V = E2 - E * E;
        const fx = (D === 1 ? (n + 1) + "x" + (n > 1 ? "^{" + n + "}" : "") : "\\dfrac{" + (n + 1) + "x" + (n > 1 ? "^{" + n + "}" : "") + "}{" + D + "}");
        const q0 = "$f_X(x)=" + fx + "$ for $0\\le x\\le" + B + "$ and 0 otherwise. ";
        if (r() < 0.5) return { w: 5, q: q0 + "Find $E[X]$. " + dpText(3), v: E, dp: 3, steps: ["$E[X]=\\int_0^{" + B + "}x\\,f_X(x)\\,dx=\\dfrac{" + (n + 1) + "}{" + D + "}\\cdot\\dfrac{" + B + "^{" + (n + 2) + "}}{" + (n + 2) + "}$.", "$=\\dfrac{" + (n + 1) + "\\cdot" + B + "}{" + (n + 2) + "}=" + nf(E, 4) + "$."] };
        return { w: 5, q: q0 + "Find $\\mathrm{Var}(X)$. " + dpText(3), v: V, dp: 3, steps: ["$E[X]=\\dfrac{" + (n + 1) + "\\cdot" + B + "}{" + (n + 2) + "}=" + nf(E, 4) + "$.", "$E[X^2]=\\int_0^{" + B + "}x^2f_X(x)\\,dx=\\dfrac{" + (n + 1) + "\\cdot" + B * B + "}{" + (n + 3) + "}=" + nf(E2, 4) + "$.", "$\\mathrm{Var}(X)=E[X^2]-(E[X])^2=" + nf(V, 4) + "$."] };
      }
      if (type === 1) {
        const be = pk(r, [-1, -0.5, 0.5, 1, 1.5, 2]), al = 1 - be / 2, E = al / 2 + be / 3, E2 = al / 3 + be / 4, V = E2 - E * E;
        const fx = (al ? nf(al) : "") + (be < 0 ? "-" : al ? "+" : "") + (Math.abs(be) === 1 ? "" : nf(Math.abs(be))) + "x";
        const q0 = "$f_X(x)=" + fx + "$ for $0\\le x\\le1$ and 0 otherwise. ";
        if (r() < 0.5) return { w: 5, q: q0 + "Find $E[X]$. " + dpText(3), v: E, dp: 3, steps: ["$E[X]=\\int_0^1 x(" + fx + ")\\,dx=\\dfrac{" + nf(al) + "}{2}" + (be < 0 ? "-" : "+") + "\\dfrac{" + nf(Math.abs(be)) + "}{3}$.", "$=" + nf(E, 4) + "$."] };
        return { w: 5, q: q0 + "Find $\\mathrm{Var}(X)$. " + dpText(4), v: V, dp: 4, steps: ["$E[X]=\\dfrac{" + nf(al) + "}{2}" + (be < 0 ? "-" : "+") + "\\dfrac{" + nf(Math.abs(be)) + "}{3}=" + nf(E, 5) + "$.", "$E[X^2]=\\int_0^1 x^2(" + fx + ")\\,dx=\\dfrac{" + nf(al) + "}{3}" + (be < 0 ? "-" : "+") + "\\dfrac{" + nf(Math.abs(be)) + "}{4}=" + nf(E2, 5) + "$.", "$\\mathrm{Var}(X)=" + nf(E2, 5) + "-" + nf(E, 5) + "^2=" + nf(V, 5) + "$."] };
      }
      if (type === 2) {
        const a = pk(r, [0, 0, 1, 2, -1]), b = a + ri(r, 1, 4), k = pk(r, [2, 3]), d = pk(r, [0, 5, 10, 22]);
        const I = (Math.pow(b, k + 1) - Math.pow(a, k + 1)) / ((k + 1) * (b - a)), v = I + d;
        return { w: 5, q: "$X\\sim\\text{Uniform}[" + a + "," + b + "]$. Find $E[X^{" + k + "}" + plus(d) + "]$. " + dpText(2), v, dp: 2,
          steps: ["$E[g(X)]=\\dfrac1{" + (b - a) + "}\\int_{" + a + "}^{" + b + "}g(x)\\,dx$.", "$E[X^{" + k + "}]=\\dfrac{" + b + "^{" + (k + 1) + "}-(" + a + ")^{" + (k + 1) + "}}{" + (k + 1) + "\\cdot" + (b - a) + "}=" + nf(I, 4) + "$.", (d ? "Add the constant: $" + nf(I, 4) + "+" + d + "=" + nf(v, 4) + "$." : "So the answer is $" + nf(v, 4) + "$.")] };
      }
      const c = pk(r, [3, 6, 9, 12, 18, 24, 30]), d = pk(r, [1, 2, 5, 7]), v = c * c / 6;
      return { w: 5, q: "$X$ has the triangular PDF $f_X(x)=x$ on $[0,1]$, $2-x$ on $(1,2]$, 0 otherwise. Let $Y=" + c + "X+" + d + "$. Find $\\mathrm{Var}(Y)$. " + dpText(1), v, dp: 1,
        steps: ["By symmetry $E[X]=1$.", "$E[X^2]=\\int_0^1x^3dx+\\int_1^2x^2(2-x)dx=\\tfrac14+\\tfrac{11}{12}=\\tfrac76$, so $\\mathrm{Var}(X)=\\tfrac76-1=\\tfrac16$.", "$\\mathrm{Var}(" + c + "X+" + d + ")=" + c + "^2\\cdot\\tfrac16=" + nf(v, 2) + "$ (the $+" + d + "$ does not change the spread)."] };
    } },

  { id: "mixbayes", w: 5, name: "Mixed discrete and continuous", desc: "Mixture densities and Bayes with densities: P(group | observed value)",
    gen(r) {
      const type = ri(r, 0, 2);
      if (type === 0) {
        const p1 = pk(r, [0.3, 0.4, 0.6, 0.7]), p2 = +(1 - p1).toFixed(1);
        const [m1, m2] = pick2(r, [50, 55, 60, 65]), s1 = pk(r, [4, 5, 6]), s2 = pk(r, [4, 5, 6]), y = pk(r, [m1, m2]);
        const g1 = Math.exp(-((y - m1) ** 2) / (2 * s1 * s1)) / s1, g2 = Math.exp(-((y - m2) ** 2) / (2 * s2 * s2)) / s2, v = p1 * g1 / (p1 * g1 + p2 * g2);
        return { w: 5, q: Math.round(p1 * 100) + "% of the students in a course are from stream A and the rest from stream B. Scores in A are Normal(" + m1 + ", " + s1 * s1 + ") and in B are Normal(" + m2 + ", " + s2 * s2 + "). A randomly chosen student scored " + y + ". Find the probability that the student is from stream A. " + dpText(2), v, dp: 2,
          steps: ["Bayes with densities: $P(A\\mid y)=\\dfrac{p_A f_A(y)}{p_A f_A(y)+p_B f_B(y)}$; the $\\tfrac1{\\sqrt{2\\pi}}$ cancels but the $\\tfrac1\\sigma$ factors do not.",
            "$f_A(" + y + ")\\propto\\tfrac1{" + s1 + "}e^{-(" + y + "-" + m1 + ")^2/(2\\cdot" + s1 * s1 + ")}=" + nf(g1, 5) + "$, $f_B(" + y + ")\\propto\\tfrac1{" + s2 + "}e^{-(" + y + "-" + m2 + ")^2/(2\\cdot" + s2 * s2 + ")}=" + nf(g2, 5) + "$.",
            "$P=\\dfrac{" + p1 + "\\times" + nf(g1, 5) + "}{" + p1 + "\\times" + nf(g1, 5) + "+" + p2 + "\\times" + nf(g2, 5) + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const p = pk(r, [0.2, 0.3, 0.4, 0.6]), q = +(1 - p).toFixed(1), [l0, l1] = pick2(r, [1, 2, 3]), y0 = pk(r, [0.5, 1, 1.5, 2]);
        const a0 = q * l0 * Math.exp(-l0 * y0), a1 = p * l1 * Math.exp(-l1 * y0), f = a0 + a1;
        const q0 = "$X\\sim\\text{Bernoulli}(" + p + ")$. Given $X=0$, $Y\\sim\\text{Exp}(" + l0 + ")$; given $X=1$, $Y\\sim\\text{Exp}(" + l1 + ")$. ";
        const sub = ri(r, 0, 2);
        if (sub === 0) return { w: 5, q: q0 + "Find $f_Y(" + y0 + ")$. " + dpText(3), v: f, dp: 3, steps: ["$f_Y(y)=P(X=0)f_{Y\\mid X=0}(y)+P(X=1)f_{Y\\mid X=1}(y)=" + q + "\\cdot" + l0 + "e^{-" + l0 + "y}+" + p + "\\cdot" + l1 + "e^{-" + l1 + "y}$.", "At $y=" + y0 + "$: $" + nf(a0, 5) + "+" + nf(a1, 5) + "=" + nf(f, 4) + "$."] };
        if (sub === 1) { const v = a1 / f;
          return { w: 5, q: q0 + "Find $P(X=1\\mid Y=" + y0 + ")$. " + dpText(2), v, dp: 2, steps: ["$P(X=1\\mid Y=y)=\\dfrac{P(X=1)f_{Y\\mid X=1}(y)}{f_Y(y)}$.", "Numerator $" + p + "\\cdot" + l1 + "e^{-" + nf(l1 * y0) + "}=" + nf(a1, 5) + "$; $f_Y(" + y0 + ")=" + nf(a0, 5) + "+" + nf(a1, 5) + "=" + nf(f, 5) + "$.", "$P=" + nf(v, 4) + "$."] }; }
        const v = q * (1 - Math.exp(-l0 * y0)) + p * (1 - Math.exp(-l1 * y0));
        return { w: 5, q: q0 + "Find $P(Y\\le" + y0 + ")$. " + dpText(3), v, dp: 3, steps: ["Total probability: $P(Y\\le y)=" + q + "(1-e^{-" + l0 + "y})+" + p + "(1-e^{-" + l1 + "y})$.", "$=" + q + "(1-e^{-" + nf(l0 * y0) + "})+" + p + "(1-e^{-" + nf(l1 * y0) + "})=" + nf(v, 4) + "$."] };
      }
      const K = pk(r, [2, 3, 4]), j = ri(r, 1, K), y0 = j - 0.5;
      let S = 0; const terms = []; for (let x = j; x <= K; x++) { S += 1 / x; terms.push("\\tfrac1{" + x + "}"); }
      const f = S / K, q0 = "$X\\sim\\text{Uniform}\\{1,\\dots," + K + "\\}$ and, given $X=x$, $Y\\sim\\text{Uniform}[0,x]$. ";
      if (r() < 0.5) return { w: 5, q: q0 + "Find $f_Y(" + y0 + ")$. " + dpText(3), v: f, dp: 3, steps: ["$f_{Y\\mid X=x}(y)=\\tfrac1x$ for $0\\lt y\\lt x$, so only $x\\ge" + j + "$ give a non-zero density at $y=" + y0 + "$.", "$f_Y(" + y0 + ")=\\tfrac1{" + K + "}\\left(" + terms.join("+") + "\\right)=" + nf(f, 4) + "$."] };
      const v = 1 / K / S;
      return { w: 5, q: q0 + "Find $P(X=" + K + "\\mid Y=" + y0 + ")$. " + dpText(3), v, dp: 3, steps: ["$P(X=" + K + "\\mid Y=y)=\\dfrac{\\tfrac1{" + K + "}\\cdot\\tfrac1{" + K + "}}{f_Y(y)}$.", "$f_Y(" + y0 + ")=\\tfrac1{" + K + "}\\left(" + terms.join("+") + "\\right)$ (only $x\\ge" + j + "$ count).", "Ratio $=\\dfrac{1/" + K + "}{" + terms.join("+") + "}=" + nf(v, 4) + "$."] };
    } }
);
