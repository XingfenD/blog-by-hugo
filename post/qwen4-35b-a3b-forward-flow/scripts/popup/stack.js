(function (Q) {
  'use strict';
  Q.initPopupStack = function () {
    const popNodes = document.querySelectorAll('[data-node]');
    const backdrop = document.getElementById('modalBackdrop');
    const stackStage = document.getElementById('stackStage');

    let stack = [];
    function getEntryData(entry) {
      return entry.type === 'node' ? Q.nodes[entry.id] : Q.concepts[entry.id];
    }

    function saveScroll(entry) {
      const body = stackStage.querySelector('.popup-body');
      if (!entry || !body) return;
      entry.scrollByPage ??= {};
      entry.scrollByPage[entry.page] = {
        top: body.scrollTop,
        left: body.querySelector('.flow-figure')?.scrollLeft,
      };
    }

    function renderStack() {
      const rootNodeId = stack.length && stack[0].type === 'node' ? stack[0].id : null;
      popNodes.forEach(n => n.classList.toggle('selected', n.dataset.node === rootNodeId));

      if (stack.length === 0) {
        backdrop.classList.remove('open');
        stackStage.innerHTML = '';
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        return;
      }

      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      backdrop.classList.add('open');
      const len = stack.length;
      const topEntry = stack[len - 1];
      const info = getEntryData(topEntry);
      const diagram = Q.diagrams.flows[topEntry.id];
      const demo = Q.qsaPath[topEntry.id];
      const gdn = typeof diagram === 'function' && topEntry.id.startsWith('gdn_');
      const expandFlow = topEntry.id === 'qsa_expand_blocks';
      const delta = topEntry.id === 'gdn_delta';
      const frame = delta || ['gdn_forget_gate','gdn_write_gate'].includes(topEntry.id);
      topEntry.page ??= gdn || expandFlow || (demo && diagram) ? 'flow' : 'principle';
      const page = topEntry.page;
      if (topEntry.id === 'prope') Q.prepareRotation(topEntry, stack.at(-2));
      const flow = typeof diagram === 'function'
        ? (page === 'flow' ? diagram(gdn ? Q.gdnFlowState() : Q.qsaFlowState()) : '')
        : diagram;
      let html = '';

      if (len >= 3) {
        const d2 = getEntryData(stack[len - 3]);
        html += `
          <div class="popup-card stack-back-2">
            <span class="peek-title">${d2.title}</span>
          </div>`;
      }
      if (len >= 2) {
        const d1 = getEntryData(stack[len - 2]);
        const styleOverride = len === 2 ? ' style="top:0;left:9px;right:9px;"' : '';
        html += `
          <div class="popup-card stack-back-1"${styleOverride} data-action="pop" title="返回：${d1.title}">
            <span class="peek-title">${d1.title}</span>
            <span class="peek-action">← 返回</span>
          </div>`;
      }

      stackStage.style.paddingTop = (len === 1 ? 0 : (len === 2 ? 32 : 64)) + 'px';

      stackStage.style.setProperty('--stack-offset', stackStage.style.paddingTop);
      const crumbsHtml = len > 1
        ? `<div class="stack-crumbs">${stack.map((entry, idx) => {
            const d = getEntryData(entry);
            if (idx === len - 1) return `<span class="crumb-current">${d.short}</span>`;
            return `<span>${d.short}</span><span>›</span>`;
          }).join('')}</div>`
        : '';

      const semantics = Q.diagrams.semantics[topEntry.id];
      const semanticsHtml = semantics ? `<div class="sem-block">${semantics}</div>` : '';

      const formulaHtml = flow
        ? `${frame ? Q.gdnFlowControls() : expandFlow ? Q.qsaExpandControls() : ''}<div class="flow-figure">${flow}</div>`
        : (info.formula ? `<div class="formula-strip">${info.formula}</div>` : '');

      const pages = demo && diagram ? `
        <div class="delta-pages" role="group" aria-label="QSA 视图">
          <button type="button" data-page="flow" aria-pressed="${page === 'flow'}">算子流程图</button>
          <button type="button" data-page="principle" aria-pressed="${page === 'principle'}">交互示例</button>
        </div>` : delta ? `
        <div class="delta-pages" role="group" aria-label="状态更新说明">
          <button type="button" data-page="flow" aria-pressed="${page === 'flow'}">算子流程图</button>
          <button type="button" data-page="principle" aria-pressed="${page === 'principle'}">原理与公式</button>
        </div>` : '';
      const content = delta && page === 'principle' ? `
        <p class="popup-desc">${info.desc}</p>
        <dl class="delta-equations">
          ${info.equations.map(([label, equation, explanation]) => `
            <div><dt>${label}</dt><dd class="delta-math">${equation}</dd><dd>${explanation}</dd></div>
          `).join('')}
        </dl>
        <p class="popup-desc delta-initial"><strong>第一个 token 怎么写入？</strong> ${info.initialState}</p>`
        : `${!delta && info.desc ? `<p class="popup-desc">${info.desc}</p>` : ''}
           ${semanticsHtml}${demo && page === 'principle' ? '<div class="qc-demo qp-demo"></div>' : formulaHtml}`;

      const conceptChips = (info.concepts || [])
        .filter(cid => Q.concepts[cid] && !(topEntry.type === 'concept' && topEntry.id === cid))
        .map(cid => `<button type="button" class="concept-chip" data-concept="${cid}"><span>${Q.concepts[cid].short}</span><span class="chip-arrow" aria-hidden="true">→</span></button>`)
        .join('');

      html += `
        <div class="popup-card stack-top">
          <div class="popup-header">
            <div class="popup-top-row">
              <div class="popup-badges">
                <span class="zone-badge ${info.color}">${info.zone}</span>
              </div>
              <div class="popup-actions">
                ${len > 1
                  ? '<button type="button" class="pop-btn" data-action="pop">← 返回</button>'
                  : '<button type="button" class="pop-btn" data-action="pop">× 关闭</button>'}
              </div>
            </div>
            ${crumbsHtml}
            <h2 class="popup-title">${info.title}</h2>
            ${pages}
          </div>

          <div class="popup-body${gdn ? ' gd-body' : ''}">
            ${content}
            ${conceptChips ? `
              <div class="concept-shelf">
                <div class="shelf-label">相关知识点</div>
                <div class="concept-chips">${conceptChips}</div>
              </div>` : ''}
          </div>

          <div class="popup-footer">
            <span></span>
            <span><kbd>Esc</kbd> ${len > 1 ? '返回' : '关闭'}</span>
          </div>
        </div>`;

      stackStage.innerHTML = html;
      if (topEntry.id === 'qsa_topk_buffer') {
        const toggle = stackStage.querySelector('.tb-tools input');
        toggle.checked = topEntry.shareIndices ?? true;
        toggle.onchange = () => { topEntry.shareIndices = toggle.checked; };
      }
      if (page === 'flow' && typeof diagram === 'function') {
        const figure = stackStage.querySelector('.flow-figure');
        if (gdn) Q.bindGdnControls(stackStage, diagram);
        if (expandFlow) Q.bindQsaExpandControls(stackStage, diagram);
        else Q.bindOperatorHighlights(figure, gdn ? 'data-gdn-group' : 'data-qsa-position');
        const focus = {gdn_qkv:.8, gdn_delta:.16, gdn_forget_proj:.5, gdn_write_proj:.5, gdn_output_proj:.5, gdn_write_gate:.55, gdn_forget_gate:.52, gdn_output_gate:.60, qsa_idx_score:.54, qsa_expand_blocks:.5, qsa_qkv:.80, qsa_out:.60, qsa_gather_kv:.72};
        figure.scrollLeft = (focus[topEntry.id] ?? .2)*figure.scrollWidth - figure.clientWidth/2;
      }
      if (topEntry.id === 'qsa_idx_compress') {
        const figure = stackStage.querySelector('.flow-figure');
        const pool = figure.querySelector('[data-qa-node="qsa_idx_compress-pool"]').getBoundingClientRect();
        figure.scrollLeft = pool.left + pool.width / 2 - figure.getBoundingClientRect().left - figure.clientWidth / 2;
      }
      if (topEntry.id === 'qsa_block_group' || topEntry.id === 'qsa_avgpool') {
        Q.initCompressionDemo(stackStage.querySelector('.qc-demo'), topEntry);
      }
      if (demo && page === 'principle') Q.initQsaPath(stackStage.querySelector('.qp-demo'), demo, topEntry);
      Q.stopShortConvTimer();
      Q.stopNgramTimer();
      if (topEntry.type === 'concept' && (topEntry.id === 'gdn_short_conv' || topEntry.id === 'ple_short_conv')) {
        Q.initShortConvWidget(topEntry.id === 'gdn_short_conv' ? 1 : 3);
      } else if (topEntry.type === 'concept' && topEntry.id === 'ngram_hash') {
        Q.initNgramHashWidget();
      }

      // Restore after widgets and the diagram's initial horizontal focus are set.
      const saved = topEntry.scrollByPage?.[page];
      if (saved) {
        const body = stackStage.querySelector('.popup-body');
        const figure = body.querySelector('.flow-figure');
        if (figure && saved.left != null) figure.scrollLeft = saved.left;
        body.scrollTop = saved.top;
      }
    }

    function openComponent(nodeId) {
      if (!Q.nodes[nodeId]) return;
      stack = [{ type: 'node', id: nodeId }];
      renderStack();
    }

    function pushConcept(trigger) {
      const {concept: conceptId, block, qaNode: source} = trigger.dataset;
      if (!Q.concepts[conceptId]) return;
      const top = stack[stack.length - 1];
      if (top && top.type === 'concept' && top.id === conceptId) return;
      saveScroll(top);
      if (conceptId === 'gdn_delta') Q.selectGdnStep(source);
      stack.push({ type: 'concept', id: conceptId, block, source });
      renderStack();
    }

    function popLayer() {
      if (stack.length > 0) {
        stack.pop();
        renderStack();
      }
    }

    popNodes.forEach(n => {
      n.addEventListener('click', (e) => {
        e.stopPropagation();
        openComponent(n.dataset.node);
      });
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) popLayer();
    });

    document.addEventListener('click', (e) => {
      const page = e.target.closest('.delta-pages [data-page]');
      if (page) {
        if (page.getAttribute('aria-pressed') === 'false') {
          const top = stack.at(-1);
          saveScroll(top);
          top.page = page.dataset.page;
          renderStack();
          stackStage.querySelector('.delta-pages [aria-pressed="true"]').focus({preventScroll: true});
        }
        return;
      }
      const conceptTrigger = e.target.closest('[data-concept]');
      if (conceptTrigger) {
        pushConcept(conceptTrigger);
        return;
      }
      const actionBtn = e.target.closest('[data-action="pop"]');
      if (actionBtn) popLayer();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && stack.length > 0) {
        e.preventDefault();
        e.stopImmediatePropagation();
        popLayer();
      }
    }, true);

    document.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.attention-svg [data-concept]')) {
        e.preventDefault();
        pushConcept(e.target);
      }
    });
  };
})(window.Qwen4Flow);
