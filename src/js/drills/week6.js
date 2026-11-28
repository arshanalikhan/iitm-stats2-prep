/* ---------- Week 6 drills: jointly continuous variables ---------- */
DRILLS.push(
  { id: "jointk", w: 6, name: "Joint density: constant and probability", desc: "Normalise a joint PDF, then a region probability or a marginal",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const a = ri(r, 1, 3), b = ri(r, 1, 3), c = 4 / (a * a * b * b), q0 = "$f_{XY}(x,y)=cxy$ for $0\\le x\\le" + a + ",\\ 0\\le y\\le" + b + "$, and 0 otherwise. ", sub = ri(r, 0, 2);
        if (sub === 0) return { w: 6, q: q0 + "Find $c$. " + dpText(4), v: c, dp: 4, steps: ["$\\int_0^{" + a + "}\\!\\int_0^{" + b + "}cxy\\,dy\\,dx=c\\cdot\\dfrac{" + a * a + "}{2}\\cdot\\dfrac{" + b * b + "}{2}=1$.", "$c=\\dfrac{4}{" + a * a * b * b + "}=" + nf(c, 5) + "$."] };
        const u = pk(r, [0.25, 0.5, 0.75]), w = pk(r, [0.25, 0.5, 0.75]), s = a * u, t = b * w;
        if (sub === 1) { const v = u * u * w * w;
          return { w: 6, q: q0 + "Find $P(X\\lt" + nf(s) + ",\\ Y\\lt" + nf(t) + ")$. " + dpText(4), v, dp: 4, steps: ["$c=\\tfrac4{" + a * a * b * b + "}$; the density factorises as $\\tfrac{2x}{" + a * a + "}\\cdot\\tfrac{2y}{" + b * b + "}$, so $X$ and $Y$ are independent.", "$P(X\\lt" + nf(s) + ")=\\left(\\tfrac{" + nf(s) + "}{" + a + "}\\right)^2=" + nf(u * u) + "$ and $P(Y\\lt" + nf(t) + ")=" + nf(w * w) + "$.", "Product $=" + nf(v, 5) + "$."] }; }
        const v = 2 * s / (a * a);
        return { w: 6, q: q0 + "Find the marginal density $f_X(" + nf(s) + ")$. " + dpText(3), v, dp: 3, steps: ["$c=\\tfrac4{" + a * a * b * b + "}$.", "$f_X(x)=\\int_0^{" + b + "}cxy\\,dy=cx\\cdot\\tfrac{" + b * b + "}{2}=\\tfrac{2x}{" + a * a + "}$ on $[0," + a + "]$.", "$f_X(" + nf(s) + ")=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const a = ri(r, 1, 2), b = ri(r, 1, 2), c = 2 / (a * b * (a + b)), q0 = "$f_{XY}(x,y)=c(x+y)$ for $0\\le x\\le" + a + ",\\ 0\\le y\\le" + b + "$, and 0 otherwise. ", sub = ri(r, 0, 2);
        if (sub === 0) return { w: 6, q: q0 + "Find $c$. " + dpText(4), v: c, dp: 4, steps: ["$\\int\\!\\!\\int x\\,dy\\,dx=" + b + "\\cdot\\tfrac{" + a * a + "}{2}$ and $\\int\\!\\!\\int y\\,dy\\,dx=" + a + "\\cdot\\tfrac{" + b * b + "}{2}$.", "$c\\left(" + nf(a * a * b / 2) + "+" + nf(a * b * b / 2) + "\\right)=1\\Rightarrow c=" + nf(c, 5) + "$."] };
        const s = pk(r, [0.5, 1].filter(x => x <= a)), t = pk(r, [0.5, 1].filter(x => x <= b));
        if (sub === 1) { const v = c * s * t * (s + t) / 2;
          return { w: 6, q: q0 + "Find $P(X\\lt" + s + ",\\ Y\\lt" + t + ")$. " + dpText(3), v, dp: 3, steps: ["$c=" + nf(c, 5) + "$ (the total integral is 1).", "$\\int_0^{" + s + "}\\!\\int_0^{" + t + "}(x+y)\\,dy\\,dx=\\tfrac{" + s + "\\cdot" + t + "(" + s + "+" + t + ")}{2}=" + nf(s * t * (s + t) / 2, 5) + "$.", "Multiply by $c$: $" + nf(v, 4) + "$."] }; }
        const v = c * (b * s + b * b / 2);
        return { w: 6, q: q0 + "Find the marginal density $f_X(" + s + ")$. " + dpText(3), v, dp: 3, steps: ["$c=" + nf(c, 5) + "$.", "$f_X(x)=\\int_0^{" + b + "}c(x+y)\\,dy=c\\left(" + b + "x+\\tfrac{" + b * b + "}{2}\\right)$.", "$f_X(" + s + ")=" + nf(c, 5) + "\\times" + nf(b * s + b * b / 2, 3) + "=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const [al, be] = pick2(r, [1, 2, 3, 4, 5]), q0 = "$f_{XY}(x,y)=c\\,e^{-(" + cf(al) + "x+" + cf(be) + "y)}$ for $x\\gt0,\\ y\\gt0$, and 0 otherwise. ", sub = ri(r, 0, 2);
        if (sub === 0) return { w: 6, q: q0 + "Find $c$.", v: al * be, dp: 0, steps: ["$\\int_0^\\infty e^{-" + cf(al) + "x}dx=\\tfrac1{" + al + "}$ and $\\int_0^\\infty e^{-" + cf(be) + "y}dy=\\tfrac1{" + be + "}$.", "$c\\cdot\\tfrac1{" + al + "}\\cdot\\tfrac1{" + be + "}=1\\Rightarrow c=" + al * be + "$ ($X\\sim$ Exp(" + al + ") and $Y\\sim$ Exp(" + be + ") independent)."] };
        if (sub === 1) { const v = al / (al + be);
          return { w: 6, q: q0 + "Find $P(X\\lt Y)$. " + dpText(3), v, dp: 3, steps: ["$c=" + al * be + "$: independent $X\\sim\\text{Exp}(" + al + ")$, $Y\\sim\\text{Exp}(" + be + ")$.", "$P(X\\lt Y)=\\int_0^\\infty " + al + "e^{-" + cf(al) + "x}\\,P(Y\\gt x)\\,dx=\\int_0^\\infty " + al + "e^{-" + (al + be) + "x}dx$.", "$=\\dfrac{" + al + "}{" + al + "+" + be + "}=" + nf(v, 4) + "$."] }; }
        const s = pk(r, [0.5, 1]), t = pk(r, [0.5, 1]), v = Math.exp(-al * s - be * t);
        return { w: 6, q: q0 + "Find $P(X\\gt" + s + ",\\ Y\\gt" + t + ")$. " + dpText(3), v, dp: 3, steps: ["The density factorises, so $X\\sim\\text{Exp}(" + al + ")$ and $Y\\sim\\text{Exp}(" + be + ")$ are independent.", "$P=e^{-" + al + "\\cdot" + s + "}\\,e^{-" + be + "\\cdot" + t + "}=e^{-" + nf(al * s + be * t) + "}=" + nf(v, 4) + "$."] };
      }
      const a = pk(r, [1, 2]), c = 8 / Math.pow(a, 4), q0 = "$f_{XY}(x,y)=cxy$ on the triangle $0\\le y\\le x\\le" + a + "$, and 0 otherwise. ";
      if (r() < 0.5) return { w: 6, q: q0 + "Find $c$. " + dpText(2), v: c, dp: 2, steps: ["$\\int_0^{" + a + "}\\!\\int_0^{x}cxy\\,dy\\,dx=c\\int_0^{" + a + "}\\tfrac{x^3}{2}dx=\\tfrac{c\\cdot" + Math.pow(a, 4) + "}{8}$.", "$c=\\dfrac{8}{" + Math.pow(a, 4) + "}=" + nf(c) + "$."] };
      const x0 = a * pk(r, [0.25, 0.5, 0.75]), v = c * x0 * x0 * x0 / 2;
      return { w: 6, q: q0 + "Find the marginal density $f_X(" + nf(x0) + ")$. " + dpText(3), v, dp: 3, steps: ["$c=\\tfrac8{" + Math.pow(a, 4) + "}$ from the total integral.", "For fixed $x$, $y$ runs from 0 to $x$: $f_X(x)=\\int_0^x cxy\\,dy=\\tfrac{c\\,x^3}{2}$.", "$f_X(" + nf(x0) + ")=" + nf(v, 4) + "$."] };
    } },

  { id: "condpdf", w: 6, name: "Conditional density", desc: "f(x | y) = f(x, y)/f_Y(y), then a conditional probability",
    gen(r) {
      const type = ri(r, 0, 3);
      if (type === 0) {
        const s = pk(r, [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), y0 = pk(r, [0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), v = (s * s / 2 + y0 * s) / (y0 + 0.5);
        return { w: 6, q: "$f_{XY}(x,y)=x+y$ for $0\\le x,y\\le1$, and 0 otherwise. Find $P(X\\lt" + s + "\\mid Y=" + y0 + ")$. " + dpText(3), v, dp: 3,
          steps: ["$f_Y(y)=\\int_0^1(x+y)\\,dx=\\tfrac12+y$, so $f_{X\\mid Y=y}(x)=\\dfrac{x+y}{y+\\frac12}$ on $[0,1]$.", "$P(X\\lt" + s + "\\mid Y=" + y0 + ")=\\dfrac{\\int_0^{" + s + "}(x+" + y0 + ")dx}{" + y0 + "+0.5}=\\dfrac{" + nf(s * s / 2 + y0 * s, 5) + "}{" + nf(y0 + 0.5) + "}$.", "$=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const x0 = pk(r, [0.5, 0.6, 0.8, 0.9]), t = +(x0 * pk(r, [0.25, 0.5, 0.75])).toFixed(3), v = t * t / (x0 * x0);
        return { w: 6, q: "$f_{XY}(x,y)=8xy$ for $0\\le y\\le x\\le1$, and 0 otherwise. Find $P(Y\\lt" + nf(t) + "\\mid X=" + x0 + ")$. " + dpText(3), v, dp: 3,
          steps: ["$f_X(x)=\\int_0^x 8xy\\,dy=4x^3$.", "$f_{Y\\mid X=x}(y)=\\dfrac{8xy}{4x^3}=\\dfrac{2y}{x^2}$ for $0\\le y\\le x$ (the range depends on $x$).", "$P(Y\\lt" + nf(t) + "\\mid X=" + x0 + ")=\\left(\\tfrac{" + nf(t) + "}{" + x0 + "}\\right)^2=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const c = pk(r, [1, 2, 3, 4]), y0 = c * pk(r, [0.25, 0.5]), L = c - y0, s = +(L * pk(r, [0.25, 0.4, 0.5, 0.6, 0.75])).toFixed(3), v = s / L;
        return { w: 6, q: "$(X,Y)$ is uniform on the triangle $x\\ge0,\\ y\\ge0,\\ x+y\\le" + c + "$. Find $P(X\\lt" + nf(s) + "\\mid Y=" + nf(y0) + ")$. " + dpText(3), v, dp: 3,
          steps: ["The joint density is constant on the triangle, so given $Y=" + nf(y0) + "$, $X$ is uniform on the slice $[0," + c + "-" + nf(y0) + "]=[0," + nf(L) + "]$.", "$P=\\dfrac{" + nf(s) + "}{" + nf(L) + "}=" + nf(v, 4) + "$."] };
      }
      const [a, b] = pk(r, [[2, 2], [2, 3], [3, 2], [2, 4], [4, 2]]), K = a * a * b * b / 4, u = pk(r, [0.25, 0.5, 0.75]), s = a * u, y0 = +(b * pk(r, [0.25, 0.5, 0.75])).toFixed(2), v = u * u;
      return { w: 6, q: "$f_{XY}(x,y)=\\dfrac{xy}{" + K + "}$ for $0\\le x\\le" + a + ",\\ 0\\le y\\le" + b + "$, and 0 otherwise. Find $P(X\\lt" + nf(s) + "\\mid Y=" + nf(y0) + ")$. " + dpText(3), v, dp: 3,
        steps: ["The density factorises on a rectangle: $\\tfrac{2x}{" + a * a + "}\\cdot\\tfrac{2y}{" + b * b + "}$, so $X$ and $Y$ are independent.", "Then $f_{X\\mid Y=y}(x)=f_X(x)=\\tfrac{2x}{" + a * a + "}$, whatever the value of $y$.", "$P(X\\lt" + nf(s) + ")=\\left(\\tfrac{" + nf(s) + "}{" + a + "}\\right)^2=" + nf(v, 4) + "$."] };
    } },

  { id: "uniregion", w: 6, name: "Uniform on a region", desc: "Squares, triangles, quarter discs and steps: density 1/area, marginals, probabilities by area",
    gen(r) {
      const type = ri(r, 0, 4);
      if (type === 0) {
        const L = ri(r, 1, 4), c = L * pk(r, [0.25, 0.5, 0.75]), sub = ri(r, 0, 2), q0 = "$(X,Y)$ is uniform on the square $[0," + L + "]\\times[0," + L + "]$. ";
        if (sub === 0) { const v = 1 - (L - c) * (L - c) / (2 * L * L);
          return { w: 6, q: q0 + "Find $P(X-Y\\lt" + nf(c) + ")$. " + dpText(3), v, dp: 3, steps: ["Density $\\tfrac1{" + L * L + "}$, so probability = area ÷ " + L * L + ".", "The complement $x-y\\ge" + nf(c) + "$ is a triangle with legs $" + nf(L - c) + "$: area $\\tfrac12(" + nf(L - c) + ")^2=" + nf((L - c) * (L - c) / 2, 4) + "$.", "$P=1-\\dfrac{" + nf((L - c) * (L - c) / 2, 4) + "}{" + L * L + "}=" + nf(v, 4) + "$."] }; }
        if (sub === 1) { const v = 1 - (L - c) * (L - c) / (L * L);
          return { w: 6, q: q0 + "Find $P(|X-Y|\\lt" + nf(c) + ")$. " + dpText(3), v, dp: 3, steps: ["The complement is two corner triangles, each with legs $" + nf(L - c) + "$: total area $(" + nf(L - c) + ")^2$.", "$P=1-\\dfrac{" + nf((L - c) * (L - c), 4) + "}{" + L * L + "}=" + nf(v, 4) + "$."] }; }
        const v = c * c / (2 * L * L);
        return { w: 6, q: q0 + "Find $P(X+Y\\lt" + nf(c) + ")$. " + dpText(3), v, dp: 3, steps: ["$x+y\\lt" + nf(c) + "$ cuts off a corner triangle with legs $" + nf(c) + "$: area $\\tfrac12(" + nf(c) + ")^2$.", "$P=\\dfrac{" + nf(c * c / 2, 4) + "}{" + L * L + "}=" + nf(v, 4) + "$."] };
      }
      if (type === 1) {
        const c = pk(r, [2, 3, 4, 6]), sub = ri(r, 0, 2), q0 = "$(X,Y)$ is uniform on the triangle $x\\gt0,\\ y\\gt0,\\ x+y\\lt" + c + "$. ";
        if (sub === 0) { const v = 2 / (c * c);
          return { w: 6, q: q0 + "Find the value of the joint density inside the triangle. " + dpText(3), v, dp: 3, steps: ["Area of the triangle $=\\tfrac12\\cdot" + c + "\\cdot" + c + "=" + nf(c * c / 2) + "$.", "Uniform means density $=\\tfrac1{\\text{area}}=" + nf(v, 4) + "$."] }; }
        const x0 = c * pk(r, [0.25, 0.5, 0.75]);
        if (sub === 1) { const v = 2 * (c - x0) / (c * c);
          return { w: 6, q: q0 + "Find the marginal density $f_X(" + nf(x0) + ")$. " + dpText(3), v, dp: 3, steps: ["Density $\\tfrac{2}{" + c * c + "}$ on the triangle.", "$f_X(x)=\\int_0^{" + c + "-x}\\tfrac2{" + c * c + "}dy=\\tfrac{2(" + c + "-x)}{" + c * c + "}$: not uniform.", "$f_X(" + nf(x0) + ")=" + nf(v, 4) + "$."] }; }
        const v = 1 - ((c - x0) / c) ** 2;
        return { w: 6, q: q0 + "Find $P(X\\lt" + nf(x0) + ")$. " + dpText(3), v, dp: 3, steps: ["The part with $x\\ge" + nf(x0) + "$ is a smaller triangle with legs $" + nf(c - x0) + "$.", "$P(X\\ge" + nf(x0) + ")=\\left(\\tfrac{" + nf(c - x0) + "}{" + c + "}\\right)^2$ (ratio of similar triangles).", "$P(X\\lt" + nf(x0) + ")=" + nf(v, 4) + "$."] };
      }
      if (type === 2) {
        const R = pk(r, [2, 3, 4]), q0 = "$(X,Y)$ is uniform on the quarter disc $x^2+y^2\\lt" + R * R + ",\\ x\\gt0,\\ y\\gt0$. ";
        if (r() < 0.5) {
          const opts = [[1, 1], [1, 1.5], [1, 2], [2, 2], [1, 3], [2, 3]].filter(([u, w]) => u * u + w * w <= R * R), [u, w] = pk(r, opts), v = 4 * u * w / (Math.PI * R * R);
          return { w: 6, q: q0 + "Find $P(X\\lt" + u + ",\\ Y\\lt" + w + ")$. " + dpText(3), v, dp: 3, steps: ["Area of the quarter disc $=\\tfrac{\\pi\\cdot" + R * R + "}{4}$, so the density is $\\tfrac{4}{" + R * R + "\\pi}$.", "$" + u + "^2+" + w + "^2\\le" + R * R + "$, so the whole rectangle $[0," + u + "]\\times[0," + w + "]$ lies inside the disc: area $" + nf(u * w) + "$.", "$P=\\dfrac{4\\cdot" + nf(u * w) + "}{" + R * R + "\\pi}=" + nf(v, 4) + "$."] };
        }
        const x0 = R * pk(r, [0.25, 0.5, 0.75]), v = 4 * Math.sqrt(R * R - x0 * x0) / (Math.PI * R * R);
        return { w: 6, q: q0 + "Find the marginal density $f_X(" + nf(x0) + ")$. " + dpText(3), v, dp: 3, steps: ["Density $\\tfrac{4}{" + R * R + "\\pi}$ on the quarter disc.", "For fixed $x$, $y$ runs from 0 to $\\sqrt{" + R * R + "-x^2}$: $f_X(x)=\\dfrac{4\\sqrt{" + R * R + "-x^2}}{" + R * R + "\\pi}$.", "$f_X(" + nf(x0) + ")=\\dfrac{4\\sqrt{" + nf(R * R - x0 * x0, 4) + "}}{" + R * R + "\\pi}=" + nf(v, 4) + "$."] };
      }
      if (type === 3) {
        const a = ri(r, 1, 3), b = ri(r, 1, 3), [h1, h2] = pick2(r, [1, 2, 3]), A = a * h1 + b * h2, sub = ri(r, 0, 2);
        const q0 = "$(X,Y)$ is uniform on the region made of the rectangles $[0," + a + "]\\times[0," + h1 + "]$ and $[" + a + "," + (a + b) + "]\\times[0," + h2 + "]$. ";
        if (sub === 0) { const v = a * h1 / A;
          return { w: 6, q: q0 + "Find $P(X\\lt" + a + ")$. " + dpText(3), v, dp: 3, steps: ["Total area $=" + a + "\\cdot" + h1 + "+" + b + "\\cdot" + h2 + "=" + A + "$.", "$P(X\\lt" + a + ")=\\dfrac{\\text{area of the first rectangle}}{" + A + "}=\\dfrac{" + a * h1 + "}{" + A + "}=" + nf(v, 4) + "$."] }; }
        if (sub === 1) { const lo = Math.min(h1, h2), y0 = r() < 0.5 ? lo / 2 : (lo + Math.max(h1, h2)) / 2, wid = y0 < lo ? a + b : (h1 > h2 ? a : b), v = wid / A;
          return { w: 6, q: q0 + "Find the marginal density $f_Y(" + nf(y0) + ")$. " + dpText(3), v, dp: 3, steps: ["Density $\\tfrac1{" + A + "}$ on the region (total area " + A + ").", "At height $y=" + nf(y0) + "$ the region is " + wid + " wide" + (y0 < lo ? " (both rectangles)" : " (only the taller rectangle)") + ".", "$f_Y(" + nf(y0) + ")=\\dfrac{" + wid + "}{" + A + "}=" + nf(v, 4) + "$."] }; }
        const v = 1 / A;
        return { w: 6, q: q0 + "Find the value $k$ of the joint density on the region. " + dpText(3), v, dp: 3, steps: ["Area $=" + a * h1 + "+" + b * h2 + "=" + A + "$.", "$k=\\tfrac1{" + A + "}=" + nf(v, 4) + "$."] };
      }
      const a1 = ri(r, 0, 2), b1 = a1 + ri(r, 2, 4), a2 = ri(r, 0, 3), b2 = a2 + ri(r, 2, 5), s1 = ri(r, a1, b1 - 1), s2 = ri(r, s1 + 1, b1), t1 = ri(r, a2, b2 - 1), t2 = ri(r, t1 + 1, b2);
      const v = (s2 - s1) / (b1 - a1) * (t2 - t1) / (b2 - a2);
      return { w: 6, q: "$(X,Y)$ is uniform on $[" + a1 + "," + b1 + "]\\times[" + a2 + "," + b2 + "]$. Find $P(" + s1 + "\\lt X\\lt" + s2 + ",\\ " + t1 + "\\lt Y\\lt" + t2 + ")$. " + dpText(3), v, dp: 3,
        steps: ["Density $\\tfrac1{" + (b1 - a1) * (b2 - a2) + "}$; on a rectangle $X$ and $Y$ are independent uniforms.", "$P=\\dfrac{" + (s2 - s1) + "}{" + (b1 - a1) + "}\\cdot\\dfrac{" + (t2 - t1) + "}{" + (b2 - a2) + "}=" + nf(v, 4) + "$."] };
    } }
);
