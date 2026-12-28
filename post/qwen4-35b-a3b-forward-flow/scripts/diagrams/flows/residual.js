(function (Q) {
  'use strict';
  Object.assign(Q.diagrams.flows, {
    attn_hc: `<svg viewBox="0 0 720 764" role="img" aria-label="attn_hc 输入输出矩阵变换流程图（拆分 H_combine 与 H_mix）">
            <defs>
              <marker id="ahcGeoArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="ahcTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
              <marker id="ahcVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>

            <!-- ============ 输入层 (3 个) ============ -->
            <rect x="16" y="8" width="688" height="82" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="24" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输入（3 个）</text>

            <text class="svg-sub" x="96" y="34" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="39" width="108" height="42" rx="6" fill="#ffffff" stroke="var(--bdr-strong)" stroke-width="1.4" />
              <rect x="43" y="40" width="106" height="9.5" rx="4" fill="#dbeafe" />
              <rect x="43" y="50" width="106" height="9.5" fill="#ede9fe" />
              <rect x="43" y="60" width="106" height="9.5" fill="#e0f2fe" />
              <rect x="43" y="70" width="106" height="10" rx="4" fill="#ccfbf1" />
              <line x1="42" y1="49.5" x2="150" y2="49.5" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="42" y1="60" x2="150" y2="60" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="42" y1="70.5" x2="150" y2="70.5" stroke="var(--bdr)" stroke-width="0.6" />
              <text class="svg-sub" x="96" y="47.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#1e40af;">h₀</text>
              <text class="svg-sub" x="96" y="57.8" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#5b21b6;">h₁</text>
              <text class="svg-sub" x="96" y="68" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#075985;">h₂</text>
              <text class="svg-sub" x="96" y="78" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#115e59;">h₃</text>
            </g>

            <text class="svg-sub" x="310" y="40" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4]</text>
            <rect class="n-violet" x="234" y="46" width="152" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="310" y="64" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">prev_injection</text>

            <text class="svg-sub" x="536" y="40" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×2048]（上层 mlp_out）</text>
            <rect class="n-teal" x="456" y="46" width="160" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="536" y="64" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">prev_out</text>

            <!-- ============ 算子 1：H_combine ============ -->
            <rect x="16" y="104" width="688" height="190" rx="10" fill="rgba(124,58,237,0.035)" stroke="var(--violet)" stroke-width="1.3" stroke-dasharray="6 4" />
            <text class="svg-label" x="692" y="120" text-anchor="end" style="font-weight:700;fill:var(--violet);font-size:9.5px;">H_combine</text>

            <path d="M 310 74 L 310 134" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#ahcVioletArr)" />
            <g data-concept="hc_inj_scale" style="cursor:pointer;">
              <text class="svg-sub" x="318" y="121" text-anchor="start" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--violet);text-decoration:underline;">2σ(·/4)</text>
            </g>

            <text class="svg-sub" x="278" y="124" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">s [4×1]</text>
            <g>
              <rect x="264" y="136" width="88" height="46" rx="6" fill="#faf5ff" stroke="var(--violet-bdr)" stroke-width="1.5" />
              <rect x="268" y="139" width="46" height="6.5" rx="2" fill="#3b82f6" />
              <text class="svg-sub" x="348" y="145" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#1e40af;">1.6</text>
              <rect x="268" y="150.5" width="23" height="6.5" rx="2" fill="#7c3aed" />
              <text class="svg-sub" x="348" y="156.5" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#5b21b6;">0.8</text>
              <rect x="268" y="162" width="6" height="6.5" rx="2" fill="#0284c7" />
              <text class="svg-sub" x="348" y="168" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#075985;">0.2</text>
              <rect x="268" y="173.5" width="35" height="6.5" rx="2" fill="#0d9488" />
              <text class="svg-sub" x="348" y="179.5" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#115e59;">1.2</text>
              <line x1="264" y1="147.5" x2="352" y2="147.5" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="264" y1="159" x2="352" y2="159" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="264" y1="170.5" x2="352" y2="170.5" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
            </g>

            <text class="svg-title" x="372" y="163" text-anchor="middle" style="font-size:15px;">×</text>

            <path d="M 536 74 L 536 143" fill="none" stroke="#0d9488" stroke-width="1.5" marker-end="url(#ahcTealArr)" />
            <rect class="n-teal" x="398" y="144" width="160" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="478" y="162" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">prev_out</text>

            <rect x="230" y="130" width="338" height="58" rx="8" fill="none" stroke="#7c3aed" stroke-width="1" stroke-dasharray="4 3" />

            <!-- hidden drops straight down into + -->
            <path class="svg-edge" d="M 96 81 L 96 146" marker-end="url(#ahcGeoArr)" />
            <path d="M 230 159 L 110 159" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#ahcVioletArr)" />
            <circle cx="96" cy="159" r="11" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="96" y="164" text-anchor="middle" style="font-size:14px;fill:var(--teal);">+</text>
            <text class="svg-sub" x="78" y="163" text-anchor="end" style="font-size:7.8px;fill:var(--teal);font-weight:700;">L0跳过</text>

            <!-- + -> h' -->
            <path class="svg-edge" d="M 96 170 L 96 236" marker-end="url(#ahcGeoArr)" />
            <text class="svg-sub" x="104" y="231" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="238" width="108" height="44" rx="6" fill="#ffffff" stroke="var(--indigo-bdr)" stroke-width="1.6" />
              <rect x="43" y="239" width="106" height="10" rx="4" fill="#93c5fd" />
              <rect x="43" y="249.5" width="106" height="10" fill="#ddd6fe" />
              <rect x="43" y="260" width="106" height="10" fill="#e0f2fe" />
              <rect x="43" y="270.5" width="106" height="10.5" rx="4" fill="#99f6e4" />
              <line x1="42" y1="249" x2="150" y2="249" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="260" x2="150" y2="260" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="271" x2="150" y2="271" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <text class="svg-sub" x="96" y="247" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#1e3a8a;">h₀ + 1.6·out</text>
              <text class="svg-sub" x="96" y="257.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#4c1d95;">h₁ + 0.8·out</text>
              <text class="svg-sub" x="96" y="268" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#0c4a6e;">h₂ + 0.2·out</text>
              <text class="svg-sub" x="96" y="278.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#134e4a;">h₃ + 1.2·out</text>
            </g>

            <!-- Express lane: h' -> bottom 输出 new hidden (x=664, outside H_mix) -->
            <path d="M 150 260 L 664 260 L 664 696" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#ahcGeoArr)" />
            <text class="svg-sub" x="420" y="254" text-anchor="middle" style="font-size:8px;fill:var(--muted);">写回后的新残差原样往下传（H_mix 不修改 h'）→</text>

            <!-- ============ 算子 2：H_mix ============ -->
            <rect x="16" y="310" width="616" height="334" rx="10" fill="rgba(13,148,136,0.035)" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="6 4" />
            <text class="svg-label" x="620" y="326" text-anchor="end" style="font-weight:700;fill:var(--teal);font-size:9.5px;">H_mix</text>

            <!-- 分组 RMSNorm -> xn -->
            <path class="svg-edge" d="M 96 282 L 96 346" marker-end="url(#ahcGeoArr)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <text class="svg-sub" x="104" y="332" text-anchor="start" style="font-size:8.5px;font-weight:700;fill:var(--violet);text-decoration:underline;">分组 RMSNorm</text>
            </g>

            <text class="svg-sub" x="42" y="344" text-anchor="start" style="font-size:7.6px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="348" width="108" height="44" rx="6" fill="#ffffff" stroke="var(--indigo-bdr)" stroke-width="1.6" />
              <rect x="43" y="349" width="106" height="10" rx="4" fill="#93c5fd" />
              <rect x="43" y="359.5" width="106" height="10" fill="#ddd6fe" />
              <rect x="43" y="370" width="106" height="10" fill="#e0f2fe" />
              <rect x="43" y="380.5" width="106" height="10.5" rx="4" fill="#99f6e4" />
              <line x1="42" y1="359" x2="150" y2="359" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="370" x2="150" y2="370" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="381" x2="150" y2="381" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <text class="svg-sub" x="96" y="357" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#1e3a8a;">xn₀</text>
              <text class="svg-sub" x="96" y="367.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#4c1d95;">xn₁</text>
              <text class="svg-sub" x="96" y="378" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#0c4a6e;">xn₂</text>
              <text class="svg-sub" x="96" y="388.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#134e4a;">xn₃</text>
            </g>

            <!-- 合并低秩投影 -->
            <text class="svg-sub" x="174" y="351" text-anchor="middle" style="font-size:7.6px;fill:var(--indigo);font-weight:700;">展平</text>
            <text class="svg-sub" x="174" y="361" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);fill:var(--indigo);">[1×8192]</text>
            <text class="svg-title" x="174" y="379" text-anchor="middle" style="font-size:15px;">×</text>

            <text class="svg-sub" x="256" y="340" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[8192×260]</text>
            <rect class="n-slate" x="196" y="346" width="76" height="48" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="234" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:var(--ink);">W_down</text>
            <rect class="n-violet" x="274" y="346" width="44" height="48" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="296" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:var(--ink);">W_inj</text>

            <text class="svg-title" x="342" y="375" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="350" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×256]</text>
            <rect class="n-slate" x="366" y="356" width="116" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="424" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">lowrank</text>

            <text class="svg-sub" x="556" y="350" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4]</text>
            <rect class="n-violet" x="506" y="356" width="100" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="556" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">inj</text>

            <!-- Express lane: inj -> bottom 输出 inj_attn (x=556) -->
            <path d="M 556 384 L 556 696" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#ahcVioletArr)" />
            <text class="svg-sub" x="562" y="532" text-anchor="start" style="font-size:8px;fill:var(--violet);font-weight:700;">暂存</text>

            <!-- lowrank -> ÷4 -> SiLU -> z -->
            <path d="M 424 384 L 424 424 L 96 424 L 96 452" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#ahcGeoArr)" />
            <g data-concept="silu" style="cursor:pointer;">
              <text class="svg-sub" x="272" y="418" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--teal);text-decoration:underline;">÷4 → SiLU</text>
            </g>

            <!-- 上投影 z × W_up = g -->
            <text class="svg-sub" x="104" y="451" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[1×256]</text>
            <rect class="n-teal" x="42" y="456" width="108" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="96" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">z</text>

            <text class="svg-title" x="174" y="475" text-anchor="middle" style="font-size:15px;">×</text>

            <text class="svg-sub" x="256" y="446" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[256×8192]</text>
            <rect class="n-slate" x="196" y="452" width="120" height="36" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="256" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">W_up</text>

            <text class="svg-title" x="342" y="475" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="451" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-indigo" x="366" y="456" width="116" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="424" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">g</text>

            <!-- 门控加权平均 σ(g) ⊙ xn -> block_input -->
            <path d="M 424 484 L 424 524 L 96 524 L 96 548" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#ahcGeoArr)" />
            <text class="svg-sub" x="260" y="517" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--violet);">σ(·) 逐元素</text>

            <text class="svg-sub" x="104" y="547" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-violet" x="42" y="552" width="108" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="96" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">σ(g)</text>

            <text class="svg-title" x="174" y="571" text-anchor="middle" style="font-size:15px;">⊙</text>

            <text class="svg-sub" x="256" y="546" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]（复用 xn）</text>
            <rect class="n-indigo" x="196" y="552" width="120" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="256" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">xn</text>

            <text class="svg-title" x="342" y="571" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="546" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-teal" x="366" y="552" width="116" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="424" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">u</text>

            <!-- u -> 4路求平均 -> block_input -->
            <path d="M 424 580 L 424 620 L 138 620 L 138 696" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#ahcTealArr)" />
            <text class="svg-sub" x="282" y="613" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--teal);">4 路按列求平均（÷4）</text>

            <!-- ============ 输出层 (3 个) ============ -->
            <rect x="16" y="670" width="688" height="84" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="686" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输出（3 个）</text>

            <rect class="n-teal" x="42" y="698" width="192" height="32" rx="6" stroke-width="1.8" />
            <text class="svg-sub" x="138" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">block_input</text>
            <text class="svg-sub" x="138" y="744" text-anchor="middle" style="font-size:8px;fill:var(--teal);">[1×2048] → 送给 GDN / QSA</text>

            <rect class="n-violet" x="488" y="698" width="132" height="32" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="554" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">inj_attn</text>
            <text class="svg-sub" x="554" y="744" text-anchor="middle" style="font-size:8px;fill:var(--violet);">[1×4] → 暂存 mlp_hc</text>

            <rect class="n-slate" x="632" y="698" width="62" height="32" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="663" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">h'</text>
            <text class="svg-sub" x="663" y="744" text-anchor="middle" style="font-size:7.6px;fill:var(--muted);">[4×2048]</text>
          </svg>`,
    mlp_hc: `<svg viewBox="0 0 720 764" role="img" aria-label="mlp_hc 输入输出矩阵变换流程图（拆分 H_combine 与 H_mix）">
            <defs>
              <marker id="mhcGeoArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="mhcTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
              <marker id="mhcVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>

            <!-- ============ 输入层 (3 个) ============ -->
            <rect x="16" y="8" width="688" height="82" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="24" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输入（3 个）</text>

            <text class="svg-sub" x="96" y="34" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="39" width="108" height="42" rx="6" fill="#ffffff" stroke="var(--bdr-strong)" stroke-width="1.4" />
              <rect x="43" y="40" width="106" height="9.5" rx="4" fill="#dbeafe" />
              <rect x="43" y="50" width="106" height="9.5" fill="#ede9fe" />
              <rect x="43" y="60" width="106" height="9.5" fill="#e0f2fe" />
              <rect x="43" y="70" width="106" height="10" rx="4" fill="#ccfbf1" />
              <line x1="42" y1="49.5" x2="150" y2="49.5" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="42" y1="60" x2="150" y2="60" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="42" y1="70.5" x2="150" y2="70.5" stroke="var(--bdr)" stroke-width="0.6" />
              <text class="svg-sub" x="96" y="47.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#1e40af;">h₀</text>
              <text class="svg-sub" x="96" y="57.8" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#5b21b6;">h₁</text>
              <text class="svg-sub" x="96" y="68" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#075985;">h₂</text>
              <text class="svg-sub" x="96" y="78" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#115e59;">h₃</text>
            </g>

            <text class="svg-sub" x="310" y="40" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4]（来自 attn_hc）</text>
            <rect class="n-violet" x="234" y="46" width="152" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="310" y="64" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">inj_attn</text>

            <text class="svg-sub" x="536" y="40" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×2048]（本层 attn_out）</text>
            <rect class="n-teal" x="456" y="46" width="160" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="536" y="64" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">prev_out</text>

            <!-- ============ 算子 1：H_combine ============ -->
            <rect x="16" y="104" width="688" height="190" rx="10" fill="rgba(124,58,237,0.035)" stroke="var(--violet)" stroke-width="1.3" stroke-dasharray="6 4" />
            <text class="svg-label" x="692" y="120" text-anchor="end" style="font-weight:700;fill:var(--violet);font-size:9.5px;">H_combine</text>

            <path d="M 310 74 L 310 134" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#mhcVioletArr)" />
            <g data-concept="hc_inj_scale" style="cursor:pointer;">
              <text class="svg-sub" x="318" y="121" text-anchor="start" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--violet);text-decoration:underline;">2σ(·/4)</text>
            </g>

            <text class="svg-sub" x="278" y="124" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">s [4×1]</text>
            <g>
              <rect x="264" y="136" width="88" height="46" rx="6" fill="#faf5ff" stroke="var(--violet-bdr)" stroke-width="1.5" />
              <rect x="268" y="139" width="12" height="6.5" rx="2" fill="#3b82f6" />
              <text class="svg-sub" x="348" y="145" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#1e40af;">0.4</text>
              <rect x="268" y="150.5" width="52" height="6.5" rx="2" fill="#7c3aed" />
              <text class="svg-sub" x="348" y="156.5" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#5b21b6;">1.8</text>
              <rect x="268" y="162" width="32" height="6.5" rx="2" fill="#0284c7" />
              <text class="svg-sub" x="348" y="168" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#075985;">1.1</text>
              <rect x="268" y="173.5" width="15" height="6.5" rx="2" fill="#0d9488" />
              <text class="svg-sub" x="348" y="179.5" text-anchor="end" style="font-family:var(--mono);font-size:6.8px;font-weight:700;fill:#115e59;">0.5</text>
              <line x1="264" y1="147.5" x2="352" y2="147.5" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="264" y1="159" x2="352" y2="159" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="264" y1="170.5" x2="352" y2="170.5" stroke="var(--violet-bdr)" stroke-width="0.5" opacity="0.6" />
            </g>

            <text class="svg-title" x="372" y="163" text-anchor="middle" style="font-size:15px;">×</text>

            <path d="M 536 74 L 536 143" fill="none" stroke="#0d9488" stroke-width="1.5" marker-end="url(#mhcTealArr)" />
            <rect class="n-teal" x="398" y="144" width="160" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="478" y="162" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">prev_out</text>

            <rect x="230" y="130" width="338" height="58" rx="8" fill="none" stroke="#7c3aed" stroke-width="1" stroke-dasharray="4 3" />

            <!-- hidden drops straight down into + -->
            <path class="svg-edge" d="M 96 81 L 96 146" marker-end="url(#mhcGeoArr)" />
            <path d="M 230 159 L 110 159" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#mhcVioletArr)" />
            <circle cx="96" cy="159" r="11" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="96" y="164" text-anchor="middle" style="font-size:14px;fill:var(--teal);">+</text>

            <!-- + -> h' -->
            <path class="svg-edge" d="M 96 170 L 96 236" marker-end="url(#mhcGeoArr)" />
            <text class="svg-sub" x="104" y="231" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="238" width="108" height="44" rx="6" fill="#ffffff" stroke="var(--indigo-bdr)" stroke-width="1.6" />
              <rect x="43" y="239" width="106" height="10" rx="4" fill="#93c5fd" />
              <rect x="43" y="249.5" width="106" height="10" fill="#ddd6fe" />
              <rect x="43" y="260" width="106" height="10" fill="#e0f2fe" />
              <rect x="43" y="270.5" width="106" height="10.5" rx="4" fill="#99f6e4" />
              <line x1="42" y1="249" x2="150" y2="249" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="260" x2="150" y2="260" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="271" x2="150" y2="271" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <text class="svg-sub" x="96" y="247" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#1e3a8a;">h₀ + 0.4·out</text>
              <text class="svg-sub" x="96" y="257.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#4c1d95;">h₁ + 1.8·out</text>
              <text class="svg-sub" x="96" y="268" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#0c4a6e;">h₂ + 1.1·out</text>
              <text class="svg-sub" x="96" y="278.5" text-anchor="middle" style="font-family:var(--mono);font-size:7px;font-weight:700;fill:#134e4a;">h₃ + 0.5·out</text>
            </g>

            <!-- Express lane: h' -> bottom 输出 new hidden (x=664, outside H_mix) -->
            <path d="M 150 260 L 664 260 L 664 696" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#mhcGeoArr)" />
            <text class="svg-sub" x="420" y="254" text-anchor="middle" style="font-size:8px;fill:var(--muted);">写回后的新残差原样往下传（H_mix 不修改 h'）→</text>

            <!-- ============ 算子 2：H_mix ============ -->
            <rect x="16" y="310" width="616" height="334" rx="10" fill="rgba(13,148,136,0.035)" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="6 4" />
            <text class="svg-label" x="620" y="326" text-anchor="end" style="font-weight:700;fill:var(--teal);font-size:9.5px;">H_mix</text>

            <!-- 分组 RMSNorm -> xn -->
            <path class="svg-edge" d="M 96 282 L 96 346" marker-end="url(#mhcGeoArr)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <text class="svg-sub" x="104" y="332" text-anchor="start" style="font-size:8.5px;font-weight:700;fill:var(--violet);text-decoration:underline;">分组 RMSNorm</text>
            </g>

            <text class="svg-sub" x="42" y="344" text-anchor="start" style="font-size:7.6px;font-family:var(--mono);">[4×2048]</text>
            <g>
              <rect x="42" y="348" width="108" height="44" rx="6" fill="#ffffff" stroke="var(--indigo-bdr)" stroke-width="1.6" />
              <rect x="43" y="349" width="106" height="10" rx="4" fill="#93c5fd" />
              <rect x="43" y="359.5" width="106" height="10" fill="#ddd6fe" />
              <rect x="43" y="370" width="106" height="10" fill="#e0f2fe" />
              <rect x="43" y="380.5" width="106" height="10.5" rx="4" fill="#99f6e4" />
              <line x1="42" y1="359" x2="150" y2="359" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="370" x2="150" y2="370" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <line x1="42" y1="381" x2="150" y2="381" stroke="var(--indigo-bdr)" stroke-width="0.5" opacity="0.6" />
              <text class="svg-sub" x="96" y="357" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#1e3a8a;">xn₀</text>
              <text class="svg-sub" x="96" y="367.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#4c1d95;">xn₁</text>
              <text class="svg-sub" x="96" y="378" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#0c4a6e;">xn₂</text>
              <text class="svg-sub" x="96" y="388.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#134e4a;">xn₃</text>
            </g>

            <!-- 合并低秩投影 -->
            <text class="svg-sub" x="174" y="351" text-anchor="middle" style="font-size:7.6px;fill:var(--indigo);font-weight:700;">展平</text>
            <text class="svg-sub" x="174" y="361" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);fill:var(--indigo);">[1×8192]</text>
            <text class="svg-title" x="174" y="379" text-anchor="middle" style="font-size:15px;">×</text>

            <text class="svg-sub" x="256" y="340" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[8192×260]</text>
            <rect class="n-slate" x="196" y="346" width="76" height="48" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="234" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:var(--ink);">W_down</text>
            <rect class="n-violet" x="274" y="346" width="44" height="48" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="296" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:var(--ink);">W_inj</text>

            <text class="svg-title" x="342" y="375" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="350" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×256]</text>
            <rect class="n-slate" x="366" y="356" width="116" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="424" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">lowrank</text>

            <text class="svg-sub" x="556" y="350" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4]</text>
            <rect class="n-violet" x="506" y="356" width="100" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="556" y="374" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">inj</text>

            <!-- Express lane: inj -> bottom 输出 inj_mlp (x=556) -->
            <path d="M 556 384 L 556 696" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#mhcVioletArr)" />
            <text class="svg-sub" x="562" y="532" text-anchor="start" style="font-size:8px;fill:var(--violet);font-weight:700;">暂存</text>

            <!-- lowrank -> ÷4 -> SiLU -> z -->
            <path d="M 424 384 L 424 424 L 96 424 L 96 452" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#mhcGeoArr)" />
            <g data-concept="silu" style="cursor:pointer;">
              <text class="svg-sub" x="272" y="418" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--teal);text-decoration:underline;">÷4 → SiLU</text>
            </g>

            <!-- 上投影 z × W_up = g -->
            <text class="svg-sub" x="104" y="451" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[1×256]</text>
            <rect class="n-teal" x="42" y="456" width="108" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="96" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">z</text>

            <text class="svg-title" x="174" y="475" text-anchor="middle" style="font-size:15px;">×</text>

            <text class="svg-sub" x="256" y="446" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[256×8192]</text>
            <rect class="n-slate" x="196" y="452" width="120" height="36" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="256" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">W_up</text>

            <text class="svg-title" x="342" y="475" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="451" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-indigo" x="366" y="456" width="116" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="424" y="474" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">g</text>

            <!-- 门控加权平均 σ(g) ⊙ xn -> block_input -->
            <path d="M 424 484 L 424 524 L 96 524 L 96 548" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#mhcGeoArr)" />
            <text class="svg-sub" x="260" y="517" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--violet);">σ(·) 逐元素</text>

            <text class="svg-sub" x="104" y="547" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-violet" x="42" y="552" width="108" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="96" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">σ(g)</text>

            <text class="svg-title" x="174" y="571" text-anchor="middle" style="font-size:15px;">⊙</text>

            <text class="svg-sub" x="256" y="546" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]（复用 xn）</text>
            <rect class="n-indigo" x="196" y="552" width="120" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="256" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">xn</text>

            <text class="svg-title" x="342" y="571" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="424" y="546" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[4×2048]</text>
            <rect class="n-teal" x="366" y="552" width="116" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="424" y="570" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">u</text>

            <!-- u -> 4路求平均 -> block_input -->
            <path d="M 424 580 L 424 620 L 138 620 L 138 696" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#mhcTealArr)" />
            <text class="svg-sub" x="282" y="613" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--teal);">4 路按列求平均（÷4）</text>

            <!-- ============ 输出层 (3 个) ============ -->
            <rect x="16" y="670" width="688" height="84" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="686" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输出（3 个）</text>

            <rect class="n-teal" x="42" y="698" width="192" height="32" rx="6" stroke-width="1.8" />
            <text class="svg-sub" x="138" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">block_input</text>
            <text class="svg-sub" x="138" y="744" text-anchor="middle" style="font-size:8px;fill:var(--teal);">[1×2048] → 送给 MoE</text>

            <rect class="n-violet" x="488" y="698" width="132" height="32" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="554" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">inj_mlp</text>
            <text class="svg-sub" x="554" y="744" text-anchor="middle" style="font-size:8px;fill:var(--violet);">[1×4] → 下层 attn_hc</text>

            <rect class="n-slate" x="632" y="698" width="62" height="32" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="663" y="718" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">h'</text>
            <text class="svg-sub" x="663" y="744" text-anchor="middle" style="font-size:7.6px;fill:var(--muted);">[4×2048]</text>
          </svg>`,
    moe_block: `<svg viewBox="0 0 960 660" role="img" aria-label="MoE 宽版双栏无遮挡矩阵变换流程图">
            <defs>
              <marker id="moeGeoArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="moeTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
              <marker id="moeVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>

            <!-- ============ 输入层 (1 个) ============ -->
            <rect x="16" y="8" width="928" height="62" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="24" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输入（1 个 · 来自 mlp_hc）</text>

            <text class="svg-sub" x="480" y="26" text-anchor="middle" style="font-size:8.5px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-slate" x="356" y="31" width="248" height="30" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="480" y="50" text-anchor="middle" style="font-family:var(--mono);font-size:10.5px;font-weight:700;fill:var(--ink);">x</text>

            <!-- Clean non-overlapping fork from x -->
            <path class="svg-edge" d="M 420 61 L 420 84 L 74 84 L 74 106" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="240" y="80" text-anchor="middle" style="font-size:8.5px;fill:var(--violet);font-weight:700;">路由专家分支（256 选 8）</text>

            <path class="svg-edge" d="M 540 61 L 540 84 L 840 84 L 840 112" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="706" y="80" text-anchor="middle" style="font-size:8.5px;fill:var(--indigo);font-weight:700;">共享专家分支（始终激活）</text>

            <!-- ============ LEFT COLUMN: 路由专家分支 (x: 16..710) ============ -->
            <!-- ① Router: x × W_router = logits -> TopK(8) -> vals/idx -->
            <text class="svg-sub" x="36" y="102" text-anchor="start" style="font-size:8px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-slate" x="26" y="114" width="96" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="74" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">x</text>

            <text class="svg-title" x="136" y="133" text-anchor="middle" style="font-size:15px;">×</text>

            <text class="svg-sub" x="198" y="102" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[2048×256]</text>
            <rect class="n-violet" x="150" y="108" width="96" height="40" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="198" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">W_router</text>

            <text class="svg-title" x="260" y="133" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="318" y="108" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×256]</text>
            <rect class="n-slate" x="274" y="114" width="88" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="318" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">logits</text>

            <path class="svg-edge" d="M 362 128 L 414 110" marker-end="url(#moeGeoArr)" />
            <path class="svg-edge" d="M 362 128 L 414 152" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="386" y="105" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">TopK(8)</text>

            <text class="svg-sub" x="458" y="94" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×8]</text>
            <rect class="n-indigo" x="418" y="98" width="80" height="24" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="458" y="114" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">vals</text>

            <path class="svg-edge" d="M 498 110 L 552 110" marker-end="url(#moeGeoArr)" />
            <g data-concept="softmax" style="cursor:pointer;">
              <text class="svg-sub" x="525" y="104" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);text-decoration:underline;">softmax</text>
            </g>

            <text class="svg-sub" x="624" y="94" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×8]</text>
            <rect class="n-violet" x="556" y="98" width="136" height="24" rx="5" stroke-width="1.5" />
            <text class="svg-sub" x="624" y="114" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">w</text>

            <text class="svg-sub" x="472" y="135" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×8]</text>
            <rect class="n-violet" x="418" y="140" width="108" height="24" rx="5" stroke-width="1.5" />
            <text class="svg-sub" x="472" y="156" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">idx</text>

            <!-- Arrow from idx straight down to 256-expert pool -->
            <path d="M 472 164 L 472 192" fill="none" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#moeVioletArr)" />
            <text class="svg-sub" x="479" y="182" text-anchor="start" style="font-size:8px;font-weight:700;fill:var(--violet);">定位 8 个</text>

            <!-- 256-Expert Pool Grid -->
            <text class="svg-label" x="26" y="184" style="font-weight:700;fill:var(--teal);font-size:9.5px;">专家池（E₀ ~ E₂₅₅ 共 256 个）</text>
            <rect x="554" y="175" width="9" height="9" rx="2" fill="#0d9488" stroke="#0f766e" stroke-width="0.9" />
            <text class="svg-sub" x="567" y="183" text-anchor="start" style="font-size:8px;fill:var(--teal);font-weight:700;">选中 8</text>
            <rect x="610" y="175" width="9" height="9" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.7" />
            <text class="svg-sub" x="623" y="183" text-anchor="start" style="font-size:8px;fill:var(--muted);">跳过 248</text>

            <rect x="26" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E0（跳过）</title></rect><rect x="47" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E1（跳过）</title></rect><rect x="68" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E2（跳过）</title></rect><rect x="89" y="194" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E3（已选中）</title></rect><text x="97.5" y="202.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">3</text><rect x="110" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E4（跳过）</title></rect><rect x="131" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E5（跳过）</title></rect><rect x="152" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E6（跳过）</title></rect><rect x="173" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E7（跳过）</title></rect><rect x="194" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E8（跳过）</title></rect><rect x="215" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E9（跳过）</title></rect><rect x="236" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E10（跳过）</title></rect><rect x="257" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E11（跳过）</title></rect><rect x="278" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E12（跳过）</title></rect><rect x="299" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E13（跳过）</title></rect><rect x="320" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E14（跳过）</title></rect><rect x="341" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E15（跳过）</title></rect><rect x="362" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E16（跳过）</title></rect><rect x="383" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E17（跳过）</title></rect><rect x="404" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E18（跳过）</title></rect><rect x="425" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E19（跳过）</title></rect><rect x="446" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E20（跳过）</title></rect><rect x="467" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E21（跳过）</title></rect><rect x="488" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E22（跳过）</title></rect><rect x="509" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E23（跳过）</title></rect><rect x="530" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E24（跳过）</title></rect><rect x="551" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E25（跳过）</title></rect><rect x="572" y="194" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E26（已选中）</title></rect><text x="580.5" y="202.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">26</text><rect x="593" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E27（跳过）</title></rect><rect x="614" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E28（跳过）</title></rect><rect x="635" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E29（跳过）</title></rect><rect x="656" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E30（跳过）</title></rect><rect x="677" y="194" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E31（跳过）</title></rect><rect x="26" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E32（跳过）</title></rect><rect x="47" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E33（跳过）</title></rect><rect x="68" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E34（跳过）</title></rect><rect x="89" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E35（跳过）</title></rect><rect x="110" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E36（跳过）</title></rect><rect x="131" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E37（跳过）</title></rect><rect x="152" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E38（跳过）</title></rect><rect x="173" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E39（跳过）</title></rect><rect x="194" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E40（跳过）</title></rect><rect x="215" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E41（跳过）</title></rect><rect x="236" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E42（跳过）</title></rect><rect x="257" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E43（跳过）</title></rect><rect x="278" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E44（跳过）</title></rect><rect x="299" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E45（跳过）</title></rect><rect x="320" y="209" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E46（已选中）</title></rect><text x="328.5" y="217.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">46</text><rect x="341" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E47（跳过）</title></rect><rect x="362" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E48（跳过）</title></rect><rect x="383" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E49（跳过）</title></rect><rect x="404" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E50（跳过）</title></rect><rect x="425" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E51（跳过）</title></rect><rect x="446" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E52（跳过）</title></rect><rect x="467" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E53（跳过）</title></rect><rect x="488" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E54（跳过）</title></rect><rect x="509" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E55（跳过）</title></rect><rect x="530" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E56（跳过）</title></rect><rect x="551" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E57（跳过）</title></rect><rect x="572" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E58（跳过）</title></rect><rect x="593" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E59（跳过）</title></rect><rect x="614" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E60（跳过）</title></rect><rect x="635" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E61（跳过）</title></rect><rect x="656" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E62（跳过）</title></rect><rect x="677" y="209" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E63（跳过）</title></rect><rect x="26" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E64（跳过）</title></rect><rect x="47" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E65（跳过）</title></rect><rect x="68" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E66（跳过）</title></rect><rect x="89" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E67（跳过）</title></rect><rect x="110" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E68（跳过）</title></rect><rect x="131" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E69（跳过）</title></rect><rect x="152" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E70（跳过）</title></rect><rect x="173" y="224" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E71（已选中）</title></rect><text x="181.5" y="232.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">71</text><rect x="194" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E72（跳过）</title></rect><rect x="215" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E73（跳过）</title></rect><rect x="236" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E74（跳过）</title></rect><rect x="257" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E75（跳过）</title></rect><rect x="278" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E76（跳过）</title></rect><rect x="299" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E77（跳过）</title></rect><rect x="320" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E78（跳过）</title></rect><rect x="341" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E79（跳过）</title></rect><rect x="362" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E80（跳过）</title></rect><rect x="383" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E81（跳过）</title></rect><rect x="404" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E82（跳过）</title></rect><rect x="425" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E83（跳过）</title></rect><rect x="446" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E84（跳过）</title></rect><rect x="467" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E85（跳过）</title></rect><rect x="488" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E86（跳过）</title></rect><rect x="509" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E87（跳过）</title></rect><rect x="530" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E88（跳过）</title></rect><rect x="551" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E89（跳过）</title></rect><rect x="572" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E90（跳过）</title></rect><rect x="593" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E91（跳过）</title></rect><rect x="614" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E92（跳过）</title></rect><rect x="635" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E93（跳过）</title></rect><rect x="656" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E94（跳过）</title></rect><rect x="677" y="224" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E95（跳过）</title></rect><rect x="26" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E96（跳过）</title></rect><rect x="47" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E97（跳过）</title></rect><rect x="68" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E98（跳过）</title></rect><rect x="89" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E99（跳过）</title></rect><rect x="110" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E100（跳过）</title></rect><rect x="131" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E101（跳过）</title></rect><rect x="152" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E102（跳过）</title></rect><rect x="173" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E103（跳过）</title></rect><rect x="194" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E104（跳过）</title></rect><rect x="215" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E105（跳过）</title></rect><rect x="236" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E106（跳过）</title></rect><rect x="257" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E107（跳过）</title></rect><rect x="278" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E108（跳过）</title></rect><rect x="299" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E109（跳过）</title></rect><rect x="320" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E110（跳过）</title></rect><rect x="341" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E111（跳过）</title></rect><rect x="362" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E112（跳过）</title></rect><rect x="383" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E113（跳过）</title></rect><rect x="404" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E114（跳过）</title></rect><rect x="425" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E115（跳过）</title></rect><rect x="446" y="239" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E116（已选中）</title></rect><text x="454.5" y="247.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">116</text><rect x="467" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E117（跳过）</title></rect><rect x="488" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E118（跳过）</title></rect><rect x="509" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E119（跳过）</title></rect><rect x="530" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E120（跳过）</title></rect><rect x="551" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E121（跳过）</title></rect><rect x="572" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E122（跳过）</title></rect><rect x="593" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E123（跳过）</title></rect><rect x="614" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E124（跳过）</title></rect><rect x="635" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E125（跳过）</title></rect><rect x="656" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E126（跳过）</title></rect><rect x="677" y="239" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E127（跳过）</title></rect><rect x="26" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E128（跳过）</title></rect><rect x="47" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E129（跳过）</title></rect><rect x="68" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E130（跳过）</title></rect><rect x="89" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E131（跳过）</title></rect><rect x="110" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E132（跳过）</title></rect><rect x="131" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E133（跳过）</title></rect><rect x="152" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E134（跳过）</title></rect><rect x="173" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E135（跳过）</title></rect><rect x="194" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E136（跳过）</title></rect><rect x="215" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E137（跳过）</title></rect><rect x="236" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E138（跳过）</title></rect><rect x="257" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E139（跳过）</title></rect><rect x="278" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E140（跳过）</title></rect><rect x="299" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E141（跳过）</title></rect><rect x="320" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E142（跳过）</title></rect><rect x="341" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E143（跳过）</title></rect><rect x="362" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E144（跳过）</title></rect><rect x="383" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E145（跳过）</title></rect><rect x="404" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E146（跳过）</title></rect><rect x="425" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E147（跳过）</title></rect><rect x="446" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E148（跳过）</title></rect><rect x="467" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E149（跳过）</title></rect><rect x="488" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E150（跳过）</title></rect><rect x="509" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E151（跳过）</title></rect><rect x="530" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E152（跳过）</title></rect><rect x="551" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E153（跳过）</title></rect><rect x="572" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E154（跳过）</title></rect><rect x="593" y="254" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E155（已选中）</title></rect><text x="601.5" y="262.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">155</text><rect x="614" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E156（跳过）</title></rect><rect x="635" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E157（跳过）</title></rect><rect x="656" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E158（跳过）</title></rect><rect x="677" y="254" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E159（跳过）</title></rect><rect x="26" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E160（跳过）</title></rect><rect x="47" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E161（跳过）</title></rect><rect x="68" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E162（跳过）</title></rect><rect x="89" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E163（跳过）</title></rect><rect x="110" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E164（跳过）</title></rect><rect x="131" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E165（跳过）</title></rect><rect x="152" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E166（跳过）</title></rect><rect x="173" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E167（跳过）</title></rect><rect x="194" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E168（跳过）</title></rect><rect x="215" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E169（跳过）</title></rect><rect x="236" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E170（跳过）</title></rect><rect x="257" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E171（跳过）</title></rect><rect x="278" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E172（跳过）</title></rect><rect x="299" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E173（跳过）</title></rect><rect x="320" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E174（跳过）</title></rect><rect x="341" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E175（跳过）</title></rect><rect x="362" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E176（跳过）</title></rect><rect x="383" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E177（跳过）</title></rect><rect x="404" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E178（跳过）</title></rect><rect x="425" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E179（跳过）</title></rect><rect x="446" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E180（跳过）</title></rect><rect x="467" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E181（跳过）</title></rect><rect x="488" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E182（跳过）</title></rect><rect x="509" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E183（跳过）</title></rect><rect x="530" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E184（跳过）</title></rect><rect x="551" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E185（跳过）</title></rect><rect x="572" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E186（跳过）</title></rect><rect x="593" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E187（跳过）</title></rect><rect x="614" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E188（跳过）</title></rect><rect x="635" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E189（跳过）</title></rect><rect x="656" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E190（跳过）</title></rect><rect x="677" y="269" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E191（跳过）</title></rect><rect x="26" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E192（跳过）</title></rect><rect x="47" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E193（跳过）</title></rect><rect x="68" y="284" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E194（已选中）</title></rect><text x="76.5" y="292.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">194</text><rect x="89" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E195（跳过）</title></rect><rect x="110" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E196（跳过）</title></rect><rect x="131" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E197（跳过）</title></rect><rect x="152" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E198（跳过）</title></rect><rect x="173" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E199（跳过）</title></rect><rect x="194" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E200（跳过）</title></rect><rect x="215" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E201（跳过）</title></rect><rect x="236" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E202（跳过）</title></rect><rect x="257" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E203（跳过）</title></rect><rect x="278" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E204（跳过）</title></rect><rect x="299" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E205（跳过）</title></rect><rect x="320" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E206（跳过）</title></rect><rect x="341" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E207（跳过）</title></rect><rect x="362" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E208（跳过）</title></rect><rect x="383" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E209（跳过）</title></rect><rect x="404" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E210（跳过）</title></rect><rect x="425" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E211（跳过）</title></rect><rect x="446" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E212（跳过）</title></rect><rect x="467" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E213（跳过）</title></rect><rect x="488" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E214（跳过）</title></rect><rect x="509" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E215（跳过）</title></rect><rect x="530" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E216（跳过）</title></rect><rect x="551" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E217（跳过）</title></rect><rect x="572" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E218（跳过）</title></rect><rect x="593" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E219（跳过）</title></rect><rect x="614" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E220（跳过）</title></rect><rect x="635" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E221（跳过）</title></rect><rect x="656" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E222（跳过）</title></rect><rect x="677" y="284" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E223（跳过）</title></rect><rect x="26" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E224（跳过）</title></rect><rect x="47" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E225（跳过）</title></rect><rect x="68" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E226（跳过）</title></rect><rect x="89" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E227（跳过）</title></rect><rect x="110" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E228（跳过）</title></rect><rect x="131" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E229（跳过）</title></rect><rect x="152" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E230（跳过）</title></rect><rect x="173" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E231（跳过）</title></rect><rect x="194" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E232（跳过）</title></rect><rect x="215" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E233（跳过）</title></rect><rect x="236" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E234（跳过）</title></rect><rect x="257" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E235（跳过）</title></rect><rect x="278" y="299" width="17" height="11.5" rx="2.5" fill="#0d9488" stroke="#0f766e" stroke-width="1.2"><title>E236（已选中）</title></rect><text x="286.5" y="307.3" text-anchor="middle" style="font-family:var(--mono);font-size:6.3px;font-weight:700;fill:#ffffff;">236</text><rect x="299" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E237（跳过）</title></rect><rect x="320" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E238（跳过）</title></rect><rect x="341" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E239（跳过）</title></rect><rect x="362" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E240（跳过）</title></rect><rect x="383" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E241（跳过）</title></rect><rect x="404" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E242（跳过）</title></rect><rect x="425" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E243（跳过）</title></rect><rect x="446" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E244（跳过）</title></rect><rect x="467" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E245（跳过）</title></rect><rect x="488" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E246（跳过）</title></rect><rect x="509" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E247（跳过）</title></rect><rect x="530" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E248（跳过）</title></rect><rect x="551" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E249（跳过）</title></rect><rect x="572" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E250（跳过）</title></rect><rect x="593" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E251（跳过）</title></rect><rect x="614" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E252（跳过）</title></rect><rect x="635" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E253（跳过）</title></rect><rect x="656" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E254（跳过）</title></rect><rect x="677" y="299" width="17" height="11.5" rx="2" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="0.6"><title>E255（跳过）</title></rect>

            <!-- Extract 8 selected experts -->
            <path d="M 360 314 L 360 332" fill="none" stroke="#0d9488" stroke-width="1.4" marker-end="url(#moeTealArr)" />
            <text class="svg-sub" x="368" y="327" text-anchor="start" style="font-size:8px;fill:var(--teal);font-weight:700;">抽出 8 个并行（每个内部都是 SwiGLU）</text>

            <text class="svg-sub" x="62" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w0</text><rect class="n-teal" x="26" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="62" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E3</text><line x1="62" y1="374" x2="62" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="147" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w1</text><rect class="n-teal" x="111" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="147" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E26</text><line x1="147" y1="374" x2="147" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="232" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w2</text><rect class="n-teal" x="196" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="232" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E46</text><line x1="232" y1="374" x2="232" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="317" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w3</text><rect class="n-teal" x="281" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="317" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E71</text><line x1="317" y1="374" x2="317" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="402" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w4</text><rect class="n-teal" x="366" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="402" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E116</text><line x1="402" y1="374" x2="402" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="487" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w5</text><rect class="n-teal" x="451" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="487" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E155</text><line x1="487" y1="374" x2="487" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="572" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w6</text><rect class="n-teal" x="536" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="572" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E194</text><line x1="572" y1="374" x2="572" y2="384" stroke="#475569" stroke-width="1.1" /><text class="svg-sub" x="657" y="343" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--violet);font-weight:700;">w7</text><rect class="n-teal" x="621" y="348" width="72" height="26" rx="5" stroke-width="1.4" /><text class="svg-sub" x="657" y="364.5" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">E236</text><line x1="657" y1="374" x2="657" y2="384" stroke="#475569" stroke-width="1.1" /><line x1="62" y1="384" x2="657" y2="384" stroke="#475569" stroke-width="1.1" />

            <!-- w × E = routed -->
            <path class="svg-edge" d="M 360 384 L 360 408" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="368" y="402" text-anchor="start" style="font-size:7.8px;font-family:var(--mono);">[8×2048]</text>

            <text class="svg-sub" x="234" y="404" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×8]</text>
            <rect class="n-violet" x="190" y="410" width="88" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="234" y="428" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">w</text>

            <text class="svg-title" x="294" y="429" text-anchor="middle" style="font-size:15px;">×</text>

            <rect class="n-teal" x="310" y="410" width="100" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="360" y="428" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">E</text>

            <text class="svg-title" x="426" y="429" text-anchor="middle" style="font-size:15px;">=</text>

            <text class="svg-sub" x="595" y="404" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-teal" x="506" y="410" width="178" height="28" rx="6" stroke-width="1.7" />
            <text class="svg-sub" x="595" y="428" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">routed</text>

            <!-- routed drops straight down in its OWN clear lane (x=595) -->
            <path d="M 595 438 L 595 574" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#moeTealArr)" />

            <!-- Inset: Single expert SwiGLU (tucked cleanly to the LEFT of x=595!) -->
            <rect x="26" y="460" width="474" height="76" rx="8" fill="rgba(248,250,252,0.75)" stroke="var(--bdr)" stroke-width="1" stroke-dasharray="4 3" />
            <text class="svg-sub" x="38" y="477" text-anchor="start" style="font-size:8.2px;fill:var(--teal);font-weight:700;">展开：每个专家内部（SwiGLU，参数各自独立）</text>

            <text class="svg-sub" x="62" y="494" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-slate" x="38" y="499" width="48" height="24" rx="4" stroke-width="1.2" />
            <text class="svg-sub" x="62" y="514" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:var(--ink);">x</text>

            <text class="svg-title" x="96" y="515" text-anchor="middle" style="font-size:12px;">×</text>

            <text class="svg-sub" x="152" y="494" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);">[2048×512]×2</text>
            <rect class="n-indigo" x="106" y="499" width="92" height="24" rx="4" stroke-width="1.2" />
            <text class="svg-sub" x="152" y="514" text-anchor="middle" style="font-family:var(--mono);font-size:7.8px;font-weight:700;fill:var(--ink);">W_gate | W_up</text>

            <path class="svg-edge" d="M 198 511 L 250 511" marker-end="url(#moeGeoArr)" />
            <g data-concept="silu" style="cursor:pointer;">
              <text class="svg-sub" x="224" y="505" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;font-weight:700;fill:var(--teal);text-decoration:underline;">SiLU ⊙</text>
            </g>

            <text class="svg-sub" x="278" y="494" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);">[1×512]</text>
            <rect class="n-teal" x="254" y="499" width="48" height="24" rx="4" stroke-width="1.2" />
            <text class="svg-sub" x="278" y="514" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:var(--ink);">h</text>

            <text class="svg-title" x="312" y="515" text-anchor="middle" style="font-size:12px;">×</text>

            <text class="svg-sub" x="356" y="494" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);">[512×2048]</text>
            <rect class="n-indigo" x="322" y="499" width="68" height="24" rx="4" stroke-width="1.2" />
            <text class="svg-sub" x="356" y="514" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--ink);">W_down</text>

            <text class="svg-title" x="402" y="515" text-anchor="middle" style="font-size:12px;">=</text>

            <text class="svg-sub" x="448" y="494" text-anchor="middle" style="font-size:7.2px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-teal" x="414" y="499" width="68" height="24" rx="4" stroke-width="1.3" />
            <text class="svg-sub" x="448" y="514" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:var(--ink);">e_k</text>

            <!-- ============ RIGHT COLUMN: 1 个共享专家 (x: 736..944, completely independent!) ============ -->
            <rect x="736" y="114" width="208" height="328" rx="10" fill="rgba(238,242,255,0.45)" stroke="var(--indigo-bdr)" stroke-width="1.3" stroke-dasharray="5 3" />
            <text class="svg-label" x="840" y="135" text-anchor="middle" style="font-size:9.2px;fill:var(--indigo);font-weight:700;">1 个共享专家（始终激活）</text>

            <text class="svg-sub" x="840" y="156" text-anchor="middle" style="font-size:7.8px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-slate" x="780" y="162" width="120" height="26" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="840" y="179" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">x</text>

            <!-- Shared SwiGLU path -->
            <path class="svg-edge" d="M 840 188 L 840 214" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="848" y="205" text-anchor="start" style="font-size:7.6px;fill:var(--indigo);font-weight:700;">SwiGLU</text>

            <text class="svg-sub" x="772" y="229" text-anchor="end" style="font-size:7.2px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-indigo" x="778" y="216" width="124" height="26" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="840" y="233" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">shared</text>

            <!-- Scalar gate path -->
            <text class="svg-sub" x="840" y="268" text-anchor="middle" style="font-size:7.8px;font-family:var(--mono);">x × W_sg [2048×1]</text>
            <rect class="n-slate" x="794" y="274" width="92" height="24" rx="5" stroke-width="1.3" />
            <text class="svg-sub" x="840" y="290" text-anchor="middle" style="font-family:var(--mono);font-size:8.8px;font-weight:700;fill:var(--ink);">s [1×1]</text>

            <path class="svg-edge" d="M 840 298 L 840 322" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="848" y="314" text-anchor="start" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">σ(·)</text>

            <rect class="n-violet" x="794" y="324" width="92" height="24" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="840" y="340" text-anchor="middle" style="font-family:var(--mono);font-size:8.8px;font-weight:700;fill:var(--ink);">sg [1×1]</text>

            <path class="svg-edge" d="M 840 348 L 840 374" marker-end="url(#moeGeoArr)" />
            <text class="svg-sub" x="848" y="365" text-anchor="start" style="font-size:7.8px;fill:var(--indigo);font-weight:700;">sg × shared</text>

            <text class="svg-sub" x="772" y="390" text-anchor="end" style="font-size:7.2px;font-family:var(--mono);">[1×2048]</text>
            <rect class="n-indigo" x="778" y="376" width="124" height="28" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="840" y="394" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">shared'</text>

            <!-- shared' drops straight down to output + -->
            <path class="svg-edge" d="M 840 404 L 840 586 L 610 586" marker-end="url(#moeGeoArr)" />

            <!-- ============ 输出层 (1 个) ============ -->
            <rect x="16" y="556" width="928" height="90" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="573" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输出（1 个）</text>

            <circle cx="595" cy="586" r="11" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="595" y="591" text-anchor="middle" style="font-size:14px;fill:var(--teal);">+</text>

            <path class="svg-edge" d="M 595 597 L 595 608" marker-end="url(#moeGeoArr)" />
            <rect class="n-teal" x="495" y="610" width="200" height="28" rx="6" stroke-width="1.8" />
            <text class="svg-sub" x="595" y="628" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">mlp_out</text>
            <text class="svg-sub" x="706" y="628" text-anchor="start" style="font-size:8.5px;fill:var(--teal);font-weight:700;">[1×2048] → 延迟写回下一层 attn_hc</text>
          </svg>`,
    hc_inj_scale: `<svg viewBox="0 0 580 226" role="img" aria-label="y = 2·sigmoid(x/4) 函数曲线">
            <!-- plot area: x in [-12, 12] -> [64, 520] (step 19px/unit); y in [0, 2] -> [174, 34] (70px/unit) -->
            <!-- asymptotes y=2, y=1, y=0 -->
            <line x1="64" y1="34" x2="520" y2="34" stroke="var(--bdr-strong)" stroke-width="1" stroke-dasharray="4 4" />
            <line x1="64" y1="104" x2="520" y2="104" stroke="var(--bdr)" stroke-width="1" stroke-dasharray="3 3" />
            <line x1="64" y1="174" x2="520" y2="174" stroke="var(--bdr-strong)" stroke-width="1.2" />
            <!-- x=0 axis -->
            <line x1="292" y1="26" x2="292" y2="180" stroke="var(--bdr-strong)" stroke-width="1.2" />

            <!-- y labels -->
            <text class="svg-sub" x="56" y="38" text-anchor="end" style="font-family:var(--mono);font-size:10px;">2.0</text>
            <text class="svg-sub" x="56" y="108" text-anchor="end" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--violet);">1.0</text>
            <text class="svg-sub" x="56" y="178" text-anchor="end" style="font-family:var(--mono);font-size:10px;">0.0</text>

            <!-- x labels -->
            <text class="svg-sub" x="140" y="191" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">-8</text>
            <text class="svg-sub" x="216" y="191" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">-4</text>
            <text class="svg-sub" x="292" y="191" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">0</text>
            <text class="svg-sub" x="368" y="191" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">+4</text>
            <text class="svg-sub" x="444" y="191" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">+8</text>

            <!-- Curve: y = 2 / (1 + exp(-x/4)) -->
            <path d="M 64 167.4 L 102 163.4 L 140 157.3 L 178 148.0 L 216 135.0 L 254 120.2 L 292 104.0 L 330 87.8 L 368 73.0 L 406 60.0 L 444 50.7 L 482 44.6 L 520 40.6"
              fill="none" stroke="var(--violet)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />

            <!-- Key points -->
            <circle cx="140" cy="157.3" r="4" fill="var(--violet)" />
            <text class="svg-sub" x="140" y="146" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--violet);">0.24</text>

            <circle cx="292" cy="104.0" r="4.5" fill="var(--teal)" />
            <text class="svg-sub" x="304" y="119" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--teal);">(0, 1.00) 标准残差</text>

            <circle cx="444" cy="50.7" r="4" fill="var(--violet)" />
            <text class="svg-sub" x="444" y="42" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--violet);">1.76</text>

            <text class="svg-label" x="290" y="213" text-anchor="middle" style="font-size:10.5px;">x = injᵢ 越小 → 越接近 0（减弱写入）；x = 0 → 刚好 1.0；x 越大 → 越接近 2（加强写入）</text>
          </svg>`,
    hc_rmsnorm: `<svg viewBox="0 0 880 138" role="img" aria-label="RMSNorm 单向量计算流程图">
            <defs>
              <marker id="hcRnArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="hcRnViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" style="fill:var(--violet)" />
              </marker>
              <marker id="hcRnTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" style="fill:var(--teal)" />
              </marker>
            </defs>

            <text class="svg-sub" x="14" y="20" style="font-size:9.5px;">单向量示意：4 维（实为 2048 或 head_dim 维）· 每个 token / 每头独立</text>

            <!-- hᵢ → x² → hᵢ² → mean+ε → √ → rmsᵢ -->
            <rect class="n-slate" x="14" y="48" width="112" height="34" rx="5" stroke-width="1.4" />
            <line class="svg-rowline" x1="42" y1="48" x2="42" y2="82" />
            <line class="svg-rowline" x1="70" y1="48" x2="70" y2="82" />
            <line class="svg-rowline" x1="98" y1="48" x2="98" y2="82" />
            <text class="svg-sub" x="28" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">3</text>
            <text class="svg-sub" x="56" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">-4</text>
            <text class="svg-sub" x="84" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">0</text>
            <text class="svg-sub" x="112" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">5</text>
            <text class="svg-sub" x="70" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">hᵢ [1×4]</text>

            <path class="svg-edge" d="M 126 65 L 150 65" marker-end="url(#hcRnArr)" />
            <text class="svg-sub" x="138" y="57" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;">x²</text>

            <rect class="n-slate" x="152" y="48" width="112" height="34" rx="5" stroke-width="1.4" />
            <line class="svg-rowline" x1="180" y1="48" x2="180" y2="82" />
            <line class="svg-rowline" x1="208" y1="48" x2="208" y2="82" />
            <line class="svg-rowline" x1="236" y1="48" x2="236" y2="82" />
            <text class="svg-sub" x="166" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">9</text>
            <text class="svg-sub" x="194" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">16</text>
            <text class="svg-sub" x="222" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">0</text>
            <text class="svg-sub" x="250" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">25</text>
            <text class="svg-sub" x="208" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">hᵢ² [1×4]</text>

            <path class="svg-edge" d="M 264 65 L 302 65" marker-end="url(#hcRnArr)" />
            <text class="svg-sub" x="283" y="57" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;">mean+ε</text>

            <rect class="n-slate" x="304" y="48" width="56" height="34" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="332" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">12.5</text>
            <text class="svg-sub" x="332" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">[1×1]</text>

            <path class="svg-edge" d="M 360 65 L 384 65" marker-end="url(#hcRnArr)" />
            <text class="svg-sub" x="372" y="57" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;">√</text>

            <rect class="n-slate" x="386" y="48" width="64" height="34" rx="5" stroke-width="1.4" />
            <text class="svg-sub" x="418" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">3.54</text>
            <text class="svg-sub" x="418" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">rmsᵢ [1×1]</text>

            <!-- hᵢ 走下路回到 ÷，与 rmsᵢ 汇合 -->
            <path class="svg-edge" d="M 28 82 V 122 H 494 V 83" marker-end="url(#hcRnArr)" />
            <text class="svg-sub" x="250" y="116" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">hᵢ [1×4]</text>

            <!-- ÷ rmsᵢ → ĥᵢ -->
            <path class="svg-edge" d="M 450 65 L 476 65" marker-end="url(#hcRnArr)" />
            <circle class="n-slate" cx="494" cy="65" r="16" stroke-width="1.6" />
            <text class="svg-title" x="494" y="70" text-anchor="middle" style="font-size:15px;">÷</text>

            <path class="svg-edge" d="M 510 65 L 534 65" marker-end="url(#hcRnArr)" />
            <rect class="n-teal" x="536" y="48" width="132" height="34" rx="5" stroke-width="1.5" />
            <line class="svg-rowline" x1="569" y1="48" x2="569" y2="82" />
            <line class="svg-rowline" x1="602" y1="48" x2="602" y2="82" />
            <line class="svg-rowline" x1="635" y1="48" x2="635" y2="82" />
            <text class="svg-sub" x="552.5" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">0.85</text>
            <text class="svg-sub" x="585.5" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">-1.13</text>
            <text class="svg-sub" x="618.5" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">0</text>
            <text class="svg-sub" x="651.5" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--ink);">1.41</text>
            <text class="svg-sub" x="602" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">ĥᵢ [1×4]</text>

            <!-- (1+wᵢ) 注入 → yᵢ -->
            <rect x="622" y="6" width="176" height="24" rx="5" fill="var(--violet-soft)" stroke="var(--violet)" stroke-width="1.2" stroke-dasharray="4 3" />
            <text class="svg-sub" x="710" y="22" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--violet);">权重 wᵢ [1×4]（各路、各处独立）</text>
            <path d="M 710 30 L 710 46" fill="none" stroke="var(--violet)" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#hcRnViolet)" />
            <text class="svg-sub" x="718" y="41" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--violet);">× (1 + wᵢ)</text>

            <path class="svg-edge" d="M 668 65 L 692 65" marker-end="url(#hcRnArr)" />
            <circle class="n-violet" cx="710" cy="65" r="16" stroke-width="1.6" />
            <text class="svg-title" x="710" y="70" text-anchor="middle" style="font-size:14px;">⊙</text>

            <path d="M 726 65 L 750 65" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#hcRnTeal)" />
            <rect class="n-teal" x="752" y="48" width="112" height="34" rx="5" stroke-width="1.6" />
            <line class="svg-rowline" x1="780" y1="48" x2="780" y2="82" />
            <line class="svg-rowline" x1="808" y1="48" x2="808" y2="82" />
            <line class="svg-rowline" x1="836" y1="48" x2="836" y2="82" />
            <text class="svg-sub" x="766" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">y₀</text>
            <text class="svg-sub" x="794" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">y₁</text>
            <text class="svg-sub" x="822" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">y₂</text>
            <text class="svg-sub" x="850" y="69" text-anchor="middle" style="font-family:var(--mono);font-size:10px;font-weight:700;fill:var(--ink);">y₃</text>
            <text class="svg-sub" x="808" y="98" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--teal);">yᵢ [1×4]</text>
          </svg>`,
    hc_mix: `<svg viewBox="0 0 580 128" role="img" aria-label="GatedResidual mix 低秩门控">
            <defs>
              <marker id="hmArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
            </defs>
            <rect class="n-slate" x="14" y="38" width="110" height="52" rx="7" stroke-width="1.4" />
            <text class="svg-title" x="69" y="61" text-anchor="middle">xn [T, 8192]</text>
            <text class="svg-sub" x="69" y="77" text-anchor="middle">4 路归一化后</text>
            <path class="svg-edge" d="M 124 64 L 154 64" marker-end="url(#hmArr)" />
            <rect class="n-indigo" x="156" y="28" width="144" height="72" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="228" y="52" text-anchor="middle">合并 skinny-GEMM</text>
            <text class="svg-sub" x="228" y="70" text-anchor="middle">256 (lowrank)</text>
            <text class="svg-sub" x="228" y="86" text-anchor="middle">+ 4 (injection)</text>
            <path class="svg-edge" d="M 300 48 L 336 48" marker-end="url(#hmArr)" />
            <path class="svg-edge-dash" d="M 300 84 L 444 84" marker-end="url(#hmArr)" />
            <rect class="n-teal" x="338" y="22" width="106" height="50" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="391" y="44" text-anchor="middle">silu → up</text>
            <text class="svg-sub" x="391" y="60" text-anchor="middle">sigmoid 门控</text>
            <path class="svg-edge" d="M 444 47 L 468 47" marker-end="url(#hmArr)" />
            <rect class="n-teal" x="470" y="22" width="96" height="50" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="518" y="44" text-anchor="middle">block_input</text>
            <text class="svg-sub" x="518" y="60" text-anchor="middle">[T, 2048]</text>
            <text class="svg-label" x="518" y="89" text-anchor="middle">暂存 injection [T,4]</text>
          </svg>`,
    delayed_combine_tuple: `<svg viewBox="0 0 580 120" role="img" aria-label="延迟写回三元组组成">
            <rect class="n-slate" x="20" y="24" width="174" height="72" rx="8" stroke-width="1.5" />
            <text class="svg-title" x="107" y="51" text-anchor="middle">hidden_states</text>
            <text class="svg-sub" x="107" y="69" text-anchor="middle">[T, 4, 2048]</text>
            <text class="svg-sub" x="107" y="84" text-anchor="middle">MoE 前的 4 路状态</text>

            <rect class="n-teal" x="206" y="24" width="168" height="72" rx="8" stroke-width="1.5" />
            <text class="svg-title" x="290" y="51" text-anchor="middle">mlp_out</text>
            <text class="svg-sub" x="290" y="69" text-anchor="middle">[T, 2048]</text>
            <text class="svg-sub" x="290" y="84" text-anchor="middle">待加回的 MoE 输出</text>

            <rect class="n-violet" x="386" y="24" width="174" height="72" rx="8" stroke-width="1.5" />
            <text class="svg-title" x="473" y="51" text-anchor="middle">injection</text>
            <text class="svg-sub" x="473" y="69" text-anchor="middle">[T, 4]</text>
            <text class="svg-sub" x="473" y="84" text-anchor="middle">4 路各自写回权重</text>
          </svg>`,
  });
})(window.Qwen4Flow);
