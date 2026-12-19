// 10 个就地内嵌交互式动态数学图解引擎（多实例隔离，直接嵌在对应考点正下方！）
window.InlineLabs = (function () {
  const activeTimers = new Set();

  function prepCanvas(canvas, fixedH) {
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(Math.floor(rect.width) || 740, 300);
    const h = fixedH || 320;
    canvas.style.height = h + 'px';
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    return { ctx, w, h };
  }

  function makeMapper(xMin, xMax, yMin, yMax, pad, w, h) {
    const plotW = w - pad.l - pad.r;
    const plotH = h - pad.t - pad.b;
    return {
      toX: x => pad.l + ((x - xMin) / (xMax - xMin)) * plotW,
      toY: y => pad.t + plotH - ((y - yMin) / (yMax - yMin)) * plotH,
      plotW, plotH, pad
    };
  }

  function drawGrid(ctx, m, xMin, xMax, yMin, yMax, xStep, yStep, w, h) {
    ctx.save();
    ctx.strokeStyle = '#eef2f7'; ctx.lineWidth = 1;
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + 1e-9; x += xStep) {
      const px = m.toX(x); ctx.beginPath(); ctx.moveTo(px, m.pad.t); ctx.lineTo(px, h - m.pad.b); ctx.stroke();
    }
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-9; y += yStep) {
      const py = m.toY(y); ctx.beginPath(); ctx.moveTo(m.pad.l, py); ctx.lineTo(w - m.pad.r, py); ctx.stroke();
    }
    ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.3;
    if (yMin <= 0 && yMax >= 0) { const y0 = m.toY(0); ctx.beginPath(); ctx.moveTo(m.pad.l, y0); ctx.lineTo(w - m.pad.r, y0); ctx.stroke(); }
    if (xMin <= 0 && xMax >= 0) { const x0 = m.toX(0); ctx.beginPath(); ctx.moveTo(x0, m.pad.t); ctx.lineTo(x0, h - m.pad.b); ctx.stroke(); }
    ctx.fillStyle = '#64748b'; ctx.font = '11px "Segoe UI", sans-serif'; ctx.textAlign = 'center';
    for (let x = Math.ceil(xMin / xStep) * xStep; x <= xMax + 1e-9; x += xStep) {
      if (Math.abs(x) < 1e-9) continue;
      ctx.fillText(Number(x.toFixed(2)).toString(), m.toX(x), h - m.pad.b + 14);
    }
    ctx.textAlign = 'right';
    for (let y = Math.ceil(yMin / yStep) * yStep; y <= yMax + 1e-9; y += yStep) {
      if (Math.abs(y) < 1e-9) continue;
      ctx.fillText(Number(y.toFixed(2)).toString(), m.pad.l - 6, m.toY(y) + 4);
    }
    ctx.restore();
  }

  function plotFn(ctx, m, fn, xMin, xMax, color, lw, samples = 480, yClip = 1e4) {
    ctx.save();
    ctx.beginPath(); ctx.rect(m.pad.l, m.pad.t, m.plotW, m.plotH); ctx.clip();
    ctx.strokeStyle = color; ctx.lineWidth = lw;
    let started = false, prevY = null;
    for (let i = 0; i <= samples; i++) {
      const x = xMin + (i / samples) * (xMax - xMin);
      const y = fn(x);
      if (!Number.isFinite(y) || Math.abs(y) > yClip) { started = false; prevY = null; continue; }
      const px = m.toX(x), py = m.toY(y);
      if (started && prevY !== null && Math.abs(py - prevY) > m.plotH * 0.65) { ctx.stroke(); ctx.beginPath(); started = false; }
      if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      prevY = py;
    }
    ctx.stroke(); ctx.restore();
  }

  const TITLES = {
    'lab-en': '🎬 动态图解：数列极限 ε-N 定义（拖动 ε 看门槛 N 如何把全部后缀锁进绿带）',
    'lab-ed': '🎬 动态图解：函数极限 ε-δ 定义（拖动 ε 看去心邻域 δ 如何自动收缩）',
    'lab-discont': '🎬 动态图解：四大间断点左右逼近扫描仪（含 1.5 原题 e^(1/(x-1)) 与 Heine 子列）',
    'lab-secant': '🎬 动态图解：导数几何意义——割线旋转成切线 & 尖角 |x| 不可导反例',
    'lab-diff': '🎬 动态图解：微分本质——真实增量 Δy = 线性主部 dy + 高阶误差 o(Δx)',
    'lab-mvt': '🎬 动态图解：罗尔 / 拉格朗日 / 柯西中值定理几何联动（自由拖动端点 a, b）',
    'lab-taylor': '🎬 动态图解：泰勒多项式逐阶“克隆”曲线（拖动阶数 n 看逼近过程与实时误差）',
    'lab-curve': '🎬 动态图解：单调/极值/拐点/渐近线 & 凹凸性国际口径连弦演示（f\'\'>0 下凸）',
    'lab-riemann': '🎬 动态图解：定积分黎曼和矩形加密逼近（蓝正红负，代数和直观看懂）',
    'lab-ftc': '🎬 动态图解：微积分第一基本定理——为什么面积导数 Φ\'(x) = 右边界高度 f(x)',
    'lab-solid': '🎬 动态图解：旋转体体积三法微元可视化（一键切换 圆盘 Disk / 垫圈 Washer / 柱壳 Shell）'
  };

  function mount(host, labId) {
    host.innerHTML = `
      <div class="inline-lab">
        <div class="inline-lab-head">${TITLES[labId] || '🎬 动态图解'}</div>
        <div class="lab-controls js-ctrl"></div>
        <div class="canvas-wrap"><canvas class="js-canvas"></canvas></div>
        <div class="lab-readout js-readout"></div>
      </div>
    `;
    const ctrl = host.querySelector('.js-ctrl');
    const canvas = host.querySelector('.js-canvas');
    const readout = host.querySelector('.js-readout');

    const builders = {
      'lab-en': mountEN,
      'lab-ed': mountED,
      'lab-discont': mountDiscont,
      'lab-secant': mountSecant,
      'lab-diff': mountDiff,
      'lab-mvt': mountMVT,
      'lab-taylor': mountTaylor,
      'lab-curve': mountCurve,
      'lab-riemann': mountRiemann,
      'lab-ftc': mountFTC,
      'lab-solid': mountSolid
    };
    if (builders[labId]) {
      const redraw = builders[labId](ctrl, canvas, readout);
      if (typeof redraw === 'function') {
        let resizeTimer = null;
        window.addEventListener('resize', () => {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(redraw, 120);
        });
      }
    }
  }

  // 1. ε-N
  function mountEN(ctrl, canvas, readout) {
    let eps = 0.36, playing = false, raf = null;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    function build() {
      ctrl.innerHTML = `
        <div class="ctrl-group"><span>误差带 ε = <b class="js-v">${eps.toFixed(2)}</b></span>
        <input type="range" class="js-r" min="0.06" max="0.90" step="0.02" value="${eps}"></div>
        <button class="play-btn ${playing?'playing':''} js-p">${playing?'⏸ 暂停':'▶ 自动压窄 ε'}</button>
      `;
      ctrl.querySelector('.js-r').oninput = e => { eps = +e.target.value; ctrl.querySelector('.js-v').textContent = eps.toFixed(2); draw(); };
      ctrl.querySelector('.js-p').onclick = () => { playing = !playing; build(); if (playing) tick(); else stop(); };
    }
    function tick() {
      if (!playing) return;
      eps -= 0.004; if (eps < 0.06) eps = 0.85;
      const r = ctrl.querySelector('.js-r'); if (r) { r.value = eps; ctrl.querySelector('.js-v').textContent = eps.toFixed(2); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function draw() {
      const { ctx, w, h } = prepCanvas(canvas, 270);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(0, 38, 0.2, 1.9, pad, w, h);
      const A = 1, N = Math.floor(1 / eps);
      ctx.fillStyle = 'rgba(16,185,129,0.14)';
      ctx.fillRect(pad.l, m.toY(A + eps), m.plotW, m.toY(A - eps) - m.toY(A + eps));
      drawGrid(ctx, m, 0, 38, 0.2, 1.9, 5, 0.2, w, h);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.4;
      [A + eps, A - eps].forEach(yv => { ctx.beginPath(); ctx.moveTo(pad.l, m.toY(yv)); ctx.lineTo(w - pad.r, m.toY(yv)); ctx.stroke(); });
      if (N <= 38) {
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(m.toX(N), pad.t); ctx.lineTo(m.toX(N), h - pad.b); ctx.stroke();
        ctx.fillStyle = '#2563eb'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(`门槛 N = ${N}`, m.toX(N) + 6, pad.t + 16);
      }
      ctx.setLineDash([]);
      for (let n = 1; n <= 36; n++) {
        const val = 1 + Math.pow(-1, n) / n;
        ctx.beginPath(); ctx.arc(m.toX(n), m.toY(val), n > N ? 4.4 : 4.8, 0, Math.PI * 2);
        ctx.fillStyle = n > N ? '#059669' : '#e11d48'; ctx.fill();
      }
      readout.innerHTML = `数列 <b>aₙ = 1 + (-1)ⁿ/n → 1</b>：你把绿带压到 <b>ε = ${eps.toFixed(2)}</b>，门槛 <b>N = ⌊1/ε⌋ = ${N}</b>。蓝线右边<strong>全部 n &gt; ${N} 的绿点</strong>都落进误差带 (1-ε, 1+ε)，外面至多只有有限个红点！`;
    }
    build(); draw(); return draw;
  }

  // 2. ε-δ
  function mountED(ctrl, canvas, readout) {
    let eps = 0.80, playing = false, raf = null;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    function build() {
      ctrl.innerHTML = `
        <div class="ctrl-group"><span>误差带 ε = <b class="js-v">${eps.toFixed(2)}</b></span>
        <input type="range" class="js-r" min="0.08" max="1.40" step="0.02" value="${eps}"></div>
        <button class="play-btn ${playing?'playing':''} js-p">${playing?'⏸ 暂停':'▶ 自动压窄 ε'}</button>
      `;
      ctrl.querySelector('.js-r').oninput = e => { eps = +e.target.value; ctrl.querySelector('.js-v').textContent = eps.toFixed(2); draw(); };
      ctrl.querySelector('.js-p').onclick = () => { playing = !playing; build(); if (playing) tick(); else stop(); };
    }
    function tick() {
      if (!playing) return;
      eps -= 0.007; if (eps < 0.08) eps = 1.35;
      const r = ctrl.querySelector('.js-r'); if (r) { r.value = eps; ctrl.querySelector('.js-v').textContent = eps.toFixed(2); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function draw() {
      const { ctx, w, h } = prepCanvas(canvas, 290);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(0.2, 3.6, 0, 8, pad, w, h);
      const A = 4, x0 = 2, dEx = Math.sqrt(A + eps) - x0, dSafe = Math.min(1, eps / 5);
      ctx.fillStyle = 'rgba(16,185,129,0.14)';
      ctx.fillRect(pad.l, m.toY(A + eps), m.plotW, m.toY(A - eps) - m.toY(A + eps));
      ctx.fillStyle = 'rgba(37,99,235,0.11)';
      ctx.fillRect(m.toX(x0 - dEx), pad.t, m.toX(x0 + dEx) - m.toX(x0 - dEx), m.plotH);
      drawGrid(ctx, m, 0.2, 3.6, 0, 8, 0.5, 1, w, h);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.3;
      [A + eps, A - eps].forEach(yv => { ctx.beginPath(); ctx.moveTo(pad.l, m.toY(yv)); ctx.lineTo(w - pad.r, m.toY(yv)); ctx.stroke(); });
      ctx.strokeStyle = '#2563eb';
      [x0 - dEx, x0 + dEx].forEach(xv => { ctx.beginPath(); ctx.moveTo(m.toX(xv), pad.t); ctx.lineTo(m.toX(xv), h - pad.b); ctx.stroke(); });
      ctx.setLineDash([]);
      plotFn(ctx, m, x => x * x, 0.2, 3.6, '#64748b', 2);
      plotFn(ctx, m, x => x * x, x0 - dEx, x0 + dEx, '#059669', 3.4);
      ctx.beginPath(); ctx.arc(m.toX(x0), m.toY(A), 6, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = '#2563eb'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(`去心邻域 δ=${dEx.toFixed(3)}`, m.toX(x0) - 46, pad.t + 16);
      readout.innerHTML = `函数 <b>f(x)=x² (x→2)</b>：给定 <b>ε = ${eps.toFixed(2)}</b>，找到去心邻域半径 <b>δ = ${dEx.toFixed(3)}</b>（课件放大法取安全值 <code>min(1, ε/5)=${dSafe.toFixed(3)}</code>），绿色加粗曲线全锁死在绿带内；<strong>红空心圆</strong>提醒：x=2 本身取啥值都无所谓！`;
    }
    build(); draw(); return draw;
  }

  // 3. Discontinuities
  function mountDiscont(ctrl, canvas, readout) {
    let type = 'rem', dist = 0.65, playing = false, raf = null;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    const presets = {
      rem: { name: '可去: sin(x)/x @ 0', x0: 0, xMin: -5, xMax: 5, yMin: -0.6, yMax: 1.5, fn: x => Math.abs(x)<1e-6?NaN:Math.sin(x)/x,
        info: (fl, fr) => `<strong>第一类·可去间断点：</strong> 左逼近 <b>${fl.toFixed(4)} → 1</b>，右逼近 <b>${fr.toFixed(4)} → 1</b>，左右存在且相等（仅在 x=0 挖空），补定义 f(0)=1 即连续。` },
      jump: { name: '跳跃: sgn(x) @ 0', x0: 0, xMin: -3, xMax: 3, yMin: -1.6, yMax: 1.6, fn: x => Math.abs(x)<1e-6?NaN:(x>0?1:-1),
        info: (fl, fr) => `<strong>第一类·跳跃间断点：</strong> 左极限 <b>${fl.toFixed(2)}</b> ≠ 右极限 <b>${fr.toFixed(2)}</b>，左右极限都存在但不相等。` },
      inf: { name: '无穷: e^(1/(x-1)) @ 1', x0: 1, xMin: -1.5, xMax: 3.2, yMin: -0.5, yMax: 8, fn: x => Math.abs(x-1)<1e-4?NaN:Math.exp(1/(x-1)),
        info: (fl, fr) => `<strong>第二类·无穷间断点（1.5 S21 原题！）：</strong> 左侧平稳趋于 <b>${fl.toFixed(4)} → 0</b>，但右侧飙到 <b>${fr>999?'+∞':fr.toFixed(2)} → +∞</b>！只要一侧极限不存在就是第二类！` },
      osc: { name: '振荡: sin(1/x) @ 0', x0: 0, xMin: -1.2, xMax: 1.2, yMin: -1.4, yMax: 1.4, fn: x => Math.abs(x)<1e-5?NaN:Math.sin(1/x),
        info: (fl, fr) => `<strong>第二类·振荡间断点：</strong> 左=${fl.toFixed(3)}，右=${fr.toFixed(3)} 剧烈震荡。红点子列恒为 <b>+1</b>、蓝点子列恒为 <b>-1</b>，即 Heine 定理证极限不存在！` }
    };
    function build() {
      ctrl.innerHTML = Object.keys(presets).map(k => `<button class="mode-btn ${type===k?'active':''}" data-k="${k}">${presets[k].name}</button>`).join('') +
        `<div class="ctrl-group"><span>距离 h=<b class="js-v">${dist.toFixed(3)}</b></span><input type="range" class="js-r" min="0.02" max="1.0" step="0.01" value="${dist}"></div>
         <button class="play-btn ${playing?'playing':''} js-p">${playing?'⏸ 暂停':'▶ 动态逼近'}</button>`;
      ctrl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { type = b.dataset.k; dist = type==='osc'?0.5:0.7; playing = false; stop(); build(); draw(); });
      ctrl.querySelector('.js-r').oninput = e => { dist = +e.target.value; ctrl.querySelector('.js-v').textContent = dist.toFixed(3); draw(); };
      ctrl.querySelector('.js-p').onclick = () => { playing = !playing; build(); if (playing) tick(); else stop(); };
    }
    function tick() {
      if (!playing) return;
      dist *= 0.985; if (dist < 0.02) dist = 0.9;
      const r = ctrl.querySelector('.js-r'); if (r) { r.value = dist; ctrl.querySelector('.js-v').textContent = dist.toFixed(3); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function draw() {
      const p = presets[type];
      const { ctx, w, h } = prepCanvas(canvas, 300);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(p.xMin, p.xMax, p.yMin, p.yMax, pad, w, h);
      drawGrid(ctx, m, p.xMin, p.xMax, p.yMin, p.yMax, type==='osc'?0.4:1, type==='inf'?2:0.5, w, h);
      ctx.setLineDash([5, 4]); ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(m.toX(p.x0), pad.t); ctx.lineTo(m.toX(p.x0), h - pad.b); ctx.stroke(); ctx.setLineDash([]);
      plotFn(ctx, m, p.fn, p.xMin, p.xMax, '#2563eb', 2.2, type==='osc'?1300:600, 100);
      if (type === 'rem') { ctx.beginPath(); ctx.arc(m.toX(0), m.toY(1), 6, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill(); ctx.strokeStyle='#e11d48'; ctx.lineWidth=2.4; ctx.stroke(); }
      else if (type === 'jump') {
        [1,-1].forEach(yv => { ctx.beginPath(); ctx.arc(m.toX(0), m.toY(yv), 5, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill(); ctx.strokeStyle='#2563eb'; ctx.lineWidth=2; ctx.stroke(); });
        ctx.beginPath(); ctx.arc(m.toX(0), m.toY(0), 5, 0, Math.PI*2); ctx.fillStyle='#2563eb'; ctx.fill();
      } else if (type === 'osc') {
        for (let k=0; k<=6; k++) {
          const x1=1/(2*k*Math.PI+Math.PI/2), x2=1/(2*k*Math.PI+3*Math.PI/2);
          if (x1<=p.xMax) { ctx.beginPath(); ctx.arc(m.toX(x1), m.toY(1), 4.2, 0, Math.PI*2); ctx.fillStyle='#e11d48'; ctx.fill(); }
          if (x2<=p.xMax) { ctx.beginPath(); ctx.arc(m.toX(x2), m.toY(-1), 4.2, 0, Math.PI*2); ctx.fillStyle='#0284c7'; ctx.fill(); }
        }
      }
      const fl = p.fn(p.x0 - dist), fr = p.fn(p.x0 + dist);
      if (Number.isFinite(fl) && fl <= p.yMax && fl >= p.yMin) { ctx.beginPath(); ctx.arc(m.toX(p.x0-dist), m.toY(fl), 6, 0, Math.PI*2); ctx.fillStyle='#d97706'; ctx.fill(); }
      if (Number.isFinite(fr) && fr <= p.yMax && fr >= p.yMin) { ctx.beginPath(); ctx.arc(m.toX(p.x0+dist), m.toY(fr), 6, 0, Math.PI*2); ctx.fillStyle='#059669'; ctx.fill(); }
      readout.innerHTML = p.info(fl, fr);
    }
    build(); draw(); return draw;
  }

  // 4. Secant -> Tangent + |x| counterexample (2.1.1)
  function mountSecant(ctrl, canvas, readout) {
    let key = 'quad', dx = 1.2, playing = false, raf = null;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    const fns = {
      quad: { name: '光滑曲线: y = 0.5x² (@ x₀=1)', x0: 1, f: x => 0.5*x*x, df: x => x, xMin: -2, xMax: 3.4, yMin: -0.5, yMax: 5.2 },
      abs:  { name: '不可导反例: y = |x| (@ x₀=0)', x0: 0, f: x => Math.abs(x), df: () => NaN, xMin: -2.6, xMax: 2.6, yMin: -0.4, yMax: 2.8 }
    };
    function build() {
      ctrl.innerHTML = Object.keys(fns).map(k => `<button class="mode-btn ${key===k?'active':''}" data-k="${k}">${fns[k].name}</button>`).join('') +
        `<div class="ctrl-group"><span>Δx = <b class="js-v">${dx.toFixed(2)}</b></span><input type="range" class="js-r" min="-1.6" max="1.6" step="0.04" value="${dx}"></div>
         <button class="play-btn ${playing?'playing':''} js-p">${playing?'⏸ 暂停':'▶ Δx → 0'}</button>`;
      ctrl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { key = b.dataset.k; dx = 1.2; playing = false; stop(); build(); draw(); });
      ctrl.querySelector('.js-r').oninput = e => { dx = +e.target.value; if (Math.abs(dx)<0.04) dx = dx>=0?0.04:-0.04; ctrl.querySelector('.js-v').textContent = dx.toFixed(2); draw(); };
      ctrl.querySelector('.js-p').onclick = () => { playing = !playing; build(); if (playing) tick(); else stop(); };
    }
    function tick() {
      if (!playing) return;
      dx *= 0.968; if (Math.abs(dx) < 0.04) dx = key==='abs' ? -dx*25 : 1.3;
      const r = ctrl.querySelector('.js-r'); if (r) { r.value = dx; ctrl.querySelector('.js-v').textContent = dx.toFixed(2); }
      draw(); raf = requestAnimationFrame(tick);
    }
    function draw() {
      const c = fns[key], x0 = c.x0, y0 = c.f(x0), x1 = x0 + dx, y1 = c.f(x1);
      const { ctx, w, h } = prepCanvas(canvas, 285);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(c.xMin, c.xMax, c.yMin, c.yMax, pad, w, h);
      drawGrid(ctx, m, c.xMin, c.xMax, c.yMin, c.yMax, 1, 1, w, h);
      plotFn(ctx, m, c.f, c.xMin, c.xMax, '#0f172a', 2.4);
      const sec = (y1 - y0) / dx, slope = c.df(x0);
      ctx.save(); ctx.setLineDash([6,4]); ctx.strokeStyle = '#ea580c'; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.moveTo(m.toX(c.xMin), m.toY(y0 + sec*(c.xMin-x0))); ctx.lineTo(m.toX(c.xMax), m.toY(y0 + sec*(c.xMax-x0))); ctx.stroke(); ctx.restore();
      if (Number.isFinite(slope)) {
        ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(m.toX(c.xMin), m.toY(y0 + slope*(c.xMin-x0))); ctx.lineTo(m.toX(c.xMax), m.toY(y0 + slope*(c.xMax-x0))); ctx.stroke();
        readout.innerHTML = `橙虚线（割线斜率 <b>Δy/Δx = ${sec.toFixed(4)}</b>）随着 Δx→0 平滑旋转重合到蓝实线（切线斜率 <b>f'(1) = ${slope.toFixed(4)}</b>）！`;
      } else {
        readout.innerHTML = `<strong>尖角不可导演示：</strong> 把 Δx 拖过 0 试试！右侧割线斜率恒为 <b>+1</b>，左侧瞬间翻成 <b>-1</b>，左右导数不等所以不可导！（当前斜率 = <b>${sec.toFixed(2)}</b>）`;
      }
      [[x0,y0,'#2563eb'],[x1,y1,'#ea580c']].forEach(([px,py,col]) => { ctx.beginPath(); ctx.arc(m.toX(px), m.toY(py), 5.5, 0, Math.PI*2); ctx.fillStyle=col; ctx.fill(); });
    }
    build(); draw(); return draw;
  }

  // 5. Differential Δy vs dy vs o(Δx) (2.5.1)
  function mountDiff(ctrl, canvas, readout) {
    let x0 = 0.8, dx = 0.9;
    function build() {
      ctrl.innerHTML = `
        <div class="ctrl-group"><span>切点 x₀ = <b class="js-x0">${x0.toFixed(2)}</b></span><input type="range" class="js-rx0" min="-0.6" max="1.6" step="0.05" value="${x0}"></div>
        <div class="ctrl-group"><span>增量 Δx = <b class="js-dx">${dx.toFixed(2)}</b></span><input type="range" class="js-rdx" min="0.12" max="1.4" step="0.04" value="${dx}"></div>
      `;
      ctrl.querySelector('.js-rx0').oninput = e => { x0 = +e.target.value; ctrl.querySelector('.js-x0').textContent = x0.toFixed(2); draw(); };
      ctrl.querySelector('.js-rdx').oninput = e => { dx = +e.target.value; ctrl.querySelector('.js-dx').textContent = dx.toFixed(2); draw(); };
    }
    function draw() {
      const f = x => Math.exp(0.75 * x), df = x => 0.75 * Math.exp(0.75 * x);
      const { ctx, w, h } = prepCanvas(canvas, 290);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(-1.2, 3.3, 0, 10, pad, w, h);
      drawGrid(ctx, m, -1.2, 3.3, 0, 10, 0.5, 2, w, h);
      plotFn(ctx, m, f, -1.2, 3.3, '#0f172a', 2.4);
      const y0 = f(x0), sl = df(x0), x1 = x0 + dx, y1 = f(x1), yTan = y0 + sl * dx;
      ctx.strokeStyle = '#2563eb'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(m.toX(-1.2), m.toY(y0 + sl*(-1.2-x0))); ctx.lineTo(m.toX(3.3), m.toY(y0 + sl*(3.3-x0))); ctx.stroke();
      ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(m.toX(x0), m.toY(y0)); ctx.lineTo(m.toX(x1), m.toY(y0)); ctx.stroke();
      ctx.strokeStyle = '#059669'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(m.toX(x1), m.toY(y0)); ctx.lineTo(m.toX(x1), m.toY(yTan)); ctx.stroke();
      ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(m.toX(x1), m.toY(yTan)); ctx.lineTo(m.toX(x1), m.toY(y1)); ctx.stroke();
      const dyTot = y1 - y0, dyLin = yTan - y0, err = dyTot - dyLin;
      ctx.fillStyle = '#059669'; ctx.font = 'bold 12px sans-serif'; ctx.fillText(`dy=${dyLin.toFixed(3)}`, m.toX(x1)+7, (m.toY(y0)+m.toY(yTan))/2+4);
      ctx.fillStyle = '#e11d48'; ctx.fillText(`o(Δx)=${err.toFixed(3)}`, m.toX(x1)+7, (m.toY(yTan)+m.toY(y1))/2+4);
      ctx.beginPath(); ctx.arc(m.toX(x0), m.toY(y0), 5, 0, Math.PI*2); ctx.fillStyle='#2563eb'; ctx.fill();
      ctx.beginPath(); ctx.arc(m.toX(x1), m.toY(y1), 5, 0, Math.PI*2); ctx.fillStyle='#e11d48'; ctx.fill();
      readout.innerHTML = `真实增量 <b>Δy = ${dyTot.toFixed(4)}</b> = <span style="color:#059669;font-weight:700">绿色切线增量 dy = ${dyLin.toFixed(4)}</span> + <span style="color:#e11d48;font-weight:700">红色误差 o(Δx) = ${err.toFixed(4)}</span>。把 Δx 拖小看：<code>o(Δx)/Δx = ${(err/dx).toFixed(4)} → 0</code>，所以局部直接用切线近似曲线！`;
    }
    build(); draw(); return draw;
  }

  // 6. Three MVTs (3.1.1)
  function mountMVT(ctrl, canvas, readout) {
    let mode = 'lagrange', a = -0.8, b = 2.6;
    function solveXi(df, target, lo, hi) {
      let best = (lo+hi)/2, bestErr = Infinity;
      for (let i=1; i<400; i++) { const t = lo + i/400*(hi-lo), err = Math.abs(df(t)-target); if (err<bestErr) { bestErr=err; best=t; } }
      return best;
    }
    function build() {
      const minA = mode==='cauchy'?0.1:-1.5, maxB = mode==='cauchy'?2.9:3.2;
      ctrl.innerHTML = `
        <button class="mode-btn ${mode==='rolle'?'active':''}" data-m="rolle">罗尔定理</button>
        <button class="mode-btn ${mode==='lagrange'?'active':''}" data-m="lagrange">拉格朗日</button>
        <button class="mode-btn ${mode==='cauchy'?'active':''}" data-m="cauchy">柯西参数曲线</button>
        <div class="ctrl-group"><span>a=<b class="js-a">${a.toFixed(2)}</b></span><input type="range" class="js-ra" min="${minA}" max="${maxB-0.5}" step="0.05" value="${a}"></div>
        <div class="ctrl-group"><span>b=<b class="js-b">${b.toFixed(2)}</b></span><input type="range" class="js-rb" min="${minA+0.5}" max="${maxB}" step="0.05" value="${b}"></div>
      `;
      ctrl.querySelectorAll('[data-m]').forEach(btn => btn.onclick = () => { mode = btn.dataset.m; a = mode==='cauchy'?0.25:-0.8; b = mode==='cauchy'?2.45:2.6; build(); draw(); });
      ctrl.querySelector('.js-ra').oninput = e => { a = +e.target.value; if (a>=b-0.35){b=a+0.35;ctrl.querySelector('.js-rb').value=b;ctrl.querySelector('.js-b').textContent=b.toFixed(2);} ctrl.querySelector('.js-a').textContent=a.toFixed(2); draw(); };
      ctrl.querySelector('.js-rb').oninput = e => { b = +e.target.value; if (b<=a+0.35){a=b-0.35;ctrl.querySelector('.js-ra').value=a;ctrl.querySelector('.js-a').textContent=a.toFixed(2);} ctrl.querySelector('.js-b').textContent=b.toFixed(2); draw(); };
    }
    function draw() {
      const { ctx, w, h } = prepCanvas(canvas, 300);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      if (mode !== 'cauchy') {
        const m = makeMapper(-2, 3.6, -2.2, 3.5, pad, w, h);
        drawGrid(ctx, m, -2, 3.6, -2.2, 3.5, 1, 1, w, h);
        const f = mode==='rolle' ? (x => 1 - 0.32*(x-a)*(x-b)*(0.28*x+1.1)) : (x => 0.25*x*x*x - 0.55*x*x - 0.35*x + 1.2);
        const df = x => (f(x+1e-4)-f(x-1e-4))/2e-4;
        plotFn(ctx, m, f, -2, 3.6, '#0f172a', 2.2);
        plotFn(ctx, m, f, a, b, '#2563eb', 3.4);
        const fa=f(a), fb=f(b), sl=(fb-fa)/(b-a), xi=solveXi(df, sl, a, b), fxi=f(xi);
        ctx.setLineDash([6,4]); ctx.strokeStyle='#d97706'; ctx.lineWidth=2.2;
        ctx.beginPath(); ctx.moveTo(m.toX(a), m.toY(fa)); ctx.lineTo(m.toX(b), m.toY(fb)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle='#059669'; ctx.lineWidth=2.4;
        ctx.beginPath(); ctx.moveTo(m.toX(xi-1), m.toY(fxi-sl)); ctx.lineTo(m.toX(xi+1), m.toY(fxi+sl)); ctx.stroke();
        [[a,fa,'#d97706','A'],[b,fb,'#d97706','B'],[xi,fxi,'#059669','ξ']].forEach(([px,py,col,lbl]) => {
          ctx.beginPath(); ctx.arc(m.toX(px), m.toY(py), 5.5, 0, Math.PI*2); ctx.fillStyle=col; ctx.fill();
          ctx.fillStyle=col; ctx.font='bold 12px sans-serif'; ctx.fillText(lbl, m.toX(px)+7, m.toY(py)-7);
        });
        readout.innerHTML = mode==='rolle'
          ? `<strong>罗尔定理：</strong> 两端等高 f(a)=f(b)=1，中间点 <b>ξ = ${xi.toFixed(3)}</b> 处绿色切线完全水平，即 <b>f'(ξ) = 0</b>！`
          : `<strong>拉格朗日中值定理：</strong> 橙色弦 AB 斜率 = <b>${sl.toFixed(3)}</b>，绿色切线在 <b>ξ = ${xi.toFixed(3)}</b> 处与弦平行，f'(ξ) = <b>${df(xi).toFixed(3)}</b>！`;
      } else {
        const m = makeMapper(-2.6, 2.6, -0.5, 2.4, pad, w, h);
        drawGrid(ctx, m, -2.6, 2.6, -0.5, 2.4, 1, 0.5, w, h);
        const gx = t => 2.1*Math.cos(t), fy = t => 1.6*Math.sin(t)+0.35*Math.sin(2*t);
        const dgx = t => -2.1*Math.sin(t), dfy = t => 1.6*Math.cos(t)+0.7*Math.cos(2*t);
        ctx.strokeStyle='#94a3b8'; ctx.lineWidth=2; ctx.beginPath();
        for (let i=0;i<=180;i++){const t=i/180*Math.PI; const px=m.toX(gx(t)),py=m.toY(fy(t)); i?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.stroke();
        ctx.strokeStyle='#2563eb'; ctx.lineWidth=3.2; ctx.beginPath();
        for (let i=0;i<=140;i++){const t=a+i/140*(b-a); const px=m.toX(gx(t)),py=m.toY(fy(t)); i?ctx.lineTo(px,py):ctx.moveTo(px,py);} ctx.stroke();
        const xa=gx(a),ya=fy(a),xb=gx(b),yb=fy(b), sl=(yb-ya)/(xb-xa), xi=solveXi(t=>dfy(t)/dgx(t), sl, a, b), xxi=gx(xi), yxi=fy(xi);
        ctx.setLineDash([6,4]); ctx.strokeStyle='#d97706'; ctx.lineWidth=2.2;
        ctx.beginPath(); ctx.moveTo(m.toX(xa), m.toY(ya)); ctx.lineTo(m.toX(xb), m.toY(yb)); ctx.stroke(); ctx.setLineDash([]);
        ctx.strokeStyle='#059669'; ctx.lineWidth=2.4;
        ctx.beginPath(); ctx.moveTo(m.toX(xxi-0.8), m.toY(yxi-sl*0.8)); ctx.lineTo(m.toX(xxi+0.8), m.toY(yxi+sl*0.8)); ctx.stroke();
        [[xa,ya,'#d97706','t=a'],[xb,yb,'#d97706','t=b'],[xxi,yxi,'#059669','t=ξ']].forEach(([px,py,col,lbl])=>{
          ctx.beginPath(); ctx.arc(m.toX(px), m.toY(py), 5.5, 0, Math.PI*2); ctx.fillStyle=col; ctx.fill();
          ctx.fillStyle=col; ctx.font='bold 12px sans-serif'; ctx.fillText(lbl, m.toX(px)+7, m.toY(py)-7);
        });
        readout.innerHTML = `<strong>柯西中值定理（参数曲线 3.1 S27）：</strong> 端点弦斜率 = <b>${sl.toFixed(3)}</b>，参数 <b>ξ = ${xi.toFixed(3)}</b> 处切线斜率 <code>f'(ξ)/g'(ξ) = ${(dfy(xi)/dgx(xi)).toFixed(3)}</code> 与弦平行！`;
      }
    }
    build(); draw(); return draw;
  }

  // 7. Taylor (3.3.1)
  function mountTaylor(ctrl, canvas, readout) {
    let fnKey = 'sin', deg = 3, probe = 1.5, playing = false, raf = null, lastT = 0;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    const fact = n => { let r = 1; for (let i=2;i<=n;i++) r*=i; return r; };
    const fns = {
      sin: { name:'sin x', xMin:-5.5, xMax:5.5, yMin:-2.5, yMax:2.5, f:x=>Math.sin(x), P:(x,n)=>{let s=0;for(let k=0;2*k+1<=n;k++)s+=Math.pow(-1,k)*Math.pow(x,2*k+1)/fact(2*k+1);return s;} },
      cos: { name:'cos x', xMin:-5.5, xMax:5.5, yMin:-2.5, yMax:2.5, f:x=>Math.cos(x), P:(x,n)=>{let s=0;for(let k=0;2*k<=n;k++)s+=Math.pow(-1,k)*Math.pow(x,2*k)/fact(2*k);return s;} },
      exp: { name:'eˣ', xMin:-3, xMax:3, yMin:-1, yMax:10, f:x=>Math.exp(x), P:(x,n)=>{let s=0;for(let k=0;k<=n;k++)s+=Math.pow(x,k)/fact(k);return s;} },
      ln:  { name:'ln(1+x)', xMin:-1.1, xMax:2.2, yMin:-2.6, yMax:1.6, f:x=>x<=-1?NaN:Math.log(1+x), P:(x,n)=>{let s=0;for(let k=1;k<=n;k++)s+=Math.pow(-1,k-1)*Math.pow(x,k)/k;return s;} }
    };
    function build() {
      ctrl.innerHTML = Object.keys(fns).map(k => `<button class="mode-btn ${fnKey===k?'active':''}" data-k="${k}">${fns[k].name}</button>`).join('') +
        `<div class="ctrl-group"><span>阶数 n=<b class="js-n">${deg}</b></span><input type="range" class="js-rn" min="1" max="11" step="1" value="${deg}"></div>
         <div class="ctrl-group"><span>测点 x=<b class="js-p">${probe.toFixed(2)}</b></span><input type="range" class="js-rp" min="-3" max="3" step="0.1" value="${probe}"></div>
         <button class="play-btn ${playing?'playing':''} js-play">${playing?'⏸ 暂停':'▶ 逐阶生长'}</button>`;
      ctrl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { fnKey=b.dataset.k; probe=fnKey==='ln'?0.6:1.5; playing=false; stop(); build(); draw(); });
      ctrl.querySelector('.js-rn').oninput = e => { deg=+e.target.value; ctrl.querySelector('.js-n').textContent=deg; draw(); };
      ctrl.querySelector('.js-rp').oninput = e => { probe=+e.target.value; ctrl.querySelector('.js-p').textContent=probe.toFixed(2); draw(); };
      ctrl.querySelector('.js-play').onclick = () => { playing=!playing; build(); if (playing) tick(); else stop(); };
    }
    function tick(ts) {
      if (!playing) return;
      if (!lastT || ts - lastT > 620) { deg = deg>=11?1:deg+1; lastT = ts; const r=ctrl.querySelector('.js-rn'); if(r){r.value=deg;ctrl.querySelector('.js-n').textContent=deg;} draw(); }
      raf = requestAnimationFrame(tick);
    }
    function draw() {
      const cfg = fns[fnKey];
      const { ctx, w, h } = prepCanvas(canvas, 300);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(cfg.xMin, cfg.xMax, cfg.yMin, cfg.yMax, pad, w, h);
      drawGrid(ctx, m, cfg.xMin, cfg.xMax, cfg.yMin, cfg.yMax, 1, 1, w, h);
      plotFn(ctx, m, cfg.f, cfg.xMin, cfg.xMax, '#0f172a', 2.6);
      plotFn(ctx, m, x => cfg.P(x, deg), cfg.xMin, cfg.xMax, '#e11d48', 2.3, 460, 50);
      const px = Math.max(cfg.xMin+0.15, Math.min(cfg.xMax-0.15, probe));
      const fv = cfg.f(px), pv = cfg.P(px, deg);
      if (Number.isFinite(fv) && Number.isFinite(pv)) {
        ctx.strokeStyle='#d97706'; ctx.lineWidth=3;
        ctx.beginPath(); ctx.moveTo(m.toX(px), m.toY(Math.max(cfg.yMin,Math.min(cfg.yMax,fv)))); ctx.lineTo(m.toX(px), m.toY(Math.max(cfg.yMin,Math.min(cfg.yMax,pv)))); ctx.stroke();
        readout.innerHTML = `<b>黑线：${cfg.name}</b> ｜ <b style="color:#e11d48">红线：${deg} 阶多项式 P<sub>${deg}</sub>(x)</b> ｜ 在 x=${px.toFixed(2)} 处绝对误差 <b>|R<sub>${deg}</sub>(x)| = ${Math.abs(fv-pv).toExponential(2)}</b>。${fnKey==='ln'?'（注意 x>1 时多项式必然发散！）':''}`;
      }
    }
    build(); draw(); return draw;
  }

  // 8. Curve Sketching + Convexity (3.5.1)
  function mountCurve(ctrl, canvas, readout) {
    let key = 'cubic', x = 0.4;
    const curves = {
      cubic: { name:'期中例4: x³-3x²+1', xMin:-1.4, xMax:3.4, yMin:-4.2, yMax:3.2, f:x=>x*x*x-3*x*x+1, df:x=>3*x*x-6*x, d2f:x=>6*x-6, asym:[], infl:[[1,-1]], ext:[[0,1,'极大'],[2,-3,'极小']] },
      normal: { name:'3.6 正态密度', xMin:-3.5, xMax:3.5, yMin:-0.1, yMax:0.52, f:x=>Math.exp(-0.5*x*x)/Math.sqrt(2*Math.PI), df:x=>-x*Math.exp(-0.5*x*x)/Math.sqrt(2*Math.PI), d2f:x=>(x*x-1)*Math.exp(-0.5*x*x)/Math.sqrt(2*Math.PI), asym:[{type:'h',v:0,label:'水平 y=0'}], infl:[[-1,Math.exp(-0.5)/Math.sqrt(2*Math.PI)],[1,Math.exp(-0.5)/Math.sqrt(2*Math.PI)]], ext:[[0,1/Math.sqrt(2*Math.PI),'极大']] },
      rational: { name:'3.6 含斜渐近线', xMin:-4, xMax:6.5, yMin:-5.5, yMax:3.5, f:x=>Math.abs(x-1)<0.03?NaN:(x-3)*(x-3)/(4*(x-1)), df:x=>(x-3)*(x+1)/(4*(x-1)*(x-1)), d2f:x=>2/Math.pow(x-1,3), asym:[{type:'v',v:1,label:'铅直 x=1'},{type:'o',k:0.25,b:-1.25,label:'斜渐近线 y=¼x-5/4'}], infl:[], ext:[[-1,-2,'极大'],[3,0,'极小']] },
      cusp: { name:'3.5 尖点 (x-1)x^(2/3)', xMin:-1.4, xMax:2, yMin:-1.2, yMax:1.5, f:x=>(x-1)*Math.pow(x*x,1/3), df:x=>Math.abs(x)<1e-4?NaN:(5*x-2)/(3*Math.cbrt(x)), d2f:x=>Math.abs(x)<1e-4?NaN:2*(5*x+1)/(9*Math.pow(Math.abs(x),4/3)), asym:[], infl:[[-0.2,-1.2*Math.pow(0.04,1/3)]], ext:[[0,0,'尖点极大'],[0.4,-0.6*Math.pow(0.16,1/3),'极小']] }
    };
    function build() {
      const c = curves[key];
      ctrl.innerHTML = Object.keys(curves).map(k => `<button class="mode-btn ${key===k?'active':''}" data-k="${k}">${curves[k].name}</button>`).join('') +
        `<div class="ctrl-group"><span>扫描 x=<b class="js-v">${x.toFixed(2)}</b></span><input type="range" class="js-r" min="${c.xMin+0.25}" max="${c.xMax-0.25}" step="0.05" value="${x}"></div>`;
      ctrl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { key=b.dataset.k; x=key==='rational'?2.5:(key==='cusp'?-0.5:0.4); build(); draw(); });
      ctrl.querySelector('.js-r').oninput = e => { x=+e.target.value; ctrl.querySelector('.js-v').textContent=x.toFixed(2); draw(); };
    }
    function draw() {
      const c = curves[key];
      const { ctx, w, h } = prepCanvas(canvas, 310);
      const pad = { l: 48, r: 20, t: 20, b: 32 };
      const m = makeMapper(c.xMin, c.xMax, c.yMin, c.yMax, pad, w, h);
      drawGrid(ctx, m, c.xMin, c.xMax, c.yMin, c.yMax, 1, key==='normal'?0.1:1, w, h);
      ctx.save(); ctx.setLineDash([6,4]); ctx.strokeStyle='#7c3aed'; ctx.lineWidth=1.6;
      c.asym.forEach(a => {
        ctx.beginPath();
        if (a.type==='v'){ctx.moveTo(m.toX(a.v),pad.t);ctx.lineTo(m.toX(a.v),h-pad.b);}
        else if (a.type==='h'){ctx.moveTo(pad.l,m.toY(a.v));ctx.lineTo(w-pad.r,m.toY(a.v));}
        else {ctx.moveTo(m.toX(c.xMin),m.toY(a.k*c.xMin+a.b));ctx.lineTo(m.toX(c.xMax),m.toY(a.k*c.xMax+a.b));}
        ctx.stroke();
      }); ctx.restore();
      plotFn(ctx, m, c.f, c.xMin, c.xMax, '#0f172a', 2.5, 650, 30);
      c.ext.forEach(([ex,ey,lbl]) => { ctx.beginPath(); ctx.arc(m.toX(ex), m.toY(ey), 5, 0, Math.PI*2); ctx.fillStyle='#2563eb'; ctx.fill(); ctx.fillStyle='#1d4ed8'; ctx.font='bold 11px sans-serif'; ctx.fillText(lbl, m.toX(ex)+6, m.toY(ey)-6); });
      c.infl.forEach(([ix,iy]) => { ctx.beginPath(); ctx.arc(m.toX(ix), m.toY(iy), 5.5, 0, Math.PI*2); ctx.fillStyle='#e11d48'; ctx.fill(); ctx.fillStyle='#be123c'; ctx.font='bold 11px sans-serif'; ctx.fillText('拐点', m.toX(ix)+6, m.toY(iy)+14); });
      const y=c.f(x), dy=c.df(x), d2y=c.d2f(x);
      if (Number.isFinite(y) && Number.isFinite(dy)) {
        const sp = (c.xMax-c.xMin)*0.13;
        ctx.strokeStyle='#059669'; ctx.lineWidth=2.1;
        ctx.beginPath(); ctx.moveTo(m.toX(x-sp), m.toY(y-dy*sp)); ctx.lineTo(m.toX(x+sp), m.toY(y+dy*sp)); ctx.stroke();
        const ch = (c.xMax-c.xMin)*0.09, yl=c.f(x-ch), yr=c.f(x+ch);
        if (Number.isFinite(yl) && Number.isFinite(yr) && !(key==='rational' && (x-ch-1)*(x+ch-1)<=0)) {
          ctx.setLineDash([4,3]); ctx.strokeStyle='#d97706'; ctx.lineWidth=2;
          ctx.beginPath(); ctx.moveTo(m.toX(x-ch), m.toY(yl)); ctx.lineTo(m.toX(x+ch), m.toY(yr)); ctx.stroke(); ctx.setLineDash([]);
        }
        ctx.beginPath(); ctx.arc(m.toX(x), m.toY(y), 6, 0, Math.PI*2); ctx.fillStyle='#059669'; ctx.fill();
        const conv = d2y > 0.01 ? '<b style="color:#059669">国际口径：下凸 (Convex / 曲线在橙弦下方)</b>' : (d2y < -0.01 ? '<b style="color:#e11d48">国际口径：上凸 (Concave / 曲线在橙弦上方)</b>' : '<b>拐点变号处</b>');
        readout.innerHTML = `x = <b>${x.toFixed(2)}</b>：f'(x) = <b>${dy.toFixed(2)}</b>（${dy>0?'增 ↗':'减 ↘'}）｜ f''(x) = <b>${d2y.toFixed(2)}</b>（${conv}）`;
      } else {
        readout.innerHTML = `靠近无定义/不可导点 x=${x.toFixed(2)}！${key==='rational'?'x=1 是铅直渐近线（间断点绝非拐点！）':'x=0 是不可导极大值尖点！'}`;
      }
    }
    build(); draw(); return draw;
  }

  // 9. Riemann Sum (5.1.1)
  function mountRiemann(ctrl, canvas, readout) {
    let fnKey = 'sq', n = 10, rule = 'right', playing = false, raf = null, lastT = 0;
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = null; } }
    const rFns = {
      sq: { name:'x² [0,1]', a:0, b:1, f:x=>x*x, exact:1/3, yMin:-0.1, yMax:1.15 },
      sin: { name:'sin x [0,π]', a:0, b:Math.PI, f:x=>Math.sin(x), exact:2, yMin:-0.15, yMax:1.2 },
      sign: { name:'变号 x³-x [-1,1.2]', a:-1, b:1.2, f:x=>x*x*x-x, exact:(Math.pow(1.2,4)/4-1.2*1.2/2)-(0.25-0.5), yMin:-0.6, yMax:0.7 }
    };
    function build() {
      ctrl.innerHTML = Object.keys(rFns).map(k => `<button class="mode-btn ${fnKey===k?'active':''}" data-k="${k}">${rFns[k].name}</button>`).join('') +
        `<div class="ctrl-group"><span>等分数 n=<b class="js-v">${n}</b></span><input type="range" class="js-r" min="2" max="80" step="1" value="${n}"></div>
         <button class="mode-btn ${rule==='left'?'active':''}" data-r="left">左端点</button>
         <button class="mode-btn ${rule==='mid'?'active':''}" data-r="mid">中点</button>
         <button class="mode-btn ${rule==='right'?'active':''}" data-r="right">右端点</button>
         <button class="play-btn ${playing?'playing':''} js-p">${playing?'⏸ 暂停':'▶ 加密分割'}</button>`;
      ctrl.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { fnKey=b.dataset.k; build(); draw(); });
      ctrl.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { rule=b.dataset.r; build(); draw(); });
      ctrl.querySelector('.js-r').oninput = e => { n=+e.target.value; ctrl.querySelector('.js-v').textContent=n; draw(); };
      ctrl.querySelector('.js-p').onclick = () => { playing=!playing; build(); if(playing) tick(); else stop(); };
    }
    function tick(ts) {
      if (!playing) return;
      if (!lastT || ts-lastT>110) { n=n>=78?2:n+2; lastT=ts; const r=ctrl.querySelector('.js-r'); if(r){r.value=n;ctrl.querySelector('.js-v').textContent=n;} draw(); }
      raf = requestAnimationFrame(tick);
    }
    function draw() {
      const cfg = rFns[fnKey], span = cfg.b - cfg.a;
      const { ctx, w, h } = prepCanvas(canvas, 285);
      const pad = { l: 46, r: 20, t: 20, b: 32 };
      const m = makeMapper(cfg.a-span*0.08, cfg.b+span*0.08, cfg.yMin, cfg.yMax, pad, w, h);
      drawGrid(ctx, m, cfg.a-span*0.08, cfg.b+span*0.08, cfg.yMin, cfg.yMax, span/4, 0.5, w, h);
      const step = span / n, y0 = m.toY(0); let sum = 0;
      for (let i=0; i<n; i++) {
        const xL = cfg.a+i*step, xR = xL+step, xi = rule==='left'?xL:(rule==='mid'?(xL+xR)/2:xR), fv = cfg.f(xi);
        sum += fv * step;
        const rx = m.toX(xL), rw = m.toX(xR)-rx, py = m.toY(fv);
        ctx.fillStyle = fv>=0 ? 'rgba(37,99,235,0.24)' : 'rgba(225,29,72,0.24)';
        ctx.strokeStyle = fv>=0 ? '#2563eb' : '#e11d48'; ctx.lineWidth = n>45?0.6:1.1;
        ctx.fillRect(rx, Math.min(py,y0), rw, Math.abs(py-y0)); ctx.strokeRect(rx, Math.min(py,y0), rw, Math.abs(py-y0));
      }
      plotFn(ctx, m, cfg.f, cfg.a-span*0.08, cfg.b+span*0.08, '#0f172a', 2.4);
      readout.innerHTML = `<b>黎曼和 ∑ f(ξₖ)Δxₖ = ${sum.toFixed(5)}</b> ｜ <b>精确积分 = ${cfg.exact.toFixed(5)}</b> ｜ 误差 = <b>${Math.abs(sum-cfg.exact).toFixed(5)}</b>（蓝色算 +面积，红色算 -面积）。`;
    }
    build(); draw(); return draw;
  }

  // 10. FTC Variable Upper Limit (5.2.1)
  function mountFTC(ctrl, canvas, readout) {
    let ftcMode = 'smooth', upperX = 1.8, dx = 0.28;
    function build() {
      ctrl.innerHTML = `
        <button class="mode-btn ${ftcMode==='smooth'?'active':''}" data-fm="smooth">光滑 f(t)=sin t + 1.25</button>
        <button class="mode-btn ${ftcMode==='jump'?'active':''}" data-fm="jump">5.2 S26 分段跳跃函数</button>
        <div class="ctrl-group"><span>上限 x=<b class="js-ux">${upperX.toFixed(2)}</b></span><input type="range" class="js-rux" min="${ftcMode==='jump'?-0.9:0.2}" max="${ftcMode==='jump'?1.8:4.2}" step="0.05" value="${upperX}"></div>
        <div class="ctrl-group"><span>Δx=<b class="js-dx">${dx.toFixed(2)}</b></span><input type="range" class="js-rdx" min="0.05" max="0.6" step="0.02" value="${dx}"></div>
      `;
      ctrl.querySelectorAll('[data-fm]').forEach(b => b.onclick = () => { ftcMode=b.dataset.fm; upperX=ftcMode==='jump'?0.6:1.8; build(); draw(); });
      ctrl.querySelector('.js-rux').oninput = e => { upperX=+e.target.value; ctrl.querySelector('.js-ux').textContent=upperX.toFixed(2); draw(); };
      ctrl.querySelector('.js-rdx').oninput = e => { dx=+e.target.value; ctrl.querySelector('.js-dx').textContent=dx.toFixed(2); draw(); };
    }
    function draw() {
      const { ctx, w, h } = prepCanvas(canvas, 340);
      const half = Math.floor(h / 2) - 6;
      const xMin = ftcMode==='jump'?-1.1:-0.2, xMax = ftcMode==='jump'?2.1:4.8, a0 = ftcMode==='jump'?-1:0;
      const f = ftcMode==='jump' ? (t => t<0?1:(t<=1?t:t+1)) : (t => Math.sin(t)+1.25);
      const Phi = ftcMode==='jump' ? (x => x<0?x+1:(x<=1?1+0.5*x*x:x+0.5*x*x)) : (x => (1-Math.cos(x))+1.25*x);

      const pad1 = { l: 46, r: 20, t: 24, b: 16 };
      const m1 = makeMapper(xMin, xMax, 0, 3.2, pad1, w, half);
      drawGrid(ctx, m1, xMin, xMax, 0, 3.2, 1, 1, w, half);
      ctx.fillStyle='rgba(37,99,235,0.22)'; ctx.beginPath(); ctx.moveTo(m1.toX(a0), m1.toY(0));
      for (let i=0;i<=180;i++){const t=a0+i/180*(upperX-a0); ctx.lineTo(m1.toX(t), m1.toY(f(t)));}
      ctx.lineTo(m1.toX(upperX), m1.toY(0)); ctx.closePath(); ctx.fill();
      const x2 = Math.min(xMax-0.05, upperX+dx);
      ctx.fillStyle='rgba(217,119,6,0.45)'; ctx.beginPath(); ctx.moveTo(m1.toX(upperX), m1.toY(0));
      for (let i=0;i<=40;i++){const t=upperX+i/40*(x2-upperX); ctx.lineTo(m1.toX(t), m1.toY(f(t)));}
      ctx.lineTo(m1.toX(x2), m1.toY(0)); ctx.closePath(); ctx.fill();
      plotFn(ctx, m1, f, a0, ftcMode==='jump'?2:4.6, '#0f172a', 2.4);
      ctx.fillStyle='#1e3a8a'; ctx.font='bold 12px sans-serif';
      ctx.fillText('上图：被积函数 f(t) 与累积面积 Φ(x)（蓝）+ 新增薄片 ΔΦ（橙）', pad1.l+2, 15);

      const yOff = half + 12, pad2 = { l: 46, r: 20, t: yOff+22, b: 24 };
      const maxP = ftcMode==='jump'?4.4:7.8;
      const m2 = makeMapper(xMin, xMax, 0, maxP, pad2, w, h);
      drawGrid(ctx, m2, xMin, xMax, 0, maxP, 1, 2, w, h);
      plotFn(ctx, m2, Phi, a0, ftcMode==='jump'?2:4.6, '#2563eb', 2.5);
      const pv = Phi(upperX), sl = f(upperX), dPhi = Phi(x2) - pv;
      ctx.strokeStyle='#d97706'; ctx.lineWidth=2.2;
      ctx.beginPath(); ctx.moveTo(m2.toX(upperX-0.5), m2.toY(pv-sl*0.5)); ctx.lineTo(m2.toX(upperX+0.5), m2.toY(pv+sl*0.5)); ctx.stroke();
      ctx.beginPath(); ctx.arc(m2.toX(upperX), m2.toY(pv), 5, 0, Math.PI*2); ctx.fillStyle='#e11d48'; ctx.fill();
      ctx.fillStyle='#1e3a8a'; ctx.font='bold 12px sans-serif';
      ctx.fillText('下图：变上限积分 Φ(x)=∫f(t)dt（切线斜率 = 上图右边界高度 f(x)！）', pad2.l+2, yOff+14);
      readout.innerHTML = `上限 <b>x=${upperX.toFixed(2)}</b>：面积 <b>Φ(x)=${pv.toFixed(3)}</b>，薄片变化率 <b>ΔΦ/Δx=${(dPhi/(x2-upperX)).toFixed(3)}</b> ≈ 右边界高度 <b>f(x)=${sl.toFixed(3)}</b>！${ftcMode==='jump'?'（看下图 x=0,1：Φ(x) 处处连续不断开，只是折成尖角！）':''}`;
    }
    build(); draw(); return draw;
  }

  // Lab 11: Solid of Revolution (Disk / Washer / Cylindrical Shell)
  function mountSolid(ctrl, canvas, readout) {
    let mode = 'disk', pos = 2.0, timer = null;
    const CFGS = {
      disk:   { label: '圆盘法 Disk (y=√x 绕x轴)', a: 0, b: 4, xMin: -0.5, xMax: 4.6, yMin: -2.5, yMax: 2.5, defPos: 2.2 },
      washer: { label: '垫圈法 Washer (y=-x+3 与 x²+1 绕x轴)', a: -2, b: 1, xMin: -2.6, xMax: 1.8, yMin: -5.6, yMax: 5.6, defPos: -0.4 },
      shell:  { label: '柱壳法 Shell (y=sin x 绕y轴)', a: 0, b: Math.PI, xMin: -3.5, xMax: 3.5, yMin: -0.35, yMax: 1.45, defPos: 1.7 }
    };
    function stop() { if (timer) { clearInterval(timer); timer = null; } }
    function build() {
      const c = CFGS[mode];
      ctrl.innerHTML = `
        ${Object.keys(CFGS).map(k => `<button class="mode-btn ${mode===k?'active':''}" data-sm="${k}">${CFGS[k].label}</button>`).join('')}
        <div class="ctrl-group"><span>微元位置 x=<b class="js-sp">${pos.toFixed(2)}</b></span><input type="range" class="js-rsp" min="${(c.a+0.08).toFixed(2)}" max="${(c.b-0.08).toFixed(2)}" step="0.04" value="${pos.toFixed(2)}"></div>
        <button class="play-btn js-splay">${timer?'⏸ 暂停':'▶ 扫描微元'}</button>
      `;
      ctrl.querySelectorAll('[data-sm]').forEach(b => b.onclick = () => { stop(); mode = b.dataset.sm; pos = CFGS[mode].defPos; build(); draw(); });
      ctrl.querySelector('.js-rsp').oninput = e => { pos = +e.target.value; ctrl.querySelector('.js-sp').textContent = pos.toFixed(2); draw(); };
      ctrl.querySelector('.js-splay').onclick = () => {
        if (timer) { stop(); build(); return; }
        timer = setInterval(() => {
          const cf = CFGS[mode];
          pos += (cf.b - cf.a) / 60;
          if (pos >= cf.b - 0.08) pos = cf.a + 0.08;
          const sl = ctrl.querySelector('.js-rsp');
          if (sl) sl.value = pos.toFixed(2);
          const lb = ctrl.querySelector('.js-sp');
          if (lb) lb.textContent = pos.toFixed(2);
          draw();
        }, 65);
        build();
      };
    }
    function draw() {
      const { ctx, w, h } = prepCanvas(canvas, 290);
      const c = CFGS[mode];
      const pad = { l: 48, r: 22, t: 28, b: 28 };
      const m = makeMapper(c.xMin, c.xMax, c.yMin, c.yMax, pad, w, h);
      drawGrid(ctx, m, c.xMin, c.xMax, c.yMin, c.yMax, 1, mode==='washer'?2:(mode==='shell'?0.5:1), w, h);

      if (mode === 'disk') {
        // Fill revolved silhouette y = +-sqrt(x)
        ctx.fillStyle = 'rgba(37,99,235,0.12)';
        ctx.beginPath();
        for (let i=0;i<=120;i++){const x=i/120*4; const px=m.toX(x), py=m.toY(Math.sqrt(x)); if(!i)ctx.moveTo(px,py); else ctx.lineTo(px,py);}
        for (let i=120;i>=0;i--){const x=i/120*4; ctx.lineTo(m.toX(x), m.toY(-Math.sqrt(x)));}
        ctx.closePath(); ctx.fill();
        plotFn(ctx, m, x => x>=0?Math.sqrt(x):NaN, 0, 4, '#2563eb', 2.5);
        plotFn(ctx, m, x => x>=0?-Math.sqrt(x):NaN, 0, 4, 'rgba(37,99,235,0.45)', 1.5);
        // Perspective disk slice at pos
        const r = Math.sqrt(pos);
        const cx = m.toX(pos), cy = m.toY(0), ry = Math.abs(m.toY(r) - cy), rx = Math.max(8, ry * 0.28);
        ctx.fillStyle = 'rgba(217,119,6,0.38)';
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI*2); ctx.fill(); ctx.stroke();
        // Radius line
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx, m.toY(r)); ctx.stroke();
        ctx.fillStyle='#1e3a8a'; ctx.font='bold 12px sans-serif';
        ctx.fillText('绕 x 轴圆盘微元：dV = π[R(x)]²dx（橙色圆片截面）', pad.l+4, 17);
        readout.innerHTML = `圆盘位置 <b>x=${pos.toFixed(2)}</b>：半径 <b>R(x)=√x=${r.toFixed(3)}</b>，截面面积 <b>A(x)=πR²=${(Math.PI*pos).toFixed(3)}</b> ｜ 总体积 <b>V = π∫₀⁴ x dx = 8π ≈ ${(8*Math.PI).toFixed(2)}</b>。`;
      } else if (mode === 'washer') {
        const R = x => -x + 3, r = x => x*x + 1;
        // Fill upper & mirrored lower washer silhouettes
        ctx.fillStyle = 'rgba(37,99,235,0.13)';
        ctx.beginPath();
        for (let i=0;i<=100;i++){const x=-2+i/100*3; const px=m.toX(x), py=m.toY(R(x)); if(!i)ctx.moveTo(px,py); else ctx.lineTo(px,py);}
        for (let i=100;i>=0;i--){const x=-2+i/100*3; ctx.lineTo(m.toX(x), m.toY(r(x)));}
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(37,99,235,0.07)';
        ctx.beginPath();
        for (let i=0;i<=100;i++){const x=-2+i/100*3; const px=m.toX(x), py=m.toY(-R(x)); if(!i)ctx.moveTo(px,py); else ctx.lineTo(px,py);}
        for (let i=100;i>=0;i--){const x=-2+i/100*3; ctx.lineTo(m.toX(x), m.toY(-r(x)));}
        ctx.closePath(); ctx.fill();
        plotFn(ctx, m, R, -2.3, 1.4, '#2563eb', 2.4);
        plotFn(ctx, m, r, -2.3, 1.4, '#059669', 2.4);
        plotFn(ctx, m, x => -R(x), -2, 1, 'rgba(37,99,235,0.35)', 1.3);
        plotFn(ctx, m, x => -r(x), -2, 1, 'rgba(5,150,105,0.35)', 1.3);
        // Perspective washer ring at pos
        const Rv = R(pos), rv = r(pos), cx = m.toX(pos), cy = m.toY(0);
        const ryOut = Math.abs(m.toY(Rv) - cy), rxOut = Math.max(9, ryOut * 0.22);
        const ryIn = Math.abs(m.toY(rv) - cy), rxIn = Math.max(4, ryIn * 0.22);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, rxOut, ryOut, 0, 0, Math.PI*2);
        ctx.ellipse(cx, cy, rxIn, ryIn, 0, 0, Math.PI*2, true);
        ctx.fillStyle = 'rgba(217,119,6,0.42)';
        ctx.fill('evenodd');
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cy, rxOut, ryOut, 0, 0, Math.PI*2); ctx.stroke();
        ctx.strokeStyle = '#059669'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.ellipse(cx, cy, rxIn, ryIn, 0, 0, Math.PI*2); ctx.stroke();
        ctx.restore();
        ctx.fillStyle='#1e3a8a'; ctx.font='bold 12px sans-serif';
        ctx.fillText('绕 x 轴垫圈微元：dV = π(R² − r²)dx（绝非 π(R−r)²！）', pad.l+4, 17);
        const area = Math.PI*(Rv*Rv - rv*rv);
        readout.innerHTML = `垫圈位置 <b>x=${pos.toFixed(2)}</b>：外径 <b>R=${Rv.toFixed(2)}</b>、内径 <b>r=${rv.toFixed(2)}</b>，环面积 <b>π(R²−r²)=${area.toFixed(2)}</b> ｜ 5.4 例13总体积 <b>V = 117π/5 ≈ ${(117*Math.PI/5).toFixed(2)}</b>。`;
      } else {
        // Cylindrical shell around y-axis for y = sin(x) on [0, pi]
        ctx.fillStyle = 'rgba(124,58,237,0.12)';
        ctx.beginPath(); ctx.moveTo(m.toX(0), m.toY(0));
        for (let i=0;i<=120;i++){const x=i/120*Math.PI; ctx.lineTo(m.toX(x), m.toY(Math.sin(x)));}
        ctx.lineTo(m.toX(Math.PI), m.toY(0)); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(124,58,237,0.06)';
        ctx.beginPath(); ctx.moveTo(m.toX(0), m.toY(0));
        for (let i=0;i<=120;i++){const x=i/120*Math.PI; ctx.lineTo(m.toX(-x), m.toY(Math.sin(x)));}
        ctx.lineTo(m.toX(-Math.PI), m.toY(0)); ctx.closePath(); ctx.fill();
        plotFn(ctx, m, Math.sin, 0, Math.PI, '#7c3aed', 2.5);
        plotFn(ctx, m, x => Math.sin(-x), -Math.PI, 0, 'rgba(124,58,237,0.45)', 1.6);
        // Perspective coaxial cylindrical shell at radius = pos, height = sin(pos)
        const fv = Math.sin(pos);
        const xL = m.toX(-pos), xR = m.toX(pos), cx = m.toX(0), yBot = m.toY(0), yTop = m.toY(fv);
        const rx = Math.abs(xR - cx), ry = Math.min(18, Math.max(5, rx * 0.16));
        ctx.fillStyle = 'rgba(217,119,6,0.28)';
        ctx.fillRect(xL, yTop, xR - xL, yBot - yTop);
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(xL, yTop); ctx.lineTo(xL, yBot); ctx.moveTo(xR, yTop); ctx.lineTo(xR, yBot); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, yTop, rx, ry, 0, 0, Math.PI*2); ctx.fillStyle='rgba(217,119,6,0.18)'; ctx.fill(); ctx.stroke();
        ctx.setLineDash([4,4]); ctx.beginPath(); ctx.ellipse(cx, yBot, rx, ry, 0, 0, Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
        // Radius arrow
        ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(cx, yTop); ctx.lineTo(xR, yTop); ctx.stroke();
        ctx.fillStyle='#1e3a8a'; ctx.font='bold 12px sans-serif';
        ctx.fillText('绕 y 轴柱壳微元（紫洋葱层）：dV = 2πx · f(x) · dx', pad.l+4, 17);
        readout.innerHTML = `柱壳半径 <b>x=${pos.toFixed(2)}</b>，筒高 <b>f(x)=sin x=${fv.toFixed(3)}</b>，柱面侧面积 <b>2πx·f(x)=${(2*Math.PI*pos*fv).toFixed(3)}</b> ｜ 绕 y 轴总体积 <b>V = 2π∫₀^π x sin x dx = 2π² ≈ ${(2*Math.PI*Math.PI).toFixed(2)}</b>。`;
      }
    }
    build(); draw(); return draw;
  }

  return { mount };
})();
