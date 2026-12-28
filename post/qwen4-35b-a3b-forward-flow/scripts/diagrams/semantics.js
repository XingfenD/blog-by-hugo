(function (Q) {
  'use strict';
  Q.diagrams.semantics['ple_lookup'] = `<svg viewBox="0 0 580 155" style="max-width:520px;width:100%;height:auto;display:block;margin:2px auto 8px;" role="img" aria-label="unigram 键与 n-gram 键的语义对比">
            <defs>
              <marker id="semArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" />
              </marker>
            </defs>

            <rect class="n-slate" x="20" y="16" width="100" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="70" y="43" text-anchor="middle">unigram</text>
            <rect class="n-slate" x="140" y="16" width="56" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="168" y="43" text-anchor="middle">t</text>
            <path class="svg-edge" d="M 196 38 L 236 38" marker-end="url(#semArrow)" />
            <text class="svg-sub" x="250" y="43">1 行</text>
            <text class="svg-label" x="300" y="43">键 = token 身份</text>

            <rect class="n-violet" x="20" y="76" width="100" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="70" y="103" text-anchor="middle">n-gram</text>
            <rect class="n-violet" x="140" y="76" width="56" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="168" y="103" text-anchor="middle">t₋₂</text>
            <rect class="n-violet" x="204" y="76" width="56" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="232" y="103" text-anchor="middle">t₋₁</text>
            <rect class="n-violet" x="268" y="76" width="56" height="44" rx="6" stroke-width="1.4" />
            <text class="svg-title" x="296" y="103" text-anchor="middle">t</text>
            <path class="svg-edge" d="M 324 98 L 364 98" marker-end="url(#semArrow)" />
            <text class="svg-sub" x="378" y="103">16 行</text>
            <text class="svg-label" x="140" y="140">键 = 局部上下文：搭配 / 短语 / 实体 / 术语</text>
          </svg>
          <ul>
            <li><strong>键从 token 身份扩展到局部上下文：</strong>unigram 只认 token 本身，n-gram 用相邻 2–3 个 token 的组合当键，记住的是搭配 / 短语 / 实体这类静态知识（报告 §2.3：<em>conditioning memory retrieval on local context rather than token identity alone</em>）。</li>
            <li><strong>只查不算：</strong>这些参数只被查表、不参与矩阵乘，容量放大到 20.5B（Qwen4-Max 是 328B）而每 token 开销不变。</li>
          </ul>`;
})(window.Qwen4Flow);
