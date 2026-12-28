(function (Q) {
  'use strict';
  Q.diagrams.figures['ple-flow'] = `<svg viewBox="0 0 1148 278" role="img" aria-label="PLE 端到端数据流合并图：N-gram 记忆向量经 kv_proj、norm_key/norm_query、ple_gate、norm_conv、膨胀 ShortConv 后与门控输出一起加回 4 路残差">
          <defs>
            <marker id="pleFlowArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" />
            </marker>
          </defs>

          <!-- N-gram -> kv_proj -->
          <path class="svg-edge" d="M 152 59 L 194 59" marker-end="url(#pleFlowArrow)" />
          <!-- value (top straight) -> ple_gate -->
          <path class="svg-edge" d="M 316 59 L 408 59" marker-end="url(#pleFlowArrow)" />
          <!-- kv_proj -> norm_key (vertical) -> ple_gate (straight) -->
          <path class="svg-edge" d="M 255 84 L 255 110" marker-end="url(#pleFlowArrow)" />
          <path class="svg-edge" d="M 316 135 L 408 135" marker-end="url(#pleFlowArrow)" />

          <!-- 4 路残差 -> norm_query -> ple_gate (dead straight!) -->
          <path class="svg-edge" d="M 152 201 L 194 201" marker-end="url(#pleFlowArrow)" />
          <path class="svg-edge" d="M 316 201 L 408 201" marker-end="url(#pleFlowArrow)" />

          <!-- ple_gate -> norm_conv -> ShortConv -> (+) top (horizontal!) -->
          <path class="svg-edge" d="M 530 82 L 584 82" marker-end="url(#pleFlowArrow)" />
          <path class="svg-edge" d="M 706 82 L 784 82" marker-end="url(#pleFlowArrow)" />
          <path class="svg-edge" d="M 906 82 L 974 82 L 974 148" marker-end="url(#pleFlowArrow)" />

          <!-- 门控输出 bypass -> (+) left (dead straight!) -->
          <path class="svg-edge" d="M 530 166 L 956 166" marker-end="url(#pleFlowArrow)" />

          <!-- 4 路残差 skip -> (+) bottom -->
          <path class="svg-edge" d="M 83 226 L 83 248 L 974 248 L 974 184" marker-end="url(#pleFlowArrow)" />

          <!-- (+) -> output -->
          <path class="svg-edge" d="M 992 166 L 1012 166" marker-end="url(#pleFlowArrow)" />

          <!-- edge labels -->
          <text class="svg-label" x="362" y="50" text-anchor="middle">value [T, 2048]</text>
          <text class="svg-label" x="362" y="74" text-anchor="middle">（4 路共享）</text>
          <text class="svg-label" x="263" y="101" text-anchor="start">key</text>
          <text class="svg-label" x="557" y="72" text-anchor="middle">门控输出</text>
          <text class="svg-label" x="745" y="72" text-anchor="middle">conv_input</text>
          <text class="svg-label" x="745" y="98" text-anchor="middle">[T, 8192]</text>
          <text class="svg-label" x="940" y="72" text-anchor="middle">silu(ShortConv)</text>
          <text class="svg-label" x="743" y="182" text-anchor="middle">门控输出 [T, 8192]</text>
          <text class="svg-label" x="528" y="266" text-anchor="middle">4 路残差 [T, 8192]（跳过 PLE 直接相加）</text>

          <!-- nodes -->
          <g data-concept="ngram_hash">
            <rect class="n-slate" x="14" y="34" width="138" height="50" rx="8" stroke-width="1.5" />
            <text class="svg-title" x="83" y="55" text-anchor="middle">N-gram 记忆向量</text>
            <text class="svg-sub" x="83" y="74" text-anchor="middle">[T, 2048]</text>
          </g>

          <g>
            <rect class="n-slate" x="14" y="176" width="138" height="50" rx="8" stroke-width="1.5" />
            <text class="svg-title" x="83" y="197" text-anchor="middle">4 路残差</text>
            <text class="svg-sub" x="83" y="216" text-anchor="middle">[T, 8192]</text>
          </g>

          <g data-concept="ple_kv_proj">
            <rect class="n-violet" x="194" y="34" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="255" y="55" text-anchor="middle">kv_proj</text>
            <text class="svg-sub" x="255" y="74" text-anchor="middle">→ [T, 10240]</text>
          </g>

          <g data-concept="ple_norm_key">
            <rect class="n-indigo" x="194" y="110" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="255" y="131" text-anchor="middle">norm_key</text>
            <text class="svg-sub" x="255" y="150" text-anchor="middle">4 × [T, 2048]</text>
          </g>

          <g data-concept="ple_norm_query">
            <rect class="n-slate" x="194" y="176" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="255" y="197" text-anchor="middle">norm_query</text>
            <text class="svg-sub" x="255" y="216" text-anchor="middle">4 × [T, 2048]</text>
          </g>

          <g data-concept="ple_gate">
            <rect class="n-violet" x="408" y="42" width="122" height="176" rx="10" stroke-width="1.8" />
            <text class="svg-title" x="469" y="118" text-anchor="middle">ple_gate</text>
            <text class="svg-sub" x="469" y="138" text-anchor="middle">同路点乘 → g</text>
            <text class="svg-sub" x="469" y="156" text-anchor="middle">g × value</text>
          </g>

          <g data-concept="ple_norm_conv">
            <rect class="n-violet" x="584" y="57" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="645" y="78" text-anchor="middle">norm_conv</text>
            <text class="svg-sub" x="645" y="97" text-anchor="middle">4 × [T, 2048]</text>
          </g>

          <g data-concept="ple_short_conv">
            <rect class="n-teal" x="784" y="57" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="845" y="78" text-anchor="middle">膨胀 ShortConv</text>
            <text class="svg-sub" x="845" y="97" text-anchor="middle">k=4 · d=3</text>
          </g>

          <!-- (+) sum node -->
          <g data-concept="ple_sum">
            <circle cx="974" cy="166" r="18" class="n-teal" stroke-width="1.8" />
            <text class="svg-title" x="974" y="171" text-anchor="middle" style="font-size:18px">+</text>
          </g>

          <!-- Output -->
          <g>
            <rect class="n-teal" x="1012" y="141" width="122" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="1073" y="162" text-anchor="middle">注入后 4 路残差</text>
            <text class="svg-sub" x="1073" y="181" text-anchor="middle">[T, 4, 2048]</text>
          </g>
        </svg>`;
})(window.Qwen4Flow);
