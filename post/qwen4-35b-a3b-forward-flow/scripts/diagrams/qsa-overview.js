(function (Q) {
  'use strict';
  Q.qsaOverview = function qsaOverview() {
      const idx = 'qsa_idx_compress', score = 'qsa_idx_score', select = 'qsa_idx_topk';
      const proj = 'qsa_qkv', core = 'qsa_core_attn', out = 'qsa_out';
      return `<svg class="attention-svg" viewBox="0 0 1140 436" role="img" aria-label="QSA 稀疏注意力总体数据流">
        <defs>
          <marker id="qsaFlowArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
          </marker>
          <marker id="qsaFlowTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
          </marker>
          <marker id="qsaFlowViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
            <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
          </marker>
        </defs>

        <!-- Stage Containers (2.2 / 2.3 style) -->
        <rect x="146" y="8" width="980" height="112" rx="12" fill="rgba(124,58,237,0.03)" stroke="var(--violet-bdr)" stroke-width="1.3" stroke-dasharray="5 4" />
        <text class="svg-label" x="160" y="25" style="font-weight:700;fill:var(--violet);font-size:10.5px;">01 · 压缩轻量索引器</text>

        <rect x="146" y="194" width="980" height="124" rx="12" fill="rgba(13,148,136,0.03)" stroke="var(--teal-bdr)" stroke-width="1.3" stroke-dasharray="5 4" />
        <text class="svg-label" x="160" y="211" style="font-weight:700;fill:var(--teal);font-size:10.5px;">02 · 稀疏主注意力</text>

        <rect x="146" y="348" width="980" height="78" rx="12" fill="rgba(99,102,241,0.03)" stroke="var(--indigo-bdr)" stroke-width="1.3" stroke-dasharray="5 4" />
        <text class="svg-label" x="160" y="365" style="font-weight:700;fill:var(--indigo);font-size:10.5px;">03 · 输出门与投影</text>

        <!-- Left Input Node -->
        <g data-concept="attn_hc" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-slate" x="14" y="34" width="108" height="64" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="68" y="61" text-anchor="middle" style="font-size:13px;">block_input</text>
          <text class="svg-sub" x="68" y="79" text-anchor="middle" style="font-family:var(--mono);font-size:10px;">[T, 2048]</text>
        </g>

        <!-- Input bus: indexer branch + main trunk to stage 02/03 -->
        <path d="M 122 66 L 174 66" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#qsaFlowViolet)" />
        <path class="svg-edge" d="M 68 98 V 396 H 756" marker-end="url(#qsaFlowArr)" />
        <path class="svg-edge" d="M 68 258 H 162" marker-end="url(#qsaFlowArr)" />
        <circle cx="68" cy="258" r="3" fill="#475569" />

        <!-- ==================== Stage 01: 压缩索引器 ==================== -->
        <g data-concept="${idx}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="176" y="34" width="184" height="64" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="268" y="61" text-anchor="middle" style="font-size:13.5px;">压缩索引器</text>
          <text class="svg-sub" x="268" y="80" text-anchor="middle" style="font-size:10px;">索引查询 + 块键</text>
        </g>

        <path d="M 360 48 L 496 48" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#qsaFlowViolet)" />
        <text class="svg-sub" x="428" y="41" text-anchor="middle" style="font-size:9.8px;">块键 K̄ᵀ [128, B]</text>
        <path d="M 360 83 L 496 83" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#qsaFlowViolet)" />
        <text class="svg-sub" x="428" y="76" text-anchor="middle" style="font-size:9.8px;">索引 Qⁱ [T, 4, 128]</text>

        <g data-concept="${score}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="498" y="34" width="164" height="64" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="580" y="61" text-anchor="middle" style="font-size:13.5px;">块级打分</text>
          <text class="svg-sub" x="580" y="80" text-anchor="middle" style="font-size:10px;">[T, B]</text>
        </g>

        <path d="M 662 66 L 736 66" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#qsaFlowViolet)" />
        <text class="svg-sub" x="699" y="59" text-anchor="middle" style="font-size:9.8px;">得分 [T, B]</text>

        <g data-concept="${select}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="738" y="34" width="244" height="64" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="860" y="61" text-anchor="middle" style="font-size:13.5px;">Top-512 选块</text>
          <text class="svg-sub" x="860" y="80" text-anchor="middle" style="font-size:10px;">块号 [T, 512]</text>
        </g>

        <!-- Preallocated top-k index buffer (clickable popup) -->
        <path d="M 860 98 V 122" fill="none" stroke="#7c3aed" stroke-width="1.7" stroke-dasharray="5 3" marker-end="url(#qsaFlowViolet)" />
        <g data-concept="qsa_topk_buffer" role="button" tabindex="0" style="cursor:pointer;" aria-label="topk_indices_buffer [T, 512]，点击查看主模型覆写与 MTP 复用机制">
          <rect class="n-indigo" x="710" y="124" width="300" height="44" rx="8" stroke-width="1.7" />
          <text class="svg-title" x="860" y="151" text-anchor="middle" style="font-family:var(--mono);font-size:13px;fill:var(--indigo);text-decoration:underline;">topk_indices_buffer [T, 512]</text>
        </g>
        <path d="M 780 168 V 178" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#qsaFlowViolet)" />
        <g data-concept="qsa_expand_blocks" role="button" tabindex="0" style="cursor:pointer;" aria-label="展开块号，点击查看流程弹窗">
          <rect x="742" y="179" width="76" height="24" rx="12" fill="var(--violet-soft)" stroke="#7c3aed" stroke-width="1.4" />
          <text class="svg-sub" x="780" y="195" text-anchor="middle" style="font-size:9.8px;fill:var(--violet);font-weight:700;text-decoration:underline;">展开块号</text>
        </g>
        <path d="M 818 191 H 834" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#qsaFlowViolet)" />
        <g data-concept="qsa_index_s" role="button" tabindex="0" style="cursor:pointer;" aria-label="S [T, M]（M ≤ 2051），点击查看下标矩阵结构与作用">
          <rect x="836" y="179" width="148" height="24" rx="12" fill="var(--teal-soft)" stroke="#0d9488" stroke-width="1.5" />
          <text class="svg-sub" x="910" y="195" text-anchor="middle" style="font-size:9.8px;fill:var(--teal);font-weight:700;font-family:var(--mono);text-decoration:underline;">S [T, M] (M≤2051)</text>
        </g>
        <path d="M 860 203 V 216" fill="none" stroke="#0d9488" stroke-width="1.7" stroke-dasharray="5 3" marker-end="url(#qsaFlowTeal)" />

        <!-- ==================== Stage 02: 稀疏主注意力 ==================== -->
        <g data-concept="${proj}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-indigo" x="164" y="218" width="204" height="80" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="266" y="253" text-anchor="middle" style="font-size:13.5px;">QKV 投影 + Cache</text>
          <text class="svg-sub" x="266" y="273" text-anchor="middle" style="font-size:9.8px;">W_Q · W_K · W_V</text>
        </g>

        <path class="svg-edge" d="M 368 233 L 756 233" marker-end="url(#qsaFlowArr)" />
        <text class="svg-sub" x="562" y="225" text-anchor="middle" style="font-size:9.8px;">V Cache [N, 2, 256]</text>
        <path class="svg-edge" d="M 368 258 L 756 258" marker-end="url(#qsaFlowArr)" />
        <text class="svg-sub" x="562" y="250" text-anchor="middle" style="font-size:9.8px;">K Cache [N, 2, 256]</text>
        <path class="svg-edge" d="M 368 283 L 756 283" marker-end="url(#qsaFlowArr)" />
        <text class="svg-sub" x="562" y="275" text-anchor="middle" style="font-size:9.8px;">Q [T, 16, 256]</text>

        <g data-concept="${core}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-teal" x="758" y="218" width="204" height="80" rx="9" stroke-width="1.7" />
          <text class="svg-title" x="860" y="253" text-anchor="middle" style="font-size:13.5px;">稀疏主注意力</text>
          <text class="svg-sub" x="860" y="273" text-anchor="middle" style="font-size:9.8px;">按 S 取 K/V</text>
        </g>

        <!-- O output straight down into Stage 03 (aligned at x=860) -->
        <path d="M 860 298 V 372" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#qsaFlowTeal)" />
        <text class="svg-sub" x="848" y="338" text-anchor="end" style="font-size:9.8px;fill:var(--teal);font-weight:700;">O [T, 16, 256]</text>

        <!-- ==================== Stage 03: 输出门与投影 ==================== -->
        <g data-concept="${out}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-violet" x="758" y="374" width="204" height="44" rx="9" stroke-width="1.6" />
          <text class="svg-title" x="860" y="401" text-anchor="middle" style="font-size:13.5px;">输出门与投影</text>
        </g>

        <path d="M 962 396 L 994 396" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#qsaFlowTeal)" />

        <g data-concept="${out}" role="button" tabindex="0" style="cursor:pointer;">
          <rect class="n-teal" x="996" y="372" width="118" height="48" rx="9" stroke-width="1.8" />
          <text class="svg-title" x="1055" y="394" text-anchor="middle" style="font-size:13.5px;">attn_out</text>
          <text class="svg-sub" x="1055" y="411" text-anchor="middle" style="font-size:10px;">[T, 2048]</text>
        </g>
      </svg>`;
  };
})(window.Qwen4Flow);
