(function (Q) {
  'use strict';
  Q.diagrams.flows.ngram_hash = `<div class="sc-widget" id="ngWidget">
            <div class="sc-head">
              <div class="sc-group">
                <span>阶数：</span>
                <button type="button" class="sc-btn" data-ng-order="2">2-gram (头0–7)</button>
                <button type="button" class="sc-btn" data-ng-order="3">3-gram (头8–15)</button>
              </div>
              <div class="sc-group">
                <span class="sc-t-badge" id="ngTBadge">t = 4</span>
                <button type="button" class="sc-btn" data-ng-step="-1" title="上一个 token">←</button>
                <button type="button" class="sc-btn" data-ng-step="1" title="下一个 token">→</button>
                <button type="button" class="sc-btn play" data-ng-play="1">▶ 播放</button>
                <button type="button" class="sc-btn" data-ng-swap="1">⇄ 换一句</button>
              </div>
            </div>

            <div class="sc-grid-wrap">
              <div class="sc-row-label">
                <span>因果滑动窗口</span>
                <span id="ngWinTag" style="font-family:var(--mono);color:var(--violet);"></span>
              </div>
              <div class="ng-tokens" id="ngTokens"></div>
            </div>

            <div class="sc-formula" id="ngFormula"></div>

            <div class="sc-grid-wrap">
              <div class="sc-row-label">
                <span id="ngHeadsLabel">命中子表与行号（mixed % pᵢ）</span>
              </div>
              <div class="ng-heads" id="ngHeads"></div>
            </div>

            <div class="ng-out-box" id="ngOutBox"></div>

            <div class="sc-foot">
              <span>注：乘子 <code>m0/m1/m2</code> 为演示常量，16 个素数 <code>p₀..p₁₅</code> 为真实规模。</span>
            </div>
          </div>`;

  Q.diagrams.ngramHashOutput = function (ctx) {
    const { order, t, tokens, biSegs, triSegs, flatSegs, seqRows, catX, catW, curRowMidY } = ctx;
    return `<svg viewBox="0 0 528 294" role="img" aria-label="2-gram 8 行与 3-gram 8 行各 128 维拼接为当前 token 的 [2048] 向量，并填入输出序列 [T, 2048] 的第 t 行">
        <defs>
          <marker id="ngCatArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" />
          </marker>
        </defs>
        <text class="svg-sub" x="68" y="28" text-anchor="end" style="font-size:10px;font-weight:${order === 2 ? '700' : '400'};">2-gram ×8</text>
        ${biSegs}
        <text class="svg-sub" x="300" y="28" style="font-size:9.5px;">[8, 128]</text>
        <text class="svg-sub" x="68" y="62" text-anchor="end" style="font-size:10px;font-weight:${order === 3 ? '700' : '400'};">3-gram ×8</text>
        ${triSegs}
        <text class="svg-sub" x="300" y="62" style="font-size:9.5px;">[8, 128]</text>

        <path class="svg-edge" d="M 358 24 L 404 24 L 404 38 L 418 38" />
        <path class="svg-edge" d="M 358 58 L 404 58 L 404 44 L 418 44" />
        <rect class="n-teal" x="418" y="23" width="100" height="36" rx="7" stroke-width="1.4" />
        <text class="svg-title" x="468" y="38" text-anchor="middle" style="font-size:10.5px;">concat 展平</text>
        <text class="svg-sub" x="468" y="52" text-anchor="middle" style="font-size:9px;">[16,128]→[2048]</text>

        <path class="svg-edge" d="M 468 59 L 468 96" marker-end="url(#ngCatArrow)" />

        <text class="svg-title" x="252" y="92" text-anchor="middle" style="font-size:10px;">当前 t=${t}（${tokens[t].w}）→ 拼接向量 [2048]</text>
        <rect class="n-teal" x="${catX}" y="100" width="${catW}" height="30" rx="7" stroke-width="1.5" />
        ${flatSegs}
        <text class="svg-sub" x="138" y="142" text-anchor="middle" style="font-size:9px;">头 0–7（1024 维）</text>
        <text class="svg-sub" x="390" y="142" text-anchor="middle" style="font-size:9px;">头 8–15（1024 维）</text>

        <text class="svg-title" x="260" y="159" text-anchor="middle" style="font-size:10px;">输出序列矩阵 N-gram 记忆向量 [T=${tokens.length}, 2048]</text>
        ${seqRows}
        <path class="svg-edge" d="M 498 130 L 498 ${curRowMidY.toFixed(1)} L 442 ${curRowMidY.toFixed(1)}" style="stroke:var(--teal);stroke-width:1.6;" marker-end="url(#ngCatArrow)" />
        <text class="svg-sub" x="502" y="${(142 + (curRowMidY - 142) / 2).toFixed(1)}" style="font-size:8.5px;fill:var(--teal);font-weight:700;" transform="rotate(90 502 ${(142 + (curRowMidY - 142) / 2).toFixed(1)})" text-anchor="middle">写入第 ${t} 行</text>
      </svg>`;
  };
})(window.Qwen4Flow);
