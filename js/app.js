// 讲义式单页复习站主控制器：完整文字渲染 + 11 个就地内嵌动画 + 主题切换 + 全站跳转/目录跟随/搜索直跳
(function () {
  const STORE_MASTER = 'calca1_handbook_master_v2';
  const STORE_HW = 'calca1_handbook_hw_v2';
  const STORE_THEME = 'calca1_theme_v1';

  function safeGet(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function safeSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      // Ignore storage quota/restriction errors (e.g., restricted file:/// contexts)
    }
  }

  function safeParseArray(raw) {
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightMatch(text, query) {
    const raw = String(text || '');
    const q = String(query || '').trim();
    if (!q) return escapeHtml(raw);
    const lowerRaw = raw.toLowerCase();
    const lowerQ = q.toLowerCase();
    let out = '';
    let idx = 0;
    while (idx < raw.length) {
      const found = lowerRaw.indexOf(lowerQ, idx);
      if (found === -1) {
        out += escapeHtml(raw.slice(idx));
        break;
      }
      out += escapeHtml(raw.slice(idx, found));
      out += `<mark class="search-hl">${escapeHtml(raw.slice(found, found + q.length))}</mark>`;
      idx = found + q.length;
    }
    return out;
  }

  const mastered = new Set(safeParseArray(safeGet(STORE_MASTER)));
  const hwDone = new Set(safeParseArray(safeGet(STORE_HW)));
  let allExpanded = false;
  let mustOnly = false;
  let maskOn = false;
  let flatPoints = [];
  let lastActiveTocId = null;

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
    safeSet(STORE_MASTER, JSON.stringify([...mastered]));
    updateProgress();
  }

  function updateProgress() {
    const total = flatPoints.length;
    const done = flatPoints.filter(p => mastered.has(p.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const progText = document.getElementById('prog-text');
    const progFill = document.getElementById('prog-fill');
    if (progText) progText.textContent = `${done} / ${total} (${pct}%)`;
    if (progFill) progFill.style.width = `${pct}%`;

    // Live chapter mastery tally badges in sidebar
    if (window.FULL_BOOK) {
      window.FULL_BOOK.forEach(ch => {
        let chTotal = 0;
        let chDone = 0;
        ch.sections.forEach(sec => {
          sec.points.forEach(pt => {
            chTotal++;
            if (mastered.has(pt.id)) chDone++;
          });
        });
        const tallyEl = document.querySelector(`[data-ch-tally="${ch.id}"]`);
        if (tallyEl) {
          tallyEl.textContent = `${chDone}/${chTotal}`;
          tallyEl.classList.toggle('all-done', chTotal > 0 && chDone === chTotal);
        }
      });
    }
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

  function closeMobileDrawer() {
    const sidebar = document.getElementById('sidebar-nav');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('btn-mobile-toc');
    if (sidebar) sidebar.classList.remove('mobile-open');
    if (backdrop) backdrop.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }

  function openMobileDrawer() {
    const sidebar = document.getElementById('sidebar-nav');
    const backdrop = document.getElementById('sidebar-backdrop');
    const btn = document.getElementById('btn-mobile-toc');
    if (sidebar) sidebar.classList.add('mobile-open');
    if (backdrop) backdrop.classList.add('open');
    if (btn) btn.setAttribute('aria-expanded', 'true');
  }

  function jumpToId(id) {
    const el = document.getElementById(id);
    if (!el) return;
    closeMobileDrawer();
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
    const changed = lastActiveTocId !== id;
    lastActiveTocId = id;
    let activeKpEl = null;
    document.querySelectorAll('.toc-kp, .toc-anchor').forEach(a => {
      const match = a.dataset.target === id;
      a.classList.toggle('active', match);
      if (match) {
        activeKpEl = a;
        const chWrap = a.closest('.toc-ch');
        if (chWrap) chWrap.classList.remove('collapsed');
      }
    });
    if (changed && activeKpEl && typeof activeKpEl.scrollIntoView === 'function') {
      const sidebar = document.getElementById('sidebar-nav');
      if (!sidebar || window.innerWidth > 960 || sidebar.classList.contains('mobile-open')) {
        activeKpEl.scrollIntoView({ block: 'nearest' });
      }
    }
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
      <a class="toc-anchor" data-target="sec-exam-map">🎯 期末重难点 &amp; 十二大必考题型</a>
      <a class="toc-anchor" data-target="sec-mock">📝 100分随机模拟卷 · 错题本</a>
    `;
    let optHtml = `
      <option value="">⚡ 快速跳转任意考点...</option>
      <option value="sec-exam-map">🎯 期末重难点 &amp; 十二大必考题型</option>
      <option value="sec-mock">📝 100分随机模拟卷 · 错题本</option>
    `;

    window.FULL_BOOK.forEach(ch => {
      let chCount = 0;
      let chDone = 0;
      ch.sections.forEach(s => s.points.forEach(pt => {
        chCount++;
        if (mastered.has(pt.id)) chDone++;
      }));
      tocHtml += `
        <div class="toc-ch" id="toc-${ch.id}">
          <button class="toc-ch-btn" type="button" data-toggle-ch="${ch.id}">
            <span class="toc-ch-title">${ch.code} ${ch.title.replace(/^第 \d 章 /, '')}</span>
            <span class="toc-ch-meta">
              <span class="toc-ch-tally ${chCount > 0 && chDone === chCount ? 'all-done' : ''}" data-ch-tally="${ch.id}">${chDone}/${chCount}</span>
              <span class="toc-ch-arrow" aria-hidden="true">▾</span>
            </span>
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
      <div class="toc-footer-links">
        <a class="toc-anchor" data-target="sec-formulas">📐 考前全公式默写卡</a>
        <a class="toc-anchor" data-target="sec-homework">✅ 全 25 讲必刷作业题单</a>
        <a class="toc-anchor" data-target="sec-future">📌 后续扩展：CH6 常微分方程</a>
      </div>
    `;
    optHtml += `
      <optgroup label="考前附表">
        <option value="sec-formulas">📐 考前全公式默写卡</option>
        <option value="sec-homework">✅ 全 25 讲必刷作业题单</option>
      </optgroup>
    `;

    toc.innerHTML = tocHtml;
    sel.innerHTML = optHtml;

    toc.querySelectorAll('[data-toggle-ch]').forEach(btn => {
      btn.onclick = () => {
        const wrap = document.getElementById('toc-' + btn.dataset.toggleCh);
        if (wrap) wrap.classList.toggle('collapsed');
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
        <div class="hero-chips">
          <span class="hero-chip">48 考点全覆盖</span>
          <span class="hero-chip">11 交互图解</span>
          <span class="hero-chip">12 必考题型</span>
          <span class="hero-chip">60 模拟题库</span>
        </div>
      </div>

      <div class="rules-strip">
        <div class="rule-mini"><strong>🚨 头号防反：凹凸性国际口径</strong>$f''(x)&gt;0$ 叫<b>下凸 (Convex)</b>，$f''(x)&lt;0$ 叫<b>上凸 (Concave)</b>，与部分中文教材相反！</div>
        <div class="rule-mini"><strong>📂 3.6 藏在 3.5 · 5.4 含柱壳法</strong>渐近线作图在 3.5.1；5.4 重点考圆盘/垫圈与<b>柱壳法 $2\\pi\\int xf(x)dx$</b>。</div>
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
              <span class="jump-chips-label">直达考点：</span>
              ${ex.jumpTo.map(j => `<button class="jump-chip" type="button" data-jump="${j.id}">→ ${j.label}</button>`).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // All 5 Chapters continuous textbook flow
    window.FULL_BOOK.forEach(ch => {
      html += `
        <div class="chapter-banner" id="${ch.id}" data-ch="${ch.id}">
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
                <button class="master-btn ${isDone ? 'done' : ''}" type="button" data-master="${pt.id}">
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
                <span class="sub-label">📝 典型例题与完整解析：</span>
                ${pt.examples.map((ex, idx) => `
                  <div class="ex-item">
                    <div class="ex-q">${ex.q}</div>
                    <button class="ex-toggle" type="button" data-ex="${pt.id}-${idx}">👁 查看分步解析</button>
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
        <button class="tool-btn" type="button" id="btn-mask">🙈 开启默写遮罩（点击公式翻开核对）</button>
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
              <td><input type="checkbox" class="hw-check" data-hw="${r.ch}" ${hwDone.has(r.ch) ? 'checked' : ''} aria-label="完成 ${r.ch} 练习"></td>
              <td><button class="jump-chip" type="button" data-jump="${r.jump}">${r.ch} →</button></td>
              <td class="hw-hot">${r.hot}</td>
              <td class="hw-num">${r.hw}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>

      <div class="block-title" id="sec-mock">
        <span>📝 100 分随机模拟卷组卷刷题系统（60 题库 · 自动判分 · 持久化错题本）</span>
      </div>
      <div id="mock-exam-mount"></div>

      <div class="chapter-banner future-banner" id="sec-future">
        <h2>📌 后续新章节扩展槽位（持续更新追加）</h2>
        <p>CH6.1–6.7 常微分方程（基本概念、一阶方程、可降阶高阶方程、高阶线性与常系数微分方程、应用）。</p>
      </div>
    `;

    root.innerHTML = html;

    // Mount all 11 inline animations directly inside their 考点 cards
    root.querySelectorAll('.js-lab-host').forEach(host => {
      if (window.InlineLabs && typeof window.InlineLabs.mount === 'function') {
        window.InlineLabs.mount(host, host.dataset.lab);
      }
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
          btn.classList.remove('done');
          btn.textContent = '○ 标记掌握';
          if (card) card.classList.remove('mastered');
          if (tocMark) tocMark.textContent = '';
        } else {
          mastered.add(id);
          btn.classList.add('done');
          btn.textContent = '✓ 已掌握';
          if (card) card.classList.add('mastered');
          if (tocMark) tocMark.textContent = '✓';
        }
        saveMastered();
      };
    });

    // Bind Example Solution Toggles
    root.querySelectorAll('[data-ex]').forEach(btn => {
      btn.onclick = () => {
        const panel = document.getElementById('ans-' + btn.dataset.ex);
        if (!panel) return;
        const open = panel.classList.toggle('open');
        btn.textContent = open ? '🙈 收起解析' : '👁 查看分步解析';
      };
    });

    // Bind Formula Mask
    const btnMask = document.getElementById('btn-mask');
    const fWrap = document.getElementById('formula-wrap');
    if (btnMask && fWrap) {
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
    }

    // Bind Homework Checkboxes
    root.querySelectorAll('[data-hw]').forEach(cb => {
      cb.onchange = () => {
        if (cb.checked) hwDone.add(cb.dataset.hw); else hwDone.delete(cb.dataset.hw);
        safeSet(STORE_HW, JSON.stringify([...hwDone]));
      };
    });

    // Render KaTeX across entire handbook
    renderMath(root);

    // Mount 100-point Random Mock Exam + Wrong Book
    const mockHost = document.getElementById('mock-exam-mount');
    if (mockHost && window.MockExamEngine) {
      window.MockExamEngine.init(mockHost, { onJump: jumpToId, onMath: renderMath });
    }
  }

  function applyMustFilter() {
    const btn = document.getElementById('btn-must-only');
    if (btn) {
      btn.classList.toggle('active', mustOnly);
      btn.textContent = mustOnly ? '🔥 仅看必考/重难点（已开）' : '🔥 仅看必考/重难点';
    }
    document.querySelectorAll('.kp-card').forEach(card => {
      const lv = card.dataset.level;
      const keep = !mustOnly || lv === '必考' || lv === '重难点';
      card.classList.toggle('dim-hidden', !keep);
    });
    window.dispatchEvent(new CustomEvent('calca1:layoutchange'));
  }

  function syncThemeBtn(theme) {
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    if (theme === 'dark') {
      btn.textContent = '☀️ 纸墨日间';
      btn.setAttribute('aria-label', '切换纸墨日间主题');
      btn.classList.add('active');
    } else {
      btn.textContent = '🌙 夜间护眼';
      btn.setAttribute('aria-label', '切换夜间护眼主题');
      btn.classList.remove('active');
    }
  }

  function initThemeToggle() {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    syncThemeBtn(current);
    const btn = document.getElementById('btn-theme');
    if (!btn) return;
    btn.onclick = () => {
      const prev = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = prev === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      safeSet(STORE_THEME, next);
      syncThemeBtn(next);
      window.dispatchEvent(new CustomEvent('calca1:themechange', { detail: { theme: next } }));
    };
  }

  function initTopbarObserver() {
    const topbar = document.getElementById('topbar');
    if (!topbar) return;
    const measure = () => {
      const h = Math.ceil(topbar.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--topbar-h', `${h}px`);
      }
    };
    measure();
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(measure);
      ro.observe(topbar);
    }
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);
  }

  function initMobileDrawer() {
    const btn = document.getElementById('btn-mobile-toc');
    const backdrop = document.getElementById('sidebar-backdrop');
    const sidebar = document.getElementById('sidebar-nav');
    if (btn && sidebar) {
      btn.onclick = () => {
        if (sidebar.classList.contains('mobile-open')) {
          closeMobileDrawer();
        } else {
          openMobileDrawer();
        }
      };
    }
    if (backdrop) {
      backdrop.onclick = closeMobileDrawer;
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobileDrawer();
    });
  }

  function initControls() {
    initThemeToggle();
    initTopbarObserver();
    initMobileDrawer();

    // Expand/Collapse all example answers
    const btnExp = document.getElementById('btn-expand-all');
    if (btnExp) {
      btnExp.onclick = () => {
        allExpanded = !allExpanded;
        btnExp.classList.toggle('active', allExpanded);
        btnExp.textContent = allExpanded ? '🙈 收起全部解析' : '📖 展开全部解析';
        document.querySelectorAll('.ex-ans').forEach(p => p.classList.toggle('open', allExpanded));
        document.querySelectorAll('.ex-toggle').forEach(b => b.textContent = allExpanded ? '🙈 收起解析' : '👁 查看分步解析');
      };
    }

    // Must-only filter
    const btnMust = document.getElementById('btn-must-only');
    if (btnMust) {
      btnMust.onclick = () => {
        mustOnly = !mustOnly;
        applyMustFilter();
      };
    }

    // Instant Search-to-Jump Dropdown with HTML Escaping & Arrow-Key Navigation
    const inp = document.getElementById('search-jump');
    const dd = document.getElementById('search-dropdown');
    let activeHitIdx = -1;

    function updateSearchHighlight() {
      const items = [...dd.querySelectorAll('.search-item[data-hit]')];
      items.forEach((el, idx) => {
        const isAct = idx === activeHitIdx;
        el.classList.toggle('is-active', isAct);
        if (isAct) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function selectSearchItem(btn) {
      if (!btn || !btn.dataset.hit) return;
      dd.classList.remove('open');
      inp.value = '';
      activeHitIdx = -1;
      jumpToId(btn.dataset.hit);
    }

    if (inp && dd) {
      inp.addEventListener('input', () => {
        const rawQuery = inp.value.trim();
        const q = rawQuery.toLowerCase();
        activeHitIdx = -1;
        if (!q) {
          dd.classList.remove('open');
          dd.innerHTML = '';
          return;
        }
        const hits = flatPoints.filter(p =>
          (p.code + ' ' + p.title + ' ' + p.text + ' ' + p.pitfalls.join(' ') + ' ' + p.examples.map(e => e.q).join(' ')).toLowerCase().includes(q)
        ).slice(0, 12);
        if (!hits.length) {
          dd.innerHTML = `<div class="search-item"><div class="search-item-meta">没找到 “${escapeHtml(rawQuery)}”，换个词试试（如：拐点、泰勒、分部、变限、洛必达）</div></div>`;
        } else {
          dd.innerHTML = hits.map(h => `
            <button class="search-item" type="button" role="option" data-hit="${escapeHtml(h.id)}">
              <div class="search-item-title">${highlightMatch(`${h.code} ${h.title}`, rawQuery)} ${h.labId ? '🎬' : ''}</div>
              <div class="search-item-meta">${escapeHtml(h.chCode)} · ${escapeHtml(h.secTitle)} · [${escapeHtml(h.level)}]</div>
            </button>
          `).join('');
          dd.querySelectorAll('[data-hit]').forEach(b => {
            b.onclick = () => selectSearchItem(b);
          });
        }
        dd.classList.add('open');
      });

      inp.addEventListener('keydown', e => {
        if (!dd.classList.contains('open')) return;
        const items = [...dd.querySelectorAll('.search-item[data-hit]')];
        if (e.key === 'Escape') {
          dd.classList.remove('open');
          activeHitIdx = -1;
          return;
        }
        if (!items.length) return;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          activeHitIdx = (activeHitIdx + 1) % items.length;
          updateSearchHighlight();
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          activeHitIdx = activeHitIdx <= 0 ? items.length - 1 : activeHitIdx - 1;
          updateSearchHighlight();
        } else if (e.key === 'Enter') {
          e.preventDefault();
          const chosen = items[activeHitIdx >= 0 ? activeHitIdx : 0];
          selectSearchItem(chosen);
        }
      });

      document.addEventListener('click', e => {
        if (!e.target.closest('.search-wrap')) {
          dd.classList.remove('open');
          activeHitIdx = -1;
        }
      });
    }

    // Floating Prev / Next / Exam / Mock / Top buttons
    function getTopLine(offset) {
      const topbar = document.getElementById('topbar');
      const h = topbar ? Math.ceil(topbar.getBoundingClientRect().height) : 64;
      return h + offset;
    }
    function visibleIds() {
      return [...document.querySelectorAll('.kp-card:not(.dim-hidden)')].map(el => el.id);
    }
    function currentPointIndex(ids) {
      let cur = 0;
      const topLine = getTopLine(46);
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
        const spyLine = getTopLine(64);
        for (const id of targets) {
          const el = document.getElementById(id);
          if (el && !el.classList.contains('dim-hidden') && el.getBoundingClientRect().top <= spyLine) {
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

    // Support direct deep-links like index.html#kp-3-5-1 or #sec-exam-map
    function handleHash() {
      let hash = '';
      try {
        hash = decodeURIComponent((window.location.hash || '').replace(/^#/, ''));
      } catch (e) {
        hash = (window.location.hash || '').replace(/^#/, '');
      }
      if (hash && document.getElementById(hash)) {
        setTimeout(() => jumpToId(hash), 80);
      }
    }
    window.addEventListener('hashchange', handleHash);
    handleHash();
  });
})();
