// 讲义式单页复习站主控制器：完整文字渲染 + 10 个就地内嵌动画 + 全站跳转/目录跟随/搜索直跳
(function () {
  const STORE_MASTER = 'calca1_handbook_master_v2';
  const STORE_HW = 'calca1_handbook_hw_v2';

  const mastered = new Set(JSON.parse(localStorage.getItem(STORE_MASTER) || '[]'));
  const hwDone = new Set(JSON.parse(localStorage.getItem(STORE_HW) || '[]'));
  let allExpanded = false;
  let mustOnly = false;
  let maskOn = false;
  let flatPoints = [];

  function collectPoints() {
    flatPoints = [];
    window.FULL_BOOK.forEach(ch => {
      ch.sections.forEach(sec => {
        sec.points.forEach(pt => {
          flatPoints.push({ ...pt, chId: ch.id, chCode: ch.code, chTitle: ch.title, secTitle: sec.title });
        });
      });
    });
  }

  function saveMastered() {
    localStorage.setItem(STORE_MASTER, JSON.stringify([...mastered]));
    updateProgress();
  }

  function updateProgress() {
    const total = flatPoints.length;
    const done = mastered.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    document.getElementById('prog-text').textContent = `${done} / ${total} (${pct}%)`;
    document.getElementById('prog-fill').style.width = `${pct}%`;
  }

  function renderMath(el) {
    if (window.renderMathInElement && el) {
      window.renderMathInElement(el, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false }
        ],
        throwOnError: false
      });
    }
  }

  function jumpToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    // If hidden by mustOnly filter, temporarily turn off filter so jump always succeeds
    if (el.classList.contains('dim-hidden')) {
      mustOnly = false;
      applyMustFilter();
    }
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el.classList.remove('flash-target');
    void el.offsetWidth;
    el.classList.add('flash-target');
    setTimeout(() => el.classList.remove('flash-target'), 1600);
    setActiveToc(id);
  }

  function setActiveToc(id) {
    document.querySelectorAll('.toc-kp, .toc-anchor').forEach(a => {
      const match = a.dataset.target === id;
      a.classList.toggle('active', match);
      if (match) {
        const chWrap = a.closest('.toc-ch');
        if (chWrap) chWrap.classList.remove('collapsed');
      }
    });
  }

  function lvlClass(lv) {
    if (lv === '必考' || lv === '必背') return 'lvl-must';
    if (lv === '重难点') return 'lvl-hard';
    if (lv === '高频') return 'lvl-high';
    return 'lvl-base';
  }

  function buildSidebarAndSelect() {
    const toc = document.getElementById('toc-scroll');
    const sel = document.getElementById('quick-jump');

    let tocHtml = `
      <a class="toc-anchor" data-target="sec-exam-map">🎯 期末重难点 &amp; 十大必考题型</a>
      <a class="toc-anchor" data-target="sec-mock">📝 100分随机模拟卷 · 错题本</a>
    `;
    let optHtml = `
      <option value="">⚡ 快速跳转任意考点...</option>
      <option value="sec-exam-map">🎯 期末重难点 &amp; 十大必考题型</option>
      <option value="sec-mock">📝 100分随机模拟卷 · 错题本</option>
    `;

    window.FULL_BOOK.forEach(ch => {
      tocHtml += `
        <div class="toc-ch" id="toc-${ch.id}">
          <button class="toc-ch-btn" data-toggle-ch="${ch.id}">
            <span>${ch.code} ${ch.title.replace(/^第 \d 章 /, '')}</span>
            <span style="font-size:11px;color:#64748b">▾</span>
          </button>
          <div class="toc-ch-list">
      `;
      optHtml += `<optgroup label="${ch.title}">`;
      ch.sections.forEach(sec => {
        sec.points.forEach(pt => {
          const isDone = mastered.has(pt.id);
          tocHtml += `
            <a class="toc-kp" data-target="${pt.id}" title="${pt.code} ${pt.title}">
              <span class="toc-kp-code">${pt.code}</span>
              <span class="toc-kp-title">${pt.title}</span>
              ${pt.labId ? '<span class="toc-dot-lab" title="含动态图解">🎬</span>' : ''}
              <span class="toc-dot-done" data-toc-done="${pt.id}">${isDone ? '✓' : ''}</span>
            </a>
          `;
          optHtml += `<option value="${pt.id}">${pt.code} ${pt.title}${pt.labId ? ' 🎬' : ''}</option>`;
        });
      });
      tocHtml += `</div></div>`;
      optHtml += `</optgroup>`;
    });

    tocHtml += `
      <div style="margin-top:10px;border-top:1px solid var(--border);padding-top:8px">
        <a class="toc-anchor" data-target="sec-formulas">📐 考前全公式默写卡</a>
        <a class="toc-anchor" data-target="sec-homework">✅ 全 22 讲必刷作业题单</a>
        <a class="toc-anchor" data-target="sec-future">📌 后续待补：CH5.3–CH6</a>
      </div>
    `;
    optHtml += `
      <optgroup label="考前附表">
        <option value="sec-formulas">📐 考前全公式默写卡</option>
        <option value="sec-homework">✅ 全 22 讲必刷作业题单</option>
      </optgroup>
    `;

    toc.innerHTML = tocHtml;
    sel.innerHTML = optHtml;

    toc.querySelectorAll('[data-toggle-ch]').forEach(btn => {
      btn.onclick = () => {
        document.getElementById('toc-' + btn.dataset.toggleCh).classList.toggle('collapsed');
      };
    });
    toc.querySelectorAll('[data-target]').forEach(link => {
      link.onclick = e => {
        e.preventDefault();
        jumpToId(link.dataset.target);
      };
    });
    sel.onchange = () => {
      if (sel.value) {
        jumpToId(sel.value);
        sel.value = '';
      }
    };
  }

  function buildBook() {
    const root = document.getElementById('book-container');
    let html = `
      <div class="hero" id="top-anchor">
        <h2>📘 《高等数学A(上)》完整考点精讲与期末复习手册</h2>
        <p>系统梳理微积分上册全部 25 讲核心内容（CH1.1 – CH5.5 全五章 + 期中高频错题精讲）：<b>全部 48 个知识点按章完整文字讲透</b>，每个考点正下方直接配齐<b>易错点 + 典型例题 + 11 个就地交互动态图解</b>，配合左侧目录与搜索随时秒跳！</p>
      </div>

      <div class="rules-strip">
        <div class="rule-mini"><strong>🚨 头号防反：凹凸性国际口径</strong>$f''(x)&gt;0$ 叫<b>下凸 (Convex)</b>，$f''(x)&lt;0$ 叫<b>上凸 (Concave)</b>，与部分中文教材相反！</div>
        <div class="rule-mini"><strong>📂 3.6 藏在 3.5 · 5.4 含柱壳法</strong>渐近线作图在 3.5.1；5.4 重点考圆盘/垫圈与<b>柱壳法 $2\pi\int xf(x)dx$</b>。</div>
        <div class="rule-mini"><strong>📐 大 O 与数集记号约定</strong>$O(\\beta)$ 专指<b>同阶无穷小</b>；$\\mathbb{N}=\\{0,1,2,\\dots\\}$ 含 0。</div>
        <div class="rule-mini"><strong>⏱️ 免考省时边界</strong>未讲：一致连续、Stolz、Darboux、欧拉代换、旋转体侧面积、全部物理应用、反常积分比较判别法。</div>
      </div>

      <div class="block-title" id="sec-exam-map">
        <span>🎯 期末重难点 &amp; 十二大必考题型总表（点击标签直跳对应考点）</span>
      </div>
      <div class="exam-grid">
        ${window.FINAL_EXAM_MAP.map((ex, i) => `
          <div class="exam-row">
            <div class="exam-row-top">
              <span class="rank-tag">${ex.rank} · ${'★'.repeat(ex.stars)}</span>
              <h3>${i + 1}. ${ex.title}</h3>
              <span class="exam-weight">📊 ${ex.weight}</span>
            </div>
            <div class="exam-kp-desc">${ex.keyPoint}</div>
            <div class="jump-chips">
              <span style="font-size:12px;color:#64748b;font-weight:700">直达考点：</span>
              ${ex.jumpTo.map(j => `<button class="jump-chip" data-jump="${j.id}">→ ${j.label}</button>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // All 5 Chapters continuous textbook flow
    window.FULL_BOOK.forEach(ch => {
      html += `
        <div class="chapter-banner" id="${ch.id}">
          <h2>${ch.title} <span class="ch-en">${ch.enTitle}</span></h2>
          <p>${ch.intro}</p>
        </div>
      `;
      ch.sections.forEach(sec => {
        html += `<div class="section-bar" id="${sec.id}">${sec.title}</div>`;
        sec.points.forEach(pt => {
          const isDone = mastered.has(pt.id);
          html += `
            <article class="kp-card ${isDone ? 'mastered' : ''}" id="${pt.id}" data-level="${pt.level}">
              <div class="kp-header">
                <div>
                  <span class="kp-code-badge">${pt.code}</span>
                  <h3 class="kp-title">${pt.title}</h3>
                  <span class="lvl-badge ${lvlClass(pt.level)}">${pt.level}</span>
                </div>
                <button class="master-btn ${isDone ? 'done' : ''}" data-master="${pt.id}">
                  ${isDone ? '✓ 已掌握' : '○ 标记掌握'}
                </button>
              </div>

              <div class="kp-body">${pt.text}</div>

              ${pt.labId ? `<div class="js-lab-host" data-lab="${pt.labId}"></div>` : ''}

              <div class="kp-pitfalls">
                <span class="sub-label">⚠️ 本考点易错点与防踩坑：</span>
                <ul>${pt.pitfalls.map(p => `<li>${p}</li>`).join('')}</ul>
              </div>

              <div class="kp-examples">
                <span class="sub-label" style="color:#065f46">📝 典型例题与完整解析：</span>
                ${pt.examples.map((ex, idx) => `
                  <div class="ex-item">
                    <div class="ex-q">${ex.q}</div>
                    <button class="ex-toggle" data-ex="${pt.id}-${idx}">👁 查看分步解析</button>
                    <div class="ex-ans" id="ans-${pt.id}-${idx}">${ex.a}</div>
                  </div>
                `).join('')}
              </div>
            </article>
          `;
        });
      });
    });

    // Formula Sheet
    html += `
      <div class="block-title" id="sec-formulas">
        <span>📐 考前全公式速查卡</span>
        <button class="tool-btn" id="btn-mask">🙈 开启默写遮罩（点击公式翻开核对）</button>
      </div>
      <div id="formula-wrap">
        ${window.FORMULA_CARDS.map(g => `
          <div class="section-bar" style="margin-top:14px">${g.group}</div>
          <div class="formula-grid">
            ${g.items.map(it => `
              <div class="formula-item">
                <span>$${it.l}$</span>
                <span class="formula-r">$${it.r}$</span>
              </div>
            `).join('')}
          </div>
        `).join('')}
      </div>

      <div class="block-title" id="sec-homework">
        <span>✅ 全 25 讲必刷练习与红字重点题单（带一键跳回对应考点）</span>
      </div>
      <table class="hw-table">
        <thead><tr><th style="width:52px">完成</th><th style="width:92px">节次</th><th>🔥 核心标红 / ★EX / 高频易错 / 思考题</th><th>书面练习题号</th></tr></thead>
        <tbody>
          ${window.HOMEWORK_LIST.map(r => `
            <tr>
              <td><input type="checkbox" data-hw="${r.ch}" ${hwDone.has(r.ch)?'checked':''} style="width:17px;height:17px;accent-color:#059669;cursor:pointer"></td>
              <td><button class="jump-chip" data-jump="${r.jump}">${r.ch} →</button></td>
              <td style="color:#b45309;font-weight:600">${r.hot}</td>
              <td style="font-family:Consolas,monospace;font-size:12.2px">${r.hw}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="block-title" id="sec-mock">
        <span>📝 100 分随机模拟卷组卷刷题系统（60 题库 · 自动判分 · 持久化错题本）</span>
      </div>
      <div id="mock-exam-mount"></div>

      <div class="chapter-banner" id="sec-future" style="background:linear-gradient(135deg,#334155,#475569);margin-top:30px">
        <h2>📌 后续新章节扩展槽位（持续更新追加）</h2>
        <p>CH6.1–6.7 常微分方程（基本概念、一阶方程、可降阶高阶方程、高阶线性与常系数微分方程、应用）。</p>
      </div>
    `;

    root.innerHTML = html;

    // Mount all 10 inline animations directly inside their 考点 cards!
    root.querySelectorAll('.js-lab-host').forEach(host => {
      window.InlineLabs.mount(host, host.dataset.lab);
    });

    // Bind Jump Chips
    root.querySelectorAll('[data-jump]').forEach(btn => {
      btn.onclick = () => jumpToId(btn.dataset.jump);
    });

    // Bind Mastery Checkboxes
    root.querySelectorAll('[data-master]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.master;
        const card = document.getElementById(id);
        const tocMark = document.querySelector(`[data-toc-done="${id}"]`);
        if (mastered.has(id)) {
          mastered.delete(id);
          btn.classList.remove('done'); btn.textContent = '○ 标记掌握';
          card.classList.remove('mastered');
          if (tocMark) tocMark.textContent = '';
        } else {
          mastered.add(id);
          btn.classList.add('done'); btn.textContent = '✓ 已掌握';
          card.classList.add('mastered');
          if (tocMark) tocMark.textContent = '✓';
        }
        saveMastered();
      };
    });

    // Bind Example Solution Toggles
    root.querySelectorAll('[data-ex]').forEach(btn => {
      btn.onclick = () => {
        const panel = document.getElementById('ans-' + btn.dataset.ex);
        const open = panel.classList.toggle('open');
        btn.textContent = open ? '🙈 收起解析' : '👁 查看分步解析';
      };
    });

    // Bind Formula Mask
    const btnMask = document.getElementById('btn-mask');
    const fWrap = document.getElementById('formula-wrap');
    btnMask.onclick = () => {
      maskOn = !maskOn;
      fWrap.classList.toggle('mask-on', maskOn);
      btnMask.classList.toggle('active', maskOn);
      btnMask.textContent = maskOn ? '👁 关闭默写遮罩（全部显示）' : '🙈 开启默写遮罩（点击公式翻开核对）';
    };
    fWrap.querySelectorAll('.formula-item').forEach(it => {
      it.onclick = () => {
        const r = it.querySelector('.formula-r');
        if (r) r.classList.toggle('revealed');
      };
    });

    // Bind Homework Checkboxes
    root.querySelectorAll('[data-hw]').forEach(cb => {
      cb.onchange = () => {
        if (cb.checked) hwDone.add(cb.dataset.hw); else hwDone.delete(cb.dataset.hw);
        localStorage.setItem(STORE_HW, JSON.stringify([...hwDone]));
      };
    });

    // Render KaTeX across entire handbook!
    renderMath(root);

    // Mount 100-point Random Mock Exam + Wrong Book
    const mockHost = document.getElementById('mock-exam-mount');
    if (mockHost && window.MockExamEngine) {
      window.MockExamEngine.init(mockHost, { onJump: jumpToId, onMath: renderMath });
    }
  }

  function applyMustFilter() {
    const btn = document.getElementById('btn-must-only');
    btn.classList.toggle('active', mustOnly);
    btn.textContent = mustOnly ? '🔥 仅看必考/重难点（已开）' : '🔥 仅看必考/重难点';
    document.querySelectorAll('.kp-card').forEach(card => {
      const lv = card.dataset.level;
      const keep = !mustOnly || lv === '必考' || lv === '重难点';
      card.classList.toggle('dim-hidden', !keep);
    });
  }

  function initControls() {
    // Expand/Collapse all example answers
    const btnExp = document.getElementById('btn-expand-all');
    btnExp.onclick = () => {
      allExpanded = !allExpanded;
      btnExp.classList.toggle('active', allExpanded);
      btnExp.textContent = allExpanded ? '🙈 收起全部解析' : '📖 展开全部解析';
      document.querySelectorAll('.ex-ans').forEach(p => p.classList.toggle('open', allExpanded));
      document.querySelectorAll('.ex-toggle').forEach(b => b.textContent = allExpanded ? '🙈 收起解析' : '👁 查看分步解析');
    };

    // Must-only filter
    document.getElementById('btn-must-only').onclick = () => {
      mustOnly = !mustOnly;
      applyMustFilter();
    };

    // Instant Search-to-Jump Dropdown
    const inp = document.getElementById('search-jump');
    const dd = document.getElementById('search-dropdown');
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      if (!q) { dd.classList.remove('open'); dd.innerHTML = ''; return; }
      const hits = flatPoints.filter(p =>
        (p.code + ' ' + p.title + ' ' + p.text + ' ' + p.pitfalls.join(' ') + ' ' + p.examples.map(e => e.q).join(' ')).toLowerCase().includes(q)
      ).slice(0, 12);
      if (!hits.length) {
        dd.innerHTML = `<div class="search-item"><div class="search-item-meta">没找到 “${inp.value}”，换个词试试（如：拐点、泰勒、分部、变限、洛必达）</div></div>`;
      } else {
        dd.innerHTML = hits.map(h => `
          <button class="search-item" data-hit="${h.id}">
            <div class="search-item-title">${h.code} ${h.title} ${h.labId ? '🎬' : ''}</div>
            <div class="search-item-meta">${h.chCode} · ${h.secTitle} · [${h.level}]</div>
          </button>
        `).join('');
        dd.querySelectorAll('[data-hit]').forEach(b => {
          b.onclick = () => {
            dd.classList.remove('open');
            inp.value = '';
            jumpToId(b.dataset.hit);
          };
        });
      }
      dd.classList.add('open');
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('.search-wrap')) dd.classList.remove('open');
    });

    // Floating Prev / Next / Exam / Top buttons
    function visibleIds() {
      return [...document.querySelectorAll('.kp-card:not(.dim-hidden)')].map(el => el.id);
    }
    function currentPointIndex(ids) {
      let cur = 0;
      const topLine = 110;
      ids.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= topLine) cur = i;
      });
      return cur;
    }
    document.getElementById('btn-prev-kp').onclick = () => {
      const ids = visibleIds(); if (!ids.length) return;
      const idx = Math.max(0, currentPointIndex(ids) - 1);
      jumpToId(ids[idx]);
    };
    document.getElementById('btn-next-kp').onclick = () => {
      const ids = visibleIds(); if (!ids.length) return;
      const idx = Math.min(ids.length - 1, currentPointIndex(ids) + 1);
      jumpToId(ids[idx]);
    };
    document.getElementById('btn-go-exam').onclick = () => jumpToId('sec-exam-map');
    document.getElementById('btn-go-mock').onclick = () => jumpToId('sec-mock');
    document.getElementById('btn-go-top').onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    // Scroll-Spy for Left Directory
    const targets = ['sec-exam-map', ...flatPoints.map(p => p.id), 'sec-formulas', 'sec-homework', 'sec-mock'];
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        let activeId = targets[0];
        for (const id of targets) {
          const el = document.getElementById(id);
          if (el && !el.classList.contains('dim-hidden') && el.getBoundingClientRect().top <= 130) {
            activeId = id;
          }
        }
        setActiveToc(activeId);
        ticking = false;
      });
    }, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', () => {
    collectPoints();
    buildSidebarAndSelect();
    buildBook();
    updateProgress();
    initControls();

    // Support direct deep-links like index.html#kp-3-5-1 or http://127.0.0.1:8765/#sec-exam-map
    function handleHash() {
      const hash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
      if (hash && document.getElementById(hash)) {
        setTimeout(() => jumpToId(hash), 80);
      }
    }
    window.addEventListener('hashchange', handleHash);
    handleHash();
  });
})();
