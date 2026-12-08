/* ---------- Graded assignments: answers and method notes, added only after each deadline ---------- */
// Question text is not reproduced: students open the paper on Seek and follow along by question number.
// A week's items are added to this file only after its deadline (tests/check_data.js fails otherwise).
// Week: w, title, due (ISO, IST), tentative (date not yet on Seek), topics, items.
// Item: q = question number(s), mk = marks, p = past-quiz pattern code (optional), topic, idea, work, ans,
//       twin = an original practice question in the practice-bank format (new numbers and settings).
const GA = [
  {
    w: 1, title: "Graded Assignment 1", due: "2026-10-11T23:59:00+05:30",
    topics: "Joint, marginal and conditional PMFs; more than two random variables",
    items: [
      {
        q: "1", mk: 1, p: "J2", topic: "Conditional probability from a formula PMF",
        idea: R`The condition $Y\gt1$ is just $Y=2$ here. Divide the joint probability by the probability of the condition.`,
        work: R`$f_{XY}(1,2)=\tfrac{5}{36}$ and $P(Y=2)=\tfrac{2+5+8}{36}=\tfrac{15}{36}$, so $P(0\lt X\lt2\mid Y\gt1)=\tfrac{5}{15}$.`,
        ans: R`$\tfrac13\approx0.33$ (Seek accepts 0.30 to 0.36)`,
        twin: { w: 1, t: "num", q: R`$f_{XY}(x,y)=\dfrac{2x+y}{27}$ for $x,y\in\{0,1,2\}$. Find $P(X=2\mid Y\ge1)$. Enter the answer correct to two decimal places.`, n: [0.5238, 0.006], e: R`$P(X=2,Y\ge1)=\tfrac{5+6}{27}$ and $P(Y\ge1)=\tfrac{9+12}{27}$. The ratio is $\tfrac{11}{21}=0.52$.` }
      },
      {
        q: "2", mk: 1, p: "J3", topic: "Joint PMF of heads and the first-head toss",
        idea: R`List the 8 outcomes and record (number of heads, toss of the first head) for each.`,
        work: R`TTT gives $(0,0)$. First head on toss 1 leaves two free tosses: $f(1,1)=\tfrac18$, $f(2,1)=\tfrac28$, $f(3,1)=\tfrac18$. First head on toss 2 (TH then one free toss): $f(1,2)=f(2,2)=\tfrac18$. TTH: $f(1,3)=\tfrac18$.`,
        ans: R`Option (b): its $Y=1$ row reads $\tfrac18,\tfrac14,\tfrac18$ for $X=1,2,3$.`,
        twin: { w: 1, t: "num", q: R`Four fair coins are tossed. $X$ is the number of heads and $Y$ is the toss on which the first head appears ($Y=0$ if there is none). Find $f_{XY}(2,2)$. Enter the answer correct to three decimal places.`, n: [0.125, 0.0006], e: R`First head on toss 2 means T then H. Exactly one more head among tosses 3 and 4: 2 ways. $\tfrac{2}{16}=0.125$.` }
      },
      {
        q: "3", mk: 1, p: "J3", topic: "Event probability in a coin-scoring game",
        idea: R`Enumerate the 8 outcomes. "Fewer than three heads" removes HHH; "score 1 or less" keeps a first head on toss 1, or no head at all.`,
        work: R`HHT, HTH and HTT score 1, and TTT scores $-1$: 4 of the 8 outcomes.`,
        ans: R`$0.5$`,
        twin: { w: 1, t: "num", q: R`Three fair coins are tossed. You score 3, 2 or 1 point if the first head is on toss 1, 2 or 3, and $-2$ if no head appears. $X$ is the number of heads and $Y$ the score. Find $P(X\le1,\,Y\ge1)$. Enter the answer correct to three decimal places.`, n: [0.375, 0.0006], e: R`$X\le1$: HTT ($Y=3$), THT ($2$), TTH ($1$), TTT ($-2$). Three of them score at least 1: $\tfrac38=0.375$.` }
      },
      {
        q: "4", mk: 0, p: "J4", topic: "Conditional PMF: jobs assigned to firms",
        idea: R`Each job goes to A, B or C with probability $\tfrac13$, independently. Condition on B getting no job.`,
        work: R`$P(Y=0)=\left(\tfrac23\right)^2=\tfrac49$ and $P(X=2,Y=0)=\left(\tfrac13\right)^2=\tfrac19$, so $f_{X|Y=0}(2)=\tfrac{1/9}{4/9}$.`,
        ans: R`$0.25$ (Seek accepts 0.23 to 0.27; this question carries 0 marks on Seek)`,
        twin: { w: 1, t: "num", q: R`Two jobs are each given to one of four firms A, B, C, D, uniformly at random and independently. $X$ is the number of jobs for A and $Y$ the number for B. Find $f_{X|Y=0}(1)$. Enter the answer correct to three decimal places.`, n: [0.4444, 0.0006], e: R`$P(Y=0)=\left(\tfrac34\right)^2=\tfrac{9}{16}$ and $P(X=1,Y=0)=2\cdot\tfrac14\cdot\tfrac24=\tfrac{4}{16}$. The ratio is $\tfrac49=0.444$.` }
      },
      {
        q: "5", mk: 1, p: "J1", topic: "Missing cell, then a conditional",
        idea: R`Find $k$ from the total, then condition on the $X=1$ column.`,
        work: R`$k=1-\left(\tfrac14+\tfrac18+\tfrac14+0+\tfrac18\right)=\tfrac14$. $f_X(1)=\tfrac18+\tfrac14+\tfrac18=\tfrac12$, so $f_{Y|X=1}(2)=\tfrac{1/4}{1/2}$.`,
        ans: R`$0.5$`,
        twin: { w: 1, t: "num", q: R`The joint PMF of $X$ and $Y$ is` + T(R`Y \ X|0|1`, R`1|$\tfrac16$|$\tfrac1{12}$`, R`2|$\tfrac16$|$k$`, R`3|$\tfrac1{12}$|$\tfrac14$`) + R`Find $f_{Y|X=1}(2)$. Enter the answer correct to three decimal places.`, n: [0.4286, 0.0006], e: R`$k=1-\tfrac{2+2+1+1+3}{12}=\tfrac14$. $f_X(1)=\tfrac1{12}+\tfrac14+\tfrac14=\tfrac7{12}$, so $\tfrac{3/12}{7/12}=\tfrac37=0.429$.` }
      },
      {
        q: "6", mk: 1, p: "J4", topic: "Conditional from a table with a zero cell",
        idea: R`Given three drinks, only one sandwich count has positive probability.`,
        work: R`$f_{X|Y=3}(2)=\dfrac{0.05}{0+0.05}$.`,
        ans: R`$1$`,
        twin: { w: 1, t: "num", q: R`The joint PMF of the numbers of sandwiches $X$ and drinks $Y$ bought by a customer is` + T(R`Y \ X|1|2|3`, "1|0.30|0.15|0.05", "2|0.10|0.25|0.15") + R`Find $P(X=3\mid Y=2)$. Enter the answer correct to two decimal places.`, n: [0.3, 0.006], e: R`$P(Y=2)=0.10+0.25+0.15=0.5$, so $\tfrac{0.15}{0.5}=0.3$.` }
      },
      {
        q: "7", mk: 1, p: "J3", topic: "Two-stage experiment: a card, then balls",
        idea: R`Total probability over the first stage: face card ($\tfrac{12}{52}$) or not ($\tfrac{40}{52}$).`,
        work: R`Bag A, two balls: $P(\text{1 red})=\dfrac{6\cdot9}{\binom{15}{2}}=\dfrac{54}{105}$. Bag B, three balls: $\dfrac{8\binom{12}{2}}{\binom{20}{3}}=\dfrac{528}{1140}$. So $f_Y(1)=\tfrac{12}{52}\cdot\tfrac{54}{105}+\tfrac{40}{52}\cdot\tfrac{528}{1140}=0.1187+0.3563$.`,
        ans: R`$0.475$, entered as 0.47 or 0.48 (Seek accepts 0.45 to 0.49)`,
        twin: { w: 1, t: "num", q: R`A fair die is rolled. On a 1 or 2, two balls are drawn without replacement from a bag with 5 red and 5 black balls; otherwise two balls are drawn from a bag with 3 red and 7 black balls. $Y$ is the number of red balls drawn. Find $f_Y(1)$. Enter the answer correct to two decimal places.`, n: [0.4963, 0.006], e: R`$\tfrac13\cdot\tfrac{5\cdot5}{45}+\tfrac23\cdot\tfrac{3\cdot7}{45}=\tfrac{25+42}{135}=0.496$.` }
      },
      {
        q: "8", mk: 1, p: "J5", topic: "Chain rule with three variables",
        idea: R`A conditional on $(Y,Z)$ must be multiplied by the joint PMF of $(Y,Z)$.`,
        work: R`$f_{X|(Y=y,Z=z)}(x)=\dfrac{f_{XYZ}(x,y,z)}{f_{YZ}(y,z)}$, so $f_{XYZ}=f_{X|(Y,Z)}\,f_{YZ}$ always holds. Replacing $f_{YZ}$ by $f_Yf_Z$ needs $Y,Z$ independent, and the other two options multiply by the wrong factors.`,
        ans: R`Option (b) only`,
        twin: { w: 1, t: "msq", q: R`Which of these hold for all discrete $X$, $Y$, $Z$ (wherever the conditionals are defined)?`, o: [R`$f_{XYZ}(x,y,z)=f_{Z|(X=x,Y=y)}(z)\,f_{XY}(x,y)$`, R`$f_{XYZ}(x,y,z)=f_{X|Y=y}(x)\,f_{Y|Z=z}(y)\,f_Z(z)$`, R`$f_{XYZ}(x,y,z)=f_{X|(Y=y,Z=z)}(x)\,f_{Y|Z=z}(y)\,f_Z(z)$`, R`$f_{XY}(x,y)=f_{X|Y=y}(x)\,f_X(x)$`], a: [0, 2], e: R`Chain rule: condition each variable on all the ones already placed. (b) drops $Z$ from the condition on $X$; (d) should multiply by $f_Y(y)$.` }
      },
      {
        q: "9", mk: 1, p: "J2", topic: "Formula PMF with two unknowns",
        idea: R`Two equations: the total is 1, and the given event has probability $\tfrac47$.`,
        work: R`Over $0\le x\le2$, $0\le y\le3$: $\sum(bx+y)=12b+18$, so $a(12b+18)=1$. The event $X\ge1,\,Y\le2$ gives $a(9b+6)=\tfrac47$. Solving: $b=2$ and $a=\tfrac1{42}$, so $f_{XY}(x,y)=\tfrac{2x+y}{42}$ and $f_{XY}(0,2)=\tfrac{2}{42}$.`,
        ans: R`$\tfrac1{21}\approx0.05$ (Seek accepts 0.03 to 0.07)`,
        twin: { w: 1, t: "num", q: R`$f_{XY}(x,y)=a(x+by)$ for integers $0\le x\le2$ and $0\le y\le2$, and $P(Y=0)=\tfrac19$. Find $f_{XY}(2,1)$. Enter the answer correct to two decimal places.`, n: [0.1481, 0.006], e: R`$P(Y=0)=a(0+1+2)=3a=\tfrac19$, so $a=\tfrac1{27}$. The total is $a(9+9b)=1$, so $b=2$. Then $f_{XY}(2,1)=\tfrac{2+2}{27}=0.15$.` }
      },
      {
        q: "10", mk: 1, p: "J4", topic: "Heads before the first tail, given the total",
        idea: R`$Y=0$ means the first toss is a tail. Given $X=2$, every placement of the two heads is equally likely.`,
        work: R`Both heads must land in tosses 2 to 8: $\binom72=21$ of $\binom82=28$ placements. (For $n$ tosses the answer is $\tfrac{n-2}{n}$.)`,
        ans: R`$0.75$ (Seek accepts 0.73 to 0.77)`,
        twin: { w: 1, t: "num", q: R`A fair coin is tossed 6 times. $X$ is the number of heads and $Y$ the number of heads before the first tail. Find $f_{Y|X=3}(1)$. Enter the answer correct to two decimal places.`, n: [0.3, 0.006], e: R`$Y=1$ means H then T. The other 2 heads go in tosses 3 to 6: $\binom42=6$ of $\binom63=20$ placements, so $0.3$.` }
      },
      {
        q: "11", mk: 1, p: "J3", topic: "Committee: joint count of two groups",
        idea: R`All $\binom{18}{2}$ committees are equally likely; count those with one A and one B member.`,
        work: R`$\dfrac{7\cdot6}{\binom{18}{2}}=\dfrac{42}{153}$.`,
        ans: R`$0.2745$, entered as 0.27 (Seek accepts 0.25 to 0.29)`,
        twin: { w: 1, t: "num", q: R`A committee of 3 is chosen at random from 5 members of party A, 4 of party B and 3 of party C. $X$ is the number of A members and $Y$ the number of B members. Find $f_{XY}(2,1)$. Enter the answer correct to two decimal places.`, n: [0.1818, 0.006], e: R`$\dfrac{\binom52\binom41}{\binom{12}3}=\dfrac{40}{220}=0.18$.` }
      },
      {
        q: "12", mk: 1, p: "J3", topic: "Counts of two faces: multinomial",
        idea: R`Each roll is a "1", a "6" or something else ($\tfrac46$): a multinomial count.`,
        work: R`$\dfrac{5!}{1!\,1!\,3!}\left(\tfrac16\right)\left(\tfrac16\right)\left(\tfrac46\right)^3=20\cdot\dfrac{64}{7776}$.`,
        ans: R`$0.1646$, entered as 0.165 (Seek accepts 0.162 to 0.166)`,
        twin: { w: 1, t: "num", q: R`A fair die is rolled 6 times. $X$ is the number of 1s and $Y$ the number of 6s. Find $P(X=2,\,Y=1)$. Enter the answer correct to three decimal places.`, n: [0.0823, 0.0006], e: R`$\dfrac{6!}{2!\,1!\,3!}\left(\tfrac16\right)^2\left(\tfrac16\right)\left(\tfrac46\right)^3=60\cdot\dfrac{64}{46656}=0.082$.` }
      },
      {
        q: "13", mk: 1, p: "J1", topic: "Marginal of X for a uniform set of points",
        idea: R`Count the integer points: for each $y\in\{-1,0,1\}$, $x+y$ takes 5 values, so there are 15 equally likely points.`,
        work: R`$x=\pm3$ has 1 point, $x=\pm2$ has 2, and $x\in\{-1,0,1\}$ has 3.`,
        ans: R`Option (b): $\tfrac1{15},\tfrac2{15},\tfrac3{15}$ rising to the middle`,
        twin: { w: 1, t: "num", q: R`$(X,Y)$ is uniform over the integer points with $0\le y\le2$ and $-1\le x-y\le1$. Find $f_X(2)$. Enter the answer correct to three decimal places.`, n: [0.2222, 0.0006], e: R`There are 9 points (3 for each $y$). $x=2$ occurs for $y=1$ and $y=2$: $\tfrac29=0.222$.` }
      },
      {
        q: "14", mk: 1, p: "J1", topic: "Marginal of Y for the same points",
        idea: R`Each $y$ has the same number of points.`,
        work: R`5 points for each of $y=-1,0,1$: $\tfrac5{15}$ each.`,
        ans: R`Option (b): uniform, $\tfrac13$ on $\{-1,0,1\}$`
      },
      {
        q: "15–18", mk: 4, p: "J2", topic: "Fill-in set I: normalising a formula PMF",
        idea: R`The blanks rebuild the sum of the PMF over its four points.`,
        work: R`A is the summand $f_{X,Y}(x,y)$ (option 4). B is the missing term $f_{X,Y}(0,2)$ (option 1). C is $f_{X,Y}(1,1)=\tfrac4k$ (option 9). D: $\tfrac{1+2+4+5}{k}=1$ gives $k=12$ (option 8).`,
        ans: R`A 4, B 1, C 9, D 8`,
        twin: { w: 1, t: "num", q: R`$f_{XY}(x,y)=\dfrac{x+2y}{k}$ for $x\in\{0,1\}$ and $y\in\{1,2\}$. Find $k$.`, n: [14, 0.01], e: R`$\tfrac{2+4+3+5}{k}=1$, so $k=14$.` }
      },
      {
        q: "19–22", mk: 4, p: "J4", topic: "Fill-in set II: a conditional PMF",
        idea: R`$f_{X|Y=y}(x)$ is the joint PMF divided by the marginal of $Y$.`,
        work: R`A is $f_{X,Y}(x,y)$ (option 3) and B is $f_Y(y)$ (option 2). C: $f_Y(2)=\tfrac{2+5}{12}=\tfrac7{12}$ (option 5). D: $\tfrac{5/12}{7/12}=\tfrac57$ (option 6).`,
        ans: R`A 3, B 2, C 5, D 6`,
        twin: { w: 1, t: "num", q: R`$f_{XY}(x,y)=\dfrac{x+2y}{14}$ for $x\in\{0,1\}$ and $y\in\{1,2\}$. Find $f_{X|Y=2}(1)$. Enter the answer correct to two decimal places.`, n: [0.5556, 0.006], e: R`$f_Y(2)=\tfrac{4+5}{14}$, so $f_{X|Y=2}(1)=\tfrac{5/14}{9/14}=\tfrac59=0.56$.` }
      }
    ]
  },
  {
    w: 2, title: "Graded Assignment 2", due: "2026-10-18T23:59:00+05:30",
    topics: "Independence, functions of random variables, sums, maximum and minimum",
    items: [
      {
        q: "1", mk: 1, p: "W0", topic: "Memoryless geometric",
        idea: R`After 3 failed runs the remaining wait is a fresh geometric: $P(X\gt5\mid X\gt3)=P(X\gt2)$.`,
        work: R`$(1-0.15)^2=0.85^2=0.7225$.`,
        ans: R`$0.72$ (Seek accepts 0.69 to 0.75)`,
        twin: { w: 2, t: "num", q: R`Each trial succeeds with probability 0.2, independently. There has been no success in the first 2 trials. Find the probability that the first success comes after trial 6. Enter the answer correct to two decimal places.`, n: [0.4096, 0.006], e: R`Memoryless: $P(X\gt6\mid X\gt2)=P(X\gt4)=0.8^4=0.41$.` }
      },
      {
        q: "2", mk: 1, p: "I1", topic: "Fill a table, then test independence",
        idea: R`The row total gives $a$, the given relation gives $b$, and the grand total gives $k$.`,
        work: R`$a=\tfrac38-\tfrac18=\tfrac14$, $b=2a=\tfrac12$, $k=1-\tfrac38-\tfrac12=\tfrac18$. Both variables then have marginal $\left(\tfrac38,\tfrac58\right)$, so $f_X(2)=f_Y(2)$ and $f_X(1)=f_Y(1)$. But $f_{XY}(1,1)=\tfrac14\ne\tfrac38\cdot\tfrac38$, so they are not independent.`,
        ans: R`Options (a) and (d)`,
        twin: { w: 2, t: "msq", q: R`The joint PMF of $X$ and $Y$ is` + T(R`Y \ X|1|2`, R`1|$a$|$\tfrac16$`, R`2|$k$|$b$`) + R`with $P(Y=1)=\tfrac12$ and $b=\tfrac a2$. Which are true?`, o: [R`$f_X(1)=f_Y(1)$`, R`$k=\tfrac13$`, R`$X$ and $Y$ are independent`, R`$f_{X|Y=2}(2)=\tfrac12$`], a: [1, 2], e: R`$a=\tfrac12-\tfrac16=\tfrac13$, $b=\tfrac16$, $k=1-\tfrac12-\tfrac16=\tfrac13$. $f_X=\left(\tfrac23,\tfrac13\right)$ and $f_Y=\left(\tfrac12,\tfrac12\right)$, and every cell is the product, so they are independent. $f_{X|Y=2}(2)=\tfrac{1/6}{1/2}=\tfrac13$.` }
      },
      {
        q: "3", mk: 1, p: "M1", topic: "CDF of the minimum",
        idea: R`Work with tails: the minimum exceeds $t$ only if both variables do.`,
        work: R`$1-F_Z=(1-F_X)(1-F_Y)$, so $F_Z=F_X+F_Y-F_XF_Y$.`,
        ans: R`Option (d)`,
        twin: { w: 2, t: "mcq", q: R`$X$ and $Y$ are independent with CDFs $F_X$ and $F_Y$. The CDF of $\max(X,Y)$ is`, o: [R`$\max(F_X,F_Y)$`, R`$F_XF_Y$`, R`$F_X+F_Y-F_XF_Y$`, R`$1-F_XF_Y$`], a: [1], e: R`$\max(X,Y)\le t$ needs both to be at most $t$: $F_X(t)F_Y(t)$. For the minimum you use tails instead.` }
      },
      {
        q: "4", mk: 1, p: "I1", topic: "Which joint table is independent?",
        idea: R`Find both marginals and test every cell. One failing cell (often a zero with non-zero margins) rules a table out.`,
        work: R`Only the $3\times2$ table works: $f_X=(0.25,0.5,0.25)$, $f_Y=(0.4,0.6)$, and every cell is the product, e.g. $0.5\times0.6=0.30$. Each other table has a cell that fails.`,
        ans: R`Option (e)`,
        twin: { w: 2, t: "num", q: R`$X$ and $Y$ are independent, and part of their joint PMF is` + T(R`X \ Y|0|1|2`, "0|0.06|0.12|?", "1|0.14|?|?") + R`Find $f_{XY}(1,2)$. Enter the answer correct to two decimal places.`, n: [0.28, 0.006], e: R`Column $Y=0$ gives $f_X(0):f_X(1)=0.06:0.14$, so $f_X=(0.3,0.7)$. Then $f_Y(0)=\tfrac{0.06}{0.3}=0.2$, $f_Y(1)=\tfrac{0.12}{0.3}=0.4$, $f_Y(2)=0.4$. So $f_{XY}(1,2)=0.7\times0.4=0.28$.` }
      },
      {
        q: "5", mk: 1, p: "F4", topic: "Conditioning on a Bernoulli sum",
        idea: R`$Z=1$ happens as $(X,Y)=(1,0)$ or $(0,1)$.`,
        work: R`$f_{X|Z=1}(1)=\dfrac{0.2\times0.6}{0.2\times0.6+0.8\times0.4}=\dfrac{0.12}{0.44}$.`,
        ans: R`$\tfrac3{11}\approx0.27$ (Seek accepts 0.25 to 0.29)`,
        twin: { w: 2, t: "num", q: R`$X\sim$ Bernoulli($0.3$) and $Y\sim$ Bernoulli($0.6$) are independent, and $Z=X+Y$. Find $f_{X|Z=1}(1)$. Enter the answer correct to two decimal places.`, n: [0.2222, 0.006], e: R`$\dfrac{0.3\times0.4}{0.3\times0.4+0.7\times0.6}=\dfrac{0.12}{0.54}=0.22$.` }
      },
      {
        q: "6", mk: 1, p: "F3", topic: "PMF of X + Y",
        idea: R`The joint PMF factorises: $f_{XY}=\tfrac34\left(\tfrac14\right)^x\cdot\tfrac34\left(\tfrac14\right)^y$, and every pair with $x+y=k$ has the same probability.`,
        work: R`There are $k+1$ such pairs, each with probability $\tfrac{9}{16\cdot4^k}$.`,
        ans: R`Option (b): $(k+1)\dfrac{9}{16\cdot4^k}$`,
        twin: { w: 2, t: "num", q: R`$f_{XY}(x,y)=\dfrac{4}{9\cdot3^{x+y}}$ for $x,y\in\{0,1,2,\dots\}$. Find $P(X+Y=2)$. Enter the answer correct to two decimal places.`, n: [0.1481, 0.006], e: R`Three pairs $(0,2),(1,1),(2,0)$, each $\tfrac{4}{81}$: $\tfrac{12}{81}=0.15$.` }
      },
      {
        q: "7", mk: 1, p: "M1", topic: "PMF of the maximum",
        idea: R`Either both equal $k$, or one equals $k$ and the other is smaller. (Equivalently $F(k)^2-F(k-1)^2$ with $F(k)=1-4^{-(k+1)}$.)`,
        work: R`$P(X=Y=k)=\tfrac{9}{16\cdot4^{2k}}$ and $2P(X=k)P(Y\lt k)=2\cdot\tfrac{3}{4^{k+1}}\left(1-4^{-k}\right)=\tfrac{3(4^k-1)}{2\cdot4^{2k}}$. The range starts at $k=0$, where the answer is $\tfrac9{16}$.`,
        ans: R`Option (c), for $k=0,1,2,\dots$`,
        twin: { w: 2, t: "num", q: R`$f_{XY}(x,y)=\dfrac{4}{9\cdot3^{x+y}}$ for $x,y\in\{0,1,2,\dots\}$. Find $P(\max(X,Y)=1)$. Enter the answer correct to two decimal places.`, n: [0.3457, 0.006], e: R`$X$ and $Y$ are i.i.d. with $F(k)=1-3^{-(k+1)}$. $F(1)^2-F(0)^2=\tfrac{64}{81}-\tfrac{36}{81}=\tfrac{28}{81}=0.35$.` }
      },
      {
        q: "8", mk: 1, p: "F2", topic: "Difference of two dice",
        idea: R`Count ordered pairs with $x-y=3$.`,
        work: R`$(4,1),(5,2),(6,3)$: $\tfrac3{36}$.`,
        ans: R`$\tfrac1{12}\approx0.08$ (Seek accepts 0.07 to 0.09)`,
        twin: { w: 2, t: "num", q: R`Two fair four-sided dice (faces 1 to 4) are rolled, and $Z=X-Y$. Find $f_Z(1)$. Enter the answer correct to three decimal places.`, n: [0.1875, 0.0006], e: R`$(2,1),(3,2),(4,3)$: $\tfrac3{16}=0.1875$.` }
      },
      {
        q: "9", mk: 1, p: "F3", topic: "Sum of two geometrics",
        idea: R`$P(Z=n)=(n-1)p^2(1-p)^{n-2}$ for $n\ge2$. Compare consecutive values.`,
        work: R`$P(Z=17)\lt P(Z=18)\iff16\lt17(1-p)\iff p\lt\tfrac1{17}=0.0588$.`,
        ans: R`Option (d): $p\lt0.059$`,
        twin: { w: 2, t: "num", q: R`$X$ and $Y$ are i.i.d. Geometric($p$) and $Z=X+Y$. For which $p$ is $P(Z=10)=P(Z=11)$? Enter the answer correct to two decimal places.`, n: [0.1, 0.006], e: R`$9p^2(1-p)^8=10p^2(1-p)^9$ gives $1-p=0.9$, so $p=0.1$. For smaller $p$, $P(Z=10)\lt P(Z=11)$.` }
      },
      {
        q: "10", mk: 1, p: "M1", topic: "Exactly one equals 2 and exactly one equals 4",
        idea: R`Choose which variable is 2 and which is 4 ($3\times2=6$ ways); the third must be neither.`,
        work: R`$p_2=2e^{-2}=0.2707$ and $p_4=\tfrac23e^{-2}=0.0902$, so $6\,p_2\,p_4\,(1-p_2-p_4)=0.0936$.`,
        ans: R`$0.094$ (Seek accepts 0.091 to 0.095)`,
        twin: { w: 2, t: "num", q: R`$X_1,X_2,X_3$ are i.i.d. Poisson($1$). Find the probability that exactly one of them equals 0 and exactly one equals 1. Enter the answer correct to three decimal places.`, n: [0.2146, 0.0006], e: R`$p_0=p_1=e^{-1}=0.3679$. $6\,p_0\,p_1\,(1-p_0-p_1)=6(0.1353)(0.2642)=0.215$.` }
      },
      {
        q: "11", mk: 1, p: "F2", topic: "$X+Y-XY$ is \"X or Y\"",
        idea: R`$Z=0$ only when both are 0.`,
        work: R`$P(Z=0)=0.2\times0.8=0.16$, so $P(Z=1)=0.84$.`,
        ans: R`Option (b): Bernoulli($0.84$)`,
        twin: { w: 2, t: "num", q: R`$X\sim$ Bernoulli($0.7$) and $Y\sim$ Bernoulli($0.4$) are independent, and $Z=X+Y-2XY$. Find $P(Z=1)$. Enter the answer correct to two decimal places.`, n: [0.54, 0.006], e: R`$Z=1$ when exactly one of them is 1: $0.7\times0.6+0.3\times0.4=0.54$.` }
      },
      {
        q: "12", mk: 1, p: "F4", topic: "Geometric given the sum",
        idea: R`For i.i.d. geometrics, $P(X=k\mid X+Y=n)$ is the same for every $k=1,\dots,n-1$.`,
        work: R`$\dfrac{p(1-p)^3\cdot p(1-p)^3}{7p^2(1-p)^6}=\dfrac17$.`,
        ans: R`$\tfrac17\approx0.14$ (Seek accepts 0.13 to 0.15)`,
        twin: { w: 2, t: "num", q: R`$X$ and $Y$ are i.i.d. Geometric($0.3$). Find $P(X=2\mid X+Y=6)$. Enter the answer correct to two decimal places.`, n: [0.2, 0.006], e: R`Given a sum of 6, $X$ is uniform on $\{1,\dots,5\}$: $\tfrac15=0.2$.` }
      },
      {
        q: "13", mk: 1, p: "F4", topic: "Poisson split given the total",
        idea: R`$(Y\mid Z=n)\sim$ Binomial$\left(n,\tfrac{\lambda_Y}{\lambda_X+\lambda_Y}\right)$.`,
        work: R`Binomial($5,\tfrac49$): $\binom54\left(\tfrac49\right)^4\left(\tfrac59\right)=\dfrac{6400}{59049}$.`,
        ans: R`$0.108$ (Seek accepts 0.106 to 0.110)`,
        twin: { w: 2, t: "num", q: R`$X\sim$ Poisson($3$) and $Y\sim$ Poisson($6$) are independent, and $Z=X+Y$. Find $f_{Y|Z=4}(3)$. Enter the answer correct to three decimal places.`, n: [0.3951, 0.0006], e: R`Binomial($4,\tfrac69$): $4\left(\tfrac23\right)^3\left(\tfrac13\right)=\tfrac{32}{81}=0.395$.` }
      },
      {
        q: "14", mk: 1, p: "M1", topic: "Minimum of two dice",
        idea: R`$P(\min=k)=P(\min\ge k)-P(\min\ge k+1)$.`,
        work: R`$\tfrac{25}{36}-\tfrac{16}{36}=\tfrac9{36}$.`,
        ans: R`$0.25$`,
        twin: { w: 2, t: "num", q: R`Two fair dice are rolled. Find the probability that the smaller number is 3. Enter the answer correct to two decimal places.`, n: [0.1944, 0.006], e: R`$\tfrac{16}{36}-\tfrac{9}{36}=\tfrac7{36}=0.19$.` }
      },
      {
        q: "15", mk: 1, p: "I1", topic: "Are U and V independent?",
        idea: R`Look for a pair of values that cannot happen together.`,
        work: R`$U=1$ exactly when $V=1$. So $P(U=1,V=0)=0$, while $P(U=1)P(V=0)=\tfrac49\cdot\tfrac49\ne0$.`,
        ans: R`No (option b)`,
        twin: { w: 2, t: "mcq", q: R`$X$ and $Y$ are i.i.d. Bernoulli($\tfrac12$). $U=1$ if exactly one of them is 1 (otherwise $U=0$), and $V=X$. Are $U$ and $V$ independent?`, o: ["Yes", "No"], a: [0], e: R`All four $(U,V)$ pairs have probability $\tfrac14=\tfrac12\cdot\tfrac12$. With Bernoulli($\tfrac13$) instead it breaks: $P(U=1,V=1)=\tfrac29$ but $P(U=1)P(V=1)=\tfrac4{27}$.` }
      },
      {
        q: "16", mk: 1, topic: "Count of one survey answer",
        idea: R`Each employee picks "Not Applicable" with probability $\tfrac1{16}$, independently: Binomial($n,\tfrac1{16}$).`,
        work: R`$P(\text{exactly }2)=\binom n2\left(\tfrac1{16}\right)^2\left(\tfrac{15}{16}\right)^{n-2}$.`,
        ans: R`Option (c)`,
        twin: { w: 2, t: "num", q: R`Ten people independently choose one of four answers with probabilities $\tfrac12,\tfrac14,\tfrac18,\tfrac18$. Find the probability that exactly 3 choose the last answer. Enter the answer correct to three decimal places.`, n: [0.092, 0.0006], e: R`Binomial($10,\tfrac18$): $\binom{10}3\left(\tfrac18\right)^3\left(\tfrac78\right)^7=0.092$.` }
      },
      {
        q: "17", mk: 1, topic: "Both answers appear: inclusion–exclusion",
        idea: R`Find the chance that at least one of the two answers is missing, then subtract from 1.`,
        work: R`$P(\text{no Flexible})=P(\text{no N/A})=\left(\tfrac{15}{16}\right)^n$ and $P(\text{neither})=\left(\tfrac{14}{16}\right)^n$, so $P(\text{one missing})=2\left(\tfrac{15}{16}\right)^n-\left(\tfrac{14}{16}\right)^n$.`,
        ans: R`Option (c)`,
        twin: { w: 2, t: "num", q: R`Ten people independently choose one of four answers with probabilities $\tfrac12,\tfrac14,\tfrac18,\tfrac18$. Find the probability that the third and the fourth answers each appear at least once. Enter the answer correct to three decimal places.`, n: [0.5302, 0.0006], e: R`$1-\left\{2\left(\tfrac78\right)^{10}-\left(\tfrac68\right)^{10}\right\}=1-(0.5262-0.0563)=0.530$.` }
      },
      {
        q: "18", mk: 1, p: "W0", topic: "Statements about a geometric wait",
        idea: R`Memorylessness: $P(X=n+k\mid X\gt k)=P(X=n)$. The key reads option (a) this way.`,
        work: R`(a) is memorylessness, (b) holds because trials are independent, and (d) holds because the next trial still fails with probability 0.2. (c) is wrong: $P(X=3)=0.8^2\times0.2=0.128$.`,
        ans: R`Options (a), (b) and (d)`,
        twin: { w: 2, t: "msq", q: R`A machine fails on each trial with probability $0.25$, independently, and $X$ is the trial of the first failure. Which are true?`, o: [R`$P(X=2)=0.1875$`, R`$P(X\gt3)\approx0.42$`, R`$P(X=5\mid X\gt2)=P(X=3)$`, R`$P(X=4\mid X\gt2)=0.25$`], a: [0, 1, 2], e: R`$P(X=2)=0.75\times0.25$ and $P(X\gt3)=0.75^3=0.422$. Memorylessness shifts by 2, so $P(X=5\mid X\gt2)=P(X=3)$ and $P(X=4\mid X\gt2)=P(X=2)=0.1875$, not 0.25.` }
      },
      {
        q: "19–24", mk: 6, p: "F2", topic: "Fill-in set: who gets a head first",
        idea: R`Condition on the toss where Aman gets his first head; Deepak must still be waiting.`,
        work: R`A: independent (2). B: Geometric (3). Aman wins outright when $X_1\lt X_2$ (7). Given $X_1=k$ we need $X_2\gt k$ (9), and $P(X_2\gt k)=\left(\tfrac12\right)^k$ (11). Then $\sum_k\left(\tfrac14\right)^k=\tfrac13$ (13).`,
        ans: R`A 2, B 3, C 7, D 9, E 11, F 13`,
        twin: { w: 2, t: "num", q: R`Aman tosses a fair coin until he gets a head; Deepak rolls a fair die until he gets a six. They go at the same time, one attempt each per round. Find the probability that Aman finishes strictly first. Enter the answer correct to two decimal places.`, n: [0.7143, 0.006], e: R`$\sum_k P(X_1=k)P(X_2\gt k)=\sum_k\tfrac12\left(\tfrac12\right)^{k-1}\left(\tfrac56\right)^k=\dfrac{\tfrac12\cdot\tfrac56}{1-\tfrac12\cdot\tfrac56}=\tfrac57=0.71$.` }
      }
    ]
  },
  {
    w: 3, title: "Graded Assignment 3", due: "2026-10-25T23:59:00+05:30",
    topics: "Expectation, variance, covariance and correlation; Markov and Chebyshev bounds",
    items: [
      {
        q: "1", mk: 1, p: "B2", topic: "Chebyshev for a binomial count",
        idea: R`Heads in 10 fair tosses is Binomial(10, 0.5): variance $np(1-p)=2.5$. Chebyshev: $P(|X-\mu|\ge c)\le\frac{\sigma^2}{c^2}$.`,
        work: R`$\frac{2.5}{2^2}=0.625$.`,
        ans: R`$0.63$ (Seek accepts 0.60 to 0.66)`,
        twin: { w: 3, t: "num", q: R`16 fair coins are tossed. Using Chebyshev's inequality, find an upper bound for the probability that the number of heads differs from 8 by 3 or more. Enter the answer correct to two decimal places.`, n: [0.444444, 0.006], e: R`Variance $16\cdot\frac14=4$: $\frac4{9}=0.44$.` }
      },
      {
        q: "2", mk: 1, p: "C1", topic: "Fill the table, then the correlation",
        idea: R`Use the marginals to fill $a,b,c,d$, then $\mathrm{Cov}=E[XY]-E[X]E[Y]$.`,
        work: R`$a=\frac16$, $d=\frac1{18}$, $b=\frac29$, $c=\frac23$. $E[X]=\frac23$, $E[Y]=\frac23$, $E[XY]=1\cdot\frac29+2\cdot\frac19=\frac49=E[X]E[Y]$. So $\mathrm{Cov}=0$ and $\rho=0$.`,
        ans: R`$0$`,
        twin: { w: 3, t: "num", q: R`$X$ is uniform on $\{-1,0,1\}$ and $Y=X^2$. Find the correlation coefficient of $X$ and $Y$.`, n: [0, 0.006], e: R`$\mathrm{Cov}=E[X^3]-E[X]E[X^2]=0-0=0$, so $\rho=0$, although $Y$ is a function of $X$.` }
      },
      {
        q: "3", mk: 1, p: "C2", topic: "Covariance of standardised independent variables",
        idea: R`Independent ⇒ $\mathrm{Cov}=0$, and shifting or scaling keeps it 0.`,
        work: R`$\mathrm{Cov}(U,V)=\frac{\mathrm{Cov}(X,Y)}{\mathrm{SD}(X)\mathrm{SD}(Y)}=0$.`,
        ans: R`$0$`,
        twin: { w: 3, t: "num", q: R`$X$ and $Y$ are independent with variances 4 and 9. Find $\mathrm{Cov}(2X+Y,\ X-Y)$.`, n: [-1, 0.006], e: R`$2\mathrm{Var}(X)-\mathrm{Var}(Y)+(\text{cross terms }0)=8-9=-1$.` }
      },
      {
        q: "4", mk: 1, p: "C1", topic: "Correlation when X + Y is fixed",
        idea: R`Two balls are drawn, so $Y=2-X$: an exact decreasing straight line.`,
        work: R`$Y=-X+2$ gives $\rho=-1$.`,
        ans: R`$-1$`,
        twin: { w: 3, t: "num", q: R`A coin is tossed 5 times; $X$ = number of heads and $Y$ = number of tails. Find the correlation coefficient of $X$ and $Y$.`, n: [-1, 0.006], e: R`$Y=5-X$, a decreasing line, so $\rho=-1$.` }
      },
      {
        q: "5", mk: 1, p: "E2", topic: "Expected boys: linearity",
        idea: R`Add the expected boys from each class: choosing 2 of 5 gives $2\times\frac{\text{boys}}5$.`,
        work: R`$2\cdot\frac35+2\cdot\frac35+2\cdot\frac25=1.2+1.2+0.8=3.2$.`,
        ans: R`$3.2$`,
        twin: { w: 3, t: "num", q: R`Three groups of 6 students have 4, 3 and 2 boys. Three students are chosen at random from each group. Find the expected number of boys chosen. Enter the answer correct to one decimal place.`, n: [4.5, 0.006], e: R`$3\left(\frac46+\frac36+\frac26\right)=4.5$.` }
      },
      {
        q: "6", mk: 1, p: "B1", topic: "Markov with a strict inequality",
        idea: R`For a count, $X\gt50$ means $X\ge51$; Markov gives $\frac{\mu}{51}$.`,
        work: R`$P(X\ge51)\le\frac{15}{51}$.`,
        ans: R`Option (b): $P(X\gt50)\le\frac{15}{51}$`,
        twin: { w: 3, t: "num", q: R`The number of orders in an hour has mean 12. Using Markov's inequality, find an upper bound for the probability of more than 40 orders. Enter the answer correct to three decimal places.`, n: [0.292683, 0.0006], e: R`$P(X\ge41)\le\frac{12}{41}=0.293$.` }
      },
      {
        q: "7", mk: 1, p: "B2", topic: "Chebyshev between two numbers",
        idea: R`$11\lt X\lt19$ is $|X-15|\lt4$.`,
        work: R`$1-\frac{5}{16}=0.6875$.`,
        ans: R`$0.69$ (Seek accepts 0.67 to 0.71)`,
        twin: { w: 3, t: "num", q: R`$X$ has mean 20 and variance 8. Using Chebyshev's inequality, find a lower bound for $P(14\lt X\lt26)$. Enter the answer correct to two decimal places.`, n: [0.777778, 0.006], e: R`$1-\frac{8}{36}=0.78$.` }
      },
      {
        q: "8", mk: 1, p: "W0", topic: "Variance of a geometric",
        idea: R`Items set aside up to and including the first defective: Geometric($p=0.03$), variance $\frac{1-p}{p^2}$.`,
        work: R`$\frac{0.97}{0.0009}=1077.78$.`,
        ans: R`$1077.78$ (Seek accepts 1077.76 to 1077.80)`,
        twin: { w: 3, t: "num", q: R`Each item is faulty with probability 0.05, independently. Items are checked until the first faulty one (inclusive). Find the variance of the number checked.`, n: [380, 0.006], e: R`$\frac{0.95}{0.05^2}=380$.` }
      },
      {
        q: "9", mk: 1, p: "E2", topic: "Expected number of heads",
        idea: R`Sum of indicators: $E[X]=P(H_1)+P(H_2)$.`,
        work: R`$0.4+0.6=1$ (heads have probabilities 1 − 0.6 and 1 − 0.4).`,
        ans: R`$1$`,
        twin: { w: 3, t: "num", q: R`Three coins show heads with probabilities 0.2, 0.5 and 0.7. Find the expected number of heads. Enter the answer correct to one decimal place.`, n: [1.4, 0.006], e: R`$0.2+0.5+0.7=1.4$.` }
      },
      {
        q: "10", mk: 1, p: "V1", topic: "Var(XY) for independent variables",
        idea: R`$\mathrm{Var}(XY)=E[X^2]E[Y^2]-(E[X]E[Y])^2$, with $E[X^2]=\mathrm{Var}+\text{mean}^2$.`,
        work: R`$(5+441)(3+121)-(21\cdot11)^2=55304-53361=1943$.`,
        ans: R`$1943$`,
        twin: { w: 3, t: "num", q: R`$X$ and $Y$ are independent with means 4 and 5 and variances 2 and 3. Find $\mathrm{Var}(XY)$.`, n: [104, 0.006], e: R`$(2+16)(3+25)-20^2=504-400=104$.` }
      },
      {
        q: "11", mk: 1, p: "V1", topic: "Variance of a function of three variables",
        idea: R`List the value of $XY+2Z$ at each of the three points, then $E$ and $E[\cdot^2]$.`,
        work: R`Values 4, 6, −4 with probabilities 0.4, 0.2, 0.4: mean 1.2, $E[W^2]=20$, variance $20-1.44=18.56$.`,
        ans: R`$18.56$ (Seek accepts 18.54 to 18.58)`,
        twin: { w: 3, t: "num", q: R`$(X,Y,Z)$ takes the values $(1,1,0)$, $(0,2,1)$, $(2,1,-1)$ with probabilities 0.5, 0.3, 0.2. Find $\mathrm{Var}(XY-Z)$. Enter the answer correct to two decimal places.`, n: [1.96, 0.006], e: R`Values $1,-1,3$: mean 0.8, $E[W^2]=2.6$, variance $2.6-0.64=1.96$.` }
      },
      {
        q: "12", mk: 1, p: "E2", topic: "Lottery: linearity over tickets",
        idea: R`Each ticket is worth $\frac{\text{total prize}}{\text{tickets}}$ on average, with or without replacement.`,
        work: R`$2\cdot\frac{1500}{500}=6$.`,
        ans: R`Rs $6$ (Seek accepts 5.98 to 6.02)`,
        twin: { w: 3, t: "num", q: R`A lottery has 400 tickets with prizes of Rs 2000 and Rs 400 on two of them. You buy 3 tickets. Find your expected winnings in rupees.`, n: [18, 0.006], e: R`$3\cdot\frac{2400}{400}=18$.` }
      },
      {
        q: "13", mk: 1, p: "E1", topic: "Expected profit over two days",
        idea: R`Independent daily factors: $E[\text{price}]=2000\cdot E[f_1]\cdot E[f_2]$.`,
        work: R`$E[f_1]=0.3(1.5)+0.7(0.5)=0.8$, $E[f_2]=0.2(1.2)+0.8(0.7)=0.8$. Price $1280$, so profit $4(1280-2000)=-2880$.`,
        ans: R`Option (c): $-2880$`,
        twin: { w: 3, t: "num", q: R`A share costs Rs 1000. Day 1: up 20% or down 10% with probability 0.5 each. Day 2, independently: up 10% with probability 0.4, down 20% with probability 0.6. You buy 10 shares. Find the expected profit in rupees after two days.`, n: [-340, 0.006], e: R`$E[f_1]=1.05$, $E[f_2]=0.92$: price 966, profit $10(966-1000)=-340$.` }
      },
      {
        q: "14", mk: 1, p: "V1", topic: "E of a square from mean and variance",
        idea: R`$E[W^2]=\mathrm{Var}(W)+(E[W])^2$ with $W=2X+3Y$.`,
        work: R`$\mathrm{Var}(W)=4\cdot2+9\cdot4=44$, $E[W]=11$: $44+121=165$.`,
        ans: R`$165$`,
        twin: { w: 3, t: "num", q: R`$X$ and $Y$ are independent with $E[X]=2$, $\mathrm{Var}(X)=1$, $E[Y]=-1$, $\mathrm{Var}(Y)=3$. Find $E[(X+2Y)^2]$.`, n: [13, 0.006], e: R`$\mathrm{Var}=1+12=13$ and $E=0$, so 13.` }
      },
      {
        q: "15", mk: 1, p: "C1", topic: "Cov(X, X²) on {0, 1}",
        idea: R`On $\{0,1\}$, $X^2=X$, so the covariance is $\mathrm{Var}(X)$.`,
        work: R`$\frac12\cdot\frac12=0.25$.`,
        ans: R`$0.25$ (Seek accepts 0.22 to 0.28)`,
        twin: { w: 3, t: "num", q: R`$X$ is uniform on $\{0,1,2\}$ and $Y=X^2$. Find $\mathrm{Cov}(X,Y)$. Enter the answer correct to two decimal places.`, n: [1.333333, 0.006], e: R`$E[X^3]-E[X]E[X^2]=3-1\cdot\frac53=\frac43$.` }
      },
      {
        q: "16", mk: 1, p: "C1", topic: "Covariance from a table with k",
        idea: R`Find $k$ from the total, then $E[XY]-E[X]E[Y]$.`,
        work: R`$2k+\frac56=1$ gives $k=\frac1{12}$. $E[Y]=0$ by symmetry and $E[XY]=k-k=0$, so $\mathrm{Cov}=0$.`,
        ans: R`$0$`
      },
      {
        q: "17", mk: 1, p: "C2", topic: "Cov(X, X + Y)",
        idea: R`$\mathrm{Cov}(X,X+Y)=\mathrm{Var}(X)+\mathrm{Cov}(X,Y)$.`,
        work: R`$P(X=-1)=\frac13$: $\mathrm{Var}(X)=\frac13-\frac19=\frac29$; plus 0.`,
        ans: R`$0.22$ (Seek accepts 0.19 to 0.25)`,
        twin: { w: 3, t: "num", q: R`$\mathrm{Var}(X)=2$ and $\mathrm{Cov}(X,Y)=0.5$. Find $\mathrm{Cov}(X,\ X+2Y)$.`, n: [3, 0.006], e: R`$2+2(0.5)=3$.` }
      },
      {
        q: "18", mk: 1, p: "B1", topic: "Standardising, and where Markov applies",
        idea: R`$Z=\frac{X-\mu}\sigma$ has mean 0 and variance 1. Markov needs a non-negative variable, so it applies to $X$ (if $X\ge0$) but not to $Z$.`,
        work: R`(d): $P(X\ge64)\le\frac{10}{64}=0.156\le0.16$. (c) misuses Markov on $Z$; (e) claims an exact value.`,
        ans: R`Options (a), (b) and (d)`,
        twin: { w: 3, t: "num", q: R`A non-negative random variable has mean 6. Using Markov's inequality, find an upper bound for $P(X\ge30)$. Enter the answer correct to one decimal place.`, n: [0.2, 0.006], e: R`$\frac6{30}=0.2$.` }
      },
      {
        q: "19–24", mk: 6, p: "B2", topic: "Fill-in set: smallest k from Chebyshev",
        idea: R`Write the interval as $|X-25|\lt k$ and require $1-\frac{\sigma^2}{k^2}\ge0.90$.`,
        work: R`A: $|X-25|\lt k$ (5). B: $1-\frac{\sigma^2}{k^2}$ (8). C: $1-\frac{16}{k^2}$ (11). D: 0.90 (7). E: $\le$ (9). $k^2\ge160$, so F: 12.65 (3).`,
        ans: R`A 5, B 8, C 11, D 7, E 9, F 3`,
        twin: { w: 3, t: "num", q: R`$X$ has mean 40 and variance 25. Using Chebyshev's inequality, find the smallest $k$ such that $P(40-k\lt X\lt40+k)\ge0.96$.`, n: [25, 0.006], e: R`$1-\frac{25}{k^2}\ge0.96\iff k^2\ge625\iff k\ge25$.` }
      },
      {
        q: "25", mk: 1, p: "V1", topic: "Variance of the max of two dice",
        idea: R`$P(Z=k)=\frac{2k-1}{36}$; then $E[Z]$ and $E[Z^2]$.`,
        work: R`$E[Z]=\frac{161}{36}=4.472$, $E[Z^2]=\frac{791}{36}=21.972$, variance $21.972-20.001=1.97$.`,
        ans: R`$1.97$ (Seek accepts 1.93 to 2.01)`,
        twin: { w: 3, t: "num", q: R`Two fair four-sided dice (1 to 4) are rolled and $Z$ is the larger result. Find $\mathrm{Var}(Z)$. Enter the answer correct to two decimal places.`, n: [0.859375, 0.006], e: R`$P(Z=k)=\frac{2k-1}{16}$: $E[Z]=\frac{50}{16}$, $E[Z^2]=\frac{170}{16}$, variance $0.86$.` }
      },
      {
        q: "26", mk: 1, p: "C1", topic: "Cov(X₁, max)",
        idea: R`$E[X_1Z]$ over the 36 equally likely pairs, minus $E[X_1]E[Z]$.`,
        work: R`$E[X_1Z]=\frac{1}{36}\sum x_1\max(x_1,x_2)=\frac{616}{36}=17.111$; $E[X_1]E[Z]=3.5\times4.4722=15.653$. Difference $1.458$.`,
        ans: R`$1.46$ (Seek accepts 1.43 to 1.49)`,
        twin: { w: 3, t: "num", q: R`Two fair four-sided dice (1 to 4) give $X_1$ and $X_2$, and $Z=\max(X_1,X_2)$. Find $\mathrm{Cov}(X_1,Z)$. Enter the answer correct to three decimal places.`, n: [0.625, 0.0006], e: R`$E[X_1Z]=\frac{135}{16}$ and $E[X_1]E[Z]=2.5\cdot\frac{50}{16}$: difference $\frac{10}{16}=0.625$.` }
      }
    ]
  },
  {
    w: 4, title: "Graded Assignment 4", due: "2026-11-01T23:59:00+05:30",
    topics: "Continuous random variables: CDF, PDF, uniform, exponential and normal",
    items: [
      {
        q: "1", mk: 1, p: "P2", topic: "Median of kx²",
        idea: R`Normalise ($k=3$), then solve $F(m)=0.5$.`,
        work: R`$F(x)=x^3$ on $[0,1]$, so $m=0.5^{1/3}=0.7937$.`,
        ans: R`$0.7937$ (Seek accepts 0.7933 to 0.7940)`,
        twin: { w: 4, t: "num", q: R`$f_X(x)=kx^3$ on $[0,2]$. Find the median of $X$. Enter the answer correct to three decimal places.`, n: [1.681793, 0.0006], e: R`$k=\frac14$, $F(x)=\frac{x^4}{16}$: $m=2\cdot0.5^{1/4}=1.682$.` }
      },
      {
        q: "2", mk: 1, p: "P2", topic: "Intersection of nested events",
        idea: R`"More than 2" sits inside "more than 1", so $A\cap B=A$.`,
        work: R`$P(X\gt2)=1-F(2)=1-\frac4{16}=0.75$.`,
        ans: R`$0.75$ (Seek accepts 0.72 to 0.78)`
      },
      {
        q: "3", mk: 1, p: "P2", topic: "Conditional probability from a CDF",
        idea: R`$P(A\mid B)=\frac{P(A)}{P(B)}$ because $A\subset B$.`,
        work: R`$\frac{0.75}{1-F(1)}=\frac{0.75}{7/8}=\frac67=0.857$.`,
        ans: R`$0.86$ (Seek accepts 0.83 to 0.89)`,
        twin: { w: 4, t: "num", q: R`$X$ has CDF $\frac x{10}$ on $[0,2)$, $\frac{x^2}{20}$ on $[2,\sqrt{20})$ and 1 after. Find $P(X\gt3\mid X\gt1)$. Enter the answer correct to two decimal places.`, n: [0.611111, 0.006], e: R`$\frac{1-9/20}{1-1/10}=\frac{0.55}{0.9}=0.61$.` }
      },
      {
        q: "4", mk: 1, p: "P3", topic: "Tail of an exponential CDF",
        idea: R`$P(X\gt x)=1-F(x)=e^{-\lambda x}$.`,
        work: R`$e^{-70\cdot19}=e^{-1330}$.`,
        ans: R`Option (d): $e^{-1330}$`,
        twin: { w: 4, t: "num", q: R`$X$ has CDF $1-e^{-0.5x}$ for $x\ge0$. Find $P(X\gt3)$. Enter the answer correct to three decimal places.`, n: [0.22313, 0.0006], e: R`$e^{-1.5}=0.223$.` }
      },
      {
        q: "5", mk: 1, p: "P3", topic: "An interval reaching below 0",
        idea: R`$X\ge0$, so $P(-3\lt X\lt8)=F(8)-F(-3)=F(8)-0$.`,
        work: R`$1-e^{-560}$.`,
        ans: R`Option (d): $1-e^{-560}$`,
        twin: { w: 4, t: "num", q: R`$X$ has CDF $1-e^{-0.5x}$ for $x\ge0$. Find $P(-2\lt X\lt2)$. Enter the answer correct to three decimal places.`, n: [0.632121, 0.0006], e: R`$F(2)-0=1-e^{-1}=0.632$.` }
      },
      {
        q: "6", mk: 1, p: "P1", topic: "Normalise ke^{−x}",
        idea: R`$\int_0^\infty e^{-x}dx=1$.`,
        work: R`So $k=1$.`,
        ans: R`$1$`
      },
      {
        q: "7", mk: 1, p: "P3", topic: "Interval probability for Exp(1)",
        idea: R`$P(a\lt X\lt b)=e^{-a}-e^{-b}$.`,
        work: R`$e^{-16}-e^{-19}$.`,
        ans: R`Option (a): $e^{-16}-e^{-19}$`,
        twin: { w: 4, t: "num", q: R`$f_X(x)=ke^{-2x}$ for $x\ge0$. Find $P(1\lt X\lt2)$. Enter the answer correct to three decimal places.`, n: [0.11702, 0.0006], e: R`$k=2$: $e^{-2}-e^{-4}=0.117$.` }
      },
      {
        q: "8", mk: 1, p: "P3", topic: "Exponential: lasting past the mean",
        idea: R`Mean 600 means rate $\frac1{600}$; $P(X\gt600)=e^{-1}$.`,
        work: R`$e^{-600/600}=e^{-1}$.`,
        ans: R`Option (c): $e^{-1.00}$`,
        twin: { w: 4, t: "num", q: R`A part's life is exponential with mean 400 hours. Find the probability that it lasts more than 200 hours. Enter the answer correct to three decimal places.`, n: [0.606531, 0.0006], e: R`$e^{-200/400}=e^{-0.5}=0.607$.` }
      },
      {
        q: "9", mk: 1, p: "P2", topic: "Conditional probability for 5x⁴",
        idea: R`$F(x)=x^5$; $P(X\le b\mid X\gt a)=\frac{F(b)-F(a)}{1-F(a)}$.`,
        work: R`$\frac{(1/3)^5-(1/9)^5}{1-(1/9)^5}=0.0041$.`,
        ans: R`$0.004$ (Seek accepts 0.002 to 0.006)`,
        twin: { w: 4, t: "num", q: R`$f_X(x)=3x^2$ on $[0,1]$. Find $P(X\le0.5\mid X\gt0.25)$. Enter the answer correct to three decimal places.`, n: [0.111111, 0.0006], e: R`$\frac{0.125-0.015625}{1-0.015625}=0.111$.` }
      },
      {
        q: "10", mk: 1, p: "P3", topic: "Warranty from a normal lifetime",
        idea: R`At most 15.8% fail inside the warranty: $P(Z\lt-1)=0.158$, so the warranty is $\mu-\sigma$.`,
        work: R`$333-44=289$ months.`,
        ans: R`$289$`,
        twin: { w: 4, t: "num", q: R`Lifetimes are Normal with mean 500 days and standard deviation 40 days. Using $P(Z\lt-2)=0.023$, find the warranty period (days) so that at most 2.3% fail within it.`, n: [420, 0.006], e: R`$\mu-2\sigma=500-80=420$.` }
      },
      {
        q: "11–13", mk: 3, p: "D1", topic: "Point masses are the jumps of the CDF",
        idea: R`$P(X=a)=F(a)-F(a^-)$: read the size of each jump.`,
        work: R`At 0: $\frac13$. At 1: $\frac12-\frac13=\frac16$. At 2: $1-\frac12=\frac12$.`,
        ans: R`$0.33$, $0.17$, $0.5$ (Seek accepts 0.3 to 0.4, 0.16 to 0.17, and 0.5)`,
        twin: { w: 4, t: "num", q: R`$F(x)=0$ for $x\lt0$, $0.2$ on $[0,1)$, $0.5$ on $[1,3)$ and 1 for $x\ge3$. Find $P(X=1)$. Enter the answer correct to one decimal place.`, n: [0.3, 0.006], e: R`The jump at 1: $0.5-0.2=0.3$.` }
      },
      {
        q: "14", mk: 1, p: "P3", topic: "Exponential tail from a CDF",
        idea: R`$P(X\gt10)=1-F(10)=e^{-0.5\cdot10}$.`,
        work: R`$e^{-5}=0.0067$.`,
        ans: R`$0.0067$ (Seek accepts 0.0063 to 0.0070)`,
        twin: { w: 4, t: "num", q: R`Daily rainfall has CDF $1-e^{-0.2x}$ for $x\ge0$. Find $P(X\gt15)$. Enter the answer correct to four decimal places.`, n: [0.049787, 0.00006], e: R`$e^{-3}=0.0498$.` }
      },
      {
        q: "15", mk: 1, p: "P3", topic: "Uniform conditioned on a sub-interval",
        idea: R`Given $X\lt20$, $X$ is uniform on $[0,20)$.`,
        work: R`$\frac{10}{20}=0.5$.`,
        ans: R`$0.5$`,
        twin: { w: 4, t: "num", q: R`$X\sim\text{Uniform}[0,80]$. Find $P(X\lt30\mid X\lt50)$. Enter the answer correct to one decimal place.`, n: [0.6, 0.006], e: R`$\frac{30}{50}=0.6$.` }
      },
      {
        q: "16–17", mk: 2, p: "P3", topic: "Uniform delay: a probability and a conditional",
        idea: R`Uniform[5, 15]: probability = length ÷ 10, and conditioning gives a uniform on the smaller interval.`,
        work: R`$P(D\lt8)=\frac3{10}$. Given $D\gt8$, $D$ is uniform on $(8,15)$: $P(D\lt12)=\frac47=0.571$.`,
        ans: R`$0.3$ and $0.57$ (Seek accepts 0.3, and 0.54 to 0.60)`,
        twin: { w: 4, t: "num", q: R`A delay is Uniform[10, 30] ms. Given that it exceeds 15 ms, find the probability that it is below 25 ms. Enter the answer correct to two decimal places.`, n: [0.666667, 0.006], e: R`Uniform on $(15,30)$: $\frac{10}{15}=0.67$.` }
      },
      {
        q: "18", mk: 1, p: "P1", topic: "Percentile of kx",
        idea: R`$k=\frac12$, so $F(x)=\frac{x^2}4$; solve $F=0.75$.`,
        work: R`$x^2=3$, $x=\sqrt3=1.732$.`,
        ans: R`$1.732$ (Seek accepts 1.729 to 1.735)`,
        twin: { w: 4, t: "num", q: R`$f_X(x)=kx^2$ on $[0,3)$. Find the 90th percentile of $X$. Enter the answer correct to three decimal places.`, n: [2.896468, 0.0006], e: R`$k=\frac19$, $F(x)=\frac{x^3}{27}=0.9$: $x=24.3^{1/3}=2.896$.` }
      },
      {
        q: "19–24", mk: 6, p: "D1", topic: "Fill-in set: find k from the CDF, then an interval",
        idea: R`Use $F(4)=k+\frac{4-2}8$ to get $k$; then $P(1\le X\le5)=F(5)-F(1)$ for a continuous $X$.`,
        work: R`A: $k+\frac14$ (4), so B: $k=\frac12$ (10). C: $X\le5$ (1). D: $F(5)=\frac12+\frac38=\frac78$ (8). E: $F(1)=\frac{k}{4}=\frac18$ (9). F: $\frac78-\frac18=\frac34$ (11).`,
        ans: R`A 4, B 10, C 1, D 8, E 9, F 11`,
        twin: { w: 4, t: "num", q: R`$X$ has CDF $\frac{kx^2}9$ on $[0,3)$, $k+\frac{x-3}{10}$ on $[3,8)$, 0 before and 1 after. Find $P(2\le X\le6)$. Enter the answer correct to two decimal places.`, n: [0.577778, 0.006], e: R`Continuity at 8: $k+\frac5{10}=1$, so $k=\frac12$. $F(6)-F(2)=0.8-\frac{2}{9}=0.58$.` }
      }
    ]
  },
  {
    w: 5, title: "Graded Assignment 5", due: "2026-11-11T23:59:00+05:30",
    topics: "Functions of a continuous random variable, expectations, a discrete and a continuous variable together",
    items: [
      {
        q: "1", mk: 1, p: "H1", topic: "Bayes with exponential lifetimes",
        idea: R`An observed lifetime is a density value, so weigh each type by (share × density at 5 years).`,
        work: R`Shares $\frac{100}{440}$ and $\frac{340}{440}$; densities $\frac1{10}e^{-5/10}$ and $\frac1{17}e^{-5/17}$. The ratio simplifies to $\dfrac{10e^{-1/2}}{10e^{-1/2}+20e^{-5/17}}=\dfrac{1}{1+2e^{1/2-5/17}}$, and $\frac12-\frac5{17}=\frac7{34}$.`,
        ans: R`Option (b): $\dfrac{1}{1+2e^{7000/34000}}\approx0.29$`,
        twin: { w: 5, t: "num", q: R`A shop has 150 bulbs of type A (exponential lifetime, mean 5 years) and 350 of type B (exponential, mean 10 years). A randomly chosen bulb failed at exactly 4 years. Find the probability that it is type A. Enter the answer correct to two decimal places.`, n: [0.364902, 0.006], e: R`$\frac{150\cdot\frac15e^{-0.8}}{150\cdot\frac15e^{-0.8}+350\cdot\frac1{10}e^{-0.4}}=\frac{30e^{-0.8}}{30e^{-0.8}+35e^{-0.4}}=0.365$.` }
      },
      {
        q: "2", mk: 1, p: "H1", topic: "Bayes when Y given X is normal",
        idea: R`Given $X=x$, $Y=x(Z+1)$ is Normal$(2x,\,4x^2)$. Compare the three normal densities at $y=2$, keeping each $\frac1\sigma$.`,
        work: R`At $y=2$: $X=1$ gives $\frac1{2}e^{0}$, $X=2$ gives $\frac1{4}e^{-4/32}=\frac14e^{-1/8}$, $X=3$ gives $\frac16e^{-16/72}=\frac16e^{-2/9}$ (common factors dropped). Multiply through by 12: $\dfrac{3e^{-1/8}}{6+3e^{-1/8}+2e^{-2/9}}$.`,
        ans: R`Option (b): $\dfrac{3e^{-1/8}}{3e^{-1/8}+6+2e^{-2/9}}$`,
        twin: { w: 5, t: "num", q: R`$X$ is 1 or 2 with probability $\frac12$ each, $Z\sim\text{Normal}(0,1)$ is independent of $X$, and $Y=XZ$. Find $P(X=2\mid Y=1)$. Enter the answer correct to two decimal places.`, n: [0.421127, 0.006], e: R`$Y\mid X=x\sim\text{Normal}(0,x^2)$. At $y=1$: $\frac11e^{-1/2}$ vs $\frac12e^{-1/8}$. $P=\frac{0.5e^{-0.125}}{e^{-0.5}+0.5e^{-0.125}}=0.42$.` }
      },
      {
        q: "3", mk: 1, p: "T1", topic: "PDF of a power of (1 − X)",
        idea: R`$Y=(1-X)^7$ is decreasing in $X$; use the CDF: $P(Y\le y)=P(1-X\le y^{1/7})$.`,
        work: R`$1-X$ has PDF $6u^5$ on $(0,1)$, so $P(1-X\le t)=t^6$ and $F_Y(y)=y^{6/7}$. Differentiate: $f_Y(y)=\frac67y^{-1/7}$ on $(0,1)$.`,
        ans: R`Option (c): $\frac67y^{-1/7}$ for $0\lt y\lt1$`,
        twin: { w: 5, t: "num", q: R`$X$ has PDF $4(1-x)^3$ on $(0,1)$ and $Y=(1-X)^2$. Find $P(Y\le0.5)$. Enter the answer correct to two decimal places.`, n: [0.25, 0.006], e: R`$P(1-X\le t)=t^4$, so $F_Y(y)=P(1-X\le\sqrt y)=y^2$ and $P(Y\le0.5)=0.25$.` }
      },
      {
        q: "4", mk: 1, p: "T1", topic: "Linear change of a PDF",
        idea: R`$Y=\frac13(12-X)$ means $X=12-3Y$; the range moves and $|dx/dy|=3$.`,
        work: R`$x\in(-6,3)$ gives $y\in(3,6)$. $f_Y(y)=f_X(12-3y)\cdot3=\dfrac{3(12-3y)^2}{81}$ on $(3,6)$.`,
        ans: R`Option (a): $\dfrac{3(12-3y)^2}{81}$ on $\frac93\lt y\lt\frac{18}3$`,
        twin: { w: 5, t: "num", q: R`$X$ has PDF $\frac{x^2}{9}$ on $(0,3)$ and $Y=2X+1$. Find the value of the PDF of $Y$ at $y=5$. Enter the answer correct to three decimal places.`, n: [0.222222, 0.0006], e: R`$f_Y(y)=\frac12f_X\big(\frac{y-1}2\big)$; at $y=5$: $\frac12\cdot\frac{4}{9}=0.222$.` }
      },
      {
        q: "5", mk: 1, p: "X1", topic: "Mean of a polynomial PDF",
        idea: R`$E[X]=\int_0^1x\,f_X(x)\,dx$, term by term.`,
        work: R`$\int_0^1(11x^{11}+10x^{10}-9x^9)\,dx=\frac{11}{12}+\frac{10}{11}-\frac9{10}=0.92576$. Times 5: $4.63$.`,
        ans: R`$4.63$ (Seek accepts 4.58 to 4.68)`,
        twin: { w: 5, t: "num", q: R`$X$ has PDF $12x^2(1-x)$ on $[0,1]$. Find $5E[X]$.`, n: [3, 0.006], e: R`$E[X]=12\int_0^1x^3(1-x)dx=12\left(\frac14-\frac15\right)=0.6$; times 5 is 3.` }
      },
      {
        q: "6", mk: 1, p: "X1", topic: "Variance of a linear function",
        idea: R`$\mathrm{Var}(aX+b)=a^2\mathrm{Var}(X)$; this triangular PDF has variance $\frac16$.`,
        work: R`By symmetry $E[X]=1$; $E[X^2]=\int_0^1x^3dx+\int_1^2x^2(2-x)dx=\frac14+\frac{11}{12}=\frac76$, so $\mathrm{Var}(X)=\frac16$. $42^2\cdot\frac16=294$.`,
        ans: R`$294$`,
        twin: { w: 5, t: "num", q: R`$X$ has the triangular PDF $x$ on $[0,1]$ and $2-x$ on $(1,2]$. Find $\mathrm{Var}(12X-7)$.`, n: [24, 0.006], e: R`$\mathrm{Var}(X)=\frac16$, so $144\cdot\frac16=24$.` }
      },
      {
        q: "7", mk: 1, p: "T1", topic: "A linear function of a normal",
        idea: R`$aX+b$ is normal with mean $a\mu+b$ and variance $a^2\sigma^2$.`,
        work: R`$2\cdot3+9=15$ and $4\cdot4=16$, so $Y\sim$ Normal(15, 16): $\frac1{\sqrt{32\pi}}e^{-(y-15)^2/32}$.`,
        ans: R`Option (c): Normal(15, 16)`,
        twin: { w: 5, t: "num", q: R`$X\sim\text{Normal}(2,9)$ and $Y=3X-1$. Find the value of the PDF of $Y$ at $y=5$. Enter the answer correct to three decimal places.`, n: [0.044327, 0.0006], e: R`$Y\sim\text{Normal}(5,81)$, so at its mean $f_Y(5)=\frac1{9\sqrt{2\pi}}=0.044$.` }
      },
      {
        q: "8", mk: 1, p: "", topic: "Chebyshev lower bound",
        idea: R`$P(|X-\mu|\lt c)\ge1-\frac{\sigma^2}{c^2}$ with $c=8$.`,
        work: R`$1-\frac{16}{64}=0.75$.`,
        ans: R`$0.75$`,
        twin: { w: 5, t: "num", q: R`$X$ has mean 30 and variance 16. Using Chebyshev's inequality, find the greatest lower bound for $P(20\lt X\lt40)$. Enter the answer correct to two decimal places.`, n: [0.84, 0.006], e: R`$c=10$: $1-\frac{16}{100}=0.84$.` }
      },
      {
        q: "9", mk: 1, p: "X1", topic: "E[g(X)] for a uniform",
        idea: R`$E[X^3+c]=E[X^3]+c$ and $E[X^3]=\frac1{20}\int_0^{20}x^3dx$.`,
        work: R`$\frac{20^4}{4\cdot20}=2000$, plus 22.`,
        ans: R`$2022$`,
        twin: { w: 5, t: "num", q: R`$X\sim\text{Uniform}(0,10)$. Find $E[X^3+5]$.`, n: [255, 0.006], e: R`$\frac{10^4}{4\cdot10}+5=250+5=255$.` }
      },
      {
        q: "10", mk: 1, p: "H1", topic: "Bayes with two normal groups",
        idea: R`Weigh each group by (share × its normal density at 60); keep the $\frac1\sigma$ factors.`,
        work: R`Males: $0.6\cdot\frac15e^{0}$. Females: $0.4\cdot\frac16e^{-25/72}$. Multiply both by 150: $\dfrac{18}{18+10e^{-25/72}}=\dfrac{9}{9+5e^{-25/72}}$.`,
        ans: R`Option (a): $\dfrac{9}{9+5e^{-25/72}}$`,
        twin: { w: 5, t: "num", q: R`55% of adults are type A with heights Normal(170, 36) cm, and 45% are type B with heights Normal(165, 25) cm. A randomly chosen adult is 168 cm tall. Find the probability of type A. Enter the answer correct to two decimal places.`, n: [0.535638, 0.006], e: R`$f_A(168)\propto\frac16e^{-4/72}$, $f_B(168)\propto\frac15e^{-9/50}$. $P=\frac{0.55f_A}{0.55f_A+0.45f_B}=0.54$.` }
      },
      {
        q: "11", mk: 1, p: "T1", topic: "−log of a uniform",
        idea: R`$Y\gt y\iff X\lt e^{-y}$.`,
        work: R`$P(Y\gt y)=e^{-y}$ for $y\gt0$, so $f_Y(y)=e^{-y}$: Exp(1).`,
        ans: R`Option (a): $e^{-y}$ for $y\gt0$`,
        twin: { w: 5, t: "num", q: R`$X\sim\text{Uniform}(0,1)$ and $Y=-3\ln X$. Find $P(Y\gt3)$. Enter the answer correct to three decimal places.`, n: [0.367879, 0.0006], e: R`$P(Y\gt y)=P(X\lt e^{-y/3})=e^{-y/3}$, so $P(Y\gt3)=e^{-1}=0.368$.` }
      },
      {
        q: "12", mk: 1, p: "X1", topic: "Mean of Exp(1)",
        idea: R`The previous question showed $Y\sim$ Exp(1).`,
        work: R`Mean of Exp(λ) is $\frac1\lambda=1$.`,
        ans: R`$1$`,
        twin: { w: 5, t: "num", q: R`$X\sim\text{Uniform}(0,1)$. Find $E[-3\ln X]$.`, n: [3, 0.006], e: R`$-3\ln X\sim\text{Exp}(\frac13)$, mean 3.` }
      },
      {
        q: "13", mk: 1, p: "X1", topic: "Choose a to minimise an expected cost",
        idea: R`Write $E[f(X)]$ as a function of $a$ and set its derivative to 0.`,
        work: R`$E[f(X)]=\frac1{100}\left[\int_0^a2(a-x)dx+\int_a^{100}(x-a)dx\right]$ $=\frac1{100}\left[a^2+\frac{(100-a)^2}2\right]$. Derivative: $2a-(100-a)=0$, so $a=\frac{100}3$.`,
        ans: R`$33.33$ (Seek accepts 33.31 to 33.35)`,
        twin: { w: 5, t: "num", q: R`$X\sim\text{Uniform}[0,60]$ and $f(x)=3(a-x)$ for $x\le a$, $f(x)=x-a$ for $x\gt a$. Find the value of $a$ that minimises $E[f(X)]$.`, n: [15, 0.006], e: R`$E[f(X)]=\frac1{60}\left[\frac32a^2+\frac{(60-a)^2}2\right]$; derivative $3a-(60-a)=0$, so $a=15$.` }
      },
      {
        q: "14", mk: 1, p: "T1", topic: "Find a, then move the PDF",
        idea: R`First normalise: $\frac32a+\frac1{10}=1$ gives $a=\frac35$. Then $Y=3X+2$ shifts and stretches.`,
        work: R`$f_X(x)=\frac{6x+1}{10}$ on $[1,2]$. $f_Y(y)=\frac13f_X\big(\frac{y-2}3\big)=\frac13\cdot\frac{2(y-2)+1}{10}=\frac{2y-3}{30}$ on $[5,8]$.`,
        ans: R`Option (b): $\dfrac{2y-3}{30}$ on $[5,8]$`,
        twin: { w: 5, t: "num", q: R`$X$ has PDF $ax+0.2$ on $[1,3]$ (0 otherwise) and $Y=2X-1$. Find the value of the PDF of $Y$ at $y=3$. Enter the answer correct to two decimal places.`, n: [0.25, 0.006], e: R`$4a+0.4=1$ gives $a=0.15$. $f_Y(3)=\frac12f_X(2)=\frac12(0.3+0.2)=0.25$.` }
      },
      {
        q: "15", mk: 1, p: "X1", topic: "Mean of the moved variable",
        idea: R`$E[3X+2]=3E[X]+2$; get $E[X]$ from $f_X=\frac{6x+1}{10}$.`,
        work: R`$E[X]=\int_1^2x\,\frac{6x+1}{10}dx=0.6\cdot\frac73+0.1\cdot\frac32=1.55$, so $E[Y]=6.65$.`,
        ans: R`$6.65$ (Seek accepts 6.62 to 6.68)`,
        twin: { w: 5, t: "num", q: R`$X$ has PDF $0.15x+0.2$ on $[1,3]$. Find $E[2X-1]$. Enter the answer correct to two decimal places.`, n: [3.2, 0.006], e: R`$E[X]=0.15\cdot\frac{26}3+0.2\cdot4=1.3+0.8=2.1$, so $2(2.1)-1=3.2$.` }
      },
      {
        q: "16", mk: 1, p: "H1", topic: "Bayes with two normal groups (numeric)",
        idea: R`Same set-up as Q10 with the shares and the asked group swapped.`,
        work: R`Commerce: $0.7\cdot\frac15=0.14$. Science: $0.3\cdot\frac16e^{-25/72}=0.0353$. $P=\frac{0.14}{0.1753}=0.80$.`,
        ans: R`$0.80$ (Seek accepts 0.76 to 0.84)`,
        twin: { w: 5, t: "num", q: R`40% of applicants are from stream S with scores Normal(70, 16) and 60% from stream A with scores Normal(65, 25). An applicant scored 70. Find the probability that they are from stream A. Enter the answer correct to two decimal places.`, n: [0.421242, 0.006], e: R`$f_S(70)\propto\frac14$, $f_A(70)\propto\frac15e^{-25/50}$. $P=\frac{0.6\cdot0.2e^{-0.5}}{0.6\cdot0.2e^{-0.5}+0.4\cdot0.25}=0.42$.` }
      },
      {
        q: "17", mk: 1, p: "H1", topic: "Bayes when the cost is M(Q + 1)",
        idea: R`Given $M=m$, $C=m(Q+1)\sim$ Normal$(5m,m^2)$. Compare the densities at 12.`,
        work: R`$m=1$: $e^{-49/2}$; $m=2$: $\frac12e^{-1/2}$; $m=3$: $\frac13e^{-1/2}$ (common factors dropped). Times 6: $\dfrac{3e^{-1/2}}{6e^{-49/2}+3e^{-1/2}+2e^{-1/2}}$.`,
        ans: R`Option (b)`,
        twin: { w: 5, t: "num", q: R`$M$ is 1 or 2 with probability $\frac12$ each, $Q\sim\text{Normal}(3,1)$ is independent of $M$, and $C=M(Q+1)$. Given $C=8$, find $P(M=2)$. Enter the answer correct to three decimal places.`, n: [0.99933, 0.0006], e: R`$C\mid M=m\sim\text{Normal}(4m,m^2)$. At 8: $m=1$ gives $e^{-8}$, $m=2$ gives $\frac12e^{0}$. $P=\frac{0.5}{e^{-8}+0.5}=0.999$.` }
      },
      {
        q: "18", mk: 1, p: "H1", topic: "A density that is zero rules a group out",
        idea: R`A uniform weight on $[5,15]$ has density 0 at $W=4$, so only the normal group can produce it.`,
        work: R`$P=\frac{\frac12f_{\text{choc}}(4)}{\frac12f_{\text{choc}}(4)+\frac12\cdot0}=1$.`,
        ans: R`$1$`,
        twin: { w: 5, t: "num", q: R`Half the parcels come from line A, weights Normal(10, 4) kg, and half from line B, weights Uniform[12, 20] kg. A parcel weighs 15 kg. Find the probability that it came from line A. Enter the answer correct to two decimal places.`, n: [0.065519, 0.006], e: R`$f_A(15)=\frac1{2\sqrt{2\pi}}e^{-25/8}=0.0088$ and $f_B(15)=\frac18$. $P=\frac{0.0088}{0.0088+0.125}=0.066$.` }
      }
    ]
  },
  {
    w: 6, title: "Graded Assignment 6", due: "2026-11-18T23:59:00+05:30",
    topics: "Jointly continuous random variables: joint, marginal and conditional densities, independence",
    items: [
      {
        q: "1", mk: 1, p: "K3", topic: "Independence of cxy on a square",
        idea: R`A density of the form $g(x)h(y)$ on a product region (a square) means independent.`,
        work: R`$\frac{4xy}{4^4}=\frac{2x}{16}\cdot\frac{2y}{16}$ on $[0,4]^2$: the product of the two marginals.`,
        ans: R`Yes (option b)`,
        twin: { w: 6, t: "mcq", q: R`$f_{XY}(x,y)=\frac{xy}{16}$ on $[0,2]\times[0,4]$. Are $X$ and $Y$ independent?`, o: [R`Yes`, R`No`], a: [0], e: R`It factorises as $\frac{x}{2}\cdot\frac{y}{8}$ on a rectangle.` }
      },
      {
        q: "2", mk: 1, p: "U1", topic: "Uniform on a disc: use symmetry",
        idea: R`The disc is centred on the line $y=x$, which cuts it into two equal halves.`,
        work: R`$P(X\ge Y)=\frac12$ (the line itself has zero area).`,
        ans: R`$0.5$ (Seek accepts 0.49 to 0.51)`,
        twin: { w: 6, t: "num", q: R`$(X,Y)$ is uniform on the disc $(x-5)^2+(y-2)^2\le1$. Find $P(X\ge Y)$.`, n: [1, 0.006], e: R`On the disc $x\ge4$ and $y\le3$, so $X\ge Y$ always.` }
      },
      {
        q: "3", mk: 1, p: "U1", topic: "Marginal of a triangle plus a rectangle",
        idea: R`Density $\frac1{\text{area}}$; the marginal of $X$ is (height of the region at $x$) ÷ area.`,
        work: R`Area: triangle 1 + rectangle 2 = 3. Height $2x$ on $[0,1]$ and 2 on $[1,2]$: $f_X=\frac{2x}3$, then $\frac23$.`,
        ans: R`Option (c): $\frac{2x}3$ on $[0,1]$ and $\frac23$ on $[1,2]$`,
        twin: { w: 6, t: "num", q: R`$(X,Y)$ is uniform on $\{0\lt x\lt2,\ 0\lt y\le x\}\cup[2,3]\times[0,2]$. Find $f_X(1)$. Enter the answer correct to two decimal places.`, n: [0.25, 0.006], e: R`Area $2+2=4$. Height at $x=1$ is 1, so $f_X(1)=\frac14$.` }
      },
      {
        q: "4", mk: 1, p: "K1", topic: "24xy on a triangle",
        idea: R`$P(X+Y\le t)=\iint_{x+y\le t}24xy\,dA$ is a smaller copy of the whole triangle.`,
        work: R`$\int_0^t\!\int_0^{t-x}24xy\,dy\,dx=t^4$, so $\frac1{16}$ at $t=\frac12$ and $\frac1{625}$ at $t=\frac15$. Not independent: the region is a triangle.`,
        ans: R`Options (a) and (d)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=24xy$ for $x,y\ge0,\ x+y\le1$. Find $P(X+Y\le0.6)$. Enter the answer correct to four decimal places.`, n: [0.1296, 0.00006], e: R`$P(X+Y\le t)=t^4=0.6^4=0.1296$.` }
      },
      {
        q: "5", mk: 1, p: "K4", topic: "Conditioning on an independent Y",
        idea: R`$3xy(1-x)$ factorises on a rectangle, so $X$ is independent of $Y$ and the condition $Y=1$ changes nothing.`,
        work: R`$f_X(x)=6x(1-x)$, $F_X(x)=3x^2-2x^3$. $P(X\gt\frac14)=1-\left(\frac3{16}-\frac2{64}\right)=0.844$.`,
        ans: R`$0.84$ (Seek accepts 0.82 to 0.86)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=3x(1-x)y$ on $[0,1]\times[0,2]$. Find $P(X\gt\frac34\mid Y=1)$. Enter the answer correct to three decimal places.`, n: [0.15625, 0.0006], e: R`Independent: $P(X\gt\frac34)=1-(3\cdot\frac9{16}-2\cdot\frac{27}{64})=0.156$.` }
      },
      {
        q: "6", mk: 1, p: "U1", topic: "Milk left over: uniform on a triangle",
        idea: R`Density $\frac1{50}$ on $0\le y\le x\le10$ (area 50). Left over $=X-Y$.`,
        work: R`$X-Y\ge5$ is the corner triangle with corners $(5,0),(10,0),(10,5)$: area 12.5. $P(X-Y\lt5)=\frac{50-12.5}{50}=0.75$.`,
        ans: R`$0.75$ (Seek accepts 0.73 to 0.77)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=\frac1{32}$ for $0\le y\le x\le8$. Find $P(X-Y\lt2)$. Enter the answer correct to three decimal places.`, n: [0.4375, 0.0006], e: R`$X-Y\ge2$ is a triangle with legs 6: area 18. $P=1-\frac{18}{32}=0.4375$.` }
      },
      {
        q: "7", mk: 1, p: "K1", topic: "Two independent Exp(1)",
        idea: R`$k=1$, and $e^{-(x+y)}$ splits into independent Exp(1) variables.`,
        work: R`$P(X\ge5)P(Y\le10)=e^{-5}(1-e^{-10})$.`,
        ans: R`Option (b): $(1-e^{-10})e^{-5}$`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=2e^{-(x+2y)}$ for $x,y\ge0$. Find $P(X\ge1,\ Y\le1)$. Enter the answer correct to three decimal places.`, n: [0.318092, 0.0006], e: R`Independent Exp(1) and Exp(2): $e^{-1}(1-e^{-2})=0.318$.` }
      },
      {
        q: "8", mk: 1, p: "K4", topic: "Conditional density from (x + y)/8",
        idea: R`$f_{Y\mid X=x}(y)=\frac{x+y}{2x+2}$ on $[0,2]$; integrate it from $\frac25$ to 2.`,
        work: R`At $x=\frac15$: $\frac{\int_{0.4}^2(0.2+y)dy}{2.4}=\frac{0.32+1.92}{2.4}=0.933$.`,
        ans: R`$0.93$ (Seek accepts 0.73 to 1.00)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=\frac18(x+y)$ on $[0,2]\times[0,2]$. Find $P(Y\le1\mid X=1)$. Enter the answer correct to three decimal places.`, n: [0.375, 0.0006], e: R`$f_{Y\mid X=1}(y)=\frac{1+y}{4}$, so $\int_0^1\frac{1+y}4dy=\frac{1.5}4=0.375$.` }
      },
      {
        q: "9", mk: 1, p: "K3", topic: "A density with no y in it",
        idea: R`$\frac23(x+1)$ on the unit square is $g(x)\cdot1$ on a product region.`,
        work: R`$f_X=\frac23(x+1)$ and $f_Y=1$; their product is the joint.`,
        ans: R`Yes (option a)`,
        twin: { w: 6, t: "msq", q: R`Which of these joint densities on the unit square $[0,1]^2$ make $X$ and $Y$ independent?`, o: [R`$x+y$`, R`$\frac23(y+1)$`, R`$\frac{12}7(x^2+xy)$`, R`$4xy$`], a: [1, 3], e: R`Only densities that split as $g(x)h(y)$ on the square work: $\frac23(y+1)=1\cdot\frac23(y+1)$ and $4xy=2x\cdot2y$.` }
      },
      {
        q: "10", mk: 1, p: "K1", topic: "P(X > Y) for (2/3)(x + 1)",
        idea: R`Integrate the density over the triangle $0\lt y\lt x\lt1$.`,
        work: R`$\int_0^1\frac23(x+1)\,x\,dx=\frac23\left(\frac13+\frac12\right)=\frac59=0.556$.`,
        ans: R`$0.56$ (Seek accepts 0.52 to 0.58)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=\frac23(y+1)$ on the unit square. Find $P(X\gt Y)$. Enter the answer correct to two decimal places.`, n: [0.444444, 0.006], e: R`$\int_0^1\!\int_0^x\frac23(y+1)\,dy\,dx=\frac23\int_0^1\left(\frac{x^2}2+x\right)dx=\frac23\cdot\frac23=\frac49$.` }
      },
      {
        q: "11", mk: 1, p: "U1", topic: "Arrive before a time: uniform rectangle",
        idea: R`$X\sim$ U[0, 15] (minutes after 7:00) and $Y\sim$ U[20, 30], independent: probabilities are areas in a 15 × 10 rectangle.`,
        work: R`Need $X+Y\lt30$: for each $y$, $x\lt30-y$. Area $\int_{20}^{30}(30-y)dy=50$, so $\frac{50}{150}=\frac13$.`,
        ans: R`$0.33$ (Seek accepts 0.31 to 0.35)`,
        twin: { w: 6, t: "num", q: R`Aman leaves home at a time uniform between 8:00 and 8:20 and his travel time is uniform between 30 and 40 minutes, independently. Find the probability that he arrives before 8:45. Enter the answer correct to two decimal places.`, n: [0.5, 0.006], e: R`Area of $x+y\lt45$ in $[0,20]\times[30,40]$: $\int_{30}^{40}(45-y)dy=100$ out of 200.` }
      },
      {
        q: "12", mk: 1, p: "K1", topic: "Normalise k(x + 2y)",
        idea: R`Integrate over $0\lt x\lt1,\ 1\lt y\lt2$ and set it to 1.`,
        work: R`$\iint x=\frac12$, $\iint 2y=2\cdot\frac32=3$: $3.5k=1$, so $k=\frac27=0.2857$.`,
        ans: R`$0.286$ (Seek accepts 0.282 to 0.288)`,
        twin: { w: 6, t: "num", q: R`$f(x,y)=k(2x+y)$ for $0\lt x\lt1,\ 1\lt y\lt3$. Find $k$. Enter the answer correct to three decimal places.`, n: [0.166667, 0.0006], e: R`$\iint2x=2$ and $\iint y=4$, so $6k=1$.` }
      },
      {
        q: "13", mk: 1, p: "K4", topic: "Conditional mean",
        idea: R`$f_{X\mid Y=1.5}(x)\propto x+3$ on $(0,1)$; $k$ cancels.`,
        work: R`$E[X\mid Y=1.5]=\frac{\int_0^1x(x+3)dx}{\int_0^1(x+3)dx}=\frac{1/3+3/2}{7/2}=\frac{11}{21}=0.524$.`,
        ans: R`$0.52$ (Seek accepts 0.50 to 0.54)`,
        twin: { w: 6, t: "num", q: R`$f(x,y)=\frac16(2x+y)$ for $0\lt x\lt1,\ 1\lt y\lt3$. Find $E[X\mid Y=2]$. Enter the answer correct to two decimal places.`, n: [0.555556, 0.006], e: R`$f_{X\mid Y=2}\propto2x+2$: $\frac{\int x(2x+2)}{\int(2x+2)}=\frac{2/3+1}{3}=\frac59$.` }
      },
      {
        q: "14", mk: 1, p: "K1", topic: "Normalise a(x + y − 3xy²)",
        idea: R`Integrate each term over the unit square.`,
        work: R`$\frac12+\frac12-3\cdot\frac12\cdot\frac13=\frac12$, so $a=2$.`,
        ans: R`$2$`,
        twin: { w: 6, t: "num", q: R`$f(x,y)=b(x+y-2x^2y)$ on the unit square. Find $b$. Enter the answer correct to one decimal place.`, n: [1.5, 0.006], e: R`$\frac12+\frac12-2\cdot\frac13\cdot\frac12=\frac23$, so $b=1.5$.` }
      },
      {
        q: "15", mk: 1, p: "K1", topic: "P(Y < X/2)",
        idea: R`For each $x$, $y$ runs from 0 to $\frac x2$.`,
        work: R`$2\int_0^1\left[\frac{x^2}2+\frac{x^2}8-\frac{x^4}8\right]dx=2\left(\frac16+\frac1{24}-\frac1{40}\right)=\frac{11}{30}=0.367$.`,
        ans: R`$0.37$ (Seek accepts 0.34 to 0.40)`,
        twin: { w: 6, t: "num", q: R`$f(x,y)=1.5(x+y-2x^2y)$ on the unit square. Find $P(Y\lt\frac X2)$. Enter the answer correct to two decimal places.`, n: [0.2375, 0.006], e: R`$1.5\int_0^1\left(\frac58x^2-\frac{x^4}4\right)dx=1.5\left(\frac5{24}-\frac1{20}\right)=0.2375$.` }
      },
      {
        q: "16", mk: 1, p: "K2", topic: "Marginal of x e^{−x(y+1)}",
        idea: R`Integrate out $y$: $\int_0^\infty xe^{-xy}dy=1$ for $x\gt0$.`,
        work: R`$f_X(x)=e^{-x}\int_0^\infty xe^{-xy}dy=e^{-x}$: Exp(1).`,
        ans: R`Option (d): $e^{-x}$ for $x\gt0$`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=2xe^{-x(y+2)}$ for $x,y\gt0$. Find $P(X\gt1)$. Enter the answer correct to three decimal places.`, n: [0.135335, 0.0006], e: R`$f_X(x)=2e^{-2x}\int_0^\infty xe^{-xy}dy=2e^{-2x}$, so $P(X\gt1)=e^{-2}=0.135$.` }
      },
      {
        q: "17", mk: 1, p: "K4", topic: "P(Y > 2 | X > 1)",
        idea: R`Given $X=x$, $Y\sim$ Exp($x$). Average $P(Y\gt2\mid X=x)=e^{-2x}$ over $X\gt1$.`,
        work: R`$P(X\gt1,Y\gt2)=\int_1^\infty e^{-x}e^{-2x}dx=\frac{e^{-3}}3$; divide by $P(X\gt1)=e^{-1}$: $\frac13e^{-2}$.`,
        ans: R`Option (b): $\frac13e^{-2}$`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=2xe^{-x(y+2)}$ for $x,y\gt0$. Find $P(Y\gt1\mid X\gt1)$. Enter the answer correct to three decimal places.`, n: [0.245253, 0.0006], e: R`$\frac{\int_1^\infty2e^{-2x}e^{-x}dx}{e^{-2}}=\frac{\frac23e^{-3}}{e^{-2}}=\frac23e^{-1}=0.245$.` }
      },
      {
        q: "18", mk: 1, p: "U1", topic: "Uniform on a triangle: the density",
        idea: R`The triangle has corners $(0,0),(3,0),(3,1)$: area $\frac32$.`,
        work: R`Density $\frac23$ on $3y\le x\le3,\ 0\le y\le1$.`,
        ans: R`Option (d): $\frac23$ on $3y\le x\le3$, $0\le y\le1$`,
        twin: { w: 6, t: "num", q: R`$(X,Y)$ is uniform on the triangle bounded by $y=0$, $x=2y$ and $x=4$. Find the value of the joint density. Enter the answer correct to two decimal places.`, n: [0.25, 0.006], e: R`Corners $(0,0),(4,0),(4,2)$: area 4, density $\frac14$.` }
      },
      {
        q: "19", mk: 1, p: "U1", topic: "Uniform on a triangle: the slice",
        idea: R`Given $Y=y$, $X$ is uniform on the slice $3y\le x\le3$.`,
        work: R`Slice length $3-3y$, so $f_{X\mid Y=y}(x)=\frac1{3(1-y)}$.`,
        ans: R`Option (a): $\frac1{3(1-y)}$ on $3y\le x\le3$`,
        twin: { w: 6, t: "num", q: R`$(X,Y)$ is uniform on the triangle bounded by $y=0$, $x=2y$ and $x=4$. Find $f_{X\mid Y=0.5}(3)$. Enter the answer correct to two decimal places.`, n: [0.333333, 0.006], e: R`Slice $1\le x\le4$ has length 3, so the conditional density is $\frac13$.` }
      },
      {
        q: "20", mk: 1, p: "K1", topic: "cxy on a triangle, then P(Y < X/2)",
        idea: R`$c=\frac8{2^4}=\frac12$; for each $x$, $y$ runs from 0 to $\frac x2$.`,
        work: R`$\int_0^2\!\int_0^{x/2}\frac12xy\,dy\,dx=\frac12\int_0^2\frac{x^3}8dx=\frac1{16}\cdot4=0.25$.`,
        ans: R`$0.25$ (Seek accepts 0.22 to 0.28)`,
        twin: { w: 6, t: "num", q: R`$f_{XY}(x,y)=8xy$ for $0\le y\le x\le1$. Find $P(Y\lt\frac X3)$. Enter the answer correct to three decimal places.`, n: [0.111111, 0.0006], e: R`$\int_0^1\!\int_0^{x/3}8xy\,dy\,dx=8\int_0^1\frac{x^3}{18}dx=\frac19$.` }
      }
    ]
  },
  {
    w: 7, title: "Graded Assignment 7", due: "2026-11-25T23:59:00+05:30",
    topics: "Statistics from i.i.d. samples, descriptive statistics, sums of independent random variables",
    items: [
      {
        q: "1", mk: 1, p: "S1", topic: "Which weighted mean has the smallest variance",
        idea: R`For independent terms, $\mathrm{Var}(\sum a_iX_i)=\sigma^2\sum a_i^2$; equal weights minimise $\sum a_i^2$.`,
        work: R`$A$: $\frac13\sigma^2=0.333\sigma^2$. $B$: $(0.01+0.09+0.36)\sigma^2=0.46\sigma^2$. $C$: $(0.04+0.09+0.25)\sigma^2=0.38\sigma^2$.`,
        ans: R`Option (d): $\mathrm{Var}(A)\le\mathrm{Var}(C)\le\mathrm{Var}(B)$`,
        twin: { w: 7, t: "num", q: R`$X_1,X_2,X_3$ are i.i.d. with variance 10. Find $\mathrm{Var}(0.2X_1+0.3X_2+0.5X_3)$. Enter the answer correct to one decimal place.`, n: [3.8, 0.006], e: R`$10(0.04+0.09+0.25)=3.8$.` }
      },
      {
        q: "2", mk: 1, p: "S1", topic: "Variance of a sample mean",
        idea: R`$\mathrm{Var}(\overline X)=\frac{\sigma^2}n$.`,
        work: R`$\frac{25}{45}=0.556$.`,
        ans: R`$0.56$ (Seek accepts 0.54 to 0.58)`,
        twin: { w: 7, t: "num", q: R`A sample of size 36 is drawn from a population with standard deviation 9. Find the variance of the sample mean. Enter the answer correct to two decimal places.`, n: [2.25, 0.006], e: R`$\frac{81}{36}=2.25$.` }
      },
      {
        q: "3", mk: 0, p: "S4", topic: "Weak law for a sample proportion",
        idea: R`$\frac X{150}$ is the mean of 150 Bernoulli($\frac16$): variance $\frac{(1/6)(5/6)}{150}$. Chebyshev gives a lower bound on $P(|\cdot|\lt c)$.`,
        work: R`$1-\frac{5/5400}{0.7^2}\approx1-\frac5{2645}=\frac{2640}{2645}$. (A gap of 0.7 is huge for a proportion, so the bound is close to 1.)`,
        ans: R`Option (d): at least $\frac{2640}{2645}$ (this question carries 0 marks on Seek)`,
        twin: { w: 7, t: "num", q: R`A fair coin is tossed 400 times. Using Chebyshev's inequality, find a lower bound for the probability that the proportion of heads differs from 0.5 by less than 0.1. Enter the answer correct to four decimal places.`, n: [0.9375, 0.00006], e: R`$\mathrm{Var}(\hat p)=\frac{0.25}{400}$; $1-\frac{0.25/400}{0.01}=1-0.0625=0.9375$.` }
      },
      {
        q: "4", mk: 1, p: "S2", topic: "Expected sample variance when dividing by n",
        idea: R`With divisor $n-1$ the sample variance is unbiased; dividing by $n$ instead scales it by $\frac{n-1}n$.`,
        work: R`$E[S^2]=\frac{4}{5}\cdot4=3.2$.`,
        ans: R`$3.2$ (Seek accepts 3.1 to 3.3)`,
        twin: { w: 7, t: "num", q: R`$X_1,\dots,X_{10}$ are i.i.d. with variance 9, and $S^2=\frac1{10}\sum(X_i-\overline X)^2$. Find $E[S^2]$. Enter the answer correct to one decimal place.`, n: [8.1, 0.006], e: R`$\frac{9}{10}\cdot9=8.1$.` }
      },
      {
        q: "5", mk: 1, p: "S1", topic: "Variance of a weighted sum of normals",
        idea: R`Independent terms: $\mathrm{Var}(\sum iX_i)=\sum i^2\mathrm{Var}(X_i)$.`,
        work: R`Each term is $i^2\cdot\frac1{i^2}=1$; nine terms give 9.`,
        ans: R`$9$`,
        twin: { w: 7, t: "num", q: R`$X_i\sim\text{Normal}\left(0,\frac4{i^2}\right)$ independently for $i=1,\dots,5$, and $Y=\sum_{i=1}^5iX_i$. Find $\mathrm{Var}(Y)$.`, n: [20, 0.006], e: R`Each term contributes $i^2\cdot\frac4{i^2}=4$; five terms give 20.` }
      },
      {
        q: "6", mk: 1, p: "S4", topic: "Weak law: lower bound for a uniform mean",
        idea: R`$P(|\overline X-\mu|\le c)\ge1-\frac{\sigma^2}{nc^2}$; Uniform[0, 12] has $\sigma^2=12$.`,
        work: R`$1-\frac{12/50}{9}=1-0.0267=0.973$.`,
        ans: R`$0.973$ (Seek accepts 0.970 to 0.980)`,
        twin: { w: 7, t: "num", q: R`A sample of 40 is drawn from Uniform[0, 6]. Using the weak law of large numbers (Chebyshev), find a lower bound for the probability that the sample mean is within 1 of the true mean. Enter the answer correct to three decimal places.`, n: [0.925, 0.0006], e: R`$\sigma^2=3$: $1-\frac{3/40}{1}=0.925$.` }
      },
      {
        q: "7", mk: 1, p: "S4", topic: "Weak law: exponential lifetimes",
        idea: R`Exp($\frac12$) has mean 2 and variance 4; "between 1 and 3" is $|\overline X-2|\lt1$.`,
        work: R`$1-\frac{4/50}{1}=0.92$.`,
        ans: R`$0.92$ (Seek accepts 0.91 to 0.93)`,
        twin: { w: 7, t: "num", q: R`Lifetimes are i.i.d. exponential with parameter $\frac14$. Using the weak law of large numbers, find a lower bound for the probability that the mean of 64 lifetimes lies between 3 and 5. Enter the answer correct to two decimal places.`, n: [0.75, 0.006], e: R`Mean 4, variance 16: $1-\frac{16/64}{1}=0.75$.` }
      },
      {
        q: "8", mk: 1, p: "S4", topic: "Smallest n from Chebyshev",
        idea: R`Need $\frac{\sigma^2}{nc^2}\lt0.1$ with $c=1$.`,
        work: R`$\frac{16}n\lt0.1\iff n\gt160$, so the smallest integer is 161.`,
        ans: R`$161$ (Seek accepts 159 to 162)`,
        twin: { w: 7, t: "num", q: R`i.i.d. variables have variance 25. Using Chebyshev's inequality, find the smallest $n$ with $P(|\overline X-\mu|\lt1)\gt0.95$.`, n: [501, 0.006], e: R`$\frac{25}n\lt0.05\iff n\gt500$, so $n=501$.` }
      },
      {
        q: "9", mk: 1, p: "S2", topic: "Empirical distribution",
        idea: R`Relative frequencies of 0 and 1 in the sample (not the model's 0.6).`,
        work: R`Seven 1s and three 0s out of 10.`,
        ans: R`Option (b): $p(0)=0.3,\ p(1)=0.7$`,
        twin: { w: 7, t: "num", q: R`The sample 0, 1, 1, 0, 0, 1, 0, 0 comes from a Bernoulli distribution. Find the empirical probability of 1. Enter the answer correct to three decimal places.`, n: [0.375, 0.0006], e: R`Three 1s out of 8: 0.375.` }
      },
      {
        q: "10", mk: 1, p: "S2", topic: "Sample mean of 0/1 data",
        idea: R`The sample mean of 0/1 data is the proportion of 1s.`,
        work: R`$\frac7{10}=0.7$.`,
        ans: R`$0.7$`
      },
      {
        q: "11", mk: 1, p: "S1", topic: "Variance of a weighted score",
        idea: R`Uncorrelated parts: $\mathrm{Var}(aC+bP)=a^2\mathrm{Var}(C)+b^2\mathrm{Var}(P)$.`,
        work: R`$0.49\cdot15+0.09\cdot30=7.35+2.7=10.05$.`,
        ans: R`$10.05$ (Seek accepts 10.02 to 10.08)`,
        twin: { w: 7, t: "num", q: R`A final mark is 60% exam and 40% project. Exam marks have variance 20, project marks variance 10, and the two are uncorrelated. Find the variance of the final mark. Enter the answer correct to one decimal place.`, n: [8.8, 0.006], e: R`$0.36\cdot20+0.16\cdot10=8.8$.` }
      },
      {
        q: "12", mk: 1, p: "S2", topic: "Sample proportion",
        idea: R`Mean of i.i.d. Bernoulli data = proportion of 1s.`,
        work: R`$\frac{120}{200}=0.6$.`,
        ans: R`$0.6$`,
        twin: { w: 7, t: "num", q: R`In a survey of 180 people, 63 say yes. Treating the answers as i.i.d. Bernoulli, find the sample mean. Enter the answer correct to two decimal places.`, n: [0.35, 0.006], e: R`$\frac{63}{180}=0.35$.` }
      },
      {
        q: "13", mk: 1, p: "S1", topic: "Variance of a sample proportion",
        idea: R`$\mathrm{Var}(\overline X)=\frac{p(1-p)}n$, with $p$ replaced by 0.6.`,
        work: R`$\frac{0.6\cdot0.4}{200}=0.0012$.`,
        ans: R`Option (d): $0.0012$`,
        twin: { w: 7, t: "num", q: R`With 63 yes answers out of 180, estimate the variance of the sample proportion using $p=0.35$. Enter the answer correct to five decimal places.`, n: [0.00126389, 0.0000051], e: R`$\frac{0.35\cdot0.65}{180}=0.00126$.` }
      },
      {
        q: "14", mk: 1, p: "S1", topic: "Adding 30 more respondents",
        idea: R`New $n=230$ with still 120 successes; recompute the mean and $\frac{p(1-p)}n$.`,
        work: R`$\frac{120}{230}=0.5217$ and $\frac{0.5217\cdot0.4783}{230}=0.00108$.`,
        ans: R`Option (d): mean 0.5217, variance 0.00108`
      },
      {
        q: "15", mk: 1, p: "M1", topic: "Maximum of exponentials",
        idea: R`$P(\max\gt t)=1-P(\text{all}\le t)=1-(1-e^{-t/\theta})^4$.`,
        work: R`$t=3\theta$: $1-(1-e^{-3})^4=1-0.9502^4=0.185$.`,
        ans: R`$0.185$ (Seek accepts 0.180 to 0.190)`,
        twin: { w: 7, t: "num", q: R`Three i.i.d. exponential times have mean $\theta$. Find the probability that the largest exceeds $2\theta$. Enter the answer correct to three decimal places.`, n: [0.353538, 0.0006], e: R`$1-(1-e^{-2})^3=1-0.8647^3=0.354$.` }
      },
      {
        q: "16", mk: 1, p: "L1", topic: "Normal approximation for X + 2Y + 3Z",
        idea: R`Mean and variance of the combination, then standardise (Poisson: variance = mean).`,
        work: R`$E[U]=10(1+2+3)=60$, $\mathrm{Var}(U)=10(1+4+9)=140$, SD 11.83. $z=\frac{50-60}{11.83}=-0.85$, so $P(U\gt50)=1-0.1977=0.802$.`,
        ans: R`$0.802$ (Seek accepts 0.799 to 0.805)`,
        twin: { w: 7, t: "num", q: R`$X$ and $Y$ are independent Poisson(1) counts and $U=3X+4Y$. Using a normal approximation, estimate $P(U\gt12)$. Use $F_Z(1)=0.8413$. Enter the answer correct to three decimal places.`, n: [0.1587, 0.0006], e: R`$E[U]=7$, $\mathrm{Var}(U)=9+16=25$, SD 5: $1-F_Z(1)=0.159$.` }
      },
      {
        q: "17–24", mk: 8, p: "S4", topic: "Fill-in set: sample size from Chebyshev",
        idea: R`Get $\sigma^2$ from the PMF, then require $1-\frac{\sigma^2}{n}\ge0.95$.`,
        work: R`A: $\lt1$ (14). B: $\ge0.95$ (10). Chebyshev in the form $P(|\overline X-\mu|\lt k\,\mathrm{SD}(\overline X))\ge1-\frac1{k^2}$: C (15), D (2). Variance $2650-51^2=49$: E (6). So $P\ge1-\frac{49}n$: F (4). Then $\frac{49}n\le0.05$: G (11), and $n\ge980$: H (7).`,
        ans: R`A 14, B 10, C 15, D 2, E 6, F 4, G 11, H 7`,
        twin: { w: 7, t: "num", q: R`$X$ takes the values 10 and 20 with probability $\frac12$ each. Using Chebyshev's inequality, find the smallest sample size $n$ such that the sample mean is within 1 of the population mean with probability at least 0.9.`, n: [250, 0.006], e: R`$\sigma^2=25$; need $\frac{25}{n}\le0.1$, so $n\ge250$.` }
      }
    ]
  },
  {
    w: 8, title: "Graded Assignment 8", due: "2026-11-29T23:59:00+05:30",
    topics: "Moment generating functions, the central limit theorem, gamma and chi-square, normal samples",
    items: []
  },
  {
    w: 9, title: "Graded Assignment 9", due: "2026-12-06T23:59:00+05:30",
    topics: "Estimators: bias, variance and risk; method of moments; maximum likelihood",
    items: [
      {
        q: "1–2", mk: 2, p: "N1", topic: "Risk of a scaled sample mean",
        idea: R`Risk $=\text{bias}^2+\text{variance}$. Scaling $\overline X$ by $k$ scales the mean by $k$ and the variance by $k^2$.`,
        work: R`$E[18\overline X]=18\mu$, so bias $=17\mu$. $\mathrm{Var}(18\overline X)=\frac{324\sigma^2}{n}$. Risk $=\frac{324\sigma^2}{n}+289\mu^2$. The bias is not zero, so it is biased.`,
        ans: R`Q1: $\frac{324\sigma^2}{n}+289\mu^2$. Q2: No.`,
        twin: { w: 9, t: "num", q: R`$X_1,\dots,X_{10}$ are i.i.d. with mean $\mu=1$ and standard deviation 2. Find the risk of $\hat\mu=5\overline X$ as an estimator of $\mu$.`, n: [26, 0.006], e: R`Bias $4\mu=4$, variance $\frac{25\cdot4}{10}=10$. Risk $=16+10=26$.` }
      },
      {
        q: "3", mk: 1, p: "N1", topic: "MSE of a mean that drops the first 13 samples",
        idea: R`It is the plain mean of the remaining $n-13$ samples, so it is unbiased.`,
        work: R`Unbiased, so MSE $=$ variance $=\frac{(n-13)\sigma^2}{(n-13)^2}=\frac{\sigma^2}{n-13}$.`,
        ans: R`$\frac{\sigma^2}{n-13}$`,
        twin: { w: 9, t: "mcq", q: R`$X_1,\dots,X_n$ are i.i.d. with mean $\mu$ and variance $\sigma^2$, $n\gt5$. Find the MSE of $\hat\mu=\frac1{n-5}\sum_{i=6}^nX_i$.`, o: [R`$\frac{\sigma^2}{n-5}$`, R`$\frac{\sigma^2}{n}$`, R`$\frac{\sigma^2}{n-6}$`, R`$\frac{\sigma}{n-5}$`], a: [0], e: R`Unbiased mean of $n-5$ samples: variance $\frac{\sigma^2}{n-5}$.` }
      },
      {
        q: "4", mk: 1, p: "N3", topic: "Normal MLE, then a density value",
        idea: R`The MLE of a normal mean is the sample mean. Then evaluate the Normal$(\hat\mu,1)$ density.`,
        work: R`$\hat\mu=\frac{1610}{10}=161$. $f_X(160)=\frac1{\sqrt{2\pi}}e^{-1/2}=0.242$.`,
        ans: R`$0.24$ (Seek accepts 0.23 to 0.25)`,
        twin: { w: 9, t: "num", q: R`Weights are normal with unknown mean and SD 10; a sample of five gives 70, 75, 68, 74, 73. With $\hat\mu$ the MLE, let $X\sim\text{Normal}(\hat\mu,4)$. Find $f_X(70)$. Enter the answer correct to three decimal places.`, n: [0.12099, 0.0006], e: R`$\hat\mu=72$. SD 2, $z=-1$: $\frac{1}{2\sqrt{2\pi}}e^{-1/2}=0.121$.` }
      },
      {
        q: "5", mk: 1, p: "N2", topic: "Method of moments for a Pareto-type density",
        idea: R`Set $\overline X=\frac{\theta}{\theta-1}$ and solve for $\theta$.`,
        work: R`$\overline X(\theta-1)=\theta$ gives $\theta=\frac{\overline X}{\overline X-1}$. Multiply top and bottom by 100.`,
        ans: R`$\frac{\sum X_i}{\sum X_i-100}$`,
        twin: { w: 9, t: "num", q: R`$f(x)=\frac{\theta}{x^{\theta+1}}$ for $x\gt1$ has mean $\frac{\theta}{\theta-1}$. A sample has mean 1.25. Find the method of moments estimate of $\theta$.`, n: [5, 0.006], e: R`$\theta=\frac{1.25}{0.25}=5$.` }
      },
      {
        q: "6", mk: 1, p: "N3", topic: "Binomial MLE",
        idea: R`For Binomial$(m,\theta)$ the MLE is $\frac{\overline X}{m}$.`,
        work: R`$\overline X=2.5$, so $\hat\theta=\frac{2.5}{6}=0.417$.`,
        ans: R`$0.42$ (Seek accepts 0.41 to 0.43)`,
        twin: { w: 9, t: "num", q: R`$X_1,\dots,X_4$ are i.i.d. Binomial$(5,\theta)$ with sample 1, 2, 4, 1. Find the MLE of $\theta$.`, n: [0.4, 0.006], e: R`$\overline X=2$; $\hat\theta=\frac25=0.4$.` }
      },
      {
        q: "7–8", mk: 2, p: "N2", topic: "Method of moments for a shifted exponential",
        idea: R`Set $\overline X=\theta+1$.`,
        work: R`$\hat\theta=\overline X-1=\frac{\sum X_i-n}{n}$. $E[\hat\theta]=\theta+1-1=\theta$, so it is unbiased.`,
        ans: R`Q7: $\frac{\sum X_i-n}{n}$. Q8: Yes.`,
        twin: { w: 9, t: "num", q: R`$f(x)=e^{-(x-\theta)}$ for $x\gt\theta$ (mean $\theta+1$). A sample is 3.2, 4.1, 3.5, 5.2. Find the method of moments estimate of $\theta$.`, n: [3, 0.006], e: R`$\overline X=4$, so $\hat\theta=3$.` }
      },
      {
        q: "9", mk: 1, p: "N3", topic: "Exponential MLE with mean $\theta$",
        idea: R`With density $\frac1\theta e^{-x/\theta}$, the MLE of $\theta$ is the sample mean.`,
        work: R`$\sum x=547$, $n=10$: $\hat\theta=54.7$.`,
        ans: R`$54.7$ (Seek accepts 54.2 to 55.2)`,
        twin: { w: 9, t: "num", q: R`A sample 12, 20, 7, 31, 10 comes from $f(x)=\frac1\theta e^{-x/\theta}$, $x\gt0$. Find the MLE of $\theta$.`, n: [16, 0.006], e: R`$\hat\theta=\overline x=\frac{80}5=16$.` }
      },
      {
        q: "10–11", mk: 2, p: "N2", topic: "Two-valued variable: moments and likelihood agree",
        idea: R`For a 0/1 variable both methods set $P(Y=1)$ equal to the sample proportion.`,
        work: R`$P(Y=1)=\frac{1+3\theta}{5+\theta}=\frac35$ gives $5+15\theta=15+3\theta$, $\theta=\frac56$.`,
        ans: R`Both $0.83$ (Seek accepts 0.80 to 0.86)`,
        twin: { w: 9, t: "num", q: R`$Y\in\{0,1\}$ with $P(Y=0)=\frac{3-\theta}{4+\theta}$. The sample is 0, 0, 1, 1, 1, 1. Find the MLE of $\theta$.`, n: [1.25, 0.006], e: R`Set $P(Y=0)=\frac13$: $9-3\theta=4+\theta$, $\theta=1.25$.` }
      },
      {
        q: "12–13", mk: 2, p: "N1", topic: "Making two estimators unbiased; their variances",
        idea: R`Choose the constant to cancel the bias. Variance ignores constants.`,
        work: R`$E[\hat\mu_1]=\mu+c$, so $c=0$. $E[\hat\mu_2]=\frac{n-1}{n}\mu+d$, so $d=\frac{\mu}{n}$. With $\sigma=2$, $n=10$: $\mathrm{Var}(\hat\mu_1)=0.4$ (also its risk, being unbiased) and $\mathrm{Var}(\hat\mu_2)=\left(\frac{9}{100}\right)^2\cdot40=0.324$.`,
        ans: R`Q12: $c=0$, $d=\frac\mu n$. Q13: the two options with 0.4 (and 0.324).`,
        twin: { w: 9, t: "num", q: R`$X_1,\dots,X_8$ are i.i.d. with variance 9. Find $\mathrm{Var}\!\left(\frac{6}{64}\sum X_i\right)$. Enter the answer correct to three decimal places.`, n: [0.6328, 0.0006], e: R`$\left(\frac6{64}\right)^2\cdot8\cdot9=0.633$.` }
      },
      {
        q: "14–15", mk: 2, p: "N3", topic: "Unbiasedness and MLE for a PMF table",
        idea: R`Find $E[X]$ and $E[X^2]$ in terms of $\theta$; for the MLE, count how often each value occurs.`,
        work: R`$E[X]=2-4\theta$, $E[X^2]=4-10\theta$. $E[T_1]=\frac{4-10\theta-10+20\theta+6}{10}=\theta$ and $E[T_2]=\frac{10-20\theta-28+70\theta+18}{50}=\theta$: both unbiased. Likelihood $\propto\theta^4(1-3\theta)^2$: $\frac4\theta=\frac{6}{1-3\theta}$, $\hat\theta=\frac29=0.222$.`,
        ans: R`Q14: both unbiased. Q15: $0.22$ (Seek accepts 0.19 to 0.25)`,
        twin: { w: 9, t: "num", q: R`$P(X=0)=\theta$, $P(X=1)=2\theta$, $P(X=2)=1-3\theta$. A sample is 0, 1, 1, 2, 2, 2, 2, 0. Find the MLE of $\theta$. Enter the answer correct to three decimal places.`, n: [0.16667, 0.0006], e: R`$L\propto\theta^2(2\theta)^2(1-3\theta)^4$: $\frac4\theta=\frac{12}{1-3\theta}$, $\hat\theta=\frac16$.` }
      },
      {
        q: "16–22", mk: 7, p: "N2", topic: "Fill-in set: method of moments for a PMF table",
        idea: R`Population moment $E(X)=\sum x\,P(X=x)$, set equal to the sample mean.`,
        work: R`A $E(X)$ (1), B sample mean (3), C $x\cdot P(X=x)$ (6), D $3\cdot\frac{\theta+3}4$ (8). Summing gives $\frac{10+4\theta}{4}=\theta+2.5$: E (11). Sample mean $2.6$: F (12). So $\hat\theta=0.1$: G (14).`,
        ans: R`1, 3, 6, 8, 11, 12, 14`,
        twin: { w: 9, t: "num", q: R`$P(X=1)=\frac{1-\theta}{3}$, $P(X=2)=\frac13$, $P(X=3)=\frac{1+\theta}{3}$. A sample has mean 2.2. Find the method of moments estimate of $\theta$.`, n: [0.3, 0.006], e: R`$E(X)=\frac{1-\theta+2+3+3\theta}{3}=2+\frac{2\theta}3$. Set to 2.2: $\theta=0.3$.` }
      }
    ]
  }
];
