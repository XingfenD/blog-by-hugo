(function (Q) {
  'use strict';
  Q.diagrams.figures['layer-gdn'] = `<svg viewBox="0 0 1416 268" role="img" aria-label="情况 A：GDN 层（4k+0,1,2，共 30 层）单层数据流（拆开 H_combine 与 H_mix）">
            <defs>
              <marker id="l2ArrowA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="l2ArrowVioletA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>
            <text class="svg-title" x="18" y="22" style="font-size:12.5px;fill:var(--teal);">情况 A · GDN 层（4k+0, 1, 2，共 30 层）</text>

            <!-- attn_hc & mlp_hc fused-kernel dashed containers -->
            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect x="224" y="92" width="272" height="128" rx="11" fill="var(--indigo-soft, rgba(99,102,241,0.04))" stroke="var(--indigo)" stroke-width="1.4" stroke-dasharray="5 4" />
              <text class="svg-label" x="236" y="108" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">attn_hc</text>
            </g>
            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect x="764" y="92" width="270" height="128" rx="11" fill="var(--indigo-soft, rgba(99,102,241,0.04))" stroke="var(--indigo)" stroke-width="1.4" stroke-dasharray="5 4" />
              <text class="svg-label" x="776" y="108" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">mlp_hc</text>
            </g>

            <!-- input → attn H_combine -->
            <path class="svg-edge" d="M 196 127 L 234 127" marker-end="url(#l2ArrowA)" />
            <path class="svg-edge" d="M 196 161 L 234 161" marker-end="url(#l2ArrowA)" />
            <path class="svg-edge-dash" style="stroke:var(--violet);" d="M 196 195 L 234 195" marker-end="url(#l2ArrowVioletA)" />

            <!-- attn H_combine → attn H_mix & residual h' highway -->
            <path class="svg-edge" d="M 332 161 L 390 161" marker-end="url(#l2ArrowA)" />
            <circle cx="358" cy="161" r="3.2" fill="#475569" />
            <path class="svg-edge" d="M 358 161 L 358 248 L 742 248 L 742 194 L 774 194" marker-end="url(#l2ArrowA)" />

            <!-- attn H_mix → GDN → mlp H_combine (left port) -->
            <path class="svg-edge" d="M 438 118 L 438 60 L 516 60" marker-end="url(#l2ArrowA)" />
            <path class="svg-edge" d="M 710 60 L 742 60 L 742 134 L 774 134" marker-end="url(#l2ArrowA)" />

            <!-- attn H_mix → mlp H_combine (inj_attn) -->
            <path class="svg-edge-dash" style="stroke:var(--violet);" d="M 486 166 L 774 166" marker-end="url(#l2ArrowVioletA)" />

            <!-- mlp H_combine → mlp H_mix & residual h' highway -->
            <path class="svg-edge" d="M 872 161 L 928 161" marker-end="url(#l2ArrowA)" />
            <circle cx="898" cy="161" r="3.2" fill="#475569" />
            <path class="svg-edge" d="M 898 161 L 898 248 L 1178 248 L 1178 195 L 1208 195" marker-end="url(#l2ArrowA)" />

            <!-- mlp H_mix → MoE → 返回三元组 (left port) -->
            <path class="svg-edge" d="M 976 118 L 976 60 L 1044 60" marker-end="url(#l2ArrowA)" />
            <path class="svg-edge" d="M 1156 60 L 1178 60 L 1178 127 L 1208 127" marker-end="url(#l2ArrowA)" />

            <!-- mlp H_mix → 返回三元组 (inj_mlp) -->
            <path class="svg-edge-dash" style="stroke:var(--violet);" d="M 1024 161 L 1208 161" marker-end="url(#l2ArrowVioletA)" />

            <!-- edge labels -->
            <text class="svg-label" x="361" y="152" text-anchor="middle" style="font-weight:700;">h'</text>
            <text class="svg-label" x="476" y="51" text-anchor="middle">block_input</text>
            <text class="svg-label" x="476" y="75" text-anchor="middle">[T, 2048]</text>
            <text class="svg-label" x="772" y="51" text-anchor="middle">attn_out [T, 2048]</text>
            <text class="svg-label" x="620" y="158" text-anchor="middle" style="fill:var(--violet);">inj_attn [T, 4]</text>
            <text class="svg-label" x="572" y="240" text-anchor="middle">h' = hidden_states [T, 4, 2048]</text>
            <text class="svg-label" x="900" y="152" text-anchor="middle" style="font-weight:700;">h'</text>
            <text class="svg-label" x="1008" y="51" text-anchor="middle">block_input</text>
            <text class="svg-label" x="1008" y="75" text-anchor="middle">[T, 2048]</text>
            <text class="svg-label" x="1222" y="51" text-anchor="middle">mlp_out [T, 2048]</text>
            <text class="svg-label" x="1112" y="153" text-anchor="middle" style="fill:var(--violet);">inj_mlp [T, 4]</text>
            <text class="svg-label" x="1050" y="240" text-anchor="middle">hidden_states [T, 4, 2048]</text>

            <!-- nodes -->
            <g>
              <rect class="n-slate" x="12" y="114" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="104" y="131" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">hidden_states [T,4,2048]</text>
              <rect class="n-teal" x="12" y="148" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="104" y="165" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">prev_block_output [T,2048]</text>
              <rect class="n-violet" x="12" y="182" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="104" y="199" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">prev_injection [T,4]</text>
            </g>

            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect class="n-indigo" x="234" y="118" width="98" height="86" rx="8" stroke-width="1.6" />
              <text class="svg-title" x="283" y="166" text-anchor="middle" style="font-size:12.5px;">H_combine</text>
            </g>
            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect class="n-indigo" x="390" y="118" width="96" height="86" rx="8" stroke-width="1.6" />
              <text class="svg-title" x="438" y="166" text-anchor="middle" style="font-size:12.5px;">H_mix</text>
            </g>

            <a href="#p3" style="cursor:pointer;">
              <g>
                <rect class="n-teal" x="516" y="32" width="194" height="56" rx="9" stroke-width="1.7" />
                <text class="svg-title" x="613" y="55" text-anchor="middle">GDN 线性注意力</text>
                <text class="svg-sub" x="613" y="73" text-anchor="middle">S_t [32,128,128]</text>
              </g>
            </a>

            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect class="n-indigo" x="774" y="118" width="98" height="86" rx="8" stroke-width="1.6" />
              <text class="svg-title" x="823" y="166" text-anchor="middle" style="font-size:12.5px;">H_combine</text>
            </g>
            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect class="n-indigo" x="928" y="118" width="96" height="86" rx="8" stroke-width="1.6" />
              <text class="svg-title" x="976" y="166" text-anchor="middle" style="font-size:12.5px;">H_mix</text>
            </g>

            <g data-concept="moe_block" style="cursor:pointer;">
              <rect class="n-teal" x="1044" y="32" width="112" height="56" rx="9" stroke-width="1.7" />
              <text class="svg-title" x="1100" y="65" text-anchor="middle">MoE</text>
            </g>

            <g data-concept="delayed_combine_tuple" style="cursor:pointer;">
              <rect x="1198" y="92" width="204" height="128" rx="11" fill="var(--violet-soft, rgba(124,58,237,0.04))" stroke="var(--violet)" stroke-width="1.4" stroke-dasharray="5 4" />
              <rect class="n-teal" x="1208" y="114" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="1300" y="131" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">mlp_out [T,2048]</text>
              <rect class="n-violet" x="1208" y="148" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="1300" y="165" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">inj_mlp [T,4]</text>
              <rect class="n-slate" x="1208" y="182" width="184" height="26" rx="6" stroke-width="1.4" />
              <text class="svg-sub" x="1300" y="199" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--ink);">hidden_states [T,4,2048]</text>
            </g>
          </svg>`;
})(window.Qwen4Flow);
