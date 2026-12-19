// 期末重难点 & 十大必考题型（带精准跳转至对应考点 ID） + 全公式速查 + 原 PPT 勘误与 22 讲作业清单
window.FINAL_EXAM_MAP = [
  {
    rank: 'TOP 1',
    stars: 5,
    title: '函数极限综合计算（7 种未定式 + 等价/洛必达/泰勒三合一）',
    weight: '约 15–20 分（选填 + 解答必考 2~3 题）',
    keyPoint: '乘除先提非零因子做等价替换；加减抵消直接按分母阶数套 Maclaurin 展开；$1^\\infty$ 统一转 $e^{v\\ln u}$；含 $e^{1/x},\\arctan\\frac{1}{x}$ 必分左右极限。',
    jumpTo: [
      { id: 'kp-1-3-1', label: '1.3.1 单侧与Heine' },
      { id: 'kp-1-4-1', label: '1.4.1 等价无穷小' },
      { id: 'kp-3-2-1', label: '3.2.1 洛必达雷区' },
      { id: 'kp-3-3-2', label: '3.3.2 泰勒定阶' }
    ]
  },
  {
    rank: 'TOP 2',
    stars: 5,
    title: '数列极限三大压轴型（递推单调有界 · 夹逼 · 定积分定义求极限）',
    weight: '约 10–14 分（选填 + 大题高频）',
    keyPoint: '递推先归纳证单调有界再解方程舍根；无限项和严禁拆项，低阶变化用夹逼、同阶凑 $\\frac{1}{n}\\sum f(\\frac{i}{n})$ 转定积分；连乘开 $n$ 次方先取对数。',
    jumpTo: [
      { id: 'kp-1-2-2', label: '1.2.2 递推单调有界' },
      { id: 'kp-1-2-4', label: '1.2.4 夹逼与裂项' },
      { id: 'kp-5-2-3', label: '5.2.3 定积分求极限' }
    ]
  },
  {
    rank: 'TOP 3',
    stars: 5,
    title: '分段函数一条龙（间断点分类 · 分段点定义求导 · 变上限积分 Φ(x)）',
    weight: '约 10–12 分（期中期末必考）',
    keyPoint: '间断点同时查分段点与段内无定义点；分段点可导先证连续再用左右导数定义；分段 $\\Phi(x)$ 必从左端逐段累加并检验连续。',
    jumpTo: [
      { id: 'kp-1-5-1', label: '1.5.1 四大间断点' },
      { id: 'kp-2-2-2', label: '2.2.2 分段点求导' },
      { id: 'kp-5-2-1', label: '5.2.1 分段变上限积分' }
    ]
  },
  {
    rank: 'TOP 4',
    stars: 5,
    title: '复杂求导、隐函数/参数二阶导与高阶导数五大技巧',
    weight: '约 12–16 分（计算必拿主力）',
    keyPoint: '幂指/多因式先取对数；隐函数某点二阶导直接对一阶整式再求导代值；参数二阶导分母 $[x\'(t)]^3$、反函数二阶导 $-\\frac{y\'\'}{(y\')^3}$；高阶导盯 Leibniz、方程递推与泰勒 $a_n n!$。',
    jumpTo: [
      { id: 'kp-2-2-1', label: '2.2.1 22公式与链式' },
      { id: 'kp-2-3-2', label: '2.3.2 Leibniz高阶导' },
      { id: 'kp-2-4-1', label: '2.4.1 隐函数二阶导' },
      { id: 'kp-2-4-2', label: '2.4.2 参数二阶导' }
    ]
  },
  {
    rank: 'TOP 5',
    stars: 5,
    title: '中值定理、不等式与高阶导下界证明题（压轴拉分核心）',
    weight: '约 10–15 分（期末拉分证明题）',
    keyPoint: '根个数用零点+罗尔/单调（跨间断点必拆区间）；等式构造遵循“避商铁律”；不等式绝不用 Peano $o(x^2)$ 必用 Lagrange 余项或单调二次求导；高阶导下界练熟中点 $x_0=\\frac{1}{2}$ 二阶泰勒相减！',
    jumpTo: [
      { id: 'kp-1-5-2', label: '1.5.2 零点定理' },
      { id: 'kp-3-1-1', label: '3.1.1 罗尔构造' },
      { id: 'kp-3-1-2', label: '3.1.2 拉格朗日/柯西' },
      { id: 'kp-3-3-2', label: '3.3.2 中点泰勒压轴' }
    ]
  },
  {
    rank: 'TOP 6',
    stars: 4,
    title: '函数性态全分析（单调、极值最值、凹凸拐点、渐近线与作图）',
    weight: '约 10–12 分（解答大题主力）',
    keyPoint: '极值必查“驻点+不可导奇点”；拐点写坐标且要求连续；<strong>牢记国际口径：$f\'\'&gt;0$ 下凸(Convex)、$f\'\'&lt;0$ 上凸(Concave)</strong>；斜渐近线查 $\\pm\\infty$。',
    jumpTo: [
      { id: 'kp-3-4-1', label: '3.4.1 单调极值最值' },
      { id: 'kp-3-5-1', label: '3.5-3.6 凹凸拐点渐近线' }
    ]
  },
  {
    rank: 'TOP 7',
    stars: 5,
    title: '不定积分：基本表 + 11 大凑微分 + 根式/三角/倒代换',
    weight: '约 12–16 分（必考 2~3 题）',
    keyPoint: '熟背 15+7 表与 11 模板；多根号取最小公倍数；$\\sqrt{a^2\\pm x^2},\\sqrt{x^2-a^2}$ 三角代换画三角形回代；高次分母直接 $x=1/t$ 倒代换。',
    jumpTo: [
      { id: 'kp-4-1-1', label: '4.1.1 基本积分表' },
      { id: 'kp-4-2-1', label: '4.2.1 凑微分11模板' },
      { id: 'kp-4-2-2', label: '4.2.2 三角与倒代换' }
    ]
  },
  {
    rank: 'TOP 8',
    stars: 5,
    title: '不定积分：分部积分（循环/对消/联动）与有理分式分解',
    weight: '约 10–14 分（期末大题）',
    keyPoint: '“反对幂指三”；熟记 $e^x\\sin x,\\cos(\\ln x),\\sec^3 x$ 循环移项、$\\frac{x+\\sin x}{1+\\cos x}$ 对消、以及 $\\int\\frac{dx}{x^4+1}$ 拆项技巧；有理假分式先降次再拆 Types I–IV。',
    jumpTo: [
      { id: 'kp-4-3-1', label: '4.3.1 分部与循环法' },
      { id: 'kp-4-3-2', label: '4.3.2 对消与换元联动' },
      { id: 'kp-4-4-1', label: '4.4.1 有理分式与x⁴+1' }
    ]
  },
  {
    rank: 'TOP 9',
    stars: 5,
    title: '变限积分求导、含参极限与定积分方程',
    weight: '约 10–14 分（选填 + 解答高频）',
    keyPoint: '被积函数含上限 $x$（如 $(x-t)f(t)$）必先拆出 $x$ 再求导；双变限防漏链式因子；积分方程把定积分设为常数 $a,b$ 列方程求解。',
    jumpTo: [
      { id: 'kp-5-1-2', label: '5.1.2 积分中值与方程' },
      { id: 'kp-5-2-1', label: '5.2.1 变限求导与陷阱' }
    ]
  },
  {
    rank: 'TOP 10',
    stars: 5,
    title: '定积分综合计算（换元换限 · 对称周期 · 三角恒等式 · 分部与 Wallis）',
    weight: '约 10–14 分（计算主力）',
    keyPoint: '去根号必加绝对值、套 N-L 前先查无界瑕点；遵守「换元必换限，凑元不换限」；$[-a,a]$ 先偶倍奇零，$\\int_0^\\pi xf(\\sin x)$ 先消 $x$，偶次三角直套 Wallis！',
    jumpTo: [
      { id: 'kp-5-2-2', label: '5.2.2 N-L与四大反例' },
      { id: 'kp-5-3-1', label: '5.3.1 换元必换限' },
      { id: 'kp-5-3-2', label: '5.3.2 对称周期三恒等' },
      { id: 'kp-5-3-3', label: '5.3.3 分部与Wallis' }
    ]
  },
  {
    rank: 'TOP 11',
    stars: 5,
    title: '定积分几何应用（三坐标系面积 · 弧长 · 圆盘/垫圈/柱壳法体积）',
    weight: '约 10–14 分（期末必考大题）',
    keyPoint: '面积优先选不需分段方向，极坐标 $\\frac{1}{2}\\int\\rho^2 d\\theta$、参数 $\\int|y|x\'dt$；弧长紧扣 $ds$ 防漏绝对值；绕 $y$ 轴或摆线优先用<strong>柱壳法 $2\\pi\\int xf(x)dx$</strong>！',
    jumpTo: [
      { id: 'kp-5-4-1', label: '5.4.1 三坐标系面积' },
      { id: 'kp-5-4-2', label: '5.4.2 平面曲线弧长' },
      { id: 'kp-5-4-3', label: '5.4.3 体积四法与柱壳' }
    ]
  },
  {
    rank: 'TOP 12',
    stars: 5,
    title: '反常积分敛散判定、双 p-准则、混合型拆分与 Gamma 函数',
    weight: '约 6–10 分（选填 + 计算必考）',
    keyPoint: '双侧无穷与内部瑕点必须拆分各自取极限、全收敛才收敛；无穷限 $p>1$ 敛、瑕积分 $0&lt;p&lt;1$ 敛；$\\int_0^{+\\infty}x^n e^{-x}dx=\\Gamma(n+1)=n!$。',
    jumpTo: [
      { id: 'kp-5-5-1', label: '5.5.1 反常积分与Gamma' }
    ]
  }
];

window.FORMULA_CARDS = [
  {
    group: '等价无穷小（x → 0，仅限乘除因子）',
    items: [
      { l: String.raw`\sin x,\ \tan x,\ \arcsin x,\ \arctan x,\ \ln(1+x),\ e^x-1`, r: String.raw`\sim x` },
      { l: String.raw`1-\cos x,\qquad \tan x-\sin x`, r: String.raw`\sim \frac{1}{2}x^2,\qquad \sim \frac{1}{2}x^3` },
      { l: String.raw`(1+x)^\alpha-1\ (\alpha\in\mathbb{R}),\qquad \sqrt{1+x}-\sqrt{1-x}`, r: String.raw`\sim \alpha x,\qquad \sim x` }
    ]
  },
  {
    group: '5 个必背 Maclaurin 展开与无穷大增长阶链',
    items: [
      { l: String.raw`e^x`, r: String.raw`1+x+\frac{x^2}{2!}+\frac{x^3}{3!}+\cdots+\frac{x^n}{n!}+R_n` },
      { l: String.raw`\sin x,\qquad \cos x`, r: String.raw`x-\frac{x^3}{3!}+\frac{x^5}{5!}-\cdots,\qquad 1-\frac{x^2}{2!}+\frac{x^4}{4!}-\cdots` },
      { l: String.raw`\ln(1+x),\qquad (1+x)^\alpha`, r: String.raw`x-\frac{x^2}{2}+\frac{x^3}{3}-\cdots,\qquad 1+\alpha x+\frac{\alpha(\alpha-1)}{2!}x^2+\cdots` },
      { l: String.raw`\text{增长阶链 }(x\to+\infty,\ \lambda>0)`, r: String.raw`\ln x \prec\prec x^\lambda \prec\prec e^{\lambda x} \prec\prec [x]! \prec\prec x^x` }
    ]
  },
  {
    group: '易忘求导（双曲/反双曲 + 高阶导 + 参数/反函数二阶导）',
    items: [
      { l: String.raw`(\sinh x)',\ (\cosh x)',\ (\tanh x)'`, r: String.raw`\cosh x,\quad +\sinh x,\quad \frac{1}{\cosh^2 x}` },
      { l: String.raw`(\operatorname{arcsinh} x)',\ (\operatorname{arccosh} x)',\ (\operatorname{arctanh} x)'`, r: String.raw`\frac{1}{\sqrt{1+x^2}},\quad \frac{1}{\sqrt{x^2-1}},\quad \frac{1}{1-x^2}` },
      { l: String.raw`[\ln(1-x)]^{(n)},\qquad \left(\frac{1}{ax+b}\right)^{(n)}`, r: String.raw`-\frac{(n-1)!}{(1-x)^n},\qquad \frac{(-1)^n n!\,a^n}{(ax+b)^{n+1}}` },
      { l: String.raw`\text{参数二阶导 }\frac{d^2y}{dx^2},\qquad \text{反函数二阶导 }\frac{d^2x}{dy^2}`, r: String.raw`\frac{y''x'-y'x''}{(x')^3},\qquad -\frac{y''}{(y')^3}` }
    ]
  },
  {
    group: '高频扩充积分表 & 变限积分求导',
    items: [
      { l: String.raw`\int\frac{dx}{a^2+x^2},\qquad \int\frac{dx}{\sqrt{a^2-x^2}}`, r: String.raw`\frac{1}{a}\arctan\frac{x}{a}+C,\qquad \arcsin\frac{x}{a}+C` },
      { l: String.raw`\int\frac{dx}{a^2-x^2},\qquad \int\frac{dx}{\sqrt{x^2\pm a^2}}`, r: String.raw`\frac{1}{2a}\ln\left|\frac{a+x}{a-x}\right|+C,\qquad \ln\left|x+\sqrt{x^2\pm a^2}\right|+C` },
      { l: String.raw`\int\tan x\,dx,\quad \int\sec x\,dx,\quad \int\csc x\,dx`, r: String.raw`-\ln|\cos x|+C,\ \ln|\sec x+\tan x|+C,\ \ln\left|\tan\frac{x}{2}\right|+C` },
      { l: String.raw`\frac{d}{dx}\int_{h(x)}^{g(x)} f(t)dt`, r: String.raw`f[g(x)]g'(x)-f[h(x)]h'(x)` }
    ]
  },
  {
    group: '定积分对称/Wallis、几何应用与反常积分（5.3–5.5 新增）',
    items: [
      { l: String.raw`\int_0^\pi x f(\sin x)dx,\qquad I_n=\int_0^{\pi/2}\sin^n x\,dx`, r: String.raw`\frac{\pi}{2}\int_0^\pi f(\sin x)dx,\qquad \frac{(n-1)!!}{n!!}\cdot\left(\frac{\pi}{2}\text{偶}/1\text{奇}\right)` },
      { l: String.raw`\text{极坐标面积 }A,\qquad \text{极坐标弧长 }s`, r: String.raw`\frac{1}{2}\int_\alpha^\beta\rho^2 d\theta,\qquad \int_\alpha^\beta\sqrt{\rho^2+(\rho')^2}d\theta` },
      { l: String.raw`\text{垫圈法 }V_x,\qquad \text{柱壳法 }V_y`, r: String.raw`\pi\int_a^b(R^2-r^2)dx,\qquad 2\pi\int_a^b x f(x)dx` },
      { l: String.raw`\int_1^{+\infty}\frac{dx}{x^p},\quad \int_a^b\frac{dx}{(x-a)^p},\quad \Gamma(n+1)`, r: String.raw`p>1\text{ 敛},\quad 0&lt;p&lt;1\text{ 敛},\quad \int_0^{+\infty}x^n e^{-x}dx=n!` }
    ]
  }
];

window.HOMEWORK_LIST = [
  { ch: '1.1', jump: 'kp-1-1-2', hot: 'S31 函数方程检验、S52 奇偶有理化、S69 迭代归纳', hw: 'Ex1.1A(P20): 3, 5(1,2,4), 6(3,4,9,10), 7(1,3), 11, 12, 14, 16, 17(2,3,5), 19(1,2,3,5); Ex1.1B: 4, 5' },
  { ch: '1.2', jump: 'kp-1-2-2', hot: '期中P48-8(3)、S44+58 递推、S51-53 Cauchy、S67 证 n^(1/n)→1', hw: 'Ex1.2A(P46): 4(2,3), 7(1,3,5,7,8), 8(3,4), 9(1,2), 10(1,2); 选做 Ex1.2B: 3, 4' },
  { ch: '1.3', jump: 'kp-1-3-1', hot: '课件红字标重：1.3A 4(7), 7(3,4,6,8,10)；1.3B 4(2,5,6)；期中P67-4', hw: 'Ex1.3A(P66): 3(2,4), 4(2,3,4,7), 6(2,4,5,7), 7(3,4,6,8,10); Ex1.3B: 2, 4(2,5,6)' },
  { ch: '1.4', jump: 'kp-1-4-1', hot: '期中P79-7(6)(7)、S19 (tan x - sin x)/x³ 反例、S26 和差化积', hw: 'Ex1.4A(P78): 3, 5(2,4), 6, 7(2,4,5,6)' },
  { ch: '1.5', jump: 'kp-1-5-1', hot: '期中P97 第10题 & 第(3)题跨间断点零点、S31-32 无穷区间有界', hw: 'Ex1.5A(P96): 4(3,4,6), 5(2,4,5,8), 6(5,6,7,8), 7(3), 8(2,4,6,10), 9(4,5,6), 10, 13(1,3)' },
  { ch: '2.1–2.2', jump: 'kp-2-2-1', hot: '期中P128-6(12) arcsin(1/x) 绝对值、2.1 S26、2.2 S8-9 & S25-26', hw: 'Ex2.1A: 2(2,4),3,6(2,4,6),7(1,6),10,11,12(1,3),14 | Ex2.2A(最重): 1(2,4,6,7,11,15),2(2,3,6),6(2,4,8,11,12,14,16,18,19,20),8(1,3,5)' },
  { ch: '2.3–2.5', jump: 'kp-2-3-2', hot: '期中P138-12、2.3 S13/15(2026阶)/17/18、2.4 S15 & 水箱、2.5 S11', hw: 'Ex2.3A: 1(1,4,6,8,9),2,6,7,8,9(1,3,5),12 | Ex2.4A: 1-2(2,4,6),3,5(2,4,6),6(1,3),8(3,4,5),9(1,4),10,12,14 | Ex2.5: 3(2,3,5),4(2,3,4),7,8(2,3)' },
  { ch: '3.1–3.3', jump: 'kp-3-3-2', hot: '加分题 3.1A 3,10；期中 3.1B 1, P182-2(8), 3.3A 8, 3.3B 2(中点泰勒!)', hw: 'Ex3.1A: 1,2,5-9; 3.1B: 1 | Ex3.2A: 2(1,4,6,8,10,12,14,17),4 | Ex3.3A: 1,4,7(2,3),8,9; 3.3B: 2' },
  { ch: '3.4–3.6', jump: 'kp-3-5-1', hot: '3.4A 第10题(建坐标系)、3.5 S16 凸性不等式、S17、S30 f\'\' 图像思考题', hw: 'Ex3.4A: 1(1,2),2(1,3,4),4(2,4,6),5,6(2,4),8(1,3),9(1,4),10 | Ex3.5A: 1(2,3,4),3(1),4(1,2),6 | Ex3.6A: 1(3,4)' },
  { ch: '4.1–4.4', jump: 'kp-4-3-1', hot: '4.2 S34 11模板 & 倒代换、4.3 S22/26/32、4.4 S19 ∫dx/(x⁴+1) & S20', hw: '4.1A: 3(2,4,6,8-10,12,13) | 4.2A: 1(5-9,12,13,15,20,22),2(3,6,10,13,14,17),3(2,3,5,7,11,16) | 4.3A: 1(1,3,7,9,12),2(1,3,4,9,12),4 | 4.4: 1,3,4,8,13' },
  { ch: '5.1–5.2', jump: 'kp-5-2-1', hot: '5.2 S15 思考题、S17 四错判、S26-27 ★EX、S28-35 全部补充大题！', hw: 'Ex5.1A: 1(2,3), 3(2), 6(2,4), 7 | Ex5.2A: 1(3,4), 3, 4, 5, 6(3,4,7,8,9), 7; Ex5.2B: 4' },
  { ch: '5.3', jump: 'kp-5-3-2', hot: 'S6 变限去 x 与思考题、S9 三角红框、S11 Ex5、S13 三恒等式、S21-23 Wallis、S25 补充题', hw: 'Ex5.3A: 1(4,5,8,9,10,12), 3(2,4), 5(4,5,7,8,12,15)' },
  { ch: '5.4', jump: 'kp-5-4-3', hot: 'S12-14 心形线/摆线面积、S20 勘误弧长、S28-29 楔形体切片、S40-44 摆线 Vx,Vy 与柱壳法！', hw: 'Ex5.4A: Area 1(2,4,5), 3, 4(1,2,4); Arc 6(2,3,5,7); Volume 8(1,3,4)' },
  { ch: '5.5', jump: 'kp-5-5-1', hot: 'S8/S16 双 p-准则、S13-14 内瑕点拆分、S17 混合型、S18-19 Gamma 函数 Γ(n+1)=n!', hw: 'Ex5.5A: 1(1,4,5,8,9,13,14); 3' }
];
