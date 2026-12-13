// 第 2 章（导数与微分，8 个考点） & 第 3 章（微分中值定理与导数应用，8 个考点）
window.CHAPTER_CH2 = {
  id: 'ch2',
  code: 'CH2',
  title: '第 2 章 导数与微分',
  enTitle: 'Derivatives & Differentials',
  intro: '本章决定卷面计算速度与准确率。重点抓死四块：特殊点必用导数定义、22 个公式与链式/对数/隐函数/参数求导、高阶导数五大技巧、以及一阶微分形式不变性。',
  sections: [
    {
      id: 'sec-2-1',
      code: '2.1',
      title: '2.1 导数的概念 (Concept of Derivatives)',
      points: [
        {
          id: 'kp-2-1-1',
          code: '2.1.1',
          title: '导数定义、左右导数、几何意义与“可导 vs 连续”',
          level: '必考',
          labId: 'lab-secant',
          text: String.raw`
            <p><strong>1. 导数定义与等价形式</strong>：若极限 $f'(x_0)=\lim_{\Delta x\to 0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}=\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}$ <strong>存在且有限</strong>，称 $f$ 在 $x_0$ 可导。</p>
            <p><strong>2. 左右导数充要条件</strong>：$f'(x_0)$ 存在 $\iff$ 左导数 $f'_-(x_0)$ 与右导数 $f'_+(x_0)$ 均存在且相等。若极限为 $\infty$（如 $y=x^{1/3}$ 在 $0$ 处），称有垂直切线，但<strong>仍不可导</strong>。</p>
            <p><strong>3. 几何意义</strong>：$f'(x_0)$ 是切线斜率。切线：$y-f(x_0)=f'(x_0)(x-x_0)$；法线（$f'(x_0)\neq 0$）：$y-f(x_0)=-\frac{1}{f'(x_0)}(x-x_0)$。</p>
            <p><strong>4. 可导必连续，连续未必可导</strong>：三大典型连续但不可导反例（2.1 S32）：① <strong>尖角/折点</strong> $y=|x|@0$（左右导 $-1\neq 1$）；② <strong>垂直切线</strong> $y=x^{1/3}@0$（导数 $\infty$）；③ <strong>剧烈振荡</strong> $y=x\sin\frac{1}{x}@0$（补定义 $0$ 后连续，差商 $\sin\frac{1}{\Delta x}$ 振荡）。</p>
            <p><strong>5. 导数定义凑极限通用模板</strong>：若 $f'(x_0)$ 存在，则 $\lim_{h\to 0}\frac{f(x_0+ah)-f(x_0+bh)}{h}=(a-b)f'(x_0)$（通过加减 $f(x_0)$ 拆分）。</p>
          `,
          pitfalls: [
            '凑复合增量导数定义（如 $\\frac{f(1+h)-f(1)}{h}$）时，除验证 $h\\to 0$ 外，还须确保去心邻域内 $h\\neq 0$。',
            '反过来，已知 $\\lim_{h\\to 0}\\frac{f(x_0+h)-f(x_0-h)}{2h}$ 存在<strong>不能</strong>反推 $f\'(x_0)$ 存在（反例：$f(x)=|x|$ 在 $x_0=0$ 处该极限为 $0$，但不可导！）。'
          ],
          examples: [
            {
              q: String.raw`【2.1 S26 综合压轴】若 $f(1)=0,\ f'(1)=1$，求 $\lim_{x\to 0}\frac{f(\sin^2 x+\cos x)}{(e^x-1)\tan x}$。`,
              a: String.raw`分母 $(e^x-1)\tan x\sim x^2$；令 $h=\sin^2 x+\cos x-1=\cos x(1-\cos x)\to 0$（去心邻域非零）。原式 $=\lim_{x\to 0}\frac{f(1+h)-f(1)}{h}\cdot\frac{\cos x(1-\cos x)}{x^2}=f'(1)\cdot 1\cdot\frac{1}{2}=\frac{1}{2}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-2-2',
      code: '2.2',
      title: '2.2 求导法则 (Rules for Finding Derivatives)',
      points: [
        {
          id: 'kp-2-2-1',
          code: '2.2.1',
          title: '四则/反函数/复合链式法则 & 22 个必背求导公式',
          level: '必考',
          text: String.raw`
            <p><strong>1. 三大求导法则</strong>：</p>
            <ul>
              <li><strong>四则求导</strong>：$(fg)'=f'g+fg'$；$(uvw)'=u'vw+uv'w+uvw'$；$(\frac{f}{g})'=\frac{f'g-fg'}{g^2}$；$(\frac{1}{f})'=-\frac{f'}{f^2}$。</li>
              <li><strong>反函数求导</strong>：$x=f(y)$ 严格单调连续、$f'(y)\neq 0 \implies (f^{-1})'(x)=\frac{1}{f'(y)}$。</li>
              <li><strong>复合函数链式法则</strong>：$\frac{dy}{dx}=f'(u)\varphi'(x)$（口诀：由外向内逐层剥洋葱，直到对 $x$ 求导为止）。</li>
            </ul>
            <p><strong>2. 22 个必背基本公式（2.2 S22 全表，重点标注容易漏背的 10 个）</strong>：</p>
            <ul>
              <li>三角与反三角：$(\tan x)'=\sec^2 x$，$(\cot x)'=-\csc^2 x$，$(\sec x)'=\sec x\tan x$，$(\csc x)'=-\csc x\cot x$；$(\arcsin x)'=\frac{1}{\sqrt{1-x^2}}$，$(\arccos x)'=-\frac{1}{\sqrt{1-x^2}}$，$(\arctan x)'=\frac{1}{1+x^2}$，$(\operatorname{arccot} x)'=-\frac{1}{1+x^2}$。</li>
              <li>对数与指数：$(\ln|x|)'=\frac{1}{x}$，$(\log_a x)'=\frac{1}{x\ln a}$，$(a^x)'=a^x\ln a$。</li>
              <li><strong>双曲与反双曲 6 个（重要补充公式！）</strong>：$(\sinh x)'=\cosh x$，<strong>$(\cosh x)'=+\sinh x$（无负号！）</strong>，$(\tanh x)'=\frac{1}{\cosh^2 x}$；$(\operatorname{arcsinh} x)'=\frac{1}{\sqrt{1+x^2}}$，$(\operatorname{arccosh} x)'=\frac{1}{\sqrt{x^2-1}}$，$(\operatorname{arctanh} x)'=\frac{1}{1-x^2}$。</li>
            </ul>
          `,
          pitfalls: [
            '期中串讲 P128-6(12) 重点扣分项：化简 $(\\arcsin\\frac{1}{x})\'=\\frac{-1/x^2}{\\sqrt{1-1/x^2}}=-\\frac{1}{|x|\\sqrt{x^2-1}}$ <strong>千万别忘绝对值 $|x|$</strong>！',
            '2.2 S25 高频三胞胎辨析：$x^{a^a}+a^{x^a}+a^{a^x}$ 依次是幂函数、复合指数函数、叠指数函数，求导公式完全不同！'
          ],
          examples: [
            {
              q: String.raw`【2.2 S23 & S25】求 ① $y=\ln\sqrt{\frac{2x+x^2}{e^{4x}}}$ 的导数；② $y=x^{a^a}+a^{x^a}+a^{a^x}\ (a>0)$ 的导数。`,
              a: String.raw`① <strong>先用对数性质拆开化简</strong>：$y=\frac{1}{2}\ln(2x+x^2)-2x$，一步求导得 $y'=\frac{1+x}{2x+x^2}-2=\frac{1-3x-2x^2}{2x+x^2}$。<br>② $y'=a^a x^{a^a-1} + a^{x^a}\ln a\cdot ax^{a-1} + a^{a^x}\ln a\cdot a^x\ln a$。`
            }
          ]
        },
        {
          id: 'kp-2-2-2',
          code: '2.2.2',
          title: '分段函数分段点求导、幂指函数与对数求导法',
          level: '必考',
          text: String.raw`
            <p><strong>1. 分段函数求导铁律（2.2 S9 核心要点）</strong>：非分段点直接用求导公式；<strong>分段点、绝对值零点必须回归左右导数定义！</strong>遇反求参数 $a,b$ 题：先由连续性（左极限 $=$ 右极限 $=$ 函数值）列方程 1，再由左右导数定义相等列方程 2。</p>
            <p><strong>2. 幂指函数 $y=[u(x)]^{v(x)}\ (u>0)$ 双法</strong>：法一改写为 $e^{v(x)\ln u(x)}$ 链式求导；法二用<strong>对数求导法</strong> $\ln y=v\ln u\implies y'=u^v(v'\ln u+v\frac{u'}{u})$。</p>
            <p><strong>3. 对数求导法适用场景</strong>：幂指函数、以及大量乘除/乘方/开方嵌套函数（如 $\sqrt{\ln x\sin^2 x\sqrt[3]{e^x+2}}$），取 $\ln$ 变加减再两边求导。</p>
          `,
          pitfalls: [
            '分段点严禁直接对两段表达式分别求导后代入分段点（万一原函数在分段点不连续，直接代导数公式会算出完全荒谬的结果！）。',
            '多因式连乘在单点求导（如 $f(x)=x(x-1)\\cdots(x-99)$ 求 $f\'(0)$）：别硬展开，直接用导数定义 $\\lim_{x\\to 0}\\frac{f(x)-f(0)}{x}=-99!$ 一秒出答案（2.2 S24）！'
          ],
          examples: [
            {
              q: String.raw`【2.2 S8-9 & S26】① $f(x)=\begin{cases}x^2+2x+3,&x\le 0\\ax+b,&x>0\end{cases}$ 在 $\mathbb{R}$ 可导求 $a,b$；② 求 $y=x^{x^x}\ (x>0)$ 的导数。`,
              a: String.raw`① $x=0$ 连续：$\lim_{x\to 0^+}f(x)=b=f(0)=3\implies b=3$；左导 $f'_-(0)=\lim_{\Delta x\to 0^-}\frac{\Delta x^2+2\Delta x}{\Delta x}=2$，右导 $f'_+(0)=\lim_{\Delta x\to 0^+}\frac{a\Delta x}{\Delta x}=a$，故 $a=2, b=3$。<br>② 取对数 $\ln y=x^x\ln x$，两边求导（用 $(x^x)'=x^x(\ln x+1)$）得 $y'=x^{x^x}\left[x^x(\ln x+1)\ln x+x^{x-1}\right]$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-2-3',
      code: '2.3',
      title: '2.3 高阶导数 (Higher-order Derivatives)',
      points: [
        {
          id: 'kp-2-3-1',
          code: '2.3.1',
          title: '常用 n 阶导数公式、裂项/三角降幂与反函数二阶导',
          level: '必考',
          text: String.raw`
            <p><strong>1. 光滑类记号</strong>：$f\in C^{(n)}(I)$ 表示 $f^{(n)}$ 在 $I$ 上连续；$f\in C^{(\infty)}(I)$ 表示无穷次可导。</p>
            <p><strong>2. 必背 $n$ 阶导公式表（2.3 S7–10）</strong>：</p>
            <ul>
              <li>$(e^{ax+b})^{(n)}=a^n e^{ax+b}$；$[\sin(kx+b)]^{(n)}=k^n\sin(kx+b+n\frac{\pi}{2})$；$[\cos(kx+b)]^{(n)}=k^n\cos(kx+b+n\frac{\pi}{2})$；</li>
              <li>$n$ 次多项式 $P_n^{(n)}(x)=a_0 n!$，$P_n^{(n+1)}(x)=0$；</li>
              <li>$[\ln(1+x)]^{(n)}=(-1)^{n-1}\frac{(n-1)!}{(1+x)^n}$；<strong>$[\ln(1-x)]^{(n)}=-\frac{(n-1)!}{(1-x)^n}$（恒为负，不交错！）</strong>；</li>
              <li><strong>$\left(\frac{1}{ax+b}\right)^{(n)}=\frac{(-1)^n n!\,a^n}{(ax+b)^{n+1}}$（2.3 S10 黄框高亮！）</strong>。</li>
            </ul>
            <p><strong>3. 化简转公式两招</strong>：有理分式先部分分式裂项；三角高次幂或乘积先降幂/积化和差。</p>
            <p><strong>4. 反函数二阶导公式（2.3 S17 必考选择题！）</strong>：已知 $\frac{dx}{dy}=\frac{1}{y'}$，对 $y$ 再求导利用链式法则：</p>
            $$\frac{d^2 x}{dy^2}=\frac{d}{dx}\!\left(\frac{1}{y'}\right)\cdot\frac{dx}{dy}=-\frac{y''}{(y')^2}\cdot\frac{1}{y'}=-\frac{y''}{(y')^3}$$
          `,
          pitfalls: [
            '反函数二阶导 90% 错选 $\\frac{1}{y\'\'}$ 或 $-\\frac{y\'\'}{(y\')^2}$，牢记分母是<strong>立方 $(y\')^3$</strong>！',
            '$[\\ln(1-x)]^{(n)}$ 因每次链式多出一个 $(-1)$，与原来的 $(-1)^{n-1}$ 抵消后恒带负号；$(\\frac{1}{ax+b})^{(n)}$ 切忌漏乘 $a^n$！'
          ],
          examples: [
            {
              q: String.raw`【2.3 S14 & S15 年度题】求 ① $y=\frac{1}{x^2-3x+2}$ 的 $y^{(n)}$；② $y=\cos x\cos 2x\cos 3x$ 的 $y^{(2026)}$（2.3 S15 右下角思考题）。`,
              a: String.raw`① 裂项 $y=\frac{1}{x-2}-\frac{1}{x-1}\implies y^{(n)}=(-1)^n n!\left[\frac{1}{(x-2)^{n+1}}-\frac{1}{(x-1)^{n+1}}\right]$。<br>② 积化和差：$y=\frac{1}{4}(1+\cos 2x+\cos 4x+\cos 6x)$。因 $2026\equiv 2\pmod 4$，$\cos(kx+2026\frac{\pi}{2})=-\cos kx$，故 $y^{(2026)}=-\frac{1}{4}(2^{2026}\cos 2x+4^{2026}\cos 4x+6^{2026}\cos 6x)$。`
            }
          ]
        },
        {
          id: 'kp-2-3-2',
          code: '2.3.2',
          title: 'Leibniz 乘积公式、单点 n 阶导与微分方程递推法',
          level: '必考',
          text: String.raw`
            <p><strong>1. Leibniz 公式（类比二项式展开）</strong>：$(uv)^{(n)}=\sum_{k=0}^n C_n^k u^{(n-k)}v^{(k)}$。实战诀窍：<strong>永远把低次多项式设作 $v$</strong>，高阶导迅速截断为 $0$，展开只剩 2~3 项！</p>
            <p><strong>2. 因式分解速算单点 $n$ 阶导（2.3 S13 & S16）</strong>：若 $f(x)=(x-a)^n\varphi(x)$，展开后只有 $k=n$ 那一项不含因子 $(x-a)$，故 $f^{(n)}(a)=n!\varphi(a)$。</p>
            <p><strong>3. 微分方程 + Leibniz 递推求 $y^{(n)}(0)$（2.3 S18 标杆）</strong>：先求一阶导化去分母得整式微分方程（如 $(1+x^2)y'=1$），两边用 Leibniz 求 $n$ 阶导再代入 $x=0$ 建立递推关系。</p>
            <p><em>（拓展联动：求 $f^{(n)}(0)$ 还可直接用 3.3.2 的 Maclaurin 间接展开唯一性 $f^{(n)}(0)=a_n n!$，常比 Leibniz 更快！）</em></p>
          `,
          pitfalls: [
            '2.3 S13 理论陷阱：若仅知 $\\varphi(x)\\in C^{(n-1)}(I)$，求 $f(x)=(x-a)^n\\varphi(x)$ 的 $f^{(n)}(a)$ <strong>绝不能直接套 Leibniz 求 $f^{(n)}(x)$ 再代 $x=a$</strong>（因 $\\varphi^{(n)}$ 未必存在！），必须先求 $f^{(n-1)}(x)$ 得 $f^{(n-1)}(a)=0$，最后一步用导数定义算得 $n!\\varphi(a)$！'
          ],
          examples: [
            {
              q: String.raw`【2.3 S18 & 期中 P138-12】求 ① $y=\arctan x$ 的 $y^{(n)}(0)$；② $f(x)=x^2\ln(1-x)$ 的 $f^{(n)}(0)\ (n\ge 3)$。`,
              a: String.raw`① $(1+x^2)y'=1$ 两边求 $n$ 阶导：$(1+x^2)y^{(n+1)}+2nxy^{(n)}+n(n-1)y^{(n-1)}=0$，代 $x=0$ 得 $y^{(n+1)}(0)=-n(n-1)y^{(n-1)}(0)$。结合 $y(0)=0, y'(0)=1$ 得偶阶为 $0$，奇阶 $y^{(2m+1)}(0)=(-1)^m(2m)!$。<br>② 设 $v=x^2$，代入 $x=0$ 后 Leibniz 仅剩 $k=2$ 项：$f^{(n)}(0)=C_n^2\cdot 2\cdot\left[-\frac{(n-3)!}{(1-0)^{n-2}}\right]=-\frac{n!}{n-2}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-2-4',
      code: '2.4',
      title: '2.4 隐函数、参数方程求导与相关变化率',
      points: [
        {
          id: 'kp-2-4-1',
          code: '2.4.1',
          title: '隐函数求导与隐函数高阶导数值速算',
          level: '必考',
          text: String.raw`
            <p><strong>1. 隐函数求导核心操作</strong>：对方程 $F(x,y)=0$，把 $y$ 看作 $x$ 的函数 $y(x)$，等式两边同时对 $x$ 求导（碰到含 $y$ 的项按链式法则乘 $y'$），整理出 $\frac{dy}{dx}$。</p>
            <p><strong>2. 求某一点二阶导数值的“飞快技巧”（2.4 S5–6）</strong>：先代 $x_0$ 由原方程定 $y_0$；求一阶方程后直接代 $(x_0,y_0)$ 算出数值 $y'_0$；<strong>千万别把 $y'$ 解成分式再商求导！</strong>直接对一阶隐式整方程再次对 $x$ 求导，再把 $(x_0,y_0,y'_0)$ 三个数字一次性代进去，瞬间出 $y''_0$！</p>
            <p><strong>3. 求二阶导表达式</strong>：算出含 $y'$ 的 $y''$ 后，代回 $y'$ 表达式，并<strong>善用原方程 $F(x,y)=0$ 化简</strong>（如 $x^2+y^2=1\implies y''=-\frac{1}{y^3}$）。</p>
          `,
          pitfalls: [
            '对乘积项 $xy$ 求导容易忘用乘积法则写成 $y\'$（正解：$y+xy\'$）；求某点导数忘记先由原方程反求 $y_0$。'
          ],
          examples: [
            {
              q: String.raw`【2.4 S5-6 隐函数二阶导标杆】设 $e^y+xy=e$ 确定隐函数 $y=y(x)$，求 $y'(0)$ 与 $y''(0)$。`,
              a: String.raw`代 $x=0$ 得 $e^y=e\implies y(0)=1$。<br>两边求一阶导：$e^y y'+y+xy'=0$，代 $x=0,y=1$ 得 $e\cdot y'(0)+1=0\implies y'(0)=-\frac{1}{e}$。<br><strong>直接对一阶整式再求导</strong>：$e^y(y')^2+e^y y''+2y'+xy''=0$，代 $x=0,y=1,y'=-\frac{1}{e}$ 得 $\frac{1}{e}+ey''(0)-\frac{2}{e}=0\implies y''(0)=\frac{1}{e^2}$。`
            }
          ]
        },
        {
          id: 'kp-2-4-2',
          code: '2.4.2',
          title: '参数方程一/二阶导、极坐标切法线与相关变化率',
          level: '必考',
          text: String.raw`
            <p><strong>1. 参数方程求导（前提 $x'(t)\neq 0$，2.4 S9–15）</strong>：</p>
            $$\frac{dy}{dx}=\frac{y'(t)}{x'(t)}, \qquad \frac{d^2 y}{dx^2}=\frac{d}{dt}\!\left(\frac{dy}{dx}\right)\cdot\frac{dt}{dx}=\frac{d}{dt}\!\left[\frac{y'(t)}{x'(t)}\right]\cdot\frac{1}{x'(t)}=\frac{y''(t)x'(t)-y'(t)x''(t)}{[x'(t)]^3}$$
            <p><strong>2. 极坐标方程切法线（2.4 S16–18）</strong>：利用 $x=r\cos\theta,\ y=r\sin\theta,\ r^2=x^2+y^2$，既可化为直角坐标隐函数求导（如双纽线 $\rho^2=8\cos 2\theta \Leftrightarrow (x^2+y^2)^2=8(x^2-y^2)$），也可直接以 $\theta$ 为参数方程求导。</p>
            <p><strong>3. 相关变化率三步法（2.4 S19–23）</strong>：Step 1 用几何/物理定律列变量关系 $F(x,y)=0$；Step 2 两边对时间 $t$ 链式求导建立 $x'(t), y'(t)$ 关系；Step 3 代入瞬时数据求解。</p>
          `,
          pitfalls: [
            '参数方程二阶导天坑：<strong>绝不能只对 $\\frac{dy}{dx}$ 求关于 $t$ 的导就停手，更绝不是 $\\frac{y\'\'(t)}{x\'\'(t)}$！</strong>必须再乘一个 $\\frac{1}{x\'(t)}$（导致分母是 $[x\'(t)]^3$）！',
            '相关变化率中“液面下降 / 距离缩短”对应的导数<strong>必须带负号</strong>（2.4 S22 水箱题 $\\frac{dh}{dt}=-1$）。'
          ],
          examples: [
            {
              q: String.raw`【2.4 S15 & S21-23】① $\begin{cases}x=t-t^2\\y=t-t^3\end{cases}$ 求 $\frac{d^2y}{dx^2}$；② 高 18 cm、底半径 6 cm 的倒置圆锥向底半径 5 cm 的立式圆柱放水，当圆锥水深 $h=12$ cm 且以 $1$ cm/s 下降时，求圆柱液面上升速率 $\frac{dH}{dt}$。`,
              a: String.raw`① $\frac{dy}{dx}=\frac{1-3t^2}{1-2t}$，$\frac{d^2y}{dx^2}=\frac{-6t(1-2t)+2(1-3t^2)}{(1-2t)^2}\cdot\frac{1}{1-2t}=\frac{6t^2-6t+2}{(1-2t)^3}$。<br>② 相似三角形 $r=\frac{h}{3}$，总水量守恒 $\frac{1}{3}\pi(\frac{h}{3})^2 h + \pi\cdot 5^2 H=\frac{1}{3}\pi\cdot 6^2\cdot 18\implies \frac{1}{27}h^3+25H=216$。对 $t$ 求导得 $\frac{1}{9}h^2\frac{dh}{dt}+25\frac{dH}{dt}=0$，代 $h=12,\ \frac{dh}{dt}=-1$ 得 $\frac{dH}{dt}=\frac{16}{25}$ cm/s。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-2-5',
      code: '2.5',
      title: '2.5 函数的微分 (Differential of a Function)',
      points: [
        {
          id: 'kp-2-5-1',
          code: '2.5.1',
          title: '微分定义、可微等价可导、形式不变性与局部线性近似',
          level: '高频',
          labId: 'lab-diff',
          text: String.raw`
            <p><strong>1. 微分定义与几何意义</strong>：若函数增量可表为 $\Delta y=a\Delta x+o(\Delta x)\ (\Delta x\to 0)$，称 $f$ 在 $x_0$ 可微，线性主部 $a\Delta x$ 称为微分 $dy=a\,dx$。几何上 $dy$ 是<strong>切线纵坐标的增量</strong>，$\Delta y-dy=o(\Delta x)$ 是曲线与切线的微小偏差。</p>
            <p><strong>2. 一元函数可微 $\iff$ 可导</strong>，且 $a=f'(x_0)$，即 $dy=f'(x_0)dx$。</p>
            <p><strong>3. 一阶微分形式不变性（2.5 S8 重点，为第 4 章换元积分打基础！）</strong>：对 $y=f(u)$，无论 $u$ 是自变量还是中间变量 $u=g(x)$，恒有 $dy=f'(u)du$。可直接用于对隐方程两边取微分一步解 $dy$！</p>
            <p><strong>4. 5 个局部线性近似（$|x|\ll 1$，2.5 S12–14）</strong>：$f(x)\approx f(x_0)+f'(x_0)(x-x_0)$；$e^x\approx 1+x$，$\sin x\approx x$，$\tan x\approx x$，$\ln(1+x)\approx x$，$(1+x)^\alpha\approx 1+\alpha x$。（注：本课未讲误差限估计。）</p>
          `,
          pitfalls: [
            '近似计算三角函数（如 $\\sin 44^\\circ$）时，角度增量<strong>必须转成弧度</strong>（$-1^\\circ=-\\frac{\\pi}{180}$），直接代 $-1$ 会完全算错！',
            '原 PPT 勘误（2.5 S7）：右下角微分表误印 $d(\\cot x)=-\\frac{1}{1+x^2}dx$，应为 $d(\\operatorname{arccot} x)$。'
          ],
          examples: [
            {
              q: String.raw`【2.5 S11 & S14】① 两边取微分求 $y\sin x-\cos(x-y)=0$ 的 $dy$；② 近似计算 $\sqrt[3]{998.5}$ 与 $\sin 44^\circ$。`,
              a: String.raw`① 两边取 $d$：$\sin x\,dy+y\cos x\,dx+\sin(x-y)(dx-dy)=0 \implies dy=\frac{y\cos x+\sin(x-y)}{\sin(x-y)-\sin x}dx$。<br>② $\sqrt[3]{998.5}=10\sqrt[3]{1-0.0015}\approx 10(1-\frac{1}{3}\times 0.0015)=9.995$；$\sin 44^\circ=\sin(\frac{\pi}{4}-\frac{\pi}{180})\approx\frac{\sqrt{2}}{2}(1-\frac{\pi}{180})\approx 0.6948$。`
            }
          ]
        }
      ]
    }
  ]
};

window.CHAPTER_CH3 = {
  id: 'ch3',
  code: 'CH3',
  title: '第 3 章 微分中值定理与导数应用',
  enTitle: 'Mean Value Theorems & Applications of Derivatives',
  intro: '本章是拉开高分与及格线的核心战区：前半段（3.1–3.3）用中值定理、洛必达、泰勒公式攻克极限与证明大题；后半段（3.4–3.6，注意 3.6 完整包含在 3.5 课件内）全面刻画函数性态与渐近线作图。',
  sections: [
    {
      id: 'sec-3-1',
      code: '3.1',
      title: '3.1 微分中值定理 (Mean Value Theorems)',
      points: [
        {
          id: 'kp-3-1-1',
          code: '3.1.1',
          title: '费马引理、三类关键点辨析与罗尔定理',
          level: '必考',
          labId: 'lab-mvt',
          text: String.raw`
            <p><strong>1. 费马引理（Fermat’s Lemma）</strong>：若 $f$ 在 $x_0$ 可导且取得局部极值，则必有 $f'(x_0)=0$（逆命题不成立，反例 $y=x^3$ 在 $0$ 处驻点但无极值）。</p>
            <p><strong>2. 三类关键点严格区分（3.1 S9 红字）</strong>：<strong>驻点（Stationary Point）</strong>：$f'(c)=0$；<strong>奇点（Singular Point）</strong>：内点中 $f'(c)$ 不存在；<strong>临界点（Critical Point）</strong>：驻点 $+$ 奇点 $+$ 端点。</p>
            <p><strong>3. 罗尔定理（Rolle’s Theorem）</strong>：若 $f$ 满足：① $[a,b]$ 连续；② $(a,b)$ 可导；③ $f(a)=f(b)$，则 $\exists\xi\in(a,b)$ 使 $f'(\xi)=0$。</p>
            <p><strong>4. 罗尔定理两大考试应用</strong>：① 与零点定理联手证方程根的唯一性（反设两根推出导数零点矛盾）；② 逆向构造辅助函数 $F(x)$ 证含 $f'(\xi), f(\xi)$ 的等式（如 $\xi f'(\xi)+f(\xi)=0\implies F(x)=xf(x)$；$f'(\xi)+kf(\xi)=0\implies F(x)=e^{kx}f(x)$）。</p>
          `,
          pitfalls: [
            '罗尔定理三个条件缺一不可（3.1 S12 反例：右端点不连续时 $f(0)=f(1)$ 但恒有 $f\'(x)=\\frac{1}{2}\\neq 0$），写证明题时<strong>必须逐条声明</strong>“在闭区间连续、开区间可导、端点值相等”！'
          ],
          examples: [
            {
              q: String.raw`【3.1 S13 & S14-15】① 证 $x^3+2x+1=0$ 在 $(-1,0)$ 有且仅有一实根；② $f\in C[0,1]$，$(0,1)$ 可导，$f(1)=0$，证 $\exists c\in(0,1)$ 使 $f'(c)=-\frac{f(c)}{c}$。`,
              a: String.raw`① 存在性：$f(-1)=-2&lt;0,\ f(0)=1>0$，由零点定理至少一根；唯一性：若有两个根 $x_1&lt;x_2$，由罗尔定理 $\exists\xi$ 使 $f'(\xi)=0$，与 $f'(x)=3x^2+2>0$ 矛盾。<br>② 变形去分母：$cf'(c)+f(c)=0$，构 $F(x)=xf(x)$，有 $F(0)=0=F(1)$，在 $[0,1]$ 用罗尔定理得 $F'(c)=cf'(c)+f(c)=0$。`
            }
          ]
        },
        {
          id: 'kp-3-1-2',
          code: '3.1.2',
          title: '拉格朗日与柯西中值定理 & 辅助函数“避商铁律”',
          level: '必考',
          text: String.raw`
            <p><strong>1. 拉格朗日中值定理（Lagrange MVT）</strong>：$f\in C[a,b]$、$(a,b)$ 可导 $\implies \exists\xi\in(a,b)$ 使 $f(b)-f(a)=f'(\xi)(b-a)$。</p>
            <ul>
              <li><strong>有限增量形式</strong>：$f(x+\Delta x)-f(x)=f'(x+\theta\Delta x)\Delta x\ (0&lt;\theta&lt;1)$；</li>
              <li><strong>常函数推论</strong>：区间 $I$ 上 $f'(x)\equiv 0 \iff f(x)\equiv C$（由此推得若 $f'(x)\equiv g'(x)$ 则两函数仅差常数）。</li>
              <li><strong>典型用途</strong>：证明单函数不等式（对函数差用 MVT 后放缩 $\xi\in(a,b)$）；求形如 $f(a_n)-f(b_n)$ 的极限。</li>
            </ul>
            <p><strong>2. 柯西中值定理（Cauchy MVT）</strong>：$f,g\in C[a,b]$、$(a,b)$ 可导且 $g'(x)\neq 0 \implies \exists\xi\in(a,b)$ 使 $\frac{f(b)-f(a)}{g(b)-g(a)}=\frac{f'(\xi)}{g'(\xi)}$（几何上是参数曲线割线斜率等于某点切线斜率）。</p>
            <p><strong>3. 辅助函数构造总心法（3.4 S10 核心要点）</strong>：「函数问题转化为导函数问题；<strong>变形；辅助函数避免商的形式，除了两函数的柯西定理！</strong>」</p>
          `,
          pitfalls: [
            '用柯西定理前务必检查 $g\'(x)\\neq 0$（如 3.1 S29 题设专门给 $ab>0$，就是为了保证 $0\\notin[a,b]$ 从而 $G(x)=-\\frac{1}{x}$ 可导且导数非零！）。',
            '期中串讲 P175（3.1B 第 1 题）证 $\\frac{1}{9}&lt;\\sqrt{66}-8&lt;\\frac{1}{8}$，对 $f(x)=\\sqrt{x}$ 在 $[64,66]$ 上直接用 Lagrange 定理得 $\\sqrt{66}-8=\\frac{2}{2\\sqrt{\\xi}}=\\frac{1}{\\sqrt{\\xi}}\\ (64&lt;\\xi&lt;66&lt;81)$ 一步搞定！'
          ],
          examples: [
            {
              q: String.raw`【3.1 S24 & S29】① 求 $\lim_{n\to\infty} n^2\left(\arctan\frac{a}{n}-\arctan\frac{a}{n+1}\right)\ (a\neq 0)$；② $ab>0$，证 $\exists\xi\in(a,b)$ 使 $\frac{ab}{b-a}\begin{vmatrix}b&a\\f(a)&f(b)\end{vmatrix}=\xi^2[f(\xi)+\xi f'(\xi)]$。`,
              a: String.raw`① 对 $\arctan t$ 用 Lagrange 定理，原式 $=\lim_{n\to\infty} n^2\frac{1}{1+\xi_n^2}\cdot\frac{a}{n(n+1)}=a$（因 $\xi_n\to 0$）。<br>② 变形为 $\frac{bf(b)-af(a)}{(-\frac{1}{b})-(-\frac{1}{a})}=\frac{[xf(x)]'}{(-1/x)'}\Big|_{x=\xi}$，令 $F(x)=xf(x),\ G(x)=-\frac{1}{x}$ 用 Cauchy 定理即证。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-3-2',
      code: '3.2',
      title: '3.2 洛必达法则 (L’Hospital’s Rules)',
      points: [
        {
          id: 'kp-3-2-1',
          code: '3.2.1',
          title: '洛必达法则（0/0, ∞/∞）、增长阶链与三大失效雷区',
          level: '必考',
          text: String.raw`
            <p><strong>1. 洛必达法则 I & II</strong>：对 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$ 未定式，若去心邻域内可导、$g'(x)\neq 0$，且 $\lim\frac{f'(x)}{g'(x)}=A$（<strong>$A$ 可为有限数或 $\infty$</strong>），则 $\lim\frac{f(x)}{g(x)}=A$（对单侧、$x\to\pm\infty$ 均成立）。</p>
            <p><strong>2. 无穷大增长速度阶梯链（$x\to+\infty,\ \lambda>0$，3.2 S13 红框必背！）</strong>：</p>
            $$\ln x \prec\prec x^\lambda \prec\prec e^{\lambda x} \prec\prec [x]! \prec\prec x^x$$
            <p><strong>3. 洛必达提速黄金配合</strong>：每次求导前先<strong>提出非零极限因子</strong>、对<strong>乘除因子做等价无穷小替换</strong>、以及做<strong>三角恒等化简</strong>（如 $\sec^2 x-1=\tan^2 x$），千万别硬着头皮连求四五次导！</p>
          `,
          pitfalls: [
            '<strong>三大禁用/失效雷区</strong>：① <strong>非未定式禁用</strong>（3.2 S9：$\\lim_{x\\to 1}\\frac{6x}{6x-2}=\\frac{3}{2}$ 已非 $0/0$，再洛错得 $1$！）；② <strong>导数比振荡不存在时失效，绝不能断定原极限不存在</strong>（必背反例：$\\lim_{x\\to+\\infty}\\frac{x+\\sin x}{x}=1$，以及 3.2 S15 含 $x^2\\cos\\frac{1}{x}$ 项）；③ <strong>离散数列不能直接对 $n$ 求导</strong>，须先改写连续变量 $x\\to+\\infty$。'
          ],
          examples: [
            {
              q: String.raw`【3.2 S7 & S10 & S15】求 ① $\lim_{x\to 0}\frac{\tan x-x}{x^2\tan x}$；② $\lim_{x\to 0}\frac{e^x-e^{\sin x}}{x\sin^2 x}$；③ $\lim_{x\to 0}\frac{3\sin x+x^2\cos\frac{1}{x}}{(1+\cos x)\ln(1+x)}$。`,
              a: String.raw`① 先等价换分母为 $x^3$，洛一次得 $\lim\frac{\sec^2 x-1}{3x^2}=\lim\frac{\tan^2 x}{3x^2}=\frac{1}{3}$。<br>② 提非零因子 $e^{\sin x}\to 1$ 并替换分母为 $x^3$，分子 $e^{x-\sin x}-1\sim x-\sin x$，故 $=\lim\frac{x-\sin x}{x^3}=\frac{1}{6}$。<br>③ <strong>不能洛必达（分子求导振荡）！</strong>先提 $(1+\cos x)\to 2$ 并换 $\ln(1+x)\sim x$，原式 $=\frac{1}{2}\lim_{x\to 0}(3\frac{\sin x}{x}+x\cos\frac{1}{x})=\frac{3}{2}$。`
            }
          ]
        },
        {
          id: 'kp-3-2-2',
          code: '3.2.2',
          title: '其余 5 种未定式转化 & 中值点 θ(x) 极限压轴型',
          level: '必考',
          text: String.raw`
            <p><strong>1. 五种衍生未定式统一转化路线（3.2 S16）</strong>：</p>
            <ul>
              <li><strong>$\infty-\infty$</strong>：通分化商（如 $\sec x-\tan x=\frac{1-\sin x}{\cos x}$）或提最高阶无穷大；</li>
              <li><strong>$0\cdot\infty$</strong>：把简单因子放分母化 $\frac{0}{0}$ 或 $\frac{\infty}{\infty}$（如 $x^\alpha\ln x=\frac{\ln x}{x^{-\alpha}}\to 0,\ \alpha>0$）；</li>
              <li><strong>$1^\infty,\ 0^0,\ \infty^0$</strong>：一律指数对数化 $u^v=e^{v\ln u}$，转化为指数上的 $0\cdot\infty$ 型（如 $\lim_{x\to 0^+}(\sin x)^x=e^0=1$）。</li>
            </ul>
            <p><strong>2. 拉格朗日中值点 $\theta(x)$ 极限（3.2 S23 经典压轴！）</strong>：给定 $f(x_0+h)-f(x_0)=f'(x_0+\theta h)h$，求 $\lim_{h\to 0}\theta$。策略：若能反解 $\theta$ 直接化商后等价替换+洛必达；一般抽象情形可用 3.3 的泰勒展开得普遍结论 $\theta\to\frac{1}{2}$（当 $f''(x_0)\neq 0$ 时）。</p>
          `,
          pitfalls: [
            '做 $0\\cdot\\infty$ 化商时，<strong>永远把幂函数放分母、把 $\\ln x$ 或 $\\arctan x$ 留分子</strong>（求导后 $\\ln x$ 变成有理函数，清爽极了！若把 $\\ln x$ 放分母会越求越复杂）。'
          ],
          examples: [
            {
              q: String.raw`【3.2 S22 & S23】① 求 $\lim_{n\to\infty}\sqrt{n}(\sqrt[n]{n}-1)$；② 由 $\ln(1+x)=\frac{x}{1+\theta x}\ (x>-1,\ 0&lt;\theta&lt;1)$，证 $\lim_{x\to 0}\theta=\frac{1}{2}$。`,
              a: String.raw`① 别硬对连续变量洛必达！直接幂指+等价无穷小：$\sqrt{n}(e^{\frac{\ln n}{n}}-1)\sim \sqrt{n}\cdot\frac{\ln n}{n}=\frac{\ln n}{\sqrt{n}}\to 0$。<br>② 反解 $\theta=\frac{x-\ln(1+x)}{x\ln(1+x)}$，分母换 $\ln(1+x)\sim x$ 后洛必达一次：$\lim_{x\to 0}\frac{1-\frac{1}{1+x}}{2x}=\frac{1}{2}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-3-3',
      code: '3.3',
      title: '3.3 泰勒定理及其应用 (Taylor’s Theorem)',
      points: [
        {
          id: 'kp-3-3-1',
          code: '3.3.1',
          title: 'Peano vs Lagrange 余项 & 5 个必背 Maclaurin 公式',
          level: '必考',
          labId: 'lab-taylor',
          text: String.raw`
            <p><strong>1. 两种余项的严格条件与明确分工（3.3 S4–6）</strong>：</p>
            <ul>
              <li><strong>带 Peano 余项（只需 $x_0$ 单点 $n$ 阶可导，定性，专用于求极限与极值判别）</strong>：
                $$f(x)=\sum_{k=0}^n\frac{f^{(k)}(x_0)}{k!}(x-x_0)^k+o\big((x-x_0)^n\big)$$
              </li>
              <li><strong>带 Lagrange 余项（需区间 $I$ 上 $n+1$ 阶可导，定量，专用于证不等式与误差估计）</strong>：
                $$R_n(x)=\frac{f^{(n+1)}(\xi)}{(n+1)!}(x-x_0)^{n+1}\quad (\xi \text{ 介于 } x, x_0 \text{ 之间})$$
              </li>
            </ul>
            <p><strong>2. 五个必背 Maclaurin 展开（$x_0=0,\ \xi=\theta x,\ 0&lt;\theta&lt;1$，3.3 S8–12）</strong>：</p>
            <ul>
              <li>$e^x=1+x+\frac{x^2}{2!}+\cdots+\frac{x^n}{n!}+\frac{e^{\theta x}}{(n+1)!}x^{n+1}\ (x\in\mathbb{R})$</li>
              <li>$\sin x=x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots+(-1)^{m-1}\frac{x^{2m-1}}{(2m-1)!}+(-1)^m\frac{\cos\theta x}{(2m+1)!}x^{2m+1}$</li>
              <li>$\cos x=1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots+(-1)^m\frac{x^{2m}}{(2m)!}+(-1)^{m+1}\frac{\cos\theta x}{(2m+2)!}x^{2m+2}$</li>
              <li>$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots+(-1)^{n-1}\frac{x^n}{n}+(-1)^n\frac{x^{n+1}}{(n+1)(1+\theta x)^{n+1}}\ (x>-1)$</li>
              <li>$(1+x)^\alpha=1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots+\binom{\alpha}{n}x^n+\binom{\alpha}{n+1}\frac{x^{n+1}}{(1+\theta x)^{n+1-\alpha}}\ (x>-1)$</li>
            </ul>
          `,
          pitfalls: [
            '期中串讲 P190 严厉批改错误：<strong>绝不能把 Peano 余项 $o(x^2)$ 当成正数来证不等式！</strong>证不等式或算精度误差必须写出具体的 Lagrange 余项！',
            '偶函数 $\\cos x$ 写到 $1-\\frac{x^2}{2}$ 时，因 $x^3$ 项系数为 $0$，余项直接从 4 阶起算 $R_2(x)=\\frac{\\cos\\xi}{24}x^4$（3.3 S19）。'
          ],
          examples: [
            {
              q: String.raw`【3.3 S19 & 期中 3.3A 第 8 题】① 用 $1-\frac{x^2}{2}$ 近似 $\cos x$，求误差 $\le 0.1$ 的 $x$ 范围；② 证 $x>0$ 时 $x-\frac{x^2}{2}&lt;\ln(1+x)$。`,
              a: String.raw`① $|R_2(x)|=\left|\frac{\cos\xi}{4!}x^4\right|\le\frac{x^4}{24}\le 0.1\implies |x|\le\sqrt[4]{2.4}\approx 1.24$。<br>② 用 Lagrange 余项展开至 2 阶：$\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3(1+\xi)^3}\ (0&lt;\xi&lt;x)$。因 $x>0$ 余项严格 $>0$，故得证。`
            }
          ]
        },
        {
          id: 'kp-3-3-2',
          code: '3.3.2',
          title: '泰勒公式三大实战应用：极限定阶、间接高阶导、中点展开压轴证法',
          level: '必考',
          text: String.raw`
            <p><strong>1. 应用一：极限加减抵消定阶（3.3 S21–22）</strong>：先定分母最高需要阶数 $k$，分子每一项展开到 $x^k$；<strong>若遇乘积（如 $e^x\sin x$）须按乘积后达 $x^k$ 倒推各因子阶数</strong>（如分母 3 阶，因 $\sin x$ 最低是 $x^1$，故 $e^x$ 只需展到 $x^2$，而 $\sin x$ 必须展到 $x^3$！）。</p>
            <p><strong>2. 应用二：间接展开唯一性速求高阶导（3.3 S24 红字）</strong>：同一函数在 $x_0=0$ 处的泰勒展开式<strong>唯一</strong>！将已知展开做变量代换写出 $\sum a_k x^k$ 后，立刻得 <strong>$f^{(k)}(0)=a_k\cdot k!$</strong>。</p>
            <p><strong>3. 应用三：区间中点展开证高阶导下界（期中串讲 3.3B 第 2 题压轴模板！）</strong>：给定端点值 $f(a), f(b)$ 与中点导数信息，在 $x_0=\frac{a+b}{2}$ 处作带 Lagrange 余项的 2 阶（或 1 阶）泰勒展开，分别代入 $x=a, b$ 后相加或相减消去未知导数项，再用三角不等式估出高阶导下界！</p>
          `,
          pitfalls: [
            '3.3 S22 红圈警告：算 $\\frac{e^x\\sin x-x(1+x)}{\\sin^3 x}$ 时最容易把 $\\sin x$ 只展到 $x$ 而漏掉 $-\\frac{x^3}{3!}$，导致答案错成 $\\frac{1}{2}$！',
            '3.3 S24 红圈警告：间接展开求出 $x^{102}$ 系数 $a_{102}=\\frac{1}{51!}$ 后，<strong>千万别忘乘 $102!$</strong> 才是 $y^{(102)}(0)$！'
          ],
          examples: [
            {
              q: String.raw`【3.3 S24 & 期中 3.3B 第 2 题】① $y=e^{x^2}$ 求 $y^{(101)}(0), y^{(102)}(0)$；② $f$ 在 $[0,1]$ 三阶可导，$f(0)=1,\ f(1)=2,\ f'(\frac{1}{2})=0$，证 $\exists\xi\in(0,1)$ 使 $|f'''(\xi)|\ge 24$。`,
              a: String.raw`① $e^{x^2}=\sum_{n=0}^\infty\frac{x^{2n}}{n!}$，偶次项才有系数，故 $y^{(101)}(0)=0$，$y^{(102)}(0)=\frac{1}{51!}\cdot 102!=\frac{102!}{51!}$。<br>② 在 $x_0=\frac{1}{2}$ 处 2 阶展开代入 $0, 1$：$1=f(\frac{1}{2})+\frac{f''(\frac{1}{2})}{8}-\frac{f'''(\eta_1)}{48}$，$2=f(\frac{1}{2})+\frac{f''(\frac{1}{2})}{8}+\frac{f'''(\eta_2)}{48}$。相减得 $f'''(\eta_1)+f'''(\eta_2)=48\implies |f'''(\eta_1)|+|f'''(\eta_2)|\ge 48$，故必有一点满足 $|f'''(\xi)|\ge 24$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-3-4',
      code: '3.4',
      title: '3.4 单调性、极值与最值 (Monotonicity, Extrema & Global Optima)',
      points: [
        {
          id: 'kp-3-4-1',
          code: '3.4.1',
          title: '单调性证不等式、极值三充分条件与最值优化应用',
          level: '必考',
          text: String.raw`
            <p><strong>1. 单调性判定与证不等式</strong>：连续可导函数 $f'(x)\ge 0$（$\le 0$）$\iff$ 单增（单减）；严格 $>0$（$&lt;0$）$\implies$ 严格单调。证不等式先移项去分母构 $f(x)$，一阶导符号不明就继续求二阶导倒推！</p>
            <p><strong>2. 极值求解完整步骤</strong>：求定义域 $\to$ 找出所有<strong>驻点（$f'=0$）与不可导点（奇点）</strong> $\to$ 用三大充分条件判别：</p>
            <ul>
              <li><strong>第一充分条件</strong>（通用，驻点与不可导连续点皆适用）：$f'$ 左正右负为极大，左负右正为极小，同号非极值；</li>
              <li><strong>第二充分条件</strong>（驻点快捷法）：$f'(x_0)=0$ 且 $f''(x_0)&lt;0$ 极大、$>0$ 极小（由二阶泰勒证得）；</li>
              <li><strong>高阶导充分条件（3.4 S21）</strong>：若 $f'(x_0)=\cdots=f^{(n-1)}(x_0)=0,\ f^{(n)}(x_0)\neq 0$，则 <strong>$n$ 偶为极值（负大/正小），$n$ 奇非极值</strong>。</li>
            </ul>
            <p><strong>3. 最值求法</strong>：闭区间 $[a,b]$ 直接比较“所有驻点 + 不可导点 + 两端点”函数值即可；<strong>开区间实际应用题（如容积最省料）</strong>求出唯一极值点后，声明“区间内极值唯一故为全局最值”。</p>
          `,
          pitfalls: [
            '3.4 S14–16 经典丢分：求 $f(x)=\\sqrt[3]{6x^2-x^3}$ 极值如果只解 $f\'=0$，会漏掉不可导极小值点 $x=0$！',
            '开区间优化应用题（如 3.4 S24 无盖圆柱、3.4A 第 10 题）记得写出“唯一极值即最值”，且自己建立最简坐标系标清点坐标。'
          ],
          examples: [
            {
              q: String.raw`【3.4 S8-9 & S14-16 & S24】① 证 $0&lt;x&lt;1$ 时 $e^{2x}&lt;\frac{1+x}{1-x}$；② 求 $f(x)=\sqrt[3]{6x^2-x^3}$ 极值；③ 容积 $V_0$ 无盖圆柱最省料的高径比。`,
              a: String.raw`① 去分母构 $f(x)=(1-x)e^{2x}-(1+x)$，$f'(x)=(1-2x)e^{2x}-1$，$f''(x)=-4xe^{2x}&lt;0\implies f'&lt;f'(0)=0\implies f&lt;f(0)=0$。<br>② $f'(x)=\frac{4-x}{\sqrt[3]{x}\sqrt[3]{(6-x)^2}}$，得驻点 $4$、奇点 $0,6$。列表判号得极小值 $f(0)=0$，极大值 $f(4)=2\sqrt[3]{4}$，$x=6$ 两侧同负非极值。<br>③ 表面积 $S(R)=\frac{2V_0}{R}+\pi R^2\ (R>0)$，$S'=0\implies R=\sqrt[3]{\frac{V_0}{\pi}}$，$S''>0$ 且唯一极小，故最省料时 $H=R$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-3-5',
      code: '3.5–3.6',
      title: '3.5–3.6 凹凸性、拐点、渐近线与函数作图（完整包含在 3.5 PPT）',
      points: [
        {
          id: 'kp-3-5-1',
          code: '3.5.1',
          title: '凹凸性国际口径、拐点判定、三类渐近线与四步作图',
          level: '必考',
          labId: 'lab-curve',
          text: String.raw`
            <p><strong>1. 凹凸性定义（🚨 国际数学口径，与部分中文教材相反，务必死记！）</strong>：</p>
            <ul>
              <li><strong>$f''(x)>0$（$\cup$ 形，曲线在弦下方，切线斜率递增）</strong> $\implies$ <strong>严格下凸（strictly convex / convex down）</strong>，满足 $f(\lambda x_1+(1-\lambda)x_2)&lt;\lambda f(x_1)+(1-\lambda)f(x_2)$；</li>
              <li><strong>$f''(x)&lt;0$（$\cap$ 形，曲线在弦上方，切线斜率递减）</strong> $\implies$ <strong>严格上凸（strictly concave / convex up）</strong>。</li>
              <li>重要性质（3.5 S9）：连续严格凸函数在区间上<strong>至多有一个全局最小值点</strong>（反证法取中点 $\lambda=\frac{1}{2}$）。</li>
            </ul>
            <p><strong>2. 拐点（Inflection Point）判定</strong>：曲线凹凸转换点，<strong>必须写成坐标 $(x_0, f(x_0))$</strong>，且要求在 $x_0$ <strong>连续</strong>、两侧 $f''$ 变号。三阶导快捷法：$f''(x_0)=0,\ f'''(x_0)\neq 0$ 必为拐点；同时切忌漏查<strong>$f''$ 不存在的连续点</strong>（3.5 S30 思考题！）。</p>
            <p><strong>3. 三类渐近线（3.6 完整在 3.5 PPT 第 18–28 页）</strong>：</p>
            <ul>
              <li><strong>垂直（铅直）渐近线 $x=x_0$</strong>：$\lim_{x\to x_0^+}f(x)=\infty$ 或 $\lim_{x\to x_0^-}f(x)=\infty$；</li>
              <li><strong>水平渐近线 $y=A$</strong>：$\lim_{x\to+\infty}f(x)=A$ 或 $\lim_{x\to-\infty}f(x)=A$；</li>
              <li><strong>斜渐近线 $y=ax+b$</strong>：$a=\lim_{x\to\pm\infty}\frac{f(x)}{x},\ b=\lim_{x\to\pm\infty}[f(x)-ax]$（注意 $+\infty$ 与 $-\infty$ 双向核查）。</li>
            </ul>
            <p><strong>4. 微积分四步作图法</strong>：① 定义域/对称性/截距；② $f'$ 求单调极值、$f''$ 求凹凸拐点、求三类渐近线；③ 列表标关键点；④ 连线成图（必熟正态曲线与 $(x-3)^2+4y-4xy=0$ 两母题）。</p>
          `,
          pitfalls: [
            '① 凹凸区间与增减区间<strong>没有必然联系</strong>（3.5 S15 红字）；② 间断点（如 $y=\\frac{(x-3)^2}{4(x-1)}$ 的 $x=1$）绝不是拐点；③ 3.5 S30 思考题中 $x=0$ 处 $f\'\'(0)$ 不存在但 $f$ 可导（故连续）且 $f\'\'$ 变号，$(0,f(0))$ <strong>仍是拐点</strong>！',
            '原 PPT 勘误：3.5 S5 括号把 `convex up` 误打成 `concave up`；3.5 S13 拐点纵坐标漏负号，正确为 $(-\\frac{1}{5},-\\frac{6}{5\\sqrt[3]{25}})$。'
          ],
          examples: [
            {
              q: String.raw`【3.5 S16 & S17 & 3.6 S23】① 证 $x\ln x+y\ln y>(x+y)\ln\frac{x+y}{2}\ (x,y>0,x\neq y)$；② $(2,2.5)$ 是 $x^2y+ax+by=0$ 拐点求 $a,b$；③ 求 $y=\frac{x^3}{x^2+2x-3}$ 渐近线。`,
              a: String.raw`① 构 $f(t)=t\ln t$，$f''(t)=\frac{1}{t}>0$ 严格下凸，由 $\frac{f(x)+f(y)}{2}>f(\frac{x+y}{2})$ 同乘 $2$ 即证。<br>② 代点得 $10+2a+2.5b=0$，两次隐求导令 $y''=0$ 得 $60+8a-5b=0$，解得 $a=-\frac{20}{3},\ b=\frac{4}{3}$。<br>③ 铅直 $x=-3, x=1$；无水平；$k=\lim\frac{y}{x}=1,\ b=\lim(y-x)=-2\implies$ 斜渐近线 $y=x-2$。`
            }
          ]
        }
      ]
    }
  ]
};
