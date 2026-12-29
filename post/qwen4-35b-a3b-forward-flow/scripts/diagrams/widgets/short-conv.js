(function (Q) {
  'use strict';
  const shortConvDemo = `<div class="sc-widget" id="scWidget">
            <div class="sc-toolbar">
              <div class="sc-group">
                <span>dilation</span>
                <button type="button" class="sc-btn" data-sc-dilation="1">1 · GDN</button>
                <button type="button" class="sc-btn" data-sc-dilation="2">2</button>
                <button type="button" class="sc-btn active" data-sc-dilation="3">3 · PLE</button>
              </div>
              <div class="sc-group">
                <button type="button" class="sc-btn" data-sc-step="-1" title="上一步">←</button>
                <button type="button" class="sc-btn play" data-sc-play="1">▶ 播放</button>
                <button type="button" class="sc-btn" data-sc-step="1" title="下一步">→</button>
                <span class="sc-t-badge" id="scTBadge">t = 9</span>
              </div>
            </div>
            <div class="sc-grid-wrap">
              <div class="sc-row-label">
                <span>输入序列 x</span>
                <span id="scSpanHint" style="font-family:var(--mono);color:var(--violet);"></span>
              </div>
              <div class="sc-row" id="scInRow"></div>
              <div class="sc-row-label" style="margin-top:2px;">
                <span>输出序列 y = conv1d(x)</span>
                <span style="font-family:var(--mono);font-weight:600;color:var(--violet);">示例权重：w₀=0.1 · w₁=0.2 · w₂=0.3 · w₃=0.4</span>
              </div>
              <div class="sc-row" id="scOutRow"></div>
            </div>
            <div class="sc-slider-row">
              <span style="font-family:var(--mono);">t = 0</span>
              <input type="range" id="scSlider" min="0" max="11" value="9" aria-label="当前位置 t" />
              <span style="font-family:var(--mono);">11</span>
            </div>
            <div class="sc-formula" id="scFormula"></div>
            <div class="sc-foot">
              <button type="button" class="sc-btn" data-sc-rand="1">随机换数</button>
            </div>
          </div>`;
  Q.diagrams.flows.gdn_short_conv = shortConvDemo;
  Q.diagrams.flows.ple_short_conv = shortConvDemo;
})(window.Qwen4Flow);
