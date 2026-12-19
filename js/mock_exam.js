// 100 分随机模拟卷组卷 + 智能自动判分 + 持久化错题本引擎（60 题库 · 一键跳回原考点）
window.MockExamEngine = (function () {
  const STORE_WRONG = 'calca1_wrong_book_v1';

  function loadWrongSet() {
    try {
      const raw = localStorage.getItem(STORE_WRONG);
      const parsed = JSON.parse(raw || '[]');
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch (e) {
      return new Set();
    }
  }

  let wrongSet = loadWrongSet();

  let currentMode = 'full'; // full | ch1..ch5 | wrong
  let paper = { single: [], fill: [], essay: [] };
  let answers = {};      // id -> selected index (single) | string (fill)
  let essayScore = {};   // id -> 13 | 7 | 0
  let openEssay = {};    // id -> true when rubric expanded
  let graded = false;

  let hostEl = null;
  let onJumpCb = null;
  let onMathCb = null;

  function saveWrong() {
    try {
      localStorage.setItem(STORE_WRONG, JSON.stringify([...wrongSet]));
    } catch (e) {
      // Ignore storage quota/restriction errors
    }
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickBalanced(pool, count) {
    const byCh = { ch1: [], ch2: [], ch3: [], ch4: [], ch5: [] };
    pool.forEach(item => { if (byCh[item.ch]) byCh[item.ch].push(item); });
    const chosen = [];
    const chKeys = shuffle(Object.keys(byCh));
    // Guarantee coverage across chapters first
    chKeys.forEach(k => {
      if (chosen.length < count && byCh[k].length) {
        const s = shuffle(byCh[k]);
        chosen.push(s[0]);
      }
    });
    const usedIds = new Set(chosen.map(x => x.id));
    const rest = shuffle(pool.filter(x => !usedIds.has(x.id)));
    while (chosen.length < count && rest.length) chosen.push(rest.pop());
    return chosen;
  }

  function normStr(s) {
    return String(s || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/[−–—]/g, '-')
      .replace(/（/g, '(').replace(/）/g, ')')
      .replace(/^\$+|\$+$/g, '');
  }

  function tryNumeric(str) {
    const clean = normStr(str);
    if (/^[+-]?\d+(\.\d+)?$/.test(clean)) return parseFloat(clean);
    const fm = clean.match(/^([+-]?\d+)\/([+-]?\d+)$/);
    if (fm && Number(fm[2]) !== 0) return Number(fm[1]) / Number(fm[2]);
    return NaN;
  }

  function checkFill(item, userVal) {
    const u = normStr(userVal);
    if (!u) return false;
    for (const acc of item.accept) {
      if (u === normStr(acc)) return true;
      const un = tryNumeric(u), an = tryNumeric(acc);
      if (Number.isFinite(un) && Number.isFinite(an) && Math.abs(un - an) < 1e-3) return true;
    }
    return false;
  }

  function generatePaper(mode) {
    currentMode = mode;
    answers = {};
    essayScore = {};
    openEssay = {};
    graded = false;
    const B = window.MOCK_BANK;

    if (mode === 'full') {
      paper = {
        single: pickBalanced(B.single, 6),
        fill: pickBalanced(B.fill, 6),
        essay: pickBalanced(B.essay, 4)
      };
    } else if (mode === 'wrong') {
      paper = {
        single: B.single.filter(x => wrongSet.has(x.id)),
        fill: B.fill.filter(x => wrongSet.has(x.id)),
        essay: B.essay.filter(x => wrongSet.has(x.id))
      };
    } else {
      paper = {
        single: shuffle(B.single.filter(x => x.ch === mode)),
        fill: shuffle(B.fill.filter(x => x.ch === mode)),
        essay: shuffle(B.essay.filter(x => x.ch === mode))
      };
    }
    render();
  }

  function calcTotalPossible() {
    return paper.single.length * 4 + paper.fill.length * 4 + paper.essay.length * 13;
  }

  function gradeNow() {
    graded = true;
    paper.single.forEach(item => {
      if (answers[item.id] !== item.ans) wrongSet.add(item.id);
    });
    paper.fill.forEach(item => {
      if (!checkFill(item, answers[item.id])) wrongSet.add(item.id);
    });
    paper.essay.forEach(item => {
      const sc = essayScore[item.id];
      if (sc === undefined || sc < 13) wrongSet.add(item.id);
    });
    saveWrong();
    render();
  }

  function render() {
    if (!hostEl) return;
    const totalQ = paper.single.length + paper.fill.length + paper.essay.length;
    const maxScore = calcTotalPossible();

    let sScore = 0, fScore = 0, eScore = 0;
    if (graded) {
      paper.single.forEach(it => { if (answers[it.id] === it.ans) sScore += 4; });
      paper.fill.forEach(it => { if (checkFill(it, answers[it.id])) fScore += 4; });
      paper.essay.forEach(it => { eScore += (essayScore[it.id] || 0); });
    }
    const gotScore = sScore + fScore + eScore;

    const modeBtns = [
      { m: 'full', label: '🎲 100分全真随机组卷' },
      { m: 'ch1', label: 'CH1 专项' },
      { m: 'ch2', label: 'CH2 专项' },
      { m: 'ch3', label: 'CH3 专项' },
      { m: 'ch4', label: 'CH4 专项' },
      { m: 'ch5', label: 'CH5 专项' },
      { m: 'wrong', label: `📕 我的错题本 (${wrongSet.size})` }
    ];

    let bodyHtml = '';
    if (!totalQ) {
      bodyHtml = `
        <div class="mock-empty">
          🎉 当前错题本为空！先点上方 <strong>「🎲 100分全真随机组卷」</strong> 或任意章节专项刷一套，做错的题会自动收录到这里。
        </div>
      `;
    } else {
      if (graded) {
        const pct = maxScore ? Math.round((gotScore / maxScore) * 100) : 0;
        bodyHtml += `
          <div class="mock-score-banner">
            <div>
              <div class="mock-score-big">${gotScore} <span>/ ${maxScore} 分（${pct}%）</span></div>
              <div class="mock-score-sub">单选 ${sScore}/${paper.single.length*4} · 填空 ${fScore}/${paper.fill.length*4} · 大题自评 ${eScore}/${paper.essay.length*13} ｜ 错题已自动收录进错题本（当前共 ${wrongSet.size} 题）</div>
            </div>
            <button class="tool-btn active" id="mock-regen-after">🎲 再抽一套新卷</button>
          </div>
        `;
      }

      if (paper.single.length) {
        bodyHtml += `<div class="mock-part-title">一、单项选择题（每题 4 分，共 ${paper.single.length * 4} 分）</div>`;
        paper.single.forEach((it, idx) => {
          const picked = answers[it.id];
          const isRight = graded && picked === it.ans;
          const isWrong = graded && picked !== it.ans;
          bodyHtml += `
            <div class="mock-q-card ${isRight?'is-right':''} ${isWrong?'is-wrong':''}">
              <div class="mock-q-head">
                <span class="mock-q-num">单选 ${idx + 1}</span>
                <span class="mock-q-ch">${it.ch.toUpperCase()}</span>
                <button class="jump-chip" data-mock-jump="${it.kpId}">📖 跳回原考点</button>
                ${wrongSet.has(it.id) ? `<button class="mock-rm-btn" data-rm-wrong="${it.id}">✓ 已攻克移出错题本</button>` : ''}
              </div>
              <div class="mock-q-text">${it.q}</div>
              <div class="mock-opts">
                ${it.opts.map((op, oi) => {
                  const lbl = ['A', 'B', 'C', 'D'][oi];
                  let cls = picked === oi ? 'selected' : '';
                  if (graded && oi === it.ans) cls += ' opt-correct';
                  else if (graded && picked === oi && oi !== it.ans) cls += ' opt-wrong';
                  return `<button class="mock-opt ${cls}" type="button" data-pick="${it.id}" data-oi="${oi}"><span class="mock-opt-badge">${lbl}</span><span>${op}</span></button>`;
                }).join('')}
              </div>
              ${graded ? `<div class="mock-exp"><strong>${isRight?'✅ 回答正确！':'❌ 回答错误，正确答案：' + ['A','B','C','D'][it.ans]}</strong><br>${it.explain}</div>` : ''}
            </div>
          `;
        });
      }

      if (paper.fill.length) {
        bodyHtml += `<div class="mock-part-title">二、填空题（每题 4 分，共 ${paper.fill.length * 4} 分 · 支持分数或小数如 1/2、0.5）</div>`;
        paper.fill.forEach((it, idx) => {
          const val = answers[it.id] || '';
          const isRight = graded && checkFill(it, val);
          const isWrong = graded && !isRight;
          bodyHtml += `
            <div class="mock-q-card ${isRight?'is-right':''} ${isWrong?'is-wrong':''}">
              <div class="mock-q-head">
                <span class="mock-q-num">填空 ${idx + 1}</span>
                <span class="mock-q-ch">${it.ch.toUpperCase()}</span>
                <button class="jump-chip" data-mock-jump="${it.kpId}">📖 跳回原考点</button>
                ${wrongSet.has(it.id) ? `<button class="mock-rm-btn" data-rm-wrong="${it.id}">✓ 已攻克移出错题本</button>` : ''}
              </div>
              <div class="mock-q-text">${it.q}</div>
              <div class="mock-fill-row">
                <input type="text" class="mock-fill-inp" data-fill="${it.id}" value="${val.replace(/"/g, '&quot;')}" placeholder="在此输入答案（如 3/5、-3、1/e^2）..." ${graded?'disabled':''} />
              </div>
              ${graded ? `<div class="mock-exp"><strong>${isRight?'✅ 判定正确！':'❌ 判定有误，标准答案：'}</strong> ${it.displayAns}<br>${it.explain}</div>` : ''}
            </div>
          `;
        });
      }

      if (paper.essay.length) {
        bodyHtml += `<div class="mock-part-title">三、综合计算与证明大题（每题 13 分，共 ${paper.essay.length * 13} 分 · 对照采分点自评）</div>`;
        paper.essay.forEach((it, idx) => {
          const sc = essayScore[it.id];
          bodyHtml += `
            <div class="mock-q-card ${sc===13?'is-right':(sc!==undefined&&sc<13?'is-wrong':'')}">
              <div class="mock-q-head">
                <span class="mock-q-num">大题 ${idx + 1}</span>
                <span class="mock-q-ch">${it.ch.toUpperCase()}</span>
                <button class="jump-chip" data-mock-jump="${it.kpId}">📖 跳回原考点</button>
                ${wrongSet.has(it.id) ? `<button class="mock-rm-btn" data-rm-wrong="${it.id}">✓ 已攻克移出错题本</button>` : ''}
              </div>
              <div class="mock-q-text">${it.q}</div>
              <div class="mock-essay-bar">
                <button class="ex-toggle" type="button" data-essay-ans="${it.id}">${(graded || openEssay[it.id]) ? '🙈 收起采分步骤' : '👁 查看标准采分步骤'}</button>
                <span class="mock-self-label">自评打分：</span>
                <button class="mode-btn ${sc===13?'active':''}" type="button" data-es="${it.id}" data-v="13">✓ 全对 (13分)</button>
                <button class="mode-btn ${sc===7?'active':''}" type="button" data-es="${it.id}" data-v="7">◐ 对一半 (7分)</button>
                <button class="mode-btn ${sc===0?'active':''}" type="button" data-es="${it.id}" data-v="0">✗ 不会 (0分·记错题)</button>
              </div>
              <div class="ex-ans ${(graded || openEssay[it.id])?'open':''}" id="mock-eans-${it.id}">${it.steps}</div>
            </div>
          `;
        });
      }

      bodyHtml += `
        <div class="mock-footer-actions">
          ${!graded
            ? `<button class="mock-submit-btn" type="button" id="mock-submit">✅ 交卷自动判分 &amp; 收录错题</button>`
            : `<button class="mock-submit-btn mock-regen-btn" type="button" id="mock-regen-bot">🎲 重新随机抽一套新卷</button>`}
        </div>
      `;
    }

    hostEl.innerHTML = `
      <div class="mock-shell">
        <div class="mock-toolbar">
          ${modeBtns.map(b => `<button class="tool-btn ${currentMode===b.m?'active':''}" type="button" data-mmode="${b.m}">${b.label}</button>`).join('')}
          ${wrongSet.size ? `<button class="tool-btn tool-btn-danger" type="button" id="mock-clear-wrong">🗑 清空错题本</button>` : ''}
        </div>
        <div class="mock-meta-tip">题库共 <strong>60 题</strong>（20 单选 + 20 填空 + 20 综合计算与证明，覆盖微积分上册 CH1–CH5 全部核心母题与高频易错题）。每道题右上角均可<strong>一键跳回原考点精讲与动态动画</strong>！</div>
        ${bodyHtml}
      </div>
    `;

    // Bind events
    hostEl.querySelectorAll('[data-mmode]').forEach(btn => {
      btn.onclick = () => generatePaper(btn.dataset.mmode);
    });
    const clrBtn = hostEl.querySelector('#mock-clear-wrong');
    if (clrBtn) {
      clrBtn.onclick = () => {
        wrongSet.clear();
        saveWrong();
        if (currentMode === 'wrong') generatePaper('wrong'); else render();
      };
    }
    hostEl.querySelectorAll('[data-pick]').forEach(btn => {
      btn.onclick = () => {
        if (graded) return;
        answers[btn.dataset.pick] = parseInt(btn.dataset.oi, 10);
        render();
      };
    });
    hostEl.querySelectorAll('[data-fill]').forEach(inp => {
      inp.oninput = () => { answers[inp.dataset.fill] = inp.value; };
    });
    hostEl.querySelectorAll('[data-essay-ans]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.essayAns;
        const p = hostEl.querySelector('#mock-eans-' + id);
        if (p) {
          const open = p.classList.toggle('open');
          openEssay[id] = open;
          btn.textContent = open ? '🙈 收起采分步骤' : '👁 查看标准采分步骤';
        }
      };
    });
    hostEl.querySelectorAll('[data-es]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.es, v = parseInt(btn.dataset.v, 10);
        essayScore[id] = v;
        if (v < 13) { wrongSet.add(id); saveWrong(); }
        render();
      };
    });
    hostEl.querySelectorAll('[data-rm-wrong]').forEach(btn => {
      btn.onclick = () => {
        wrongSet.delete(btn.dataset.rmWrong);
        saveWrong();
        if (currentMode === 'wrong') generatePaper('wrong'); else render();
      };
    });
    hostEl.querySelectorAll('[data-mock-jump]').forEach(btn => {
      btn.onclick = () => { if (onJumpCb) onJumpCb(btn.dataset.mockJump); };
    });
    const subBtn = hostEl.querySelector('#mock-submit');
    if (subBtn) subBtn.onclick = gradeNow;
    const regen1 = hostEl.querySelector('#mock-regen-after');
    if (regen1) regen1.onclick = () => generatePaper(currentMode === 'wrong' ? 'full' : currentMode);
    const regen2 = hostEl.querySelector('#mock-regen-bot');
    if (regen2) regen2.onclick = () => generatePaper(currentMode === 'wrong' ? 'full' : currentMode);

    if (onMathCb) onMathCb(hostEl);
  }

  function init(container, opts) {
    hostEl = container;
    onJumpCb = opts && opts.onJump;
    onMathCb = opts && opts.onMath;
    generatePaper('full');
  }

  return { init, generatePaper };
})();
