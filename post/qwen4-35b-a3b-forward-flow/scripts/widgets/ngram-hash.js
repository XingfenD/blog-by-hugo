(function (Q) {
  'use strict';

    const NG_PRIMES_2 = [10000019, 10000079, 10000103, 10000121, 10000139, 10000141, 10000169, 10000189];
    const NG_PRIMES_3 = [10000223, 10000229, 10000247, 10000253, 10000261, 10000271, 10000303, 10000339];
    const NG_M0 = 1315423911n;
    const NG_M1 = 2654435761n;
    const NG_M2 = 2246822519n;
    const NG_SENTENCES = [
      [
        { w: '我', id: 101 },
        { w: '刚', id: 205 },
        { w: '买', id: 312 },
        { w: '了', id: 89 },
        { w: '苹果', id: 440 },
        { w: '手机', id: 518 }
      ],
      [
        { w: '咬', id: 610 },
        { w: '了', id: 89 },
        { w: '一口', id: 722 },
        { w: '红', id: 381 },
        { w: '苹果', id: 440 },
        { w: '派', id: 904 }
      ]
    ];
    let ngTimer = null;
    const ngState = { sent: 0, order: 2, t: 4 };

    function stopNgramTimer() {
      if (ngTimer) {
        clearInterval(ngTimer);
        ngTimer = null;
      }
      const playBtn = document.querySelector('[data-ng-play]');
      if (playBtn) playBtn.textContent = '▶ 播放';
    }

    function computeNgramHash(tokens, t, order) {
      const id0 = BigInt(tokens[t].id);
      const id1 = t - 1 >= 0 ? BigInt(tokens[t - 1].id) : 0n;
      let mixed = (id0 * NG_M0) ^ (id1 * NG_M1);
      if (order === 3) {
        const id2 = t - 2 >= 0 ? BigInt(tokens[t - 2].id) : 0n;
        mixed = mixed ^ (id2 * NG_M2);
        return { mixed, id0, id1, id2 };
      }
      return { mixed, id0, id1 };
    }

    function renderNgramHash() {
      const widget = document.getElementById('ngWidget');
      if (!widget) return;
      const tokens = NG_SENTENCES[ngState.sent];
      const { order, t } = ngState;
      const start = t - order + 1;

      widget.querySelectorAll('[data-ng-order]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.ngOrder) === order);
      });
      document.getElementById('ngTBadge').textContent = `t = ${t}`;
      const winLabel = order === 2
        ? `窗口: [${start >= 0 ? tokens[start].w : 'pad 0'}, ${tokens[t].w}]`
        : `窗口: [${start >= 0 ? tokens[start].w : 'pad 0'}, ${t - 1 >= 0 ? tokens[t - 1].w : 'pad 0'}, ${tokens[t].w}]`;
      document.getElementById('ngWinTag').textContent = winLabel;

      const needPad = start < 0;
      let tokHtml = `<div class="ng-tok pad${needPad ? ' in-win' : ''}">
        <span class="ng-pos">t&lt;0</span>
        <span class="ng-word">pad</span>
        <span class="ng-id">0</span>
        <span class="ng-role">${needPad ? '补零' : ''}</span>
      </div>`;
      tokens.forEach((tk, i) => {
        const cls = ['ng-tok'];
        let role = '';
        if (i === t) {
          cls.push('cur-tok');
          role = 't (×m0)';
        } else if (i === t - 1) {
          cls.push('in-win');
          role = 't₋₁ (×m1)';
        } else if (order === 3 && i === t - 2) {
          cls.push('in-win');
          role = 't₋₂ (×m2)';
        } else if (i > t) {
          cls.push('future');
        }
        tokHtml += `<div class="${cls.join(' ')}" data-ng-pick="${i}">
          <span class="ng-pos">t=${i}</span>
          <span class="ng-word">${tk.w}</span>
          <span class="ng-id">${tk.id}</span>
          <span class="ng-role">${role}</span>
        </div>`;
      });
      document.getElementById('ngTokens').innerHTML = tokHtml;

      const h2 = computeNgramHash(tokens, t, 2);
      const h3 = computeNgramHash(tokens, t, 3);
      const curH = order === 2 ? h2 : h3;
      const curPrimes = order === 2 ? NG_PRIMES_2 : NG_PRIMES_3;
      const headOffset = order === 2 ? 0 : 8;
      const isTri = order === 3;

      const fText = order === 2
        ? `mixed₂ = (<span class="sc-tap-term">${h2.id0}</span> × m0) ^ (<span class="sc-tap-term">${h2.id1}</span> × m1)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <span class="sc-res">${h2.mixed.toString()}</span>`
        : `mixed₃ = (<span class="sc-tap-term">${h3.id0}</span> × m0) ^ (<span class="sc-tap-term">${h3.id1}</span> × m1) ^ (<span class="sc-tap-term">${h3.id2}</span> × m2)<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= <span class="sc-res">${h3.mixed.toString()}</span>`;
      document.getElementById('ngFormula').innerHTML = fText;

      document.getElementById('ngHeadsLabel').textContent = order === 2
        ? 'bigram 8 张子表（头 0–7）：行号 = mixed₂ % pᵢ'
        : 'trigram 8 张子表（头 8–15）：行号 = mixed₃ % pᵢ';

      const curRows = curPrimes.map(p => Number(curH.mixed % BigInt(p)));
      const otherPrimes = order === 2 ? NG_PRIMES_3 : NG_PRIMES_2;
      const otherRows = otherPrimes.map(p => Number((order === 2 ? h3.mixed : h2.mixed) % BigInt(p)));

      let headsHtml = '';
      curPrimes.forEach((p, idx) => {
        const row = curRows[idx];
        const pct = 4 + (row / p) * 84;
        headsHtml += `<div class="ng-head-card">
          <div class="ng-head-top"><strong>头 ${headOffset + idx}</strong><span>${p.toLocaleString('en-US')}</span></div>
          <div class="ng-bar"><div class="ng-bar-hit${isTri ? ' tri' : ''}" style="left:${pct.toFixed(1)}%"></div></div>
          <div class="ng-row-idx${isTri ? ' tri' : ''}">行 ${row.toLocaleString('en-US')}</div>
        </div>`;
      });
      document.getElementById('ngHeads').innerHTML = headsHtml;

      const rows2 = NG_PRIMES_2.map(p => Number(h2.mixed % BigInt(p)));
      const rows3 = NG_PRIMES_3.map(p => Number(h3.mixed % BigInt(p)));

      const segW = 24, segGap = 3, startX = 76;
      const biSegs = rows2.map((r, i) => {
        const x = startX + i * (segW + segGap);
        const op = order === 2 ? '1' : '0.45';
        const sw = order === 2 ? '1.6' : '1.0';
        return `<g opacity="${op}"><title>头 ${i} · 行 ${r.toLocaleString('en-US')}（128 维）</title>` +
          `<rect class="n-violet" x="${x}" y="12" width="${segW}" height="24" rx="4" stroke-width="${sw}" />` +
          `<text class="svg-num" x="${x + segW / 2}" y="27" text-anchor="middle" style="font-size:8.5px;">h${i}</text></g>`;
      }).join('');

      const triSegs = rows3.map((r, i) => {
        const x = startX + i * (segW + segGap);
        const op = order === 3 ? '1' : '0.45';
        const sw = order === 3 ? '1.6' : '1.0';
        return `<g opacity="${op}"><title>头 ${i + 8} · 行 ${r.toLocaleString('en-US')}（128 维）</title>` +
          `<rect class="n-indigo" x="${x}" y="46" width="${segW}" height="24" rx="4" stroke-width="${sw}" />` +
          `<text class="svg-num" x="${x + segW / 2}" y="61" text-anchor="middle" style="font-size:8.5px;">h${i + 8}</text></g>`;
      }).join('');

      const catX = 10, catW = 508, innerW = (catW - 8) / 16;
      const flatSegs = Array.from({ length: 16 }, (_, i) => {
        const x = catX + 4 + i * innerW;
        const isBi = i < 8;
        const fill = isBi ? 'var(--violet)' : 'var(--indigo)';
        const op = (isBi && order === 2) || (!isBi && order === 3) ? '0.88' : '0.42';
        const r = isBi ? rows2[i] : rows3[i - 8];
        return `<rect x="${x.toFixed(1)}" y="106" width="${(innerW - 2).toFixed(1)}" height="18" rx="2.5" fill="${fill}" opacity="${op}"><title>头 ${i} · 行 ${r.toLocaleString('en-US')} → 维 [${i * 128}..${(i + 1) * 128 - 1}]</title></rect>`;
      }).join('');

      const matX = 82, matW = 356, matY0 = 166, rowH = 17, rowGap = 3, matInnerW = (matW - 6) / 16;
      const curRowMidY = matY0 + t * (rowH + rowGap) + rowH / 2;
      const seqRows = tokens.map((tk, i) => {
        const y = matY0 + i * (rowH + rowGap);
        const isCur = i === t;
        const r2 = NG_PRIMES_2.map(p => Number(computeNgramHash(tokens, i, 2).mixed % BigInt(p)));
        const r3 = NG_PRIMES_3.map(p => Number(computeNgramHash(tokens, i, 3).mixed % BigInt(p)));
        const cells = Array.from({ length: 16 }, (_, h) => {
          const cx = matX + 3 + h * matInnerW;
          const isBi = h < 8;
          const fill = isBi ? 'var(--violet)' : 'var(--indigo)';
          const op = isCur
            ? (((isBi && order === 2) || (!isBi && order === 3)) ? '0.92' : '0.45')
            : '0.18';
          return `<rect x="${cx.toFixed(1)}" y="${(y + 3).toFixed(1)}" width="${(matInnerW - 1.5).toFixed(1)}" height="${rowH - 6}" rx="1.8" fill="${fill}" opacity="${op}" />`;
        }).join('');
        const outline = isCur
          ? `<rect class="n-teal" x="${matX}" y="${y}" width="${matW}" height="${rowH}" rx="4" stroke-width="1.8" />`
          : `<rect x="${matX}" y="${y}" width="${matW}" height="${rowH}" rx="4" fill="var(--surface-2)" stroke="var(--bdr)" stroke-width="1" />`;
        const lblStyle = isCur ? 'font-size:9.5px;font-weight:700;fill:var(--teal);' : 'font-size:9px;';
        return `<g data-ng-pick="${i}" style="cursor:pointer;">
          <title>t=${i}（${tk.w}）· 头0 行 ${r2[0].toLocaleString('en-US')} … 头8 行 ${r3[0].toLocaleString('en-US')}</title>
          <text class="svg-sub" x="${matX - 8}" y="${y + 12}" text-anchor="end" style="${lblStyle}">t=${i} ${tk.w}</text>
          ${outline}
          ${cells}
        </g>`;
      }).join('');

      document.getElementById('ngOutBox').innerHTML = Q.diagrams.ngramHashOutput({
        order, t, tokens, biSegs, triSegs, flatSegs, seqRows, catX, catW, curRowMidY
      });
    }

    function initNgramHashWidget() {
      const widget = document.getElementById('ngWidget');
      if (!widget) return;
      renderNgramHash();
      widget.addEventListener('click', (e) => {
        const oBtn = e.target.closest('[data-ng-order]');
        if (oBtn) {
          ngState.order = Number(oBtn.dataset.ngOrder);
          renderNgramHash();
          return;
        }
        const sBtn = e.target.closest('[data-ng-step]');
        if (sBtn) {
          stopNgramTimer();
          const len = NG_SENTENCES[ngState.sent].length;
          ngState.t = Math.max(0, Math.min(len - 1, ngState.t + Number(sBtn.dataset.ngStep)));
          renderNgramHash();
          return;
        }
        const pBtn = e.target.closest('[data-ng-play]');
        if (pBtn) {
          if (ngTimer) {
            stopNgramTimer();
          } else {
            const len = NG_SENTENCES[ngState.sent].length;
            if (ngState.t >= len - 1) ngState.t = 0;
            renderNgramHash();
            pBtn.textContent = '⏸ 暂停';
            ngTimer = setInterval(() => {
              if (!document.getElementById('ngWidget')) {
                stopNgramTimer();
                return;
              }
              ngState.t = (ngState.t + 1) % NG_SENTENCES[ngState.sent].length;
              renderNgramHash();
            }, 1100);
          }
          return;
        }
        const swBtn = e.target.closest('[data-ng-swap]');
        if (swBtn) {
          ngState.sent = (ngState.sent + 1) % NG_SENTENCES.length;
          renderNgramHash();
          return;
        }
        const pick = e.target.closest('[data-ng-pick]');
        if (pick) {
          stopNgramTimer();
          ngState.t = Number(pick.dataset.ngPick);
          renderNgramHash();
        }
      });
    }

  Q.stopNgramTimer = stopNgramTimer;
  Q.initNgramHashWidget = initNgramHashWidget;
})(window.Qwen4Flow);
