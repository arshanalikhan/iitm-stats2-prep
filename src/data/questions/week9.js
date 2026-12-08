/* ---------- Practice bank, Week 9: estimators, bias, variance and risk, method of moments, maximum likelihood ---------- */
QS.push(
  { w: 9, t: "num", q: R`$X_1,\dots,X_9$ are i.i.d. with mean $\mu$ and variance 9. Find the risk (MSE) of $\hat\mu=\overline X+1$.`, n: [2, 0.006], e: R`Bias 1, variance $\frac99=1$. Risk $=1^2+1=2$.` },
  { w: 9, t: "msq", q: R`$X_1,X_2,X_3$ are i.i.d. with mean $\mu$. Which estimators of $\mu$ are unbiased?`, o: [R`$\frac{X_1+X_2+X_3}{3}$`, R`$\frac{X_1+2X_2+X_3}{4}$`, R`$\frac{X_1+X_2}{3}$`, R`$X_3$`], a: [0, 1, 3], e: R`An estimator $\sum c_iX_i$ is unbiased when the weights add to 1. $\frac{X_1+X_2}{3}$ has weights adding to $\frac23$.` },
  { w: 9, t: "num", q: R`$X_1,X_2$ are i.i.d. with variance 4. Find $\mathrm{Var}\!\left(\frac{X_1+3X_2}{4}\right)$.`, n: [2.5, 0.006], e: R`$\frac{1+9}{16}\cdot4=2.5$.` },
  { w: 9, t: "num", q: R`A sample from Uniform$(0,\theta)$ has mean 4.5. Find the method of moments estimate of $\theta$.`, n: [9, 0.006], e: R`$E[X]=\frac\theta2$, so $\hat\theta=2\overline X=9$.` },
  { w: 9, t: "num", q: R`A sample from Exp$(\lambda)$ has mean 0.25. Find the method of moments estimate of $\lambda$.`, n: [4, 0.006], e: R`$E[X]=\frac1\lambda$, so $\hat\lambda=\frac1{\overline X}=4$.` },
  { w: 9, t: "num", q: R`A Poisson$(\lambda)$ sample is 2, 0, 3, 1, 4. Find the MLE of $\lambda$.`, n: [2, 0.006], e: R`The Poisson MLE is the sample mean: $\frac{10}{5}=2$.` },
  { w: 9, t: "num", q: R`A Geometric$(p)$ sample (number of trials to the first success) is 2, 4, 3, 7. Find the MLE of $p$.`, n: [0.25, 0.006], e: R`$L=p^4(1-p)^{12}$: $\frac4p=\frac{12}{1-p}$, $\hat p=\frac{4}{16}=0.25$, i.e. $\frac1{\overline X}$.` },
  { w: 9, t: "num", q: R`A sample from Normal$(0,\sigma^2)$ is 1, $-2$, 3, $-2$. Find the MLE of $\sigma^2$.`, n: [4.5, 0.006], e: R`With mean known to be 0, $\hat{\sigma^2}=\frac1n\sum x_i^2=\frac{1+4+9+4}{4}=4.5$.` },
  { w: 9, t: "mcq", q: R`$X$ takes values 0, 1, 2 with probabilities $\theta$, $\theta$, $1-2\theta$. A sample has mean 1.4. The method of moments estimate of $\theta$ is`, o: [R`0.2`, R`0.3`, R`0.4`, R`0.6`], a: [0], e: R`$E[X]=\theta+2-4\theta=2-3\theta=1.4$, so $\theta=0.2$.` },
  { w: 9, t: "mcq", q: R`For i.i.d. samples, which divisor makes $\frac1{d}\sum(X_i-\overline X)^2$ an unbiased estimator of $\sigma^2$?`, o: [R`$n$`, R`$n-1$`, R`$n+1$`, R`$n-2$`], a: [1], e: R`$E\left[\sum(X_i-\overline X)^2\right]=(n-1)\sigma^2$.` }
);
