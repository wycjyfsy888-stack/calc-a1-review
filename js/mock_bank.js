// 《高等数学A(上)》60 题全真模拟题库（20 单选 + 20 填空 + 20 综合计算与证明大题）
// 覆盖微积分上册 CH1.1–CH5.5 全五章核心母题与期中高频易错题，每题精准绑定原考点 kpId
window.MOCK_BANK = {
  single: [
    // CH1 (4题)
    {
      id: 's1', ch: 'ch1', kpId: 'kp-1-1-2',
      q: String.raw`下列各对函数中，表示<strong>同一个函数</strong>的是（ ）`,
      opts: [
        String.raw`$f(x)=\dfrac{x^2}{x}$ 与 $g(x)=x$`,
        String.raw`$f(x)=\sqrt{\ln^2 x}$ 与 $g(x)=\ln x$`,
        String.raw`$f(x)=x+2$ 与 $g(t)=t+2$`,
        String.raw`$f(x)=\ln x^2$ 与 $g(x)=2\ln x$`
      ],
      ans: 2,
      explain: String.raw`函数两要素为“定义域 + 对应法则”，与自变量字母无关，故 C 为同一函数；A 缺 $x=0$，B 在 $(0,1)$ 异号，D 定义域不同（$\mathbb{R}\setminus\{0\}$ vs $(0,+\infty)$）。`
    },
    {
      id: 's2', ch: 'ch1', kpId: 'kp-1-4-2',
      q: String.raw`当 $x\to+\infty$ 时，函数 $f(x)=x\sin x$ 是（ ）`,
      opts: [
        String.raw`无穷大量`,
        String.raw`无界变量，但不是无穷大量`,
        String.raw`有界变量`,
        String.raw`收敛于 $0$ 的变量`
      ],
      ans: 1,
      explain: String.raw`1.4 S23 经典反例：取 $x_n=2n\pi+\frac{\pi}{2}$ 得 $f(x_n)\to+\infty$（无界），但取 $y_n=n\pi$ 恒有 $f(y_n)=0$，故不是无穷大量！`
    },
    {
      id: 's3', ch: 'ch1', kpId: 'kp-1-5-1',
      q: String.raw`设 $f(x)=\begin{cases}e^{\frac{1}{x-1}},&x>0\\\ln(1+x),&-1&lt;x\le 0\end{cases}$，则 $x=0$ 和 $x=1$ 分别是 $f(x)$ 的（ ）`,
      opts: [
        String.raw`可去间断点、无穷间断点`,
        String.raw`跳跃间断点、可去间断点`,
        String.raw`跳跃间断点、第二类（无穷）间断点`,
        String.raw`连续点、第二类（无穷）间断点`
      ],
      ans: 2,
      explain: String.raw`1.5 S20-21 原题：$x=0$ 处左极限 $0\neq$ 右极限 $e^{-1}$，属第一类跳跃间断点；$x=1$ 处左极限 $0$、右极限 $+\infty$，只要一侧为 $\infty$ 即判第二类无穷间断点！`
    },
    {
      id: 's4', ch: 'ch1', kpId: 'kp-1-2-1',
      q: String.raw`关于数列 $\{a_n\}$ 的收敛性，下列说法<strong>正确</strong>的是（ ）`,
      opts: [
        String.raw`若 $\{a_n\}$ 有界，则 $\{a_n\}$ 必收敛`,
        String.raw`若 $\{a_n\}$ 收敛，则 $\{a_n\}$ 必单调`,
        String.raw`若 $\lim_{n\to\infty} a_n=A$ 且 $a_n&lt;b_n$，则必有 $A&lt;\lim_{n\to\infty} b_n$`,
        String.raw`$\{a_n\}$ 收敛于 $A$ 当且仅当其任意子列均收敛于 $A$`
      ],
      ans: 3,
      explain: String.raw`A 反例 $(-1)^n$；B 反例 $\frac{(-1)^n}{n}$；C 严格不等取极限后只能保非严格 $A\le B$；D 为子列汇聚充要原理（1.2 S55）。`
    },

    // CH2 (4题)
    {
      id: 's5', ch: 'ch2', kpId: 'kp-2-3-1',
      q: String.raw`【2.3 S17 课件原题】已知 $y=f(x)$ 二阶可导且 $y'\neq 0$，其反函数 $x=f^{-1}(y)$ 满足 $\dfrac{dx}{dy}=\dfrac{1}{y'}$，则 $\dfrac{d^2x}{dy^2}=$（ ）`,
      opts: [
        String.raw`$\dfrac{1}{y''}$`,
        String.raw`$-\dfrac{y''}{(y')^2}$`,
        String.raw`$-\dfrac{y''}{(y')^3}$`,
        String.raw`$\dfrac{y''}{(y')^3}$`
      ],
      ans: 2,
      explain: String.raw`链式法则：$\frac{d^2x}{dy^2}=\frac{d}{dx}\left(\frac{1}{y'}\right)\cdot\frac{dx}{dy}=-\frac{y''}{(y')^2}\cdot\frac{1}{y'}=-\frac{y''}{(y')^3}$！`
    },
    {
      id: 's6', ch: 'ch2', kpId: 'kp-2-1-1',
      q: String.raw`设 $f(x)$ 在 $x_0$ 邻域有定义，则“$f(x)$ 在 $x_0$ 处可导”的<strong>充要条件</strong>是（ ）`,
      opts: [
        String.raw`$f(x)$ 在 $x_0$ 处连续`,
        String.raw`$\lim_{h\to 0}\dfrac{f(x_0+h)-f(x_0-h)}{2h}$ 存在`,
        String.raw`左导数 $f'_-(x_0)$ 与右导数 $f'_+(x_0)$ 都存在且相等`,
        String.raw`$\lim_{x\to x_0}f'(x)$ 存在`
      ],
      ans: 2,
      explain: String.raw`A 连续未必可导（如 $|x|$）；B 对 $|x|$ 在 $0$ 处极限为 $0$ 但不可导；C 是可导的严格充要条件（2.1 S13）。`
    },
    {
      id: 's7', ch: 'ch2', kpId: 'kp-2-2-1',
      q: String.raw`【期中串讲 P128 易错点】函数 $y=\arcsin\dfrac{1}{x}\ (|x|>1)$ 的导数 $y'=$（ ）`,
      opts: [
        String.raw`$-\dfrac{1}{x\sqrt{x^2-1}}$`,
        String.raw`$-\dfrac{1}{|x|\sqrt{x^2-1}}$`,
        String.raw`$\dfrac{1}{|x|\sqrt{x^2-1}}$`,
        String.raw`$-\dfrac{1}{x^2\sqrt{1-x^2}}$`
      ],
      ans: 1,
      explain: String.raw`$y'=\frac{-1/x^2}{\sqrt{1-1/x^2}}=\frac{-1/x^2}{\sqrt{x^2-1}/|x|}=-\frac{1}{|x|\sqrt{x^2-1}}$，化简 $\sqrt{x^2}=|x|$ 切忌漏绝对值！`
    },
    {
      id: 's8', ch: 'ch2', kpId: 'kp-2-2-1',
      q: String.raw`下列关于双曲函数与反双曲函数的求导公式，<strong>错误</strong>的是（ ）`,
      opts: [
        String.raw`$(\sinh x)'=\cosh x$`,
        String.raw`$(\cosh x)'=-\sinh x$`,
        String.raw`$(\operatorname{arcsinh} x)'=\dfrac{1}{\sqrt{1+x^2}}$`,
        String.raw`$(\operatorname{arctanh} x)'=\dfrac{1}{1-x^2}$`
      ],
      ans: 1,
      explain: String.raw`2.2 S22 总表重点区分：$(\cosh x)'=+\sinh x$（没有负号！千万别和 $(\cos x)'=-\sin x$ 搞混）。`
    },

    // CH3 (4题)
    {
      id: 's9', ch: 'ch3', kpId: 'kp-3-5-1',
      q: String.raw`【国际口径必考！】按国际数学/凸优化标准定义，若区间 $I$ 上恒有 $f''(x)>0$，则 $f(x)$ 在 $I$ 上是（ ）`,
      opts: [
        String.raw`严格下凸（strictly convex / convex down），曲线位于弦的下方`,
        String.raw`严格上凸（strictly concave / convex up），曲线位于弦的上方`,
        String.raw`单调递增函数`,
        String.raw`必存在拐点的函数`
      ],
      ans: 0,
      explain: String.raw`采用国际数学标准（与部分中文教材相反！）：$f''(x)>0 \Leftrightarrow$ 严格下凸（convex / convex down，$\cup$ 形，曲线在弦下方）。`
    },
    {
      id: 's10', ch: 'ch3', kpId: 'kp-3-2-1',
      q: String.raw`【3.2 S13 红框】当 $x\to+\infty$ 时，下列无穷大量按增长速度<strong>由慢到快</strong>排列正确的是（ ）`,
      opts: [
        String.raw`$\ln x \prec\prec e^x \prec\prec x^{10} \prec\prec x^x$`,
        String.raw`$\ln x \prec\prec x^{10} \prec\prec e^x \prec\prec x^x$`,
        String.raw`$x^{10} \prec\prec \ln x \prec\prec e^x \prec\prec x^x$`,
        String.raw`$\ln x \prec\prec x^{10} \prec\prec x^x \prec\prec e^x$`
      ],
      ans: 1,
      explain: String.raw`3.2 S13 增长阶链：$\ln x \prec\prec x^\lambda \prec\prec e^{\lambda x} \prec\prec [x]! \prec\prec x^x$。`
    },
    {
      id: 's11', ch: 'ch3', kpId: 'kp-3-3-1',
      q: String.raw`【期中串讲 P190 易错点】欲证明当 $x>0$ 时 $x-\dfrac{x^2}{2}&lt;\ln(1+x)$，最严谨正确的余项用法是（ ）`,
      opts: [
        String.raw`用 Peano 余项 $\ln(1+x)=x-\frac{x^2}{2}+o(x^2)$，因为 $o(x^2)>0$ 所以成立`,
        String.raw`用 Lagrange 余项 $\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3(1+\xi)^3}\ (0&lt;\xi&lt;x)$，因 $x>0$ 余项严格大于 $0$`,
        String.raw`用 Peano 余项直接令 $x\to 0$ 得证`,
        String.raw`直接对两边用洛必达法则得证`
      ],
      ans: 1,
      explain: String.raw`Peano 余项 $o(x^2)$ 仅表示高阶无穷小，完全无法判断正负（且仅在 $x\to 0$ 局部有意义）；证不等式必须用 Lagrange 余项！`
    },
    {
      id: 's12', ch: 'ch3', kpId: 'kp-3-5-1',
      q: String.raw`【3.5 S30 思考题精髓】设 $f(x)$ 在 $\mathbb{R}$ 上可导，$f''(x)$ 在 $x=0$ 处不存在，但在 $x=0$ 左侧 $f''(x)>0$、右侧 $f''(x)&lt;0$，则点 $(0,f(0))$ 是曲线 $y=f(x)$ 的（ ）`,
      opts: [
        String.raw`一定不是拐点，因为 $f''(0)$ 不存在`,
        String.raw`一定是拐点`,
        String.raw`一定是极值点`,
        String.raw`一定是垂直渐近线`
      ],
      ans: 1,
      explain: String.raw`可导必连续（故在 $x=0$ 连续），且左右两侧 $f''(x)$ 变号，完全符合拐点定义！拐点可以出现在二阶导不存在的连续点上。`
    },

    // CH4 (3题)
    {
      id: 's13', ch: 'ch4', kpId: 'kp-4-1-1',
      q: String.raw`【4.2 S35 概念陷阱】设 $f(x)$ 存在原函数，则 $\displaystyle\int f(x)dx - \int f(x)dx =$（ ）`,
      opts: [
        String.raw`$0$`,
        String.raw`$C$（任意常数）`,
        String.raw`$f(x)+C$`,
        String.raw`$2C$`
      ],
      ans: 1,
      explain: String.raw`不定积分是全体原函数的集合（函数族），两个原函数族相减结果是任意常数 $C$，而非常数 $0$！`
    },
    {
      id: 's14', ch: 'ch4', kpId: 'kp-4-4-1',
      q: String.raw`【4.4 S21 原题】下列四个不定积分中，能用<strong>初等函数</strong>表示的是（ ）`,
      opts: [
        String.raw`$\displaystyle\int e^{x^2}dx$`,
        String.raw`$\displaystyle\int \dfrac{\sin x}{x}dx$`,
        String.raw`$\displaystyle\int \dfrac{dx}{\sqrt{1+x^4}}$`,
        String.raw`$\displaystyle\int \dfrac{dx}{1+\sin x+\cos x}$`
      ],
      ans: 3,
      explain: String.raw`A、B、C 均是 4.4 S21 明确列出的“积不出”非初等积分；D 是三角有理函数，任意三角有理式皆可初等积出（万能代换得 $\ln|1+\tan\frac{x}{2}|+C$）。`
    },
    {
      id: 's15', ch: 'ch4', kpId: 'kp-4-3-1',
      q: String.raw`计算 $\displaystyle\int \frac{\ln\cos x}{\cos^2 x}dx$（4.3 S20）时，分部积分最合理的 $u, dv$ 选法是（ ）`,
      opts: [
        String.raw`$u=\sec^2 x,\ dv=\ln\cos x\,dx$`,
        String.raw`$u=\ln\cos x,\ dv=\sec^2 x\,dx=d(\tan x)$`,
        String.raw`$u=\frac{1}{\cos x},\ dv=\frac{\ln\cos x}{\cos x}dx$`,
        String.raw`直接令 $t=\cos x$ 化为初等公式`
      ],
      ans: 1,
      explain: String.raw`扩展版“反对幂指三”：对数复合项 $\ln\cos x$ 易求导选作 $u$，$\sec^2 x\,dx=d\tan x$ 极易积选作 $dv$！`
    },

    // CH5 (3题)
    {
      id: 's16', ch: 'ch5', kpId: 'kp-5-2-2',
      q: String.raw`【5.2 S17 四大判误核心】下列关于定积分与变限积分的等式，<strong>正确</strong>的是（ ）`,
      opts: [
        String.raw`$\displaystyle\int_{-1}^1\frac{dx}{x}=\left.\ln|x|\right|_{-1}^1=0$`,
        String.raw`$\displaystyle\int_0^{2\pi}\sqrt{1-\sin^2 x}dx=\int_0^{2\pi}\cos x\,dx=0$`,
        String.raw`$\dfrac{d}{dx}\displaystyle\int_0^{x^3}\sqrt{2t+1}dt=\sqrt{2x^3+1}$`,
        String.raw`$\displaystyle\int_{-2}^{-1}\frac{dx}{x}=\left.\ln|x|\right|_{-2}^{-1}=-\ln 2$`
      ],
      ans: 3,
      explain: String.raw`A 跨 $0$ 无界不可用 N-L；B 漏绝对值正解为 $4$；C 漏链式因子 $3x^2$；D 中 $0\notin[-2,-1]$ 且带绝对值 $\ln|x|$，完全正确！`
    },
    {
      id: 's17', ch: 'ch5', kpId: 'kp-5-2-1',
      q: String.raw`【5.2 S15 思考题】设 $f(t)$ 连续，则 $\dfrac{d}{dx}\displaystyle\int_0^x (x-t)f(t)dt =$（ ）`,
      opts: [
        String.raw`$0$`,
        String.raw`$xf(x)$`,
        String.raw`$\displaystyle\int_0^x f(t)dt$`,
        String.raw`$f(x)$`
      ],
      ans: 2,
      explain: String.raw`红框陷阱！先把上限变量 $x$ 拆出积分号：$x\int_0^x f(t)dt - \int_0^x tf(t)dt$，再求导得 $\left(\int_0^x f(t)dt+xf(x)\right)-xf(x)=\int_0^x f(t)dt$！`
    },
    {
      id: 's18', ch: 'ch5', kpId: 'kp-5-2-3',
      q: String.raw`【5.2 S29 ★EX 原题】极限 $\displaystyle\lim_{n\to\infty}\left(\frac{1}{n+1}+\frac{1}{n+2}+\cdots+\frac{1}{n+n}\right)=$（ ）`,
      opts: [
        String.raw`$\ln 2$`,
        String.raw`$2\ln 2$`,
        String.raw`$1$`,
        String.raw`$2$`
      ],
      ans: 0,
      explain: String.raw`定积分定义：$\lim_{n\to\infty}\frac{1}{n}\sum_{i=1}^n\frac{1}{1+\frac{i}{n}}=\int_0^1\frac{1}{1+x}dx=\left.\ln(1+x)\right|_0^1=\ln 2$。`
    },
    {
      id: 's19', ch: 'ch5', kpId: 'kp-5-3-1',
      q: String.raw`【5.3 S11 Ex5 必考陷阱】设 $I(x)=\displaystyle\int_0^x\sin^{100}(x-t)dt$，则 $I'(x)=$（ ）`,
      opts: [
        String.raw`$\sin^{100} x$`,
        String.raw`$0$`,
        String.raw`$\sin x$`,
        String.raw`$100\sin^{99}x\cos x$`
      ],
      ans: 0,
      explain: String.raw`被积函数含上限 $x$ 绝不能直接代入 $t=x$！令 $u=x-t$ 换元换限得 $I(x)=\int_0^x\sin^{100}u\,du$，再求导得 $\sin^{100}x$！`
    },
    {
      id: 's20', ch: 'ch5', kpId: 'kp-5-5-1',
      q: String.raw`【5.5 双 $p$-准则综合】下列四个反常积分中，<strong>收敛</strong>的是（ ）`,
      opts: [
        String.raw`$\displaystyle\int_1^{+\infty}\frac{dx}{x}$`,
        String.raw`$\displaystyle\int_0^1\frac{dx}{1-x}$`,
        String.raw`$\displaystyle\int_0^3\frac{dx}{(x-1)^{2/3}}$`,
        String.raw`$\displaystyle\int_1^{+\infty}\frac{dx}{\sqrt{x}}$`
      ],
      ans: 2,
      explain: String.raw`A 与 D 属无穷限 $p\le 1$ 发散；B 属右瑕点 $p=1$ 发散；C 在内瑕点 $x=1$ 拆为 $\int_0^1+\int_1^3$，两侧均为 $p=\frac{2}{3}&lt;1$ 收敛，总和 $3+3\sqrt[3]{2}$！`
    }
  ],

  fill: [
    // CH1 (4题)
    {
      id: 'f1', ch: 'ch1', kpId: 'kp-1-4-1',
      q: String.raw`【期中串讲例 2】$\displaystyle\lim_{x\to 0}\frac{\tan 3x}{\sin 5x} =$ ______。（写最简分数）`,
      accept: ['3/5', '0.6'],
      displayAns: String.raw`$\dfrac{3}{5}$`,
      explain: String.raw`乘除因子等价替换：$\tan 3x\sim 3x,\ \sin 5x\sim 5x$，极限为 $\frac{3}{5}$。`
    },
    {
      id: 'f2', ch: 'ch1', kpId: 'kp-1-4-1',
      q: String.raw`【期中串讲 P79-7(6)】$\displaystyle\lim_{x\to 0}\frac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)} =$ ______。`,
      accept: ['-3'],
      displayAns: String.raw`$-3$`,
      explain: String.raw`分子提因子 $\tan x(\cos x-1)\sim -\frac{1}{2}x^3$；分母 $\sim (\frac{1}{3}x^2)(\frac{1}{2}x)=\frac{1}{6}x^3$，比值 $=-3$。`
    },
    {
      id: 'f3', ch: 'ch1', kpId: 'kp-1-3-2',
      q: String.raw`【1.3 S47 参数题】若 $\displaystyle\lim_{x\to\infty}\left(\frac{x^2}{x+1}-ax-b\right)=0$，则 $a+b =$ ______。`,
      accept: ['0'],
      displayAns: String.raw`$0$（其中 $a=1,\ b=-1$）`,
      explain: String.raw`通分得 $\frac{(1-a)x^2-(a+b)x-b}{x+1}\to 0 \implies 1-a=0$ 且 $a+b=0$，即 $a=1, b=-1$，故 $a+b=0$。`
    },
    {
      id: 'f4', ch: 'ch1', kpId: 'kp-1-2-4',
      q: String.raw`【1.2 S68】$\displaystyle\lim_{n\to\infty}\frac{2^n+3^n}{2^{n+1}+3^{n+1}} =$ ______。（写分数）`,
      accept: ['1/3'],
      displayAns: String.raw`$\dfrac{1}{3}$`,
      explain: String.raw`分子分母同除最大底数 $3^n$：$\frac{(2/3)^n+1}{2(2/3)^n+3}\to\frac{1}{3}$。`
    },

    // CH2 (4题)
    {
      id: 'f5', ch: 'ch2', kpId: 'kp-2-1-1',
      q: String.raw`【2.1 S26】设 $f(1)=0,\ f'(1)=1$，则 $\displaystyle\lim_{x\to 0}\frac{f(\sin^2 x+\cos x)}{(e^x-1)\tan x} =$ ______。`,
      accept: ['1/2', '0.5'],
      displayAns: String.raw`$\dfrac{1}{2}$`,
      explain: String.raw`令 $h=\sin^2 x+\cos x-1=\cos x(1-\cos x)$，凑导数定义得 $f'(1)\cdot\frac{1}{2}=\frac{1}{2}$。`
    },
    {
      id: 'f6', ch: 'ch2', kpId: 'kp-2-2-2',
      q: String.raw`【2.2 S8-9】设 $f(x)=\begin{cases}x^2+2x+3,&x\le 0\\ax+b,&x>0\end{cases}$ 在 $x=0$ 处可导，则 $a+b =$ ______。`,
      accept: ['5'],
      displayAns: String.raw`$5$（$a=2,\ b=3$）`,
      explain: String.raw`连续得 $b=3$；左导 $f'_-(0)=2=$ 右导 $f'_+(0)=a\implies a=2$，故 $a+b=5$。`
    },
    {
      id: 'f7', ch: 'ch2', kpId: 'kp-2-4-1',
      q: String.raw`【2.4 S5-6】设 $e^y+xy=e$ 确定隐函数 $y=y(x)$，则 $y''(0) =$ ______。（写表达式如 ` + '`1/e^2`' + String.raw` 或 ` + '`e^(-2)`' + String.raw`）`,
      accept: ['1/e^2', 'e^(-2)', 'e^-2'],
      displayAns: String.raw`$\dfrac{1}{e^2}$`,
      explain: String.raw`$x=0\Rightarrow y=1,\ y'(0)=-\frac{1}{e}$；再求导 $e^y(y')^2+e^yy''+2y'+xy''=0$ 代值解得 $y''(0)=\frac{1}{e^2}$。`
    },
    {
      id: 'f8', ch: 'ch2', kpId: 'kp-2-3-2',
      q: String.raw`【2.3 S12 变形】设 $f(x)=x^2 e^{x}$，则 $f^{(10)}(0) =$ ______。`,
      accept: ['90'],
      displayAns: String.raw`$90$`,
      explain: String.raw`Leibniz 公式（$v=x^2$），代入 $x=0$ 仅剩 $k=2$ 项：$C_{10}^2\cdot 2\cdot e^0=45\times 2=90$。`
    },

    // CH3 (4题)
    {
      id: 'f9', ch: 'ch3', kpId: 'kp-3-2-1',
      q: String.raw`【3.2 S7】$\displaystyle\lim_{x\to 0}\frac{\tan x-x}{x^2\tan x} =$ ______。`,
      accept: ['1/3'],
      displayAns: String.raw`$\dfrac{1}{3}$`,
      explain: String.raw`分母换 $x^3$ 后洛必达一次得 $\lim\frac{\sec^2 x-1}{3x^2}=\lim\frac{\tan^2 x}{3x^2}=\frac{1}{3}$。`
    },
    {
      id: 'f10', ch: 'ch3', kpId: 'kp-3-3-2',
      q: String.raw`【3.3 S21】$\displaystyle\lim_{x\to 0}\frac{e^{x^2}+2\cos x-3}{x^4} =$ ______。`,
      accept: ['7/12'],
      displayAns: String.raw`$\dfrac{7}{12}$`,
      explain: String.raw`按分母 4 阶展开：$e^{x^2}=1+x^2+\frac{x^4}{2}+o(x^4)$，$2\cos x=2-x^2+\frac{x^4}{12}+o(x^4)$，相加减 $3$ 得 $\frac{7}{12}x^4$。`
    },
    {
      id: 'f11', ch: 'ch3', kpId: 'kp-3-2-2',
      q: String.raw`【3.2 S23】由 Lagrange 定理 $\ln(1+x)=\dfrac{x}{1+\theta x}\ (0&lt;\theta&lt;1)$，则 $\displaystyle\lim_{x\to 0}\theta =$ ______。`,
      accept: ['1/2', '0.5'],
      displayAns: String.raw`$\dfrac{1}{2}$`,
      explain: String.raw`反解 $\theta=\frac{x-\ln(1+x)}{x\ln(1+x)}\sim\frac{x-\ln(1+x)}{x^2}\to\frac{1}{2}$。`
    },
    {
      id: 'f12', ch: 'ch3', kpId: 'kp-3-5-1',
      q: String.raw`【3.6 S23】曲线 $y=\dfrac{x^3}{x^2+2x-3}$ 的斜渐近线方程为 $y =$ ______。（如 ` + '`x-2`' + String.raw`）`,
      accept: ['x-2'],
      displayAns: String.raw`$y=x-2$`,
      explain: String.raw`$k=\lim\frac{y}{x}=1$，$b=\lim(y-x)=\lim\frac{-2x^2+3x}{x^2+2x-3}=-2$，故 $y=x-2$。`
    },

    // CH4 (3题)
    {
      id: 'f13', ch: 'ch4', kpId: 'kp-4-3-2',
      q: String.raw`【4.3 S26 对消神技】$\displaystyle\int\frac{x+\sin x}{1+\cos x}dx =$ ______ $+C$。（填写原函数如 ` + '`xtan(x/2)`' + String.raw`）`,
      accept: ['xtan(x/2)', 'x*tan(x/2)', 'xtanx/2'],
      displayAns: String.raw`$x\tan\dfrac{x}{2}$`,
      explain: String.raw`拆为 $\int x\,d\tan\frac{x}{2}+\int\tan\frac{x}{2}dx=x\tan\frac{x}{2}+C$。`
    },
    {
      id: 'f14', ch: 'ch4', kpId: 'kp-4-3-2',
      q: String.raw`【4.3 S25】$\displaystyle\int\frac{xe^x}{(1+x)^2}dx =$ ______ $+C$。（写如 ` + '`e^x/(1+x)`' + String.raw`）`,
      accept: ['e^x/(1+x)', 'e^x/(x+1)'],
      displayAns: String.raw`$\dfrac{e^x}{1+x}$`,
      explain: String.raw`$\int(-xe^x)d(\frac{1}{1+x})=-\frac{xe^x}{1+x}+\int e^x dx=\frac{e^x}{1+x}+C$。`
    },
    {
      id: 'f15', ch: 'ch4', kpId: 'kp-4-2-1',
      q: String.raw`【4.2 S16】已知 $f'(\sin^2 x)=\cos^2 x$ 且 $f(0)=0$，则 $f(1) =$ ______。`,
      accept: ['1/2', '0.5'],
      displayAns: String.raw`$\dfrac{1}{2}$`,
      explain: String.raw`令 $u=\sin^2 x$ 得 $f'(u)=1-u\implies f(x)=x-\frac{1}{2}x^2+C$，由 $f(0)=0$ 得 $C=0$，故 $f(1)=\frac{1}{2}$。`
    },

    // CH5 (3题)
    {
      id: 'f16', ch: 'ch5', kpId: 'kp-5-2-1',
      q: String.raw`【5.2 S34 补充题】$\displaystyle\lim_{x\to 0}\frac{\int_x^{3x}(e^t-1)dt}{\int_0^{\sin x} t\,dt} =$ ______。`,
      accept: ['8'],
      displayAns: String.raw`$8$`,
      explain: String.raw`洛必达得 $\lim_{x\to 0}\frac{3(e^{3x}-1)-(e^x-1)}{\sin x\cos x}=\lim\frac{9x-x}{x}=8$。`
    },
    {
      id: 'f17', ch: 'ch5', kpId: 'kp-5-2-2',
      q: String.raw`【5.2 S25】$\displaystyle\int_{-2}^2\max\{x,x^2\}dx =$ ______。（写分数）`,
      accept: ['11/2', '5.5'],
      displayAns: String.raw`$\dfrac{11}{2}$`,
      explain: String.raw`找交点 $0,1$ 拆三段：$\int_{-2}^0 x^2dx+\int_0^1 x\,dx+\int_1^2 x^2dx=\frac{8}{3}+\frac{1}{2}+\frac{7}{3}=\frac{11}{2}$。`
    },
    {
      id: 'f18', ch: 'ch5', kpId: 'kp-5-1-2',
      q: String.raw`【5.1 S31】若连续函数 $f(x)$ 满足 $f(x)=x+2\displaystyle\int_0^1 f(x)dx$，则 $f(1) =$ ______。`,
      accept: ['0'],
      displayAns: String.raw`$0$（$f(x)=x-1$）`,
      explain: String.raw`设 $A=\int_0^1 f(x)dx$，则 $f(x)=x+2A$，积分得 $A=\frac{1}{2}+2A\implies A=-\frac{1}{2}$，故 $f(x)=x-1,\ f(1)=0$。`
    },
    {
      id: 'f19', ch: 'ch5', kpId: 'kp-5-3-3',
      q: String.raw`【5.3 S23 Wallis】若 $\displaystyle\int_0^{\pi/2}\sin^4 x\cos^2 x\,dx = k\pi$，则常数 $k =$ ______。（写最简分数）`,
      accept: ['1/32', '0.03125'],
      displayAns: String.raw`$\dfrac{1}{32}$（原积分 $=\dfrac{\pi}{32}$）`,
      explain: String.raw`拆成 $I_4-I_6=\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}-\frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}=\frac{\pi}{32}$，故 $k=\frac{1}{32}$。`
    },
    {
      id: 'f20', ch: 'ch5', kpId: 'kp-5-5-1',
      q: String.raw`【5.5 S19 Gamma 函数】反常积分 $\displaystyle\int_0^{+\infty} x^4 e^{-x}dx =$ ______。`,
      accept: ['24'],
      displayAns: String.raw`$24$`,
      explain: String.raw`由 Gamma 函数性质 $\Gamma(n+1)=\int_0^{+\infty}x^n e^{-x}dx=n!$，得 $\Gamma(5)=4!=24$。`
    }
  ],

  essay: [
    // CH1 (3题)
    {
      id: 'e1', ch: 'ch1', kpId: 'kp-1-2-2',
      q: String.raw`【1.2 S44+S58 递推数列】设 $a_1=1,\ a_{n+1}=1+\dfrac{a_n}{1+a_n}\ (n\in\mathbb{N}_+)$，证明 $\{a_n\}$ 收敛并求其极限。`,
      steps: String.raw`<strong>采分点 1（有界，4分）</strong>：易知 $a_n>0$，故 $\frac{a_n}{1+a_n}&lt;1 \implies a_{n+1}&lt;2$。<br><strong>采分点 2（单调，5分）</strong>：$a_2=\frac{3}{2}>a_1=1$；由 $a_{n+1}-a_n=\frac{a_n-a_{n-1}}{(1+a_n)(1+a_{n-1})}$ 归纳得 $a_{n+1}>a_n$。由单调有界准则，$\lim a_n=\beta$ 存在。<br><strong>采分点 3（解方程舍根，4分）</strong>：$\beta=1+\frac{\beta}{1+\beta}\implies \beta^2-\beta-1=0\implies\beta=\frac{1\pm\sqrt{5}}{2}$，因 $a_n>0$ 舍负根得 $\mathbf{\dfrac{1+\sqrt{5}}{2}}$。`
    },
    {
      id: 'e2', ch: 'ch1', kpId: 'kp-1-5-1',
      q: String.raw`【期中 P97 第 10 题】设 $f(x)=\displaystyle\lim_{n\to\infty}\frac{\ln(e^n+x^n)}{n}\ (x>0)$，求 $f(x)$ 的表达式并讨论其连续性。`,
      steps: String.raw`<strong>分情况提大头（8分）</strong>：① $0&lt;x\le e$ 时，$f(x)=\lim_{n\to\infty}\left[1+\frac{\ln(1+(x/e)^n)}{n}\right]=1$；② $x>e$ 时，$f(x)=\lim_{n\to\infty}\left[\ln x+\frac{\ln(1+(e/x)^n)}{n}\right]=\ln x$。<br><strong>讨论连续性（5分）</strong>：$(0,e)$ 与 $(e,+\infty)$ 上初等连续；在 $x=e$ 处左极限 $1=$ 右极限 $\ln e=1=f(e)$，故 $f(x)$ 在 $(0,+\infty)$ 上<strong>处处连续</strong>。`
    },
    {
      id: 'e3', ch: 'ch1', kpId: 'kp-1-5-2',
      q: String.raw`【1.5 S31-32 & 期中 P97】设 $f\in C[a,+\infty)$ 且 $\lim_{x\to+\infty}f(x)=A$，证明 $f(x)$ 在 $[a,+\infty)$ 上有界。`,
      steps: String.raw`<strong>步 1（控尾部，5分）</strong>：由极限定义取 $\varepsilon=1$，$\exists X>a$，当 $x>X$ 时 $|f(x)-A|&lt;1 \implies |f(x)|&lt;|A|+1$。<br><strong>步 2（控头部，5分）</strong>：因 $f\in C[a,X]$，由闭区间连续函数有界性，$\exists K>0$ 使 $\forall x\in[a,X],\ |f(x)|\le K$。<br><strong>步 3（拼接，3分）</strong>：取 $M=\max\{K,|A|+1\}$，则 $\forall x\in[a,+\infty)$ 均有 $|f(x)|\le M$，证毕。`
    },

    // CH2 (3题)
    {
      id: 'e4', ch: 'ch2', kpId: 'kp-2-3-2',
      q: String.raw`【2.3 S18 微分方程递推】设 $y=\arctan x$，求 $y^{(n)}(0)\ (n\ge 1)$。`,
      steps: String.raw`<strong>步 1（化整式方程，3分）</strong>：$y'=\frac{1}{1+x^2}\implies (1+x^2)y'=1$。<br><strong>步 2（Leibniz 求 $n$ 阶导，5分）</strong>：$(1+x^2)y^{(n+1)}+2nxy^{(n)}+n(n-1)y^{(n-1)}=0$，代 $x=0$ 得 $y^{(n+1)}(0)=-n(n-1)y^{(n-1)}(0)$。<br><strong>步 3（分奇偶递推，5分）</strong>：由 $y(0)=0, y'(0)=1$ 得偶阶 $y^{(2m)}(0)=0$，奇阶 $y^{(2m+1)}(0)=(-1)^m(2m)!$。`
    },
    {
      id: 'e5', ch: 'ch2', kpId: 'kp-2-4-2',
      q: String.raw`【2.4 S15 参数方程二阶导】已知参数方程 $\begin{cases}x=t-t^2\\y=t-t^3\end{cases}$，求 $\dfrac{dy}{dx}$ 与 $\dfrac{d^2y}{dx^2}$。`,
      steps: String.raw`<strong>一阶导（5分）</strong>：$x'(t)=1-2t,\ y'(t)=1-3t^2 \implies \dfrac{dy}{dx}=\dfrac{1-3t^2}{1-2t}$。<br><strong>二阶导（8分，防漏 $\frac{1}{x'(t)}$！）</strong>：$\dfrac{d^2y}{dx^2}=\dfrac{d}{dt}\left(\dfrac{1-3t^2}{1-2t}\right)\cdot\dfrac{1}{1-2t}=\dfrac{-6t(1-2t)+2(1-3t^2)}{(1-2t)^3}=\mathbf{\dfrac{6t^2-6t+2}{(1-2t)^3}}$。`
    },
    {
      id: 'e6', ch: 'ch2', kpId: 'kp-2-4-2',
      q: String.raw`【2.4 S21-23 相关变化率水箱题】倒置圆锥（高 18 cm、底半径 6 cm、满水）向底半径 5 cm 的立式圆柱放水，当圆锥水深 $h=12$ cm 且以 $1$ cm/s 下降时，求圆柱液面上升速率 $\dfrac{dH}{dt}$。`,
      steps: String.raw`<strong>列体积守恒（6分）</strong>：相似得水面半径 $r=\frac{h}{3}$，总水量 $\frac{1}{3}\pi(\frac{h}{3})^2 h+\pi\cdot 5^2 H=\frac{1}{3}\pi\cdot 6^2\cdot 18\implies \frac{1}{27}h^3+25H=216$。<br><strong>对 $t$ 求导代值（7分）</strong>：$\frac{1}{9}h^2\frac{dh}{dt}+25\frac{dH}{dt}=0$，代 $h=12,\ \frac{dh}{dt}=-1$（注意负号！）得 $\frac{dH}{dt}=\mathbf{\dfrac{16}{25}}$ cm/s。`
    },

    // CH3 (5题)
    {
      id: 'e7', ch: 'ch3', kpId: 'kp-3-1-2',
      q: String.raw`【3.1 S29 行列式柯西】设 $f\in C[a,b]$，$(a,b)$ 可导且 $ab>0$，证明 $\exists\xi\in(a,b)$ 使 $\dfrac{ab}{b-a}\begin{vmatrix}b&a\\f(a)&f(b)\end{vmatrix}=\xi^2[f(\xi)+\xi f'(\xi)]$。`,
      steps: String.raw`<strong>逆向变形（6分）</strong>：展开行列式得 $bf(b)-af(a)$，把 $\frac{b-a}{ab}=(-\frac{1}{b})-(-\frac{1}{a})$ 移到分母：$\frac{bf(b)-af(a)}{(-1/b)-(-1/a)}=\frac{f(\xi)+\xi f'(\xi)}{1/\xi^2}=\frac{[xf(x)]'}{(-1/x)'}\Big|_\xi$。<br><strong>套用柯西定理（7分）</strong>：令 $F(x)=xf(x),\ G(x)=-\frac{1}{x}$，因 $ab>0\implies 0\notin[a,b]$，满足柯西定理条件（$G'(x)=\frac{1}{x^2}\neq 0$），即得证。`
    },
    {
      id: 'e8', ch: 'ch3', kpId: 'kp-3-3-2',
      q: String.raw`【期中 3.3B 第 2 题 · 期末压轴必背】设 $f$ 在 $[0,1]$ 三阶可导，$f(0)=1,\ f(1)=2,\ f'(\frac{1}{2})=0$，证明 $\exists\xi\in(0,1)$ 使 $|f'''(\xi)|\ge 24$。`,
      steps: String.raw`<strong>中点二阶泰勒展开（7分）</strong>：在 $x_0=\frac{1}{2}$ 处带 Lagrange 余项展开（利用 $f'(\frac{1}{2})=0$），分别代 $x=0$ 与 $x=1$：<br>$1=f(\frac{1}{2})+\frac{f''(\frac{1}{2})}{8}-\frac{f'''(\eta_1)}{48}$，$\ 2=f(\frac{1}{2})+\frac{f''(\frac{1}{2})}{8}+\frac{f'''(\eta_2)}{48}$。<br><strong>相减放缩（6分）</strong>：两式相减得 $1=\frac{f'''(\eta_1)+f'''(\eta_2)}{48}\implies |f'''(\eta_1)|+|f'''(\eta_2)|\ge 48$，故至少有一点 $\xi\in(0,1)$ 满足 $|f'''(\xi)|\ge 24$！`
    },
    {
      id: 'e9', ch: 'ch3', kpId: 'kp-3-3-2',
      q: String.raw`【3.3 S22 泰勒乘积定阶】计算极限 $\displaystyle\lim_{x\to 0}\frac{e^x\sin x - x(1+x)}{\sin^3 x}$。`,
      steps: String.raw`<strong>定阶（4分）</strong>：分母 $\sin^3 x\sim x^3$（3 阶）。<br><strong>展开乘积（6分）</strong>：$\sin x=x-\frac{x^3}{6}+o(x^3)$，$e^x=1+x+\frac{x^2}{2}+o(x^2)$，相乘得 $e^x\sin x=x+x^2+(\frac{1}{2}-\frac{1}{6})x^3+o(x^3)=x+x^2+\frac{1}{3}x^3+o(x^3)$。<br><strong>求比值（3分）</strong>：分子剩 $\frac{1}{3}x^3+o(x^3)$，极限 $=\mathbf{\dfrac{1}{3}}$。`
    },
    {
      id: 'e10', ch: 'ch3', kpId: 'kp-3-4-1',
      q: String.raw`【3.4 S8-9 去分母二次求导】证明：当 $0&lt;x&lt;1$ 时，$e^{2x}&lt;\dfrac{1+x}{1-x}$。`,
      steps: String.raw`<strong>去分母构造（4分）</strong>：令 $f(x)=(1-x)e^{2x}-(1+x)$，$x\in[0,1)$。<br><strong>二次求导（6分）</strong>：$f'(x)=(1-2x)e^{2x}-1$；$f''(x)=-4xe^{2x}&lt;0\ (0&lt;x&lt;1)$。<br><strong>倒推单调性（3分）</strong>：$f'(x)$ 严减 $\implies f'(x)&lt;f'(0)=0 \implies f(x)$ 严减 $\implies f(x)&lt;f(0)=0$，证毕。`
    },
    {
      id: 'e11', ch: 'ch3', kpId: 'kp-3-5-1',
      q: String.raw`【3.6 S26-28 综合函数性态】求函数 $y=\dfrac{(x-3)^2}{4(x-1)}$ 的单调区间、极值、凹凸区间（按国际口径）、拐点及全部渐近线。`,
      steps: String.raw`<strong>求导（5分）</strong>：定义域 $x\neq 1$；$y'=\frac{(x-3)(x+1)}{4(x-1)^2}$（驻点 $-1, 3$）；$y''=\frac{2}{(x-1)^3}$。<br><strong>性态（5分）</strong>：$(-\infty,-1)$ 和 $(3,+\infty)$ 增，$(-1,1)$ 和 $(1,3)$ 减；极大值 $y(-1)=-2$，极小值 $y(3)=0$；$(-\infty,1)$ 上凸（concave），$(1,+\infty)$ 下凸（convex），<strong>无拐点</strong>（$x=1$ 为间断点！）。<br><strong>渐近线（3分）</strong>：铅直 $x=1$；斜渐近线 $y=\frac{1}{4}x-\frac{5}{4}$（双向）。`
    },

    // CH4 (4题)
    {
      id: 'e12', ch: 'ch4', kpId: 'kp-4-2-2',
      q: String.raw`【4.2 S33 倒代换】求不定积分 $\displaystyle\int\frac{dx}{x^4\sqrt{x^2+1}}\ (x>0)$。`,
      steps: String.raw`<strong>倒代换（6分）</strong>：令 $x=\frac{1}{t}\ (t>0),\ dx=-\frac{1}{t^2}dt$，化为 $-\int\frac{t^3}{\sqrt{1+t^2}}dt$。<br><strong>二次换元与回代（7分）</strong>：令 $u=\sqrt{1+t^2}\ (t^2=u^2-1)$，得 $-\int(u^2-1)du=-\frac{1}{3}u^3+u+C=\mathbf{-\dfrac{1}{3}\left(\dfrac{\sqrt{1+x^2}}{x}\right)^3+\dfrac{\sqrt{1+x^2}}{x}+C}$。`
    },
    {
      id: 'e13', ch: 'ch4', kpId: 'kp-4-3-1',
      q: String.raw`【4.3 S22 循环分部】求不定积分 $\displaystyle\int\sec^3 x\,dx$。`,
      steps: String.raw`<strong>分部转化（7分）</strong>：$\int\sec x\,d\tan x=\sec x\tan x-\int\tan x\cdot\sec x\tan x\,dx=\sec x\tan x-\int\sec x(\sec^2 x-1)dx$。<br><strong>移项求解（6分）</strong>：$2\int\sec^3 x\,dx=\sec x\tan x+\int\sec x\,dx \implies \mathbf{\dfrac{1}{2}\big(\sec x\tan x+\ln|\sec x+\tan x|\big)+C}$。`
    },
    {
      id: 'e14', ch: 'ch4', kpId: 'kp-4-3-2',
      q: String.raw`【4.3 S32-33 换元分部联动】求不定积分 $\displaystyle\int\frac{xe^x}{\sqrt{e^x-1}}dx$。`,
      steps: String.raw`<strong>先凑微分再分部（6分）</strong>：$I=2\int x\,d\sqrt{e^x-1}=2x\sqrt{e^x-1}-2\int\sqrt{e^x-1}dx$。<br><strong>根式代换算后项（7分）</strong>：令 $u=\sqrt{e^x-1}\ (dx=\frac{2u}{1+u^2}du)$，得 $-4\int\frac{u^2}{1+u^2}du=-4(u-\arctan u)$，合并得 $\mathbf{2x\sqrt{e^x-1}-4\sqrt{e^x-1}+4\arctan\sqrt{e^x-1}+C}$。`
    },
    {
      id: 'e15', ch: 'ch4', kpId: 'kp-4-4-1',
      q: String.raw`【4.4 S19 压轴有理积分】求不定积分 $\displaystyle\int\frac{dx}{x^4+1}$。`,
      steps: String.raw`<strong>分子强拆同除 $x^2$（7分）</strong>：$\frac{1}{2}\int\frac{(x^2+1)-(x^2-1)}{x^4+1}dx=\frac{1}{2}\int\frac{d(x-1/x)}{(x-1/x)^2+2}-\frac{1}{2}\int\frac{d(x+1/x)}{(x+1/x)^2-2}$。<br><strong>套公式化简（6分）</strong>：$\mathbf{\dfrac{1}{2\sqrt{2}}\arctan\dfrac{x^2-1}{\sqrt{2}x}-\dfrac{1}{4\sqrt{2}}\ln\left|\dfrac{x^2-\sqrt{2}x+1}{x^2+\sqrt{2}x+1}\right|+C}$。`
    },

    // CH5 (3题)
    {
      id: 'e16', ch: 'ch5', kpId: 'kp-5-2-1',
      q: String.raw`【5.2 S26-27 ★EX 分段变上限积分】设 $f(x)=\begin{cases}1,&-1\le x&lt;0\\x,&0\le x\le 1\\x+1,&1&lt;x\le 2\end{cases}$，求 $\Phi(x)=\displaystyle\int_{-1}^x f(t)dt$。`,
      steps: String.raw`<strong>逐段累加（缺累加必扣大半！每段 4 分+检验 1 分）</strong>：<br>① $-1\le x&lt;0$：$\Phi(x)=\int_{-1}^x 1\,dt=x+1$；<br>② $0\le x\le 1$：$\Phi(x)=\int_{-1}^0 1\,dt+\int_0^x t\,dt=1+\dfrac{x^2}{2}$；<br>③ $1&lt;x\le 2$：$\Phi(x)=1+\dfrac{1}{2}+\int_1^x(t+1)dt=x+\dfrac{x^2}{2}$。（自检：$x=0,1$ 处均连续！）`
    },
    {
      id: 'e17', ch: 'ch5', kpId: 'kp-5-2-1',
      q: String.raw`【5.2 S28 变限极限反求参数】求常数 $a,b,c\ (c\neq 0)$，使 $\displaystyle\lim_{x\to 0}\frac{ax-\sin x}{\int_b^x \ln(1+t^2)dt}=c$。`,
      steps: String.raw`<strong>定 $b$（5分）</strong>：分子 $\to 0$ 且 $c\neq 0\implies \int_b^0\ln(1+t^2)dt=0$，因被积函数除 $0$ 外恒正，故 $\mathbf{b=0}$。<br><strong>洛必达定 $a, c$（8分）</strong>：原式 $=\lim_{x\to 0}\frac{a-\cos x}{\ln(1+x^2)}=\lim_{x\to 0}\frac{a-\cos x}{x^2}=c$，须 $a-\cos 0=0\implies\mathbf{a=1}$，再由 $1-\cos x\sim\frac{1}{2}x^2$ 得 $\mathbf{c=\dfrac{1}{2}}$。`
    },
    {
      id: 'e18', ch: 'ch5', kpId: 'kp-5-2-3',
      q: String.raw`【5.2 S30 & S33 ★EX 定积分求极限】计算 (1) $\displaystyle\lim_{n\to\infty}\frac{1}{n}\sqrt[n]{(n+1)(n+2)\cdots(2n)}$；(2) $\displaystyle\lim_{n\to\infty}\frac{1}{n}\sum_{i=1}^n\sqrt{1+\cos\frac{i\pi}{n}}$。`,
      steps: String.raw`<strong>(1) 取对数转定积分（7分）</strong>：$\ln a_n=\frac{1}{n}\sum_{i=1}^n\ln(1+\frac{i}{n})\to\int_0^1\ln(1+x)dx=[(1+x)\ln(1+x)-(1+x)]_0^1=2\ln 2-1=\ln\frac{4}{e}$，故原极限 $=\mathbf{\dfrac{4}{e}}$。<br><strong>(2) 三角降幂去绝对值（6分）</strong>：$\int_0^1\sqrt{1+\cos\pi x}dx=\sqrt{2}\int_0^1\cos\frac{\pi x}{2}dx=\mathbf{\dfrac{2\sqrt{2}}{\pi}}$（因 $[0,1]$ 上 $\cos\frac{\pi x}{2}\ge 0$）。`
    },
    {
      id: 'e19', ch: 'ch5', kpId: 'kp-5-4-3',
      q: String.raw`【5.4 S40–44 摆线旋转体压轴】求摆线 $x=a(t-\sin t),\ y=a(1-\cos t)\ (a>0,\ 0\le t\le 2\pi)$ 一拱与 $x$ 轴所围图形：(1) 绕 $x$ 轴旋转的体积 $V_x$；(2) 用柱壳法写出并求绕 $y$ 轴旋转的体积 $V_y$。`,
      steps: String.raw`<strong>(1) 绕 $x$ 轴（6分）</strong>：$V_x=\pi\int_0^{2\pi}a^2(1-\cos t)^2\cdot a(1-\cos t)dt=16\pi a^3\int_0^\pi\sin^6\frac{t}{2}dt=32\pi a^3\cdot\frac{5}{6}\cdot\frac{3}{4}\cdot\frac{1}{2}\cdot\frac{\pi}{2}=\mathbf{5\pi^2 a^3}$。<br><strong>(2) 绕 $y$ 轴柱壳法（7分）</strong>：$V_y=2\pi\int_0^{2\pi a}xy\,dx=2\pi\int_0^{2\pi}a(t-\sin t)\cdot a^2(1-\cos t)^2dt$，令 $u=t-\pi$ 利用“偶倍奇零”或与垫圈法互核得 $\mathbf{6\pi^3 a^3}$。`
    },
    {
      id: 'e20', ch: 'ch5', kpId: 'kp-5-5-1',
      q: String.raw`【5.5 S17 混合型反常积分】判断反常积分 $\displaystyle\int_1^{+\infty}\frac{dx}{x\sqrt{x-1}}$ 的敛散性，若收敛求其值。`,
      steps: String.raw`<strong>识别混合型并拆分（4分）</strong>：$x=1$ 为无界瑕点且上限为 $+\infty$，在 $x=2$ 拆为 $\int_1^2+\int_2^{+\infty}$。<br><strong>求原函数（4分）</strong>：令 $t=\sqrt{x-1}\ (x=t^2+1,\ dx=2t\,dt)$，得 $\int\frac{dx}{x\sqrt{x-1}}=2\arctan\sqrt{x-1}+C$。<br><strong>分别取极限（5分）</strong>：$\int_1^2=\lim_{\varepsilon\to 0^+}(2\arctan 1-2\arctan\sqrt{\varepsilon})=\frac{\pi}{2}$；$\int_2^{+\infty}=\lim_{b\to+\infty}(2\arctan\sqrt{b-1}-\frac{\pi}{2})=\frac{\pi}{2}$，两者均收敛，总和 $=\mathbf{\pi}$。`
    }
  ]
};
