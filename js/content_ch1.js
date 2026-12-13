// 第 1 章：极限与连续（CH1.1 – CH1.5，共 14 个精细考点，全部完整文字讲解 + 易错点 + 例题）
window.CHAPTER_CH1 = {
  id: 'ch1',
  code: 'CH1',
  title: '第 1 章 极限与连续',
  enTitle: 'Fundamental Knowledge, Limits & Continuity',
  intro: '本章是整本微积分的根基。考试既考基本概念辨析（函数相等、无穷小阶、间断点分类），更考数列与函数极限的扎实计算，以及闭区间上连续函数（特别是零点定理）的证明。',
  sections: [
    {
      id: 'sec-1-1',
      code: '1.1',
      title: '1.1 集合与函数 (Sets & Functions)',
      points: [
        {
          id: 'kp-1-1-1',
          code: '1.1.1',
          title: '集合运算、实数四大性质与数集记号约定',
          level: '基础',
          text: String.raw`
            <p><strong>1. 常用数集记号（务必留意记号约定）</strong>：</p>
            <ul>
              <li><strong>自然数集 $\mathbb{N}=\{0,1,2,\dots\}$</strong>（采用含 $0$ 约定）；<strong>正整数集 $\mathbb{N}_+=\{1,2,\dots\}$</strong>（后续数列定义域均采用 $\mathbb{N}_+$）。</li>
              <li>整数集 $\mathbb{Z}$、有理数集 $\mathbb{Q}$、实数集 $\mathbb{R}$；空集 $\varnothing$、全集 $X$。</li>
            </ul>
            <p><strong>2. 集合运算与核心法则</strong>：并 $A\cup B$、交 $A\cap B$、差 $A\setminus B=\{x\mid x\in A \text{ 且 } x\notin B\}$、补集 $B^c=X\setminus B$、笛卡尔积 $A\times B=\{(x,y)\mid x\in A,\ y\in B\}$。</p>
            <ul>
              <li><strong>分配律</strong>：$(A\cup B)\cap C=(A\cap C)\cup(B\cap C)$；$(A\setminus B)\cap C=(A\cap C)\setminus(B\cap C)$。</li>
              <li><strong>De Morgan 对偶律</strong>：$(A\cup B)^c=A^c\cap B^c$，$(A\cap B)^c=A^c\cup B^c$。</li>
            </ul>
            <p><strong>3. 实数集 $\mathbb{R}$ 的四大性质</strong>：封闭性（Closure，四则运算封闭）、有序性（Order，任意两数可比大小）、稠密性（Density，任意两实数间必有实数）、<strong>完备性（Completeness，填满数轴无空隙——实数区别于有理数的本质，也是单调有界准则与极限 $e$ 存在的根基）</strong>。</p>
          `,
          pitfalls: [
            '注意此处 $\\mathbb{N}$ 含 $0$，写数列或正整数范围时应规范写作 $n\\in\\mathbb{N}_+$。',
            '有理数集 $\\mathbb{Q}$ 也满足封闭性、有序性、稠密性，但不满足完备性（例如 $\\sqrt{2}$、$e$ 都是有理数轴上的“空洞”）。'
          ],
          examples: [
            {
              q: String.raw`【1.1 基础概念】用集合运算化简 $(A\cup B)^c \cup (A^c \cap B)$，并写出区间笛卡尔积 $[0,1]\times[2,3]$ 的几何意义。`,
              a: String.raw`由对偶律 $(A\cup B)^c=A^c\cap B^c$，原式 $=(A^c\cap B^c)\cup(A^c\cap B)=A^c\cap(B^c\cup B)=A^c$。<br>$[0,1]\times[2,3]=\{(x,y)\mid 0\le x\le 1,\ 2\le y\le 3\}$，几何上为平面上以 $[0,1]$ 为底、$[2,3]$ 为高的闭矩形区域。`
            }
          ]
        },
        {
          id: 'kp-1-1-2',
          code: '1.1.2',
          title: '函数两要素、相等判定、特殊函数与函数方程',
          level: '高频',
          text: String.raw`
            <p><strong>1. 映射与函数</strong>：设 $A,B$ 非空，法则 $f$ 使每个 $x\in A$ 都有<strong>唯一</strong> $y\in B$ 对应，称为映射 $f:A\to B$（$B\subseteq\mathbb{R}$ 时称为函数，$A=B$ 时称为变换）。</p>
            <p><strong>2. 函数两要素与相等条件</strong>：函数仅由<strong>定义域 $D(f)$</strong> 和<strong>对应法则 $f$</strong> 唯一决定，与自变量用 $x$ 还是 $t$ 无关。两个函数相等 $\iff D(f)=D(g)$ 且 $\forall x\in D(f),\ f(x)=g(x)$。</p>
            <p><strong>3. 初等函数与典型特殊/非初等函数</strong>：</p>
            <ul>
              <li><strong>初等函数</strong>：由 6 类基本初等函数（常、指、对、幂、三角、反三角）经<strong>有限次</strong>四则运算与复合，并能用<strong>单一解析式</strong>表示的函数。特别注意：<strong>幂指函数 $[f(x)]^{g(x)}=e^{g(x)\ln f(x)}\ (f(x)>0)$ 属于初等函数！</strong></li>
              <li><strong>常见非初等/特殊函数</strong>：绝对值 $|x|$、取整函数 $[x]$（不超过 $x$ 的最大整数，左闭右开阶梯图）、符号函数 $\operatorname{sgn} x$、一般分段函数（本质仍是<strong>一个</strong>函数）、狄利克雷函数 $D(x)=\begin{cases}1,&x\in\mathbb{Q}\\0,&x\notin\mathbb{Q}\end{cases}$。</li>
            </ul>
            <p><strong>4. 函数方程解题四步法（1.1 S31 教师总结）</strong>：赋特殊值（常取 $0,1,-1$）$\to$ 求出关键常数 $\to$ 得候选函数 $\to$ <strong>代回原方程或特殊点检验舍增根</strong>。</p>
          `,
          pitfalls: [
            '判断函数相等千万不能只化简表达式！例如 $f(x)=\\frac{x^2}{x}$ 与 $g(x)=x$ 定义域不同（差 $x=0$），不是同一函数；$f(x)=\\sqrt{\\ln^2 x}=|\\ln x|$ 与 $g(x)=\\ln x$ 定义域相同但在 $(0,1)$ 异号，也不是同一函数。',
            '解函数方程漏掉“代回检验”会把增根当正确答案（见下方 1.1 S31 母题）。'
          ],
          examples: [
            {
              q: String.raw`【1.1 S31 必考函数方程】设 $f:\mathbb{R}\to\mathbb{R}$ 对任意 $x,y\in\mathbb{R}$ 满足 $f(xy)=f(x)f(y)-x-y$，求 $f(x)$。`,
              a: String.raw`<strong>步骤 1</strong>：令 $y=1$，得 $f(x)=f(x)f(1)-x-1$；再令 $x=1$，得 $f(1)=f(1)^2-2\implies f(1)=2$ 或 $-1$。<br><strong>步骤 2</strong>：分别代回得候选解 $f(x)=x+1$ 或 $f(x)=-\frac{1}{2}(x+1)$。<br><strong>步骤 3（关键检验！）</strong>：令 $x=y=0$ 得 $f(0)=f(0)^2\implies f(0)=0$ 或 $1$。对候选二有 $f(0)=-\frac{1}{2}\notin\{0,1\}$，舍去！检验 $f(x)=x+1$ 满足原式，故唯一解为 $f(x)=x+1$。`
            }
          ]
        },
        {
          id: 'kp-1-1-3',
          code: '1.1.3',
          title: '函数四大基本性质、反函数与复合函数',
          level: '高频',
          text: String.raw`
            <p><strong>1. 函数四大基本性质</strong>：</p>
            <ul>
              <li><strong>有界性</strong>：$\exists M>0,\ \forall x\in A,\ |f(x)|\le M$（即既有上界又有下界）。</li>
              <li><strong>单调性</strong>：$\forall x_1&lt;x_2$，$f(x_1)\le f(x_2)$ 为单增，$f(x_1)&lt;f(x_2)$ 为严格单增（单减同理）。</li>
              <li><strong>奇偶性</strong>：<strong>大前提是定义域关于原点对称！</strong>偶函数 $f(-x)=f(x)$（关于 $y$ 轴对称），奇函数 $f(-x)=-f(x)$（关于原点对称）。</li>
              <li><strong>周期性</strong>：$\exists T>0,\ \forall x\in\mathbb{R},\ f(x+T)=f(x)$（狄利克雷函数任意正有理数都是周期，无最小正周期）。</li>
            </ul>
            <p><strong>2. 反函数（Inverse Function）</strong>：一一映射才存在逆映射。<strong>存在充分定理</strong>：若 $f$ 在 $A$ 上<strong>严格单调</strong>增（减），则必存在反函数 $f^{-1}$，且 $f^{-1}$ 在值域 $R(f)$ 上同向严格单调增（减）；$y=f(x)$ 与 $y=f^{-1}(x)$ 图像关于直线 $y=x$ 对称。</p>
            <p><strong>3. 复合函数（Composite Function）</strong>：$y=f[g(x)]$ 能够复合的前提是内层值域与外层定义域有交集（$R(g)\cap D(f)\neq\varnothing$），且定义域为 $\{x\in D(g)\mid g(x)\in D(f)\}$。复合<strong>不满足交换律</strong>；分解复合函数须坚持“从外到里、逐层分解”。</p>
          `,
          pitfalls: [
            '绝不能混淆反函数 $f^{-1}(x)$ 与倒数函数 $[f(x)]^{-1}=\\frac{1}{f(x)}$（1.1 S56 专门举例对比）。',
            '判定奇偶性先查定义域是否对称！求复合函数先查 $R(g)\\cap D(f)$ 是否为空（如 $y=\\arcsin(2+x^2)$ 根本无法复合，因 $2+x^2\\ge 2$ 落不出 $[-1,1]$）。'
          ],
          examples: [
            {
              q: String.raw`【1.1 S52 & S59】① 证 $g(x)=\ln(x+\sqrt{x^2+1})$ 为奇函数；② 求分段函数 $f(x)=\begin{cases}x,&x&lt;1\\x^2,&1\le x\le 4\\2^x,&x>4\end{cases}$ 的反函数。`,
              a: String.raw`① 定义域 $\mathbb{R}$ 对称；分子有理化：$g(-x)=\ln(\sqrt{x^2+1}-x)=\ln\frac{1}{\sqrt{x^2+1}+x}=-\ln(x+\sqrt{x^2+1})=-g(x)$，故为奇函数。<br>② 各段严格递增且衔接处递增，故存在反函数。分段求值域并反解后互换 $x,y$：$f^{-1}(x)=\begin{cases}x,&x&lt;1\\\sqrt{x},&1\le x\le 16\\\log_2 x,&x>16\end{cases}$。`
            }
          ]
        },
        {
          id: 'kp-1-1-4',
          code: '1.1.4',
          title: '反三角函数主值区间 & 双曲与反双曲函数',
          level: '必背',
          text: String.raw`
            <p><strong>1. 反三角函数主值域与恒等式（1.1 S34–37 重点强调）</strong>：</p>
            <ul>
              <li>$y=\arcsin x$：定义域 $[-1,1]$，值域 $[-\frac{\pi}{2},\frac{\pi}{2}]$，<strong>奇函数、单增</strong>。</li>
              <li>$y=\arccos x$：定义域 $[-1,1]$，值域 $[0,\pi]$，<strong>非奇非偶、单减</strong>；恒等式 $\arcsin x+\arccos x=\frac{\pi}{2}$。</li>
              <li>$y=\arctan x$：定义域 $\mathbb{R}$，值域 $(-\frac{\pi}{2},\frac{\pi}{2})$，<strong>奇函数、单增</strong>（$x\to\pm\infty$ 极限分别为 $\pm\frac{\pi}{2}$）。</li>
              <li>$y=\operatorname{arccot} x$：定义域 $\mathbb{R}$，值域 $(0,\pi)$，<strong>非奇非偶、单减</strong>；恒等式 $\arctan x+\operatorname{arccot} x=\frac{\pi}{2}$。</li>
            </ul>
            <p><strong>2. 正割/余割与双曲/反双曲函数（1.1 S38 & S76–83）</strong>：</p>
            <ul>
              <li>$\sec x=\frac{1}{\cos x}$（偶），$\csc x=\frac{1}{\sin x}$（奇）。</li>
              <li>$\sinh x=\frac{e^x-e^{-x}}{2}$（奇增，$\mathbb{R}\to\mathbb{R}$）；$\cosh x=\frac{e^x+e^{-x}}{2}$（偶，$\mathbb{R}\to[1,+\infty)$）；$\tanh x=\frac{\sinh x}{\cosh x}$（奇增，$\mathbb{R}\to(-1,1)$）。</li>
              <li><strong>核心双曲恒等式</strong>：$\cosh^2 x-\sinh^2 x=1$；$\sinh 2x=2\sinh x\cosh x$；$\cosh 2x=\cosh^2 x+\sinh^2 x$。</li>
              <li><strong>反双曲表达式</strong>：$\sinh^{-1} x=\ln(x+\sqrt{x^2+1})$；$\cosh^{-1} x=\ln(x+\sqrt{x^2-1})\ (x\ge 1)$；$\tanh^{-1} x=\frac{1}{2}\ln\frac{1+x}{1-x}\ (|x|&lt;1)$。</li>
            </ul>
          `,
          pitfalls: [
            '高频概念陷阱：$\\arccos x$ 和 $\\operatorname{arccot} x$ 都<strong>不是奇函数也不是偶函数</strong>！',
            '原 PPT 勘误（1.1 S80）：原稿把 $\\sinh 2x=2\\sinh x\\cosh x$ 错印成了 `2 sin x cosh x`，复习时以正确公式为准。'
          ],
          examples: [
            {
              q: String.raw`【1.1 S69 & S81】① 由 $y=\sinh x$ 反解推导出 $\sinh^{-1} x=\ln(x+\sqrt{x^2+1})$；② 已知 $f(x)=\frac{x}{\sqrt{1+x^2}}$，求 $n$ 次迭代复合 $f_n(x)$。`,
              a: String.raw`① 由 $y=\frac{e^x-e^{-x}}{2}$ 两边乘 $2e^x$ 得 $(e^x)^2-2ye^x-1=0$，解二次方程取正根 $e^x=y+\sqrt{y^2+1}\implies x=\ln(y+\sqrt{y^2+1})$，互换 $x,y$ 即得。<br>② 算前两项 $f_2(x)=\frac{x}{\sqrt{1+2x^2}},\ f_3(x)=\frac{x}{\sqrt{1+3x^2}}$，用数学归纳法证得 $f_n(x)=\frac{x}{\sqrt{1+nx^2}}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-1-2',
      code: '1.2',
      title: '1.2 数列的极限 (Limits of Sequences)',
      points: [
        {
          id: 'kp-1-2-1',
          code: '1.2.1',
          title: '数列极限的 ε-N 定义与收敛数列四大性质',
          level: '重难点',
          labId: 'lab-en',
          text: String.raw`
            <p><strong>1. 数列与 $\varepsilon$-$N$ 严格定义</strong>：数列是定义在 $\mathbb{N}_+$ 上的函数 $\{a_n\}$。称 $\lim_{n\to\infty} a_n=A$（收敛于 $A$），当且仅当：</p>
            $$\forall\varepsilon>0,\ \exists N\in\mathbb{N}_+,\ \text{s.t. } \forall n>N,\ |a_n-A|&lt;\varepsilon$$
            <p><strong>直白理解</strong>：无论把 $A$ 周围的绿色误差带 $(A-\varepsilon, A+\varepsilon)$ 压得多窄，总能找到一个项数门槛 $N(\varepsilon)$，使第 $N$ 项之后的<strong>全部</strong>数列项都落进绿带内（绿带外至多只有有限项）。其中 $\varepsilon$ 一旦给定就视作临时常数，$N$ 不唯一（增大仍成立）。</p>
            <p><strong>2. 否定式（不收敛于 $A$）</strong>：$\exists\varepsilon>0,\ \forall N\in\mathbb{N}_+,\ \exists n_0>N,\ |a_{n_0}-A|\ge\varepsilon$。</p>
            <p><strong>3. 收敛数列四大性质（1.2 S33–38）</strong>：</p>
            <ul>
              <li><strong>唯一性</strong>：若收敛，极限唯一（反证法取 $\varepsilon_0=\frac{|A-B|}{2}$）。</li>
              <li><strong>有界性</strong>：收敛数列必有界（取 $\varepsilon=1$ 控尾部 + 前 $N$ 项取最大）；<strong>反之不成立</strong>（反例 $\{(-1)^n\}$）。</li>
              <li><strong>保号性</strong>：若 $A>0$，则 $\exists N$ 使 $n>N$ 时 $a_n\ge q>0$（与极限同号）。</li>
              <li><strong>保序性</strong>：若 $n>N$ 时 $a_n\le b_n$，则 $\lim a_n\le\lim b_n$（<strong>即使严格 $a_n&lt;b_n$，取极限后也只能保证 $\le$！</strong>）。</li>
            </ul>
          `,
          pitfalls: [
            '1.2 S24 & S32 两大概念坑：① 定义并不要求前 $N$ 项全部在邻域外，只保证 $n>N$ 全在邻域内；② 只有无穷多项落入邻域不算收敛，必须从某项起<strong>所有</strong>项都落入（反例：$1,\\frac{1}{2},1,\\frac{1}{3},\\dots$）。',
            '用 $\\varepsilon$-$N$ 证极限的关键技巧是“适当放大 $|a_n-A|$”（缩小分母、放大分子）使其易于反解 $n$，无需死解复杂高次不等式。'
          ],
          examples: [
            {
              q: String.raw`【1.2 S28 & S29】用 $\varepsilon$-$N$ 定义证明：(1) $\lim_{n\to\infty}\frac{n^2+n+1}{4n^2+n}=\frac{1}{4}$；(2) $\lim_{n\to\infty} q^n=0\ (0&lt;|q|&lt;1)$。`,
              a: String.raw`(1) $\left|\frac{n^2+n+1}{4n^2+n}-\frac{1}{4}\right|=\frac{3n+4}{4(4n^2+n)}&lt;\frac{4n+4}{16n^2}=\frac{n+1}{4n^2}\le\frac{2n}{4n^2}=\frac{1}{2n}$。要使 $\frac{1}{2n}&lt;\varepsilon$ 只需 $n>\frac{1}{2\varepsilon}$，取 $N=\left[\frac{1}{2\varepsilon}\right]$ 即证。<br>(2) 设 $0&lt;\varepsilon&lt;1$，由 $|q|^n&lt;\varepsilon$ 两边取对数 $n\ln|q|&lt;\ln\varepsilon$，因 $\ln|q|&lt;0$ 变号得 $n>\frac{\ln\varepsilon}{\ln|q|}$，取 $N=\left[\frac{\ln\varepsilon}{\ln|q|}\right]$（$q=0$ 平凡成立）。`
            }
          ]
        },
        {
          id: 'kp-1-2-2',
          code: '1.2.2',
          title: '单调有界准则、自然常数 e 与递推数列求极限',
          level: '必考',
          text: String.raw`
            <p><strong>1. 单调有界准则（充分非必要条件）</strong>：单调递增且有上界，或单调递减且有下界的数列必收敛（改变有限项或从某项起单调有界结论不变）。收敛数列未必单调（反例 $a_n=\frac{(-1)^n}{n}$）。</p>
            <p><strong>2. 自然常数 $e$ 的存在性证明（1.2 S45–48 经典构造证法）</strong>：</p>
            <ul>
              <li>设 $a_n=\left(1+\frac{1}{n}\right)^n$。<strong>单增</strong>用 AM-GM 均值不等式：$1\cdot(1+\frac{1}{n})^n\le\left[\frac{1+n(1+1/n)}{n+1}\right]^{n+1}=(1+\frac{1}{n+1})^{n+1}=a_{n+1}$；</li>
              <li><strong>有上界</strong>用二项式展开放缩：$a_n\le 1+1+\frac{1}{2!}+\cdots+\frac{1}{n!}&lt;1+1+\frac{1}{2}+\cdots+\frac{1}{2^{n-1}}&lt;3$。</li>
              <li><strong>广义公式</strong>：若 $f(n)\to 0$ 且非零，则 $\lim_{n\to\infty}(1+f(n))^{1/f(n)}=e$。</li>
            </ul>
            <p><strong>3. 递推数列标准三步闭环（期末大题高频）</strong>：① 先证有界；② 作差/作商配合数学归纳法证单调 $\implies$ 断言极限 $\beta$ 存在；③ 递推式两边取极限解方程，用保号性/有界性舍去不合理根。</p>
          `,
          pitfalls: [
            '最惨重扣分错法：拿到递推式不证单调有界，直接设极限 $\\beta$ 两边取极限解方程！没有“极限存在”前提，两边取极限毫无逻辑依据（如发散数列 $a_{n+1}=2a_n+1$ 也能瞎解出 $\\beta=-1$）！'
          ],
          examples: [
            {
              q: String.raw`【1.2 S44+S58 必考母题】设 $a_1=1,\ a_{n+1}=1+\frac{a_n}{1+a_n}$，证明 $\{a_n\}$ 收敛并求极限。`,
              a: String.raw`<strong>① 有界</strong>：易知 $a_n>0$，故 $a_{n+1}=1+\frac{a_n}{1+a_n}&lt;2$（有上界 $2$）。<br><strong>② 单调</strong>：$a_2=\frac{3}{2}>a_1=1$；作差 $a_{n+1}-a_n=\frac{a_n-a_{n-1}}{(1+a_n)(1+a_{n-1})}$，归纳得 $a_{n+1}>a_n$（单增），故极限 $\beta$ 存在。<br><strong>③ 解方程</strong>：$\beta=1+\frac{\beta}{1+\beta}\implies \beta^2-\beta-1=0\implies \beta=\frac{1\pm\sqrt{5}}{2}$。由 $a_n\ge 1>0$ 舍负根，得 $\lim a_n=\frac{1+\sqrt{5}}{2}$。`
            }
          ]
        },
        {
          id: 'kp-1-2-3',
          code: '1.2.3',
          title: 'Cauchy 收敛原理与子列汇聚原理（证发散核心）',
          level: '重难点',
          text: String.raw`
            <p><strong>1. Cauchy 收敛原理（充要条件，1.2 S50）</strong>：数列 $\{a_n\}$ 收敛 $\iff \forall\varepsilon>0,\ \exists N(\varepsilon)\in\mathbb{N}_+,\ \forall n,m>N$（等价地 $\forall n>N,\ \forall p\in\mathbb{N}_+$），均有 $|a_{n+p}-a_n|&lt;\varepsilon$。</p>
            <p><strong>适用场景</strong>：不求极限值直接证收敛（如裂项放缩 $\sum\frac{1}{k^2}$），或<strong>取 $m=2n$ 否定 Cauchy 条件证发散</strong>（如调和级数部分和）。</p>
            <p><strong>2. 子列汇聚原理（Aggregation Principle，充要条件，1.2 S54–56）</strong>：子列 $\{a_{n_k}\}$ 要求下标严格递增（必有 $n_k\ge k$）。</p>
            $$\lim_{n\to\infty} a_n=A \iff \text{任意子列 } \{a_{n_k}\} \text{ 均满足 } \lim_{k\to\infty} a_{n_k}=A$$
            <p><strong>逆否应用（证发散最强工具）</strong>：只要找出两个收敛到<strong>不同极限</strong>的子列，或找出一个发散子列，就能立刻严格判定原数列发散！</p>
          `,
          pitfalls: [
            '1.2 S53 红框警示：用 Cauchy 准则证收敛时，$N(\\varepsilon)$ <strong>绝对不能依赖 $p$</strong>！例如对调和数列放大成 $|a_{n+p}-a_n|\\le \\frac{p}{n+1}&lt;\\varepsilon$ 是完全错误的，因为 $p$ 可任意大！'
          ],
          examples: [
            {
              q: String.raw`【1.2 S51-53 & S56】① 证 $a_n=1+\frac{1}{2}+\cdots+\frac{1}{n}$ 发散；② 证 $b_n=1+\frac{1}{2^2}+\cdots+\frac{1}{n^2}$ 收敛；③ 判 $\{\sin\frac{n\pi}{4}\}$ 敛散性。`,
              a: String.raw`① 取 $m=2n$，$|a_{2n}-a_n|=\frac{1}{n+1}+\cdots+\frac{1}{2n}\ge n\cdot\frac{1}{2n}=\frac{1}{2}$，违反 Cauchy 条件，故发散。<br>② $|b_{n+p}-b_n|=\sum_{k=1}^p\frac{1}{(n+k)^2}&lt;\sum_{k=1}^p\left(\frac{1}{n+k-1}-\frac{1}{n+k}\right)=\frac{1}{n}-\frac{1}{n+p}&lt;\frac{1}{n}$，取 $N=\left[\frac{1}{\varepsilon}\right]$（与 $p$ 无关！），由 Cauchy 原理收敛。<br>③ 取子列 $n=4k$ 得 $0\to 0$，取 $n=8k+2$ 得 $1\to 1$，两子列极限不等，故发散。`
            }
          ]
        },
        {
          id: 'kp-1-2-4',
          code: '1.2.4',
          title: '数列计算铁律：四则运算、裂项求和与夹逼准则',
          level: '必考',
          text: String.raw`
            <p><strong>1. 四则运算法则（1.2 S57）</strong>：仅对<strong>有限个</strong>收敛数列成立（除法要求分母极限非零）。</p>
            <p><strong>2. 无限项和/积三大处理武器（课件 4 次红字强调！）</strong>：</p>
            <ul>
              <li><strong>公式求和 / 裂项相消</strong>：$\sum_{k=1}^n k^2=\frac{n(n+1)(2n+1)}{6}$（期中串讲 P48-8(3) 点名！）；$\frac{1}{k(k+1)}=\frac{1}{k}-\frac{1}{k+1}$；因式分解求积 $\prod_{k=2}^n(1-\frac{1}{k^2})=\frac{n+1}{2n}$。</li>
              <li><strong>夹逼准则（Sandwich Theorem）</strong>：$a_n\le c_n\le b_n$ 且 $\lim a_n=\lim b_n=A \implies \lim c_n=A$。</li>
              <li><strong>定积分定义转化（见 5.2.3 考点）</strong>：$\frac{1}{n}\sum f(\frac{k}{n})\to\int_0^1 f(x)dx$。</li>
            </ul>
            <p><strong>3. 必须条件反射记住的常用数列极限</strong>：</p>
            <ul>
              <li>有理分式抓大头（同除最高次幂）；指数比值提取最大底数（如 $\frac{2^n+3^n}{2^{n+1}+3^{n+1}}=\frac{1}{3}$）；</li>
              <li>$\lim\sqrt[n]{a}=1\ (a>0)$，$\lim\sqrt[n]{n}=1$，$\lim\sqrt[n]{a_1^n+\cdots+a_m^n}=\max\{a_1,\dots,a_m\}\ (a_i\ge 0)$。</li>
            </ul>
          `,
          pitfalls: [
            '头号致命错误：把 $\\lim\\frac{1^2+2^2+\\cdots+n^2}{n^3}$ 拆成 $\\lim\\frac{1^2}{n^3}+\\cdots+\\lim\\frac{n^2}{n^3}=0$！项数 $n\\to\\infty$ 时严禁套用有限项加法法则！'
          ],
          examples: [
            {
              q: String.raw`【1.2 S66 & S67】① 求 $\lim_{n\to\infty}\left(\frac{1}{\sqrt{n^2+1}}+\cdots+\frac{1}{\sqrt{n^2+n}}\right)$；② 证明 $\lim_{n\to\infty}\sqrt[n]{n}=1$（1.2 S67 黄框思考题）。`,
              a: String.raw`① 夹逼：$\frac{n}{\sqrt{n^2+n}}\le S_n\le\frac{n}{\sqrt{n^2+1}}$，两端均趋于 $1$，故极限为 $1$。<br>② 令 $\sqrt[n]{n}=1+b_n\ (b_n>0, n\ge 2)$，二项式展开取第 2 项：$n=(1+b_n)^n>\frac{n(n-1)}{2}b_n^2\implies 0&lt;b_n&lt;\sqrt{\frac{2}{n-1}}\to 0$，由夹逼准则 $\lim\sqrt[n]{n}=1$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-1-3',
      code: '1.3',
      title: '1.3 函数的极限 (Limits of Functions)',
      points: [
        {
          id: 'kp-1-3-1',
          code: '1.3.1',
          title: '函数极限 ε-δ / ε-X 定义、单侧极限与 Heine 归结原则',
          level: '必考',
          labId: 'lab-ed',
          text: String.raw`
            <p><strong>1. 去心邻域与 $\varepsilon$-$\delta$ 定义</strong>：$\mathring{U}(x_0,\delta)=\{x\mid 0&lt;|x-x_0|&lt;\delta\}$。称 $\lim_{x\to x_0}f(x)=A$，当且仅当 $\forall\varepsilon>0,\ \exists\delta>0$，当 $0&lt;|x-x_0|&lt;\delta$ 时 $|f(x)-A|&lt;\varepsilon$。<strong>核心本质：极限只看 $x_0$ 附近的趋近趋势，与 $f(x_0)$ 是否存在或取何值完全无关！</strong></p>
            <p><strong>2. 单侧极限与 $\pm\infty$ 极限充要条件</strong>：</p>
            $$\lim_{x\to x_0}f(x)=A \iff \lim_{x\to x_0^-}f(x)=\lim_{x\to x_0^+}f(x)=A;\qquad \lim_{x\to\infty}f(x)=A \iff \lim_{x\to-\infty}f(x)=\lim_{x\to+\infty}f(x)=A$$
            <p><strong>3. Heine 定理（归结原则，1.3 S27–29）</strong>：$\lim_{x\to x_0}f(x)=A \iff$ 对任意 $\{x_n\}\subset\mathring{U}(x_0)$ 且 $x_n\to x_0$，都有 $\lim_{n\to\infty}f(x_n)=A$。<strong>这是证明函数极限不存在的标准武器！</strong></p>
          `,
          pitfalls: [
            '1.3 S26 黄框必背：遇到 $e^x, \\arctan x, \\operatorname{arccot} x$ 求 $x\\to\\infty$，或遇到 $e^{1/(x-a)}, \\arctan\\frac{1}{x-a}$ 求 $x\\to a$，以及分段函数在分段点，<strong>必须分左右极限（或 $\\pm\\infty$）讨论</strong>！',
            '期中串讲 P67-4 严厉提醒：证明 $\\cos\\frac{1}{x}$、$x(1+\\sin x)$ 极限不存在时，<strong>必须显式构造两个极限不同的子列</strong>，不能只用文字泛泛写一句“振荡所以不存在”！'
          ],
          examples: [
            {
              q: String.raw`【1.3 S20-21 & 期中 P67-4】① 用 $\varepsilon$-$\delta$ 证明 $\lim_{x\to 2} x^2=4$；② 证 $\lim_{x\to+\infty}x(1+\sin x)$ 不存在。`,
              a: String.raw`① 先预限邻域 $|x-2|&lt;1\implies 1&lt;x&lt;3\implies |x+2|&lt;5$，于是 $|x^2-4|=|x+2||x-2|&lt;5|x-2|&lt;\varepsilon$，取 $\delta=\min\{1,\frac{\varepsilon}{5}\}$ 即证。<br>② 取 $x_n=2n\pi-\frac{\pi}{2}\to+\infty$，有 $f(x_n)=0\to 0$；取 $y_n=2n\pi\to+\infty$，有 $f(y_n)=2n\pi\to+\infty$。两子列趋势不同，由 Heine 定理极限不存在。`
            }
          ]
        },
        {
          id: 'kp-1-3-2',
          code: '1.3.2',
          title: '函数极限性质、复合函数极限条件与两个重要极限',
          level: '必考',
          text: String.raw`
            <p><strong>1. 函数极限 6 条性质</strong>：唯一性、局部有界性、局部保号性、局部保序性、夹逼准则、单调有界准则（均只在去心邻域局部成立）。</p>
            <p><strong>2. 复合函数极限法则（1.3 S42 专门设问！）</strong>：若 $\lim_{x\to x_0}g(x)=u_0$，$\lim_{u\to u_0}f(u)=A$，<strong>且在 $\mathring{U}(x_0,\delta_0)$ 内满足 $g(x)\neq u_0$</strong>，则 $\lim_{x\to x_0}f[g(x)]=A$。（为什么要 $g(x)\neq u_0$？因为 $\lim_{u\to u_0}f(u)=A$ 不约束 $f(u_0)$ 的值，若 $g(x)$ 在邻域内不断取到 $u_0$ 且 $f(u_0)\neq A$ 会失效；<strong>仅当外层 $f$ 在 $u_0$ 连续时可去掉此条件</strong>！）</p>
            <p><strong>3. 两个重要极限（1.3 S48–58 黄红框）</strong>：</p>
            $$\lim_{x\to 0}\frac{\sin x}{x}=1\ \text{（“1”极限，由单位圆面积夹逼 }\cos x&lt;\frac{\sin x}{x}&lt;1\text{ 证得）},\qquad \lim_{x\to\infty}\left(1+\frac{1}{x}\right)^x=e\ \text{（“e”极限）}$$
            <p><strong>4. 初等未定式化简四手法</strong>：$\frac{0}{0}$ 用因式分解、分子/分母有理化、二项式展开、三角恒等变形；$\infty-\infty$ 用通分（化简口诀：“让不合理的地方变得合理”）。</p>
          `,
          pitfalls: [
            '1.3 S47 高频反求参数题：给 $\\lim_{x\\to\\infty}(\\frac{x^2}{x+1}-ax-b)=0$ 求 $a,b$，必须通分后令高于分母次数的分子系数为 $0$，算得 $a=1, b=-1$。',
            '原 PPT 勘误（1.3 S15）：$\\frac{1}{x^2}\\ (x\\to 0)$ 页面误贴了 `Stable and convergent`，实际趋于 $+\\infty$ 发散。'
          ],
          examples: [
            {
              q: String.raw`【1.3 S51(2) & S58 & 期中 7(9)】求 ① $\lim_{x\to\pi}\frac{\sin mx}{\sin nx}\ (m,n\in\mathbb{N}_+)$；② $\lim_{x\to\infty}\left(\frac{2+x^2}{1+x^2}\right)^{x^2}$；③ $\lim_{x\to 1} x^{\frac{1}{1-x}}$。`,
              a: String.raw`① 令 $t=x-\pi\to 0$，利用 $\sin(mt+m\pi)=(-1)^m\sin(mt)$，原式 $=(-1)^{m-n}\lim_{t\to 0}\frac{\sin mt}{\sin nt}=(-1)^{m-n}\frac{m}{n}$。<br>② 凑“e”极限：$\lim_{x\to\infty}\left[\left(1+\frac{1}{1+x^2}\right)^{1+x^2}\right]^{\frac{x^2}{1+x^2}}=e^1=e$。<br>③ 令 $t=x-1\to 0$，原式 $=\lim_{t\to 0}(1+t)^{-\frac{1}{t}}=e^{-1}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-1-4',
      code: '1.4',
      title: '1.4 无穷小量与无穷大量 (Infinitesimals & Infinities)',
      points: [
        {
          id: 'kp-1-4-1',
          code: '1.4.1',
          title: '无穷小阶的比较（大 O 记号约定）、等价无穷小全表与替换禁区',
          level: '必考',
          text: String.raw`
            <p><strong>1. 无穷小定义与极限关系</strong>：极限为 $0$ 的变量（注意不是极小非零常数！且依赖自变量趋近过程）。充要关系：$\lim_{x\to x_0}f(x)=A \iff f(x)=A+\alpha(x)\ (\alpha\to 0)$。</p>
            <p><strong>2. 无穷小运算</strong>：<strong>有限个</strong>无穷小的代数和与积仍是无穷小；<strong>无穷小 $\times$ 局部有界函数 $=$ 无穷小</strong>（如 $\lim_{x\to\infty}\frac{\sin x}{x}=0$）。</p>
            <p><strong>3. 阶的比较（注意大 $O$ 记号约定！）</strong>：设 $\alpha,\beta$ 为同一过程无穷小且 $\beta\neq 0$：</p>
            <ul>
              <li>高阶：$\lim\frac{\alpha}{\beta}=0 \iff \alpha=o(\beta)$；</li>
              <li><strong>同阶（大 $O$ 专指同阶！）</strong>：$\lim\frac{\alpha}{\beta}=C\neq 0 \iff \alpha=O(\beta)$；</li>
              <li>等价：$\lim\frac{\alpha}{\beta}=1 \iff \alpha\sim\beta \iff \alpha-\beta=o(\beta)$；$k$ 阶：$\lim\frac{\alpha}{\beta^k}=C\neq 0$。</li>
            </ul>
            <p><strong>4. $x\to 0$ 必背等价无穷小全表（综合 1.4 & 1.5 全部黄底红框）</strong>：</p>
            $$\sin x\sim\tan x\sim\arcsin x\sim\arctan x\sim\ln(1+x)\sim e^x-1\sim x$$
            $$1-\cos x\sim\frac{1}{2}x^2,\quad (1+x)^\alpha-1\sim\alpha x\ (\alpha\in\mathbb{R}),\quad \tan x-\sin x\sim\frac{1}{2}x^3,\quad \sqrt{1+x}-\sqrt{1-x}\sim x$$
            <p><strong>5. 等价替换定理</strong>：若 $\alpha\sim\bar{\alpha},\ \beta\sim\bar{\beta}$ 且 $\lim\frac{\bar{\alpha}}{\bar{\beta}}$ 存在，则 $\lim\frac{\alpha}{\beta}=\lim\frac{\bar{\alpha}}{\bar{\beta}}$。<strong>仅限乘除因子整体替换！</strong></p>
          `,
          pitfalls: [
            '1.4 S19 & 期中 P79-7 红叉雷区：<strong>严禁在加减法里盲目替换等价无穷小</strong>（例如 $\\frac{\\tan x-\\sin x}{x^3}$ 错换为 $\\frac{x-x}{x^3}=0$）！必须先提公因式化乘除、用和差化积（1.4 末页专门附了 4 个和差化积公式！）或改用泰勒展开！',
            '非 $x\\to 0$ 时同样有等价替换（1.4 S13 红框）：$x\\to 1$ 时 $x^3-1\\sim 3(x-1)$。'
          ],
          examples: [
            {
              q: String.raw`【期中串讲 P79-7(6)(7) 真题级】求 ① $\lim_{x\to 0}\frac{\sin x-\tan x}{(\sqrt[3]{1+x^2}-1)(\sqrt{1+\sin x}-1)}$；② $\lim_{x\to 0^+}(\cos\sqrt{x})^{\cot x}$。`,
              a: String.raw`① 分子提公因式化为乘积：$\sin x-\tan x=\tan x(\cos x-1)\sim x\cdot(-\frac{1}{2}x^2)=-\frac{1}{2}x^3$；分母直接因子替换：$(\frac{1}{3}x^2)(\frac{1}{2}x)=\frac{1}{6}x^3$。极限 $=\frac{-1/2}{1/6}=-3$。<br>② 化幂指：$e^{\lim_{x\to 0^+}\cot x\ln(\cos\sqrt{x})}$。因 $\cot x\sim\frac{1}{x}$，$\ln\cos\sqrt{x}=\ln[1+(\cos\sqrt{x}-1)]\sim\cos\sqrt{x}-1\sim-\frac{x}{2}$，故极限 $=e^{-1/2}$。`
            }
          ]
        },
        {
          id: 'kp-1-4-2',
          code: '1.4.2',
          title: '无穷大量性质与“无穷大 vs 无界变量”辨析',
          level: '高频',
          text: String.raw`
            <p><strong>1. 无穷大量定义</strong>：$\forall M>0,\ \exists\delta>0$，当 $0&lt;|x-x_0|&lt;\delta$ 时 $|f(x)|>M$，记 $\lim_{x\to x_0}f(x)=\infty$（去掉绝对值分别得 $+\infty, -\infty$）。</p>
            <p><strong>2. 无穷大四大性质（1.4 S24）</strong>：</p>
            <ul>
              <li>非零无穷小的倒数是无穷大；无穷大的倒数是无穷小；</li>
              <li><strong>有限个</strong>无穷大之积仍是无穷大；</li>
              <li><strong>无穷大 $+$ 有界函数 $=$ 无穷大</strong>。</li>
            </ul>
            <p><strong>3. 有理分式 $x\to\infty$ 极限规律（1.4 S22）</strong>：分子分母同除最高次幂，同次看首项系数比，分子低次为 $0$，分子高次为 $\infty$。</p>
          `,
          pitfalls: [
            '三大易错命题全是<strong>错的</strong>：① 无界变量不一定是无穷大（必背反例：$f(x)=x\\sin x,\\ x\\to+\\infty$ 无界但在 $x=k\\pi$ 恒为 $0$，不是无穷大！）；② 无穷大 $+$ 无穷大未必是无穷大（如 $x+(-x)=0$）；③ 无穷大 $\\times$ 有界未必是无穷大（如 $x\\cdot 0=0$ 或 $x\\sin x$）。'
          ],
          examples: [
            {
              q: String.raw`【1.4 S23 经典辨析】说明为何 $f(x)=x\sin x$ 当 $x\to+\infty$ 时无界，却不是无穷大量。`,
              a: String.raw`取 $x_n=2n\pi+\frac{\pi}{2}\to+\infty$，有 $f(x_n)=2n\pi+\frac{\pi}{2}\to+\infty$，故无界；但取 $y_n=n\pi\to+\infty$，有 $f(y_n)=0$，不满足“对充分大的所有 $x$ 均有 $|f(x)|>M$”，故不是无穷大量。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-1-5',
      code: '1.5',
      title: '1.5 函数的连续性 (Continuous Functions)',
      points: [
        {
          id: 'kp-1-5-1',
          code: '1.5.1',
          title: '连续的三种等价定义与四大间断点精准分类',
          level: '必考',
          labId: 'lab-discont',
          text: String.raw`
            <p><strong>1. 在一点 $x_0$ 连续的三种等价形式</strong>：</p>
            <ul>
              <li><strong>极限式</strong>：$f$ 在 $x_0$ 有定义、$\lim_{x\to x_0}f(x)$ 存在、且 $\lim_{x\to x_0}f(x)=f(x_0)$（等价于左连续且右连续）；</li>
              <li><strong>$\varepsilon$-$\delta$ 式</strong>：$\forall\varepsilon>0,\ \exists\delta>0$，对 $|x-x_0|&lt;\delta$（<strong>含 $x_0$ 本身，非去心！</strong>）有 $|f(x)-f(x_0)|&lt;\varepsilon$；</li>
              <li><strong>增量式</strong>：$\lim_{\Delta x\to 0}\Delta y=\lim_{\Delta x\to 0}[f(x_0+\Delta x)-f(x_0)]=0$。</li>
            </ul>
            <p><strong>2. 闭区间连续 $f\in C[a,b]$</strong>：在 $(a,b)$ 内每点连续 + 在 $a$ 处右连续 + 在 $b$ 处左连续。</p>
            <p><strong>3. 间断点分类标准（1.5 S11–16，只看左右极限！）</strong>：</p>
            <ul>
              <li><strong>第一类间断点（左右极限都存在）</strong>：① <strong>可去间断点</strong>（左极限 $=$ 右极限，如 $\frac{\sin x}{x}@0$，补改单点值即可连续）；② <strong>跳跃间断点</strong>（左极限 $\neq$ 右极限，如 $\operatorname{sgn} x@0$）。</li>
              <li><strong>第二类间断点（至少一侧极限不存在）</strong>：① <strong>无穷间断点</strong>（至少一侧极限为 $\infty$，如 $\tan x@\frac{\pi}{2}$、$e^{\frac{1}{x-1}}@1$）；② <strong>振荡间断点</strong>（剧烈振荡无极限，如 $\sin\frac{1}{x}@0$）。</li>
            </ul>
          `,
          pitfalls: [
            '排查间断点绝不能只盯分段点！还要扫一遍每段表达式里面的<strong>无定义点</strong>（如 1.5 S20 中 $x>0$ 段 $e^{\\frac{1}{x-1}}$ 的 $x=1$，虽左极限为有限数 $0$，但右极限为 $+\\infty$，仍属第二类无穷间断点！）。',
            '由连续性反求分段函数参数 $a,b$ 时，必列三者相等：左极限 $=$ 右极限 $= f(x_0)$。'
          ],
          examples: [
            {
              q: String.raw`【期中 P97 第 10 题 & 1.5 S10】① 设 $f(x)=\lim_{n\to\infty}\frac{\ln(e^n+x^n)}{n}\ (x>0)$，求 $f(x)$ 并讨论连续性；② 求 $a,b$ 使 $g(x)=\begin{cases}ax^2+bx,&x&lt;1\\3,&x=1\\2a-bx,&x>1\end{cases}$ 在 $x=1$ 连续。`,
              a: String.raw`① 当 $0&lt;x\le e$ 时提 $e^n$ 得 $f(x)=1$；当 $x>e$ 时提 $x^n$ 得 $f(x)=\ln x$。在分段点 $x=e$ 处左极限 $1=$ 右极限 $\ln e=1=f(e)$，故在 $(0,+\infty)$ 处处连续。<br>② 左极限 $a+b=3$，右极限 $2a-b=3$，联立解得 $a=2,\ b=1$。`
            }
          ]
        },
        {
          id: 'kp-1-5-2',
          code: '1.5.2',
          title: '初等函数连续性、幂指函数双法与闭区间连续函数四大定理',
          level: '必考',
          text: String.raw`
            <p><strong>1. 连续函数的运算与初等函数连续性</strong>：连续函数经四则运算（分母非零）、复合、严格单调反函数仍连续；<strong>所有初等函数在其自然定义域内连续</strong>；当外层 $f$ 在 $u_0$ 连续时极限号可穿进函数内：$\lim f(g(x))=f(\lim g(x))$。</p>
            <p><strong>2. 幂指函数 $1^\infty$ 型双解法（1.5 S27–28）</strong>：法一用 $u^v=e^{v\ln u}$ 配合等价无穷小；法二凑第二重要极限 $[1+(u-1)]^{\frac{1}{u-1}\cdot v(u-1)}$。</p>
            <p><strong>3. 闭区间连续函数四大定理（前提：$f\in C[a,b]$，缺“闭区间”或“连续”皆失效！）</strong>：</p>
            <ul>
              <li><strong>有界性定理</strong>：在 $[a,b]$ 上必有界；</li>
              <li><strong>最值定理</strong>：在 $[a,b]$ 上必取到最大值 $M$ 与最小值 $m$；</li>
              <li><strong>介值定理（IVT）</strong>：对介于 $f(a),f(b)$ 间的任意 $\mu$，$\exists\xi\in(a,b)$ 使 $f(\xi)=\mu$；</li>
              <li><strong>零点定理（考证根必用！）</strong>：若 $f(a)f(b)&lt;0$，则至少存在一点 $\xi\in(a,b)$ 使 $f(\xi)=0$。</li>
            </ul>
            <p><em>（注：已核实本课程 1.5 课件未讲授一致连续性。）</em></p>
          `,
          pitfalls: [
            '期中串讲 P97 第(3)题超级陷阱：证明 $\\frac{5}{x-1}+\\frac{7}{x-2}+\\frac{9}{x-3}=0$ 在 $(1,3)$ 有两根时，<strong>绝不能把间断点 $x=2$ 包进区间直接用零点定理</strong>，必须拆成 $(1,2)$ 与 $(2,3)$ 两段，看靠近端点趋于 $\\pm\\infty$ 再在闭子区间上用零点定理！',
            '证明无穷区间 $[a,+\\infty)$ 有界，必须用“极限定义控尾部 + 闭区间连续控头部”拼接法（1.5 S31–32 必背范式）。'
          ],
          examples: [
            {
              q: String.raw`【1.5 S31-32 & S36】① 设 $f\in C[a,+\infty)$ 且 $\lim_{x\to+\infty}f(x)=A$，证 $f$ 在 $[a,+\infty)$ 有界；② 证 $x^3-9x-1=0$ 的三个实根全在 $(-4,4)$ 内。`,
              a: String.raw`① 取 $\varepsilon=1$，$\exists X>a$ 使 $x>X$ 时 $|f(x)|&lt;|A|+1$；在闭区间 $[a,X]$ 连续故 $|f(x)|\le K$；取 $M=\max\{K,|A|+1\}$ 即证全区间有界。<br>② 令 $f(x)=x^3-9x-1$，算得 $f(-4)=-29&lt;0,\ f(-1)=7>0,\ f(1)=-9&lt;0,\ f(4)=27>0$。由零点定理在 $(-4,-1),(-1,1),(1,4)$ 内各至少有一根，又三次方程至多 3 根，故三根全在 $(-4,4)$ 内。`
            }
          ]
        }
      ]
    }
  ]
};
