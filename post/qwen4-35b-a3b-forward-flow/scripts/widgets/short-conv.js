(function (Q) {
  'use strict';

    let scTimer = null;
    const scState = {
      x: [1, 2, 0, 3, 1, 2, 4, 1, 3, 2, 1, 5],
      w: [0.1, 0.2, 0.3, 0.4],
      dilation: 3,
      t: 9
    };

    function stopShortConvTimer() {
      if (scTimer) {
        clearInterval(scTimer);
        scTimer = null;
      }
      const playBtn = document.querySelector('[data-sc-play]');
      if (playBtn) playBtn.textContent = '▶ 播放';
    }

    function silu(v) {
      return v / (1 + Math.exp(-v));
    }

    function calcConvAt(idx) {
      let sum = 0;
      const d = scState.dilation;
      const w = scState.w;
      for (let k = 0; k < w.length; k++) {
        const pos = idx - (w.length - 1 - k) * d;
        const val = pos >= 0 ? scState.x[pos] : 0;
        sum += w[k] * val;
      }
      return sum;
    }

    function renderShortConv() {
      const widget = document.getElementById('scWidget');
      if (!widget) return;
      const { x, w, dilation: d, t } = scState;
      const span = (w.length - 1) * d;
      const taps = new Map();
      for (let k = 0; k < w.length; k++) {
        const pos = t - (w.length - 1 - k) * d;
        if (pos >= 0) taps.set(pos, `w${k}=${w[k]}`);
      }

      const inRow = document.getElementById('scInRow');
      let inHtml = `<div class="sc-cell pad" title="越界历史位置统一补 0">
        <span class="sc-idx">pad</span>
        <span class="sc-val" style="color:var(--ink-3);">0</span>
        <span class="sc-w"></span>
      </div>`;
      for (let i = 0; i < x.length; i++) {
        const cls = ['sc-cell', 'in-cell'];
        if (taps.has(i)) cls.push('tap');
        if (i === t) cls.push('cur');
        if (i > t) cls.push('future');
        const wTag = taps.get(i) || '';
        inHtml += `<div class="${cls.join(' ')}" data-sc-pick="${i}">
          <span class="sc-idx">x${i}</span>
          <span class="sc-val">${x[i]}</span>
          <span class="sc-w">${wTag}</span>
        </div>`;
      }
      inRow.innerHTML = inHtml;

      const outRow = document.getElementById('scOutRow');
      let outHtml = `<div class="sc-cell pad" style="min-height:44px;justify-content:center;">
        <span class="sc-idx">t&lt;0</span>
        <span class="sc-val" style="color:var(--ink-3);">—</span>
      </div>`;
      for (let i = 0; i < x.length; i++) {
        const cls = ['sc-cell', 'out-cell'];
        if (i === t) cls.push('cur-out');
        if (i > t) cls.push('future');
        const valText = i <= t ? calcConvAt(i).toFixed(1) : '—';
        outHtml += `<div class="${cls.join(' ')}">
          <span class="sc-idx">y${i}</span>
          <span class="sc-val">${valText}</span>
        </div>`;
      }
      outRow.innerHTML = outHtml;

      document.getElementById('scTBadge').textContent = `t = ${t}`;
      document.getElementById('scSlider').value = String(t);
      const tapLabels = w.map((_, k) => {
        const off = (w.length - 1 - k) * d;
        return off === 0 ? 't' : `t-${off}`;
      });
      document.getElementById('scSpanHint').textContent = `抽头 ${tapLabels.join('、')}（跨度 ${span}）`;

      widget.querySelectorAll('[data-sc-dilation]').forEach(btn => {
        btn.classList.toggle('active', Number(btn.dataset.scDilation) === d);
      });

      const termsSym = [];
      const termsNum = [];
      let sum = 0;
      for (let k = 0; k < w.length; k++) {
        const pos = t - (w.length - 1 - k) * d;
        const val = pos >= 0 ? x[pos] : 0;
        sum += w[k] * val;
        if (pos < 0) {
          termsSym.push(`<span class="sc-pad-term">${w[k]}·0</span>`);
          termsNum.push(`<span class="sc-pad-term">0.00</span>`);
        } else {
          termsSym.push(`<span class="sc-tap-term">${w[k]}·x[${pos}]</span>`);
          termsNum.push(`${(w[k] * val).toFixed(2)}`);
        }
      }
      const sVal = silu(sum);
      document.getElementById('scFormula').innerHTML =
        `y[${t}] = ${termsSym.join(' + ')}<br>` +
        `&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;= ${termsNum.join(' + ')} = <span class="sc-res">${sum.toFixed(2)}</span>` +
        `&nbsp;&nbsp;→&nbsp;&nbsp;<button type="button" class="k-link" data-concept="silu" style="font-size:inherit;padding:0 3px;">silu</button>(${sum.toFixed(2)}) = <span class="sc-res">${sVal.toFixed(2)}</span>`;
    }

    function initShortConvWidget(dilation) {
      scState.dilation = dilation === 1 ? 1 : 3;
      const widget = document.getElementById('scWidget');
      if (!widget) return;
      renderShortConv();
      const slider = document.getElementById('scSlider');
      slider.addEventListener('input', () => {
        stopShortConvTimer();
        scState.t = Number(slider.value);
        renderShortConv();
      });
      widget.addEventListener('click', (e) => {
        const dBtn = e.target.closest('[data-sc-dilation]');
        if (dBtn) {
          scState.dilation = Number(dBtn.dataset.scDilation);
          renderShortConv();
          return;
        }
        const sBtn = e.target.closest('[data-sc-step]');
        if (sBtn) {
          stopShortConvTimer();
          const delta = Number(sBtn.dataset.scStep);
          scState.t = Math.max(0, Math.min(scState.x.length - 1, scState.t + delta));
          renderShortConv();
          return;
        }
        const pBtn = e.target.closest('[data-sc-play]');
        if (pBtn) {
          if (scTimer) {
            stopShortConvTimer();
          } else {
            if (scState.t >= scState.x.length - 1) scState.t = 0;
            renderShortConv();
            pBtn.textContent = '⏸ 暂停';
            scTimer = setInterval(() => {
              if (!document.getElementById('scWidget')) {
                stopShortConvTimer();
                return;
              }
              scState.t = (scState.t + 1) % scState.x.length;
              renderShortConv();
            }, 900);
          }
          return;
        }
        const rBtn = e.target.closest('[data-sc-rand]');
        if (rBtn) {
          scState.x = scState.x.map(() => Math.floor(Math.random() * 6));
          renderShortConv();
          return;
        }
        const pick = e.target.closest('[data-sc-pick]');
        if (pick) {
          stopShortConvTimer();
          scState.t = Number(pick.dataset.scPick);
          renderShortConv();
        }
      });
    }

  Q.stopShortConvTimer = stopShortConvTimer;
  Q.initShortConvWidget = initShortConvWidget;
})(window.Qwen4Flow);
