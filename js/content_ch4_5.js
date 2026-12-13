// 第 4 章（不定积分，6 个精细考点） & 第 5 章（定积分与微积分基本定理 5.1–5.2，5 个精细考点）
window.CHAPTER_CH4 = {
  id: 'ch4',
  code: 'CH4',
  title: '第 4 章 不定积分',
  enTitle: 'Indefinite Integrals',
  intro: '期末卷面计算占比最高的板块！核心靠“基本表条件反射 + 四大积分方法（第一类凑微分、第二类反代换、分部积分、有理分式分解）”，算完养成随手求导验算的习惯。',
  sections: [
    {
      id: 'sec-4-1',
      code: '4.1',
      title: '4.1 不定积分的概念与性质 (Concepts & Basic Integrals)',
      points: [
        {
          id: 'kp-4-1-1',
          code: '4.1.1',
          title: '原函数、不定积分性质、15 个基本积分表与初等拆项',
          level: '必考',
          text: String.raw`
            <p><strong>1. 定义与互逆性质</strong>：若 $F'(x)=f(x)$，称 $F$ 为一个原函数；全体原函数之集称为不定积分 $\int f(x)dx=F(x)+C$（<strong>结果必须带 $+C$！</strong>）。</p>
            <ul>
              <li>先积后微（消 $C$）：$\left[\int f(x)dx\right]'=f(x)$，$d\int f(x)dx=f(x)dx$；</li>
              <li>先微后积（带 $C$）：$\int f'(x)dx=f(x)+C$，$\int df(x)=f(x)+C$；</li>
              <li>线性性质：$\int [k_1 f(x)\pm k_2 g(x)]dx=k_1\int f(x)dx\pm k_2\int g(x)dx$。</li>
            </ul>
            <p><strong>2. 15 个基本不定积分公式（4.1 S5 全表，必须零卡顿默写）</strong>：</p>
            <ul>
              <li>$\int k\,dx=kx+C$；$\int x^\alpha dx=\frac{x^{\alpha+1}}{\alpha+1}+C\ (\alpha\neq -1)$；$\int\frac{dx}{x}=\ln|x|+C$；$\int a^x dx=\frac{a^x}{\ln a}+C$；$\int e^x dx=e^x+C$；</li>
              <li>$\int\cos x\,dx=\sin x+C$；$\int\sin x\,dx=-\cos x+C$；$\int\sec^2 x\,dx=\tan x+C$；$\int\csc^2 x\,dx=-\cot x+C$；$\int\sec x\tan x\,dx=\sec x+C$；$\int\csc x\cot x\,dx=-\csc x+C$；</li>
              <li>$\int\frac{dx}{\sqrt{1-x^2}}=\arcsin x+C$；$\int\frac{dx}{1+x^2}=\arctan x+C$；$\int\sinh x\,dx=\cosh x+C$；$\int\cosh x\,dx=\sinh x+C$。</li>
            </ul>
            <p><strong>3. 直接拆项三板斧</strong>：① 三角恒等代换（$1=\sin^2 x+\cos^2 x$、$\cos 2x=\cos^2 x-\sin^2 x$、降幂 $\sin^2\frac{x}{2}=\frac{1-\cos x}{2}$）；② 分子加减常数消分母（如 $\frac{x^4}{1+x^2}=\frac{x^4-1+1}{1+x^2}$）；③ 展开多项式逐项积。</p>
          `,
          pitfalls: [
            '4.2 S35 必考概念判断：$\\int f(x)dx - \\int f(x)dx = C$（任意常数），<strong>绝不是 $0$</strong>！',
            '原 PPT 勘误（4.1 S5）：$\\alpha\\neq -1$ 误印成了 $\\alpha\\neq 1$；$\\int\\csc x\\cot x\\,dx=-\\csc x+C$ 误印成了 $-\\sec x+C$！'
          ],
          examples: [
            {
              q: String.raw`【4.1 S7–S10 拆项经典】求 ① $\int\frac{dx}{\sin^2 x\cos^2 x}$；② $\int\frac{\cos 2x}{\sin^2 x\cos^2 x}dx$；③ $\int\frac{x^4}{1+x^2}dx$。`,
              a: String.raw`① 用 $1=\sin^2 x+\cos^2 x$ 拆开得 $\int(\sec^2 x+\csc^2 x)dx=\tan x-\cot x+C$。<br>② 用 $\cos 2x=\cos^2 x-\sin^2 x$ 拆开得 $\int(\csc^2 x-\sec^2 x)dx=-\cot x-\tan x+C$。<br>③ 分子加减 $1$：$\int\left(x^2-1+\frac{1}{1+x^2}\right)dx=\frac{x^3}{3}-x+\arctan x+C$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-4-2',
      code: '4.2',
      title: '4.2 换元积分法 (Integration by Substitution)',
      points: [
        {
          id: 'kp-4-2-1',
          code: '4.2.1',
          title: '第一类换元法（凑微分 11 大模板）与 7 个高频扩充公式',
          level: '必考',
          text: String.raw`
            <p><strong>1. 定理原理</strong>：链式求导逆过程 $\int f[\varphi(x)]\varphi'(x)dx=\left.\int f(u)du\right|_{u=\varphi(x)}$。</p>
            <p><strong>2. 必须背牢的 7 个扩充积分公式（4.2 S6–10，$a>0$）</strong>：</p>
            <ul>
              <li>$\int\frac{dx}{a^2+x^2}=\frac{1}{a}\arctan\frac{x}{a}+C$；$\int\frac{dx}{\sqrt{a^2-x^2}}=\arcsin\frac{x}{a}+C$；</li>
              <li>$\int\frac{dx}{a^2-x^2}=\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+C$（等价 $\int\frac{dx}{x^2-a^2}=\frac{1}{2a}\ln\left|\frac{x-a}{x+a}\right|+C$）；</li>
              <li>$\int\tan x\,dx=-\ln|\cos x|+C$；$\int\cot x\,dx=\ln|\sin x|+C$；</li>
              <li>$\int\sec x\,dx=\ln|\sec x+\tan x|+C$；$\int\csc x\,dx=\ln|\csc x-\cot x|+C=\ln\left|\tan\frac{x}{2}\right|+C$。</li>
            </ul>
            <p><strong>3. 课件 4.2 S34 总结的 11 大高频凑微分模板</strong>：$\frac{dx}{\sqrt{x}}=2d\sqrt{x}$；$\frac{dx}{x}=d\ln x$；$e^x(1+x)dx=d(xe^x)$；$\frac{dx}{(1+x)^2}=-d\left(\frac{1}{1+x}\right)$；$\cos x\,dx=d\sin x$；$\frac{dx}{1+x^2}=d\arctan x$；$\frac{dx}{\sqrt{1-x^2}}=d\arcsin x$；$\frac{dx}{1+\cos x}=d\tan\frac{x}{2}$；$\frac{dx}{\sin x\cos x}=\frac{d\tan x}{\tan x}$；$\sin 2x\,dx=d(\sin^2 x)$；$(ax+b)^m dx=\frac{1}{a}(ax+b)^m d(ax+b)$。</p>
            <p><strong>4. 三角高次幂规律</strong>：遇 $\sin^m x\cos^n x$ 含奇次幂时，留一个凑 $d\sin x$ 或 $d\cos x$；遇 $\sec^4 x=(1+\tan^2 x)\sec^2 x$ 凑 $d\tan x$；遇 $\cos 3x\cos x$ 用积化和差。</p>
          `,
          pitfalls: [
            '凑微分时千万别漏系数（例如 $d(ax+b)=a\,dx$ 要补 $\\frac{1}{a}$，$d(\\cos x)=-\\sin x\\,dx$ 要补负号！）。',
            '4.2 S16 抽象复合原函数题（已知 $f\'(\\sin^2 x)=\\cos^2 x$ 求 $f(x)$）：令 $u=\\sin^2 x$ 写成 $f\'(u)=1-u$ 直接积分得 $f(x)=x-\\frac{1}{2}x^2+C$，别绕弯！'
          ],
          examples: [
            {
              q: String.raw`【4.2 S11 & S14】求 ① $\int\sin^2 x\cos^5 x\,dx$；② $\int\frac{e^{\arctan\sqrt{x}}}{\sqrt{x}(1+x)}dx$。`,
              a: String.raw`① 拆出一个 $\cos x\,dx=d\sin x$：$\int\sin^2 x(1-\sin^2 x)^2 d\sin x=\frac{1}{3}\sin^3 x-\frac{2}{5}\sin^5 x+\frac{1}{7}\sin^7 x+C$。<br>② 连续两次凑微分：$\frac{dx}{\sqrt{x}}=2d\sqrt{x}$，$\frac{d\sqrt{x}}{1+(\sqrt{x})^2}=d(\arctan\sqrt{x})$，原式 $=2\int e^{\arctan\sqrt{x}}d(\arctan\sqrt{x})=2e^{\arctan\sqrt{x}}+C$。`
            }
          ]
        },
        {
          id: 'kp-4-2-2',
          code: '4.2.2',
          title: '第二类换元法：根式代换、三大三角/双曲代换与倒代换',
          level: '必考',
          text: String.raw`
            <p><strong>1. 定理条件</strong>：令 $x=\varphi(t)$ 单调可导且 $\varphi'(t)\neq 0$，则 $\int f(x)dx=\left.\int f[\varphi(t)]\varphi'(t)dt\right|_{t=\varphi^{-1}(x)}$。</p>
            <p><strong>2. 三大必杀代换类型</strong>：</p>
            <ul>
              <li><strong>根式代换（去根号）</strong>：含 $\sqrt[n]{ax+b}$ 令 $t=\sqrt[n]{ax+b}$；同时含多种根指数 $\sqrt[p]{x},\sqrt[q]{x}$ 令 $t=x^{1/\operatorname{lcm}(p,q)}$（如 $\sqrt{x},\sqrt[3]{x}\Rightarrow t=\sqrt[6]{x}$）。</li>
              <li><strong>三大三角代换（+ 两个必背无理积分公式，$a>0$）</strong>：
                含 $\sqrt{a^2-x^2}\to x=a\sin t$；含 $\sqrt{a^2+x^2}\to x=a\tan t$（或双曲代换 $a\sinh t$）；含 $\sqrt{x^2-a^2}\to x=a\sec t$。
                $$\int\frac{dx}{\sqrt{x^2+a^2}}=\ln\left(x+\sqrt{x^2+a^2}\right)+C, \qquad \int\frac{dx}{\sqrt{x^2-a^2}}=\ln\left|x+\sqrt{x^2-a^2}\right|+C$$
              </li>
              <li><strong>倒代换（$x=\frac{1}{t},\ dx=-\frac{1}{t^2}dt$，4.2 S26/32/33）</strong>：专治分母次数很高（如 $\int\frac{dx}{x(x^7+2)}$、$\int\frac{dx}{x^4\sqrt{x^2+1}}$）。</li>
            </ul>
          `,
          pitfalls: [
            '第二类换元算完关于 $t$ 的不定积分后，<strong>务必把 $t$ 回代成 $x$</strong>！三角代换回代最稳的办法是画直角三角形标三边。',
            '对 $\\int\\frac{dx}{\\sqrt{x^2-a^2}}$ 在 $x&lt;-a$ 区间需要令 $x=-u$ 并有理化才能合并进绝对值 $\\ln|x+\\sqrt{x^2-a^2}|+C$（4.2 S24）。'
          ],
          examples: [
            {
              q: String.raw`【4.2 S29 & S33】求 ① $\int\frac{dx}{\sqrt{x}+\sqrt[3]{x}}$；② $\int\frac{dx}{x^4\sqrt{x^2+1}}\ (x>0)$。`,
              a: String.raw`① 令 $t=\sqrt[6]{x}\ (x=t^6,dx=6t^5dt)$，化为 $6\int\frac{t^3}{t+1}dt=6\int(t^2-t+1-\frac{1}{t+1})dt=2\sqrt{x}-3\sqrt[3]{x}+6\sqrt[6]{x}-6\ln|\sqrt[6]{x}+1|+C$。<br>② 倒代换 $x=1/t$ 得 $-\int\frac{t^3}{\sqrt{1+t^2}}dt$，再令 $u=\sqrt{1+t^2}$ 得 $-\int(u^2-1)du=-\frac{1}{3}\left(\frac{\sqrt{1+x^2}}{x}\right)^3+\frac{\sqrt{1+x^2}}{x}+C$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-4-3',
      code: '4.3',
      title: '4.3 分部积分法 (Integration by Parts)',
      points: [
        {
          id: 'kp-4-3-1',
          code: '4.3.1',
          title: '分部积分“反对幂指三”与五大基本类型（含循环方程法）',
          level: '必考',
          text: String.raw`
            <p><strong>1. 公式与选 $u$ 顺序（4.3 S2–14）</strong>：$\int u\,dv=uv-\int v\,du$。选 $u$ 牢记口诀<strong>“反对幂指三”</strong>（反三角 $>$ 对数 $>$ 幂 $>$ 指数 $>$ 三角，排前面的当 $u$，排后面的凑进 $dv$）；若单个 $\ln x, \arcsin x, \arctan x$ 单独出现，视作乘以 $1$ 令 $dv=dx$。</p>
            <p><strong>2. 五大基本题型</strong>：</p>
            <ul>
              <li><strong>① 幂 $\times$ 指数 / ② 幂 $\times$ 三角</strong>：选 $u=x^k$，连续分部 $k$ 次降幂；</li>
              <li><strong>③ 幂 $\times$ 对数 / ④ 幂 $\times$ 反三角</strong>：选 $u=\ln x$ 或反三角（求导变有理/根式函数）；</li>
              <li><strong>⑤ 循环方程法（必背三大母题！）</strong>：两次同类分部重现原积分 $I$ 后移项解方程：
                $$\int e^x\sin x\,dx=\frac{e^x}{2}(\sin x-\cos x)+C, \qquad \int\cos(\ln x)dx=\frac{x}{2}[\cos(\ln x)+\sin(\ln x)]+C$$
                $$\int\sec^3 x\,dx=\frac{1}{2}\big(\sec x\tan x+\ln|\sec x+\tan x|\big)+C$$
              </li>
            </ul>
            <p><strong>3. 扩展版“反对幂指三”（4.3 S20）</strong>：如 $\int\frac{\ln\cos x}{\cos^2 x}dx$，选复合对数 $u=\ln\cos x$，易积项 $dv=\sec^2 x\,dx=d\tan x$。</p>
          `,
          pitfalls: [
            '循环方程法两次分部<strong>必须坚持同类选法</strong>（两次都拿指数当 $u$ 或两次都拿三角当 $u$），如果第二次换着选会直接退回 $I=I$ 白算！',
            '移项解出 $2I=\\dots$ 后别忘除以 $2$，更别忘最后补上 $+C$！'
          ],
          examples: [
            {
              q: String.raw`【4.3 S22 & S19】① 求 $\int\sec^3 x\,dx$；② 已知 $f(x)$ 的一个原函数是 $e^{-x^2}$，求 $\int xf'(x)dx$。`,
              a: String.raw`① $\int\sec x\,d\tan x=\sec x\tan x-\int\sec x(\sec^2 x-1)dx=\sec x\tan x+\ln|\sec x+\tan x|-\int\sec^3 x\,dx$，移项除 $2$ 即得。<br>② 分部：$\int xf'(x)dx=xf(x)-\int f(x)dx$。由 $f(x)=(e^{-x^2})'=-2xe^{-x^2}$ 与 $\int f(x)dx=e^{-x^2}+C$，得 $-2x^2e^{-x^2}-e^{-x^2}+C$。`
            }
          ]
        },
        {
          id: 'kp-4-3-2',
          code: '4.3.2',
          title: '分部积分高阶技巧：递推公式、积分对消神技与换元联动',
          level: '重难点',
          text: String.raw`
            <p><strong>1. 课件推导的两个递推公式（4.3 S17–18）</strong>：</p>
            <ul>
              <li>$I_n=\int(\ln x)^n dx=x(\ln x)^n-nI_{n-1}$（终点 $I_1=x\ln x-x+C$）；</li>
              <li>$I_n=\int\tan^n x\,dx=\frac{\tan^{n-1}x}{n-1}-I_{n-2}\ (n\ge 2)$（拆 $\tan^2 x=\sec^2 x-1$ 凑 $d\tan x$，终点 $I_0=x+C,\ I_1=-\ln|\cos x|+C$）。</li>
            </ul>
            <p><strong>2. 积分对消神技（4.3 S25–26）</strong>：当被积函数拆成两项、其中一项分部后恰好出现另一项的相反数时，<strong>千万别算中间积分，直接抵消！</strong>经典例：$\int\frac{xe^x}{(1+x)^2}dx$、$\int\frac{x+\sin x}{1+\cos x}dx$。</p>
            <p><strong>3. 换元与分部双向联动（4.3 S29–33）</strong>：先凑微分再分部（如 $\int\frac{x\arccos x}{\sqrt{1-x^2}}dx=-\int\arccos x\,d\sqrt{1-x^2}$、$\int\frac{x^2}{(x^2+a^2)^2}dx=-\frac{1}{2}\int x\,d(\frac{1}{x^2+a^2})$），或先根式换元再去分部（如 $\int\frac{xe^x}{\sqrt{e^x-1}}dx$）。</p>
          `,
          pitfalls: [
            '原 PPT 勘误（4.3 S27）：计算 $\\int\\frac{x+\\sin x}{1+\\cos x}dx$ 的 Method 2 把 $-\\int\\tan\\frac{x}{2}dx$ 漏了负号错算成 $-2\\ln|\\cos\\frac{x}{2}|$，正确应为 $+2\\ln|\\cos\\frac{x}{2}|$，与 $-\\ln|1+\\cos x|$ 合并为常数，与 Method 1 的 $x\\tan\\frac{x}{2}+C$ 完全一致！'
          ],
          examples: [
            {
              q: String.raw`【4.3 S25, S26 & S32】求 ① $\int\frac{x+\sin x}{1+\cos x}dx$；② $\int\frac{xe^x}{(1+x)^2}dx$；③ $\int\frac{xe^x}{\sqrt{e^x-1}}dx$。`,
              a: String.raw`① 用半角拆为 $\int x\,d\tan\frac{x}{2}+\int\tan\frac{x}{2}dx=x\tan\frac{x}{2}-\int\tan\frac{x}{2}dx+\int\tan\frac{x}{2}dx+C=x\tan\frac{x}{2}+C$。<br>② $\int(-xe^x)d\left(\frac{1}{1+x}\right)=-\frac{xe^x}{1+x}+\int\frac{e^x(1+x)}{1+x}dx=\frac{e^x}{1+x}+C$。<br>③ 先凑 $2\int x\,d\sqrt{e^x-1}=2x\sqrt{e^x-1}-2\int\sqrt{e^x-1}dx$，再令 $u=\sqrt{e^x-1}$ 算后项得 $2x\sqrt{e^x-1}-4\sqrt{e^x-1}+4\arctan\sqrt{e^x-1}+C$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-4-4',
      code: '4.4',
      title: '4.4 有理函数积分与特殊积分 (Rational Fractions)',
      points: [
        {
          id: 'kp-4-4-1',
          code: '4.4.1',
          title: '部分分式四类型、高技巧题 ∫dx/(x⁴+1)、三角有理式与 4 个“积不出”',
          level: '必考',
          text: String.raw`
            <p><strong>1. 有理函数 $\frac{P(x)}{Q(x)}$ 流水线四步法</strong>：① 若假分式（分子次数 $\ge$ 分母次数），先多项式除法/拆项化为“多项式 $+$ 真分式”；② 分母实因式分解；③ 按规则拆部分分式，用<strong>特殊值法 + 同次幂系数对比</strong>求待定常数；④ 逐项套 Type I–IV 公式积分。</p>
            <p><strong>2. 四类基本部分分式（4.4 S4–7，其中 $p^2-4q&lt;0$）</strong>：</p>
            <ul>
              <li><strong>Type I</strong>：$\int\frac{A}{x-a}dx=A\ln|x-a|+C$；</li>
              <li><strong>Type II</strong>：$\int\frac{A}{(x-a)^k}dx=\frac{A}{(1-k)(x-a)^{k-1}}+C\ (k\ge 2)$；</li>
              <li><strong>Type III</strong>：分子凑分母导数 $2x+p$ 出 $\ln$，余项分母配方出 $\arctan$：
                $$\int\frac{Ax+B}{x^2+px+q}dx=\frac{A}{2}\ln(x^2+px+q)+\frac{2B-Ap}{\sqrt{4q-p^2}}\arctan\frac{2x+p}{\sqrt{4q-p^2}}+C$$
              </li>
              <li><strong>Type IV</strong>：$\int\frac{Ax+B}{(x^2+px+q)^k}dx=\frac{A}{2(1-k)(x^2+px+q)^{k-1}}+(B-\frac{Ap}{2})\int\frac{dt}{(t^2+m^2)^k}$。</li>
            </ul>
            <p><strong>3. 三角有理式两道板书题（4.4 S20）</strong>：$\int\frac{dx}{1+\sin x}$（同乘 $1-\sin x$ 得 $\tan x-\sec x+C$）与 $\int\frac{dx}{1+\sin x+\cos x}$（万能代换 $t=\tan\frac{x}{2}$ 得 $\ln|1+\tan\frac{x}{2}|+C$）。</p>
            <p><strong>4. 四个典型“积不出”非初等积分（原函数存在但不能用初等函数表示，4.4 S21）</strong>：$\int e^{x^2}dx$、$\int\frac{\sin x}{x}dx$、$\int\frac{dx}{\sqrt{1+x^4}}$、$\int\frac{dx}{\ln x}$。（注：任意有理函数与三角有理式皆可初等积出；本课未讲欧拉代换。）</p>
          `,
          pitfalls: [
            '重因式 $(x-1)^2$ 拆分时千万别漏设 $\\frac{B}{x-1}$；假分式千万别不降次直接硬拆部分分式！',
            '4.4 S19 明确警告：算 $\\int\\frac{dx}{x^4+1}$ 按常规分解太繁，必背分子拆 $\\frac{1}{2}[(x^2+1)-(x^2-1)]$ 同除 $x^2$ 凑 $d(x\\mp\\frac{1}{x})$！',
            '原 PPT 勘误（4.4 S7）：Type IV 倒数第 2 行漏印 $\\frac{A}{2}$ 且分母指数误印成 $k$，正确为 $\\frac{A}{2(1-k)(x^2+px+q)^{k-1}}$。'
          ],
          examples: [
            {
              q: String.raw`【4.4 S16 & S19】求 ① $\int\frac{x-2}{x^2+2x+3}dx$；② $\int\frac{dx}{x^4+1}$。`,
              a: String.raw`① 分子凑 $\frac{1}{2}(2x+2)-3$，分母配 $(x+1)^2+2$，得 $\frac{1}{2}\ln(x^2+2x+3)-\frac{3}{\sqrt{2}}\arctan\frac{x+1}{\sqrt{2}}+C$。<br>② 拆项同除 $x^2$：$\frac{1}{2}\int\frac{d(x-1/x)}{(x-1/x)^2+2}-\frac{1}{2}\int\frac{d(x+1/x)}{(x+1/x)^2-2}=\frac{1}{2\sqrt{2}}\arctan\frac{x^2-1}{\sqrt{2}x}-\frac{1}{4\sqrt{2}}\ln\left|\frac{x^2-\sqrt{2}x+1}{x^2+\sqrt{2}x+1}\right|+C$。`
            }
          ]
        }
      ]
    }
  ]
};

window.CHAPTER_CH5 = {
  id: 'ch5',
  code: 'CH5',
  title: '第 5 章 定积分与微积分基本定理（5.1–5.2）',
  enTitle: 'Definite Integrals & Fundamental Theorems of Calculus',
  intro: '本章将极限求和（定积分）与原函数（不定积分）彻底打通！当前已上传 5.1–5.2，核心考向高度聚焦：黎曼和概念、估值与积分中值、变限积分求导四大公式、N-L 避坑、以及用定积分定义求数列极限。（CH5.3–5.5 与 CH6 上传后直接追加）',
  sections: [
    {
      id: 'sec-5-1',
      code: '5.1',
      title: '5.1 定积分的概念与性质 (Definite Integrals)',
      points: [
        {
          id: 'kp-5-1-1',
          code: '5.1.1',
          title: '定积分黎曼和定义四步曲、几何意义与可积条件',
          level: '必考',
          labId: 'lab-riemann',
          text: String.raw`
            <p><strong>1. 定积分四步曲与严格定义（5.1 S2–14）</strong>：划分（partition）$\to$ 近似（homogenization）$\to$ 求和（summation）$\to$ 取极限（precision）：</p>
            $$\int_a^b f(x)dx = \lim_{d\to 0}\sum_{k=1}^n f(\xi_k)\Delta x_k, \qquad d=\max_{1\le k\le n}\{\Delta x_k\}$$
            <p><strong>核心要求（两个任意）</strong>：极限值与区间<strong>如何划分</strong>、各小区间上<strong>如何选点 $\xi_k$</strong> 无关。</p>
            <p><strong>2. 五条关键注记</strong>：① $d\to 0\implies n\to\infty$，<strong>但反之不成立</strong>（仅等分时等价）；② 定积分结果是一个<strong>确定常数</strong>，与积分变量字母无关（$\int_a^b f(x)dx=\int_a^b f(t)dt$）；③ 不要求 $f(x)\ge 0$，几何意义是<strong>面积的代数和</strong>（上方为正、下方为负）；④ 规定 $\int_a^b f=-\int_b^a f$，$\int_a^a f=0$。</p>
            <p><strong>3. 可积条件（5.1 S15–16）</strong>：<strong>必要条件</strong>——$f$ 在 $[a,b]$ 上必有界（无界必不可积）；<strong>充分条件</strong>——$f$ 在 $[a,b]$ 上连续，或<strong>仅有有限个第一类间断点</strong>。</p>
          `,
          pitfalls: [
            '定积分是<strong>常数</strong>，不是 $x$ 的函数！5.1 S32 深度思考题：$\\int x^2\\left(\\int_a^b f(x)dx\\right)dx = \\frac{x^3}{3}\\int_a^b f(x)dx + C$，内层定积分可直接当常数提到积分号外！',
            '用定义算 $\\int_0^1 x^2dx$ 前必须先声明“连续 $\\implies$ 可积”，才能任选等分与右端点。'
          ],
          examples: [
            {
              q: String.raw`【5.1 S17-18 & S24】① 用定积分定义计算 $\int_0^1 x^2dx$；② 用几何意义直接写出 $\int_0^1\sqrt{1-x^2}dx$。`,
              a: String.raw`① $x^2\in C[0,1]$ 故可积，取 $n$ 等分 $\Delta x_k=\frac{1}{n}$、$\xi_k=\frac{k}{n}$：$\int_0^1 x^2dx=\lim_{n\to\infty}\sum_{k=1}^n\frac{k^2}{n^3}=\lim\frac{n(n+1)(2n+1)}{6n^3}=\frac{1}{3}$。<br>② 第一象限单位四分之一圆面积，直接得 $\frac{\pi}{4}$。`
            }
          ]
        },
        {
          id: 'kp-5-1-2',
          code: '5.1.2',
          title: '定积分性质、估值不等式、积分中值定理与积分方程',
          level: '必考',
          text: String.raw`
            <p><strong>1. 线性性与区间可加性</strong>：$\int_a^b f(x)dx=\int_a^c f(x)dx+\int_c^b f(x)dx$（<strong>不论 $a,b,c$ 大小顺序如何均成立！</strong>）。</p>
            <p><strong>2. 三大积分不等式（5.1 S25，前提必须 $a&lt;b$！）</strong>：</p>
            <ul>
              <li><strong>比较/保号性</strong>：$f(x)\le g(x)\implies \int_a^b f(x)dx\le\int_a^b g(x)dx$；</li>
              <li><strong>绝对值不等式</strong>：$\left|\int_a^b f(x)dx\right|\le\int_a^b |f(x)|dx$；</li>
              <li><strong>估值不等式</strong>：$m\le f(x)\le M\implies m(b-a)\le\int_a^b f(x)dx\le M(b-a)$。</li>
            </ul>
            <p><strong>3. 积分中值定理（5.1 S27–29）</strong>：若 $f\in C[a,b]$，则至少存在 $\xi\in[a,b]$，使 $\int_a^b f(x)dx=f(\xi)(b-a)$；称 $\frac{1}{b-a}\int_a^b f(x)dx$ 为 $f$ 在 $[a,b]$ 上的平均值。（注：5.1 未讲广义带权积分中值定理。）</p>
            <p><strong>4. 含定积分的函数方程（5.1 S31 & 5.2 S35）</strong>：把式子里的定积分 $\int_a^b f(x)dx$ 设为待定常数 $A, B$，代入写出 $f(x)$ 后两边再在 $[a,b]$ 积分，解线性方程组！</p>
          `,
          pitfalls: [
            '所有积分不等式与估值都要求<strong>下限 $a &lt;$ 上限 $b$</strong>，如果 $a>b$ 不等号方向会反过来！',
            '看到 $\\lim_{x\\to+\\infty}\\int_x^{x+2} g(t)dt$ 这种“区间长度固定、整体滑向无穷”的极限，不要傻算原函数，直接用积分中值定理秒杀！'
          ],
          examples: [
            {
              q: String.raw`【5.1 S26, S30 & 5.2 S35】① 估计 $\int_0^\pi\frac{dx}{3+\sin^3 x}$ 的上下界；② 求 $\lim_{x\to+\infty}\int_x^{x+2} t\sin\frac{3}{t}f(t)dt$（$\lim_{x\to+\infty}f(x)=1$）；③ 解 $f(x)=x^2-x\int_0^2 f(x)dx+2\int_0^1 f(x)dx$。`,
              a: String.raw`① $[0,\pi]$ 上 $0\le\sin^3 x\le 1\implies \frac{1}{4}\le\frac{1}{3+\sin^3 x}\le\frac{1}{3}\implies \frac{\pi}{4}\le I\le\frac{\pi}{3}$。<br>② 积分中值定理得 $2\xi\sin\frac{3}{\xi}f(\xi)\ (\xi\in[x,x+2]\to+\infty)$，极限 $=2\cdot 3\cdot 1=6$。<br>③ 设 $a=\int_0^1 f,\ b=\int_0^2 f$，则 $f(x)=x^2-bx+2a$，分别在 $[0,1],[0,2]$ 积分得 $a=\frac{1}{3}-\frac{b}{2}+2a$ 与 $b=\frac{8}{3}-2b+4a$，解得 $a=\frac{1}{3},b=\frac{4}{3}$，故 $f(x)=x^2-\frac{4}{3}x+\frac{2}{3}$。`
            }
          ]
        }
      ]
    },
    {
      id: 'sec-5-2',
      code: '5.2',
      title: '5.2 微积分基本定理 (Fundamental Theorems of Calculus)',
      points: [
        {
          id: 'kp-5-2-1',
          code: '5.2.1',
          title: '变上限积分求导、四大推广公式与两大红框陷阱',
          level: '必考',
          labId: 'lab-ftc',
          text: String.raw`
            <p><strong>1. 微积分第一基本定理（原函数存在定理，5.2 S3–6）</strong>：若 $f\in C[a,b]$，则变上限积分 $\Phi(x)=\int_a^x f(t)dt$ 在 $[a,b]$ 上可导，且 $\Phi'(x)=f(x)$。重要推论：<strong>闭区间上的连续函数必有原函数！</strong></p>
            <p><strong>2. 变限积分求导四大推广公式（5.2 S14，必背！）</strong>：</p>
            <ul>
              <li>$\frac{d}{dx}\int_x^a f(t)dt=-f(x)$；</li>
              <li>$\frac{d}{dx}\int_a^{g(x)} f(t)dt=f[g(x)]\cdot g'(x)$；</li>
              <li><strong>被积函数含外层 $g(x)$</strong>：$\frac{d}{dx}\int_a^x g(x)f(t)dt=g'(x)\int_a^x f(t)dt+g(x)f(x)$；</li>
              <li><strong>双变限</strong>：$\frac{d}{dx}\int_{h(x)}^{g(x)} f(t)dt=f[g(x)]g'(x)-f[h(x)]h'(x)$。</li>
            </ul>
            <p><strong>3. 变限积分 + 洛必达求极限/反求参数（5.2 S13, S28, S34）</strong>：遇到分子/分母是变限积分的 $\frac{0}{0}$ 型极限，直接洛必达去掉积分号！反求参数先由分母极限为 $0$ 结合被积函数正定性定积分下限。</p>
          `,
          pitfalls: [
            '<strong>红框雷区 1（5.2 S15–16 思考题）</strong>：若被积函数同时含上限 $x$ 与积分变量 $t$，<strong>绝不能直接把 $t$ 换成 $x$！</strong>例如 $\\frac{d}{dx}\\int_0^x(x-t)f(t)dt \\neq 0$，必须拆成 $x\\int_0^x f(t)dt-\\int_0^x tf(t)dt$ 再求导，正解为 $\\int_0^x f(t)dt$！',
            '<strong>红框雷区 2（5.2 S26–27 ★EX 红字“错!”）</strong>：分段函数求变上限积分 $\\Phi(x)=\\int_a^x f(t)dt$ <strong>必须从最左端 $a$ 逐段累加</strong>，漏加前面区间的积分面积必错！自检妙招：$\\Phi(x)$ 在每个分段点必须连续！'
          ],
          examples: [
            {
              q: String.raw`【5.2 S28 & S26-27 ★EX】① 求 $a,b,c\ (c\neq 0)$ 使 $\lim_{x\to 0}\frac{ax-\sin x}{\int_b^x \ln(1+t^2)dt}=c$；② $f(x)=\begin{cases}1,&-1\le x&lt;0\\x,&0\le x\le 1\\x+1,&1&lt;x\le 2\end{cases}$，求 $\Phi(x)=\int_{-1}^x f(t)dt$。`,
              a: String.raw`① 分子 $\to 0$ 且 $c\neq 0\implies$ 分母 $\int_b^0\ln(1+t^2)dt=0$，因 $\ln(1+t^2)>0\ (t\neq 0)$ 得 $b=0$；洛必达得 $\lim_{x\to 0}\frac{a-\cos x}{x^2}=c\implies a=1,\ c=\frac{1}{2}$。<br>② 分段累加：$-1\le x&lt;0$ 得 $x+1$；$0\le x\le 1$ 得 $1+\int_0^x t\,dt=1+\frac{x^2}{2}$；$1&lt;x\le 2$ 得 $\frac{3}{2}+\int_1^x(t+1)dt=x+\frac{x^2}{2}$（$x=0,1$ 处处连续）。`
            }
          ]
        },
        {
          id: 'kp-5-2-2',
          code: '5.2.2',
          title: '牛顿-莱布尼兹公式、分段/最值积分与四大失效反例',
          level: '必考',
          text: String.raw`
            <p><strong>1. 牛顿-莱布尼兹公式（Newton-Leibniz，5.2 S18–21）</strong>：若 $f\in R[a,b]$ 且 $F(x)$ 是 $f(x)$ 在 $[a,b]$ 上的一个原函数，则</p>
            $$\int_a^b f(x)dx = F(b)-F(a) = \left.F(x)\right|_a^b \quad (a>b\text{ 时仍成立})$$
            <p><strong>2. 分段/含 $\max$ / 含绝对值定积分处理</strong>：先找分段点、交点或绝对值零点，利用区间可加性拆成若干段光滑积分再分别套 N-L 公式（改动有限个单点函数值不影响定积分值，如 5.2 S24）。</p>
          `,
          pitfalls: [
            '<strong>5.2 S17 四大经典判断题（全错！期末选择/判断必背）</strong>：① $(\\int_0^{x^3}\\sqrt{2t+1}dt)\'\\neq\\sqrt{2x^3+1}$（漏乘 $3x^2$）；② $\\int_0^{x^3}(\\sqrt{2t+1})\'dt=\\sqrt{2x^3+1}-1$（漏减下限 $1$）；③ <strong>$\\int_{-1}^1\\frac{dx}{x}\\neq [\\ln|x|]_{-1}^1=0$</strong>（跨 $x=0$ 无界不可用 N-L！对比 $\\int_{-2}^{-1}\\frac{dx}{x}=-\\ln 2$ 合法且勿漏绝对值）；④ <strong>$\\int_0^{2\\pi}\\sqrt{1-\\sin^2 x}dx=\\int_0^{2\\pi}|\\cos x|dx=4\\neq 0$</strong>（去根号漏绝对值！）。'
          ],
          examples: [
            {
              q: String.raw`【5.2 S23 & S25】求 ① $\int_{-2}^{-1}\frac{dx}{x}$；② $\int_{-2}^2\max\{x,x^2\}dx$；③ $\int_0^{2\pi}\sqrt{1-\sin^2 x}dx$。`,
              a: String.raw`① $0\notin[-2,-1]$ 可用 N-L：$\left.\ln|x|\right|_{-2}^{-1}=\ln 1-\ln 2=-\ln 2$。<br>② 找交点 $0,1$ 拆三段：$\int_{-2}^0 x^2dx+\int_0^1 x\,dx+\int_1^2 x^2dx=\frac{8}{3}+\frac{1}{2}+\frac{7}{3}=\frac{11}{2}$。<br>③ $= \int_0^{2\pi}|\cos x|dx = 4\int_0^{\pi/2}\cos x\,dx = 4$。`
            }
          ]
        },
        {
          id: 'kp-5-2-3',
          code: '5.2.3',
          title: '定积分定义求数列和与连乘积极限（5.2 ★EX 期末压轴专题）',
          level: '必考',
          text: String.raw`
            <p><strong>核心转化套路（5.2 S29–31, S33 连出 4 道 ★EX 与压轴题！）</strong>：</p>
            <ul>
              <li><strong>和式极限</strong>：把 $\frac{1}{n}$ 提出来作 $\Delta x_k$，其余部分改写成 $f\!\left(\frac{i}{n}\right)$：
                $$\lim_{n\to\infty}\frac{1}{n}\sum_{i=1}^n f\!\left(\frac{i}{n}\right) = \int_0^1 f(x)dx$$
              </li>
              <li><strong>连乘积开 $n$ 次方型（几何平均极限）</strong>：立刻用<strong>取对数 / 幂指转换 $u=e^{\ln u}$</strong>，把乘积变和式、把外面的 $\frac{1}{n}$ 拆成 $-\frac{1}{n}(n\ln n)$ 配进每一项：
                $$\lim_{n\to\infty}\sqrt[n]{f\!\left(\frac{1}{n}\right)f\!\left(\frac{2}{n}\right)\cdots f\!\left(\frac{n}{n}\right)} = e^{\int_0^1\ln f(x)dx}\quad (f\in C[0,1],\ f>0)$$
              </li>
            </ul>
          `,
          pitfalls: [
            '转化出定积分含根号时（如 $\\sqrt{1+\\cos(\\pi x)}=\\sqrt{2}|\\cos\\frac{\\pi x}{2}|$），去绝对值务必检查 $x\\in[0,1]$ 上三角函数的正负号！',
            '别把可用夹逼的题（分母只有低阶变化如 $\\sum\\frac{1}{\\sqrt{n^2+k}}$）和必须用定积分的题（分母同阶变化如 $\\sum\\frac{1}{n+k}$、$\\sum\\frac{1}{\\sqrt{n^2+k^2}}$）混在一起！'
          ],
          examples: [
            {
              q: String.raw`【5.2 S29, S30 & S33 ★EX 三连母题】求 ① $\lim_{n\to\infty}\sum_{i=1}^n\frac{1}{n+i}$；② $\lim_{n\to\infty}\frac{1}{n}\sqrt[n]{(n+1)\cdots(2n)}$；③ $\lim_{n\to\infty}\frac{1}{n}\sum_{i=1}^n\sqrt{1+\cos\frac{i\pi}{n}}$。`,
              a: String.raw`① $\int_0^1\frac{dx}{1+x}=\ln 2$。<br>② 取对数 $\ln a_n=\frac{1}{n}\sum_{i=1}^n\ln(1+\frac{i}{n})\to\int_0^1\ln(1+x)dx=[(1+x)\ln(1+x)-(1+x)]_0^1=2\ln 2-1=\ln\frac{4}{e}$，故原极限 $=\frac{4}{e}$。<br>③ $\int_0^1\sqrt{1+\cos(\pi x)}dx=\sqrt{2}\int_0^1\cos\frac{\pi x}{2}dx=\frac{2\sqrt{2}}{\pi}$。`
            }
          ]
        }
      ]
    }
  ]
};

window.FULL_BOOK = [
  window.CHAPTER_CH1,
  window.CHAPTER_CH2,
  window.CHAPTER_CH3,
  window.CHAPTER_CH4,
  window.CHAPTER_CH5
];
