(function (Q) {
  'use strict';
  Q.gdnOverview = function gdnOverview() {
      const qkv = 'gdn_qkv', delta = 'gdn_delta';
      return `<svg class="attention-svg" viewBox="0 0 980 492">
        <defs>
          <marker id="gdnFlowArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
          </marker>
          <marker id="gdnFlowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
          </marker>
          <marker id="gdnFlowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
          </marker>
        </defs>

        <!-- ==================== 输入层 (2 个) ==================== -->
        <rect x="16" y="8" width="948" height="66" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
        <text class="svg-label" x="28" y="25" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输入</text>

        <g data-concept="attn_hc" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-slate" x="34" y="32" width="760" height="36" rx="7" stroke-width="1.6" />
          <text class="svg-title" x="414" y="48" text-anchor="middle" style="font-size:11.5px;">block_input</text>
          <text class="svg-sub" x="414" y="62" text-anchor="middle" style="font-size:8.2px;font-family:var(--mono);">[T, 2048]</text>
        </g>

        <g data-concept="${delta}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-slate" x="820" y="32" width="124" height="36" rx="4" stroke-width="1.5" />
          <path d="M851 32v36M882 32v36M913 32v36M820 44h124M820 56h124" fill="none" stroke="var(--bdr-strong)" stroke-width="0.6" />
          <text class="svg-title" x="850" y="25" text-anchor="end" style="font-size:9.5px;font-family:var(--mono);">Sₜ₋₁</text>
          <text class="svg-sub" x="856" y="25" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[32, 128, 128]</text>
        </g>

        <!-- ==================== 01 · 内容投影与门控 ==================== -->
        <rect x="16" y="88" width="792" height="136" rx="11" fill="rgba(99,102,241,0.03)" stroke="var(--indigo-bdr)" stroke-width="1.2" stroke-dasharray="5 4" />
        <text class="svg-label" x="30" y="105" style="font-weight:700;fill:var(--indigo);font-size:9.2px;">01 · 内容投影与门控</text>
        <line x1="422" y1="100" x2="422" y2="214" stroke="var(--bdr)" stroke-width="1" stroke-dasharray="4 3" />

        <path class="svg-edge" d="M 222 68 V112" marker-end="url(#gdnFlowArr)" />
        <g data-concept="${qkv}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-indigo" x="38" y="114" width="368" height="32" rx="6" stroke-width="1.4" />
          <text class="svg-title" x="222" y="134" text-anchor="middle" style="font-size:11px;">QKV 内容投影</text>
        </g>
        ${['Q', 'K', 'V'].map((name, i) => {
          const x = 90 + i * 132;
          return `<path class="svg-edge" d="M ${x} 146 V178" marker-end="url(#gdnFlowArr)" />
          <g data-concept="${qkv}" role="button" tabindex="0" style="cursor:pointer;">
            <rect class="n-teal" x="${x - 52}" y="180" width="104" height="32" rx="6" stroke-width="1.5" />
            <text class="svg-title" x="${x}" y="194" text-anchor="middle" style="font-size:9.8px;">${name}</text>
            <text class="svg-sub" x="${x}" y="207" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[T,${name === 'V' ? 32 : 16},128]</text>
          </g>`;
        }).join('')}

        <path class="svg-edge" d="M 488 68 V112" marker-end="url(#gdnFlowArr)" />
        <path class="svg-edge" d="M 616 68 V112" marker-end="url(#gdnFlowArr)" />
        <path class="svg-edge" d="M 744 68 V112" marker-end="url(#gdnFlowArr)" />

        <!-- α Column (cx=488) -->
        <g data-concept="gdn_forget_proj" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="438" y="114" width="100" height="32" rx="6" stroke-width="1.4" />
          <text class="svg-title" x="488" y="128" text-anchor="middle" style="font-size:10px;">× W_α</text>
          <text class="svg-sub" x="488" y="141" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[2048×32]</text>
        </g>
        <path d="M 488 146 V178" class="svg-edge" marker-end="url(#gdnFlowArr)" />
        <text class="svg-sub" x="494" y="166" style="font-size:9px;">a</text>
        <g data-concept="gdn_forget_gate" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="438" y="180" width="100" height="32" rx="6" stroke-width="1.5" />
          <text class="svg-title" x="488" y="194" text-anchor="middle" style="font-size:9.8px;">遗忘门 α</text>
          <text class="svg-sub" x="488" y="207" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[T,32]</text>
        </g>

        <!-- β Column (cx=616) -->
        <g data-concept="gdn_write_proj" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="566" y="114" width="100" height="32" rx="6" stroke-width="1.4" />
          <text class="svg-title" x="616" y="128" text-anchor="middle" style="font-size:10px;">× W_β</text>
          <text class="svg-sub" x="616" y="141" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[2048×32]</text>
        </g>
        <path d="M 616 146 V178" class="svg-edge" marker-end="url(#gdnFlowArr)" />
        <text class="svg-sub" x="610" y="166" text-anchor="end" style="font-size:9px;">u_β</text>
        <g data-concept="gdn_write_gate" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="566" y="180" width="100" height="32" rx="6" stroke-width="1.5" />
          <text class="svg-title" x="616" y="194" text-anchor="middle" style="font-size:9.8px;">写入门 β</text>
          <text class="svg-sub" x="616" y="207" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[T,32]</text>
        </g>

        <!-- G Column (cx=744) -->
        <g data-concept="gdn_output_proj" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="694" y="114" width="100" height="32" rx="6" stroke-width="1.4" />
          <text class="svg-title" x="744" y="128" text-anchor="middle" style="font-size:10px;">× W_z</text>
          <text class="svg-sub" x="744" y="141" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[2048×4096]</text>
        </g>
        <path d="M 744 146 V178" class="svg-edge" marker-end="url(#gdnFlowArr)" />
        <text class="svg-sub" x="738" y="166" text-anchor="end" style="font-size:9px;">u_z</text>
        <g data-concept="gdn_output_gate" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="694" y="180" width="100" height="32" rx="6" stroke-width="1.5" />
          <text class="svg-title" x="744" y="194" text-anchor="middle" style="font-size:9.8px;">Sigmoid 门控 G</text>
          <text class="svg-sub" x="744" y="207" text-anchor="middle" style="font-size:7.6px;font-family:var(--mono);">[T,32,128]</text>
        </g>

        <g transform="translate(0 -54)">
        <!-- ==================== 02 · 状态更新与读取 ==================== -->
        <rect x="16" y="294" width="948" height="122" rx="11" fill="rgba(13,148,136,0.03)" stroke="var(--teal-bdr)" stroke-width="1.2" stroke-dasharray="5 4" />
        <text class="svg-label" x="112" y="311" style="font-weight:700;fill:var(--teal);font-size:9.2px;">02 · 逐位置状态递推</text>

        <!-- Straight vertical drops into Delta 状态更新 -->
        <path d="M 222 266 L 222 322" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gdnFlowTeal)" />
        <path d="M 354 266 L 354 322" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gdnFlowTeal)" />
        <path d="M 488 266 L 488 322" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#gdnFlowViolet)" />
        <path d="M 616 266 L 616 322" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#gdnFlowViolet)" />

        <!-- S_{t-1} straight down right lane x=882 -> into Delta -->
        <path class="svg-edge" d="M 882 122 L 882 341 H 750 a 6 6 0 0 0 -12 0 H 672" marker-end="url(#gdnFlowArr)" />

        <!-- Delta 状态更新 bar spanning K, V, α, β -->
        <g data-concept="${delta}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-teal" x="170" y="324" width="500" height="34" rx="8" stroke-width="1.7" />
          <text class="svg-title" x="420" y="346" text-anchor="middle" style="font-size:11.5px;">Delta 状态更新</text>
        </g>

        <!-- Delta -> S_t -> straight right to 输出 S_t, and straight left to Q × S_t -->
        <path d="M 420 358 L 420 370" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gdnFlowTeal)" />
        <g data-concept="${delta}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-teal" x="348" y="372" width="144" height="32" rx="4" stroke-width="1.7" />
          <path d="M384 372v32M420 372v32M456 372v32M348 382.7h144M348 393.3h144" fill="none" stroke="var(--teal-bdr)" stroke-width="0.6" />
          <text class="svg-title" x="502" y="386" text-anchor="start" style="font-size:10px;font-family:var(--mono);">S_t</text>
          <text class="svg-sub" x="502" y="399" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[32, 128, 128]</text>
        </g>

        <!-- Q straight down into × -->
        <path d="M 90 266 L 90 368" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gdnFlowTeal)" />
        <path d="M 348 388 L 109 388" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gdnFlowTeal)" />
        <g data-concept="${delta}" role="button" tabindex="0" style="cursor:pointer;">
          <circle class="n-teal" cx="90" cy="388" r="18" stroke-width="1.7" />
          <text class="att-symbol" x="90" y="394" text-anchor="middle" style="font-size:16px;">×</text>
        </g>

        <!-- ==================== 03 · 输出层 (2 个) ==================== -->
        <rect x="16" y="432" width="948" height="102" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
        <text class="svg-label" x="112" y="450" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">03 · 门控与输出</text>

        <!-- G → ⊙ -->
        <path d="M 744 266 L 744 454 L 478 454 L 478 476" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="5 3" marker-end="url(#gdnFlowViolet)" />
        <text class="svg-sub" x="640" y="448" text-anchor="middle" style="font-size:8.5px;fill:var(--violet);font-weight:700;">G</text>

        <!-- Y straight down from × -->
        <path d="M 90 406 L 90 475" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#gdnFlowTeal)" />
        <g data-concept="${delta}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-teal" x="34" y="477" width="112" height="36" rx="7" stroke-width="1.5" />
          <text class="svg-title" x="90" y="493" text-anchor="middle" style="font-size:10.5px;">Y</text>
          <text class="svg-sub" x="90" y="507" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[T,32,128]</text>
        </g>

        <path class="svg-edge" d="M 146 495 L 184 495" marker-end="url(#gdnFlowArr)" />
        <g data-concept="hc_rmsnorm" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-indigo" x="186" y="477" width="132" height="36" rx="7" stroke-width="1.5" />
          <text class="svg-title" x="252" y="493" text-anchor="middle" style="font-size:10.5px;">RMSNorm</text>
          <text class="svg-sub" x="252" y="507" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[T,32,128]</text>
        </g>

        <path class="svg-edge" d="M 318 495 L 458 495" marker-end="url(#gdnFlowArr)" />
        <g>
          <circle class="n-violet" cx="478" cy="495" r="18" stroke-width="1.7" />
          <text class="att-symbol" x="478" y="501" text-anchor="middle" style="font-size:16px;">⊙</text>
        </g>

        <path class="svg-edge" d="M 496 495 L 534 495" marker-end="url(#gdnFlowArr)" />
        <g>
          <rect class="n-indigo" x="536" y="477" width="144" height="36" rx="7" stroke-width="1.5" />
          <text class="svg-title" x="608" y="493" text-anchor="middle" style="font-size:10.5px;">× W_o</text>
          <text class="svg-sub" x="608" y="507" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4096, 2048]</text>
        </g>

        <path d="M 680 495 L 722 495" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#gdnFlowTeal)" />
        <g>
          <rect class="n-teal" x="724" y="475" width="166" height="40" rx="8" stroke-width="1.8" />
          <text class="svg-title" x="807" y="493" text-anchor="middle" style="font-size:11px;">attn_out</text>
          <text class="svg-sub" x="807" y="508" text-anchor="middle" style="font-size:8.2px;font-family:var(--mono);">[T, 2048]</text>
        </g>
        </g>
      </svg>`;
  };
})(window.Qwen4Flow);
