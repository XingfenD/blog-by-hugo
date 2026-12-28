(function (Q) {
  'use strict';
  Object.assign(Q.diagrams.flows, {
    ple_kv_proj: `<svg viewBox="0 0 740 318" role="img" aria-label="kv_proj 连续矩阵切分流程图：N-gram 记忆向量 [T, 2048] 乘以 Wᵀ [2048, 10240] 得到 [T, 10240]，切出 4 路独立 key 进 norm_key 与 1 份共享 value 直通 ple_gate">
            <defs>
              <marker id="kvpSlateArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="kvpVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
              <marker id="kvpTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- Stage backdrop -->
            <rect x="128" y="14" width="388" height="270" rx="10" fill="rgba(241,245,249,0.52)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="140" y="31" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">单次融合矩阵乘（无 bias）· 沿输出维切 5 等份</text>

            <!-- Input: N-gram embedding -->
            <text class="svg-sub" x="58" y="102" text-anchor="middle" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">N-gram 记忆</text>
            <rect class="n-slate" x="20" y="110" width="76" height="96" rx="7" stroke-width="1.6" />
            <line class="svg-rowline" x1="25" y1="134" x2="91" y2="134" />
            <line class="svg-rowline" x1="25" y1="158" x2="91" y2="158" />
            <line class="svg-rowline" x1="25" y1="182" x2="91" y2="182" />
            <text class="svg-sub" x="58" y="222" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;">[T, 2048]</text>

            <!-- Input -> multiply operator -->
            <path d="M 96 158 L 141 158" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#kvpSlateArr)" />
            <circle cx="158" cy="158" r="14" fill="var(--surface)" stroke="#475569" stroke-width="1.6" />
            <text class="svg-title" x="158" y="163" text-anchor="middle" style="font-size:15px;">×</text>
            <path d="M 172 158 L 196 158" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#kvpSlateArr)" />

            <!-- W^T block: 4 distinct key blocks + 1 shared value block -->
            <text class="svg-sub" x="284" y="51" text-anchor="middle" style="font-family:var(--mono);font-size:9px;fill:var(--ink-2);">Wᵀ [2048, 10240]（每块 [2048, 2048]）</text>

            <rect x="200" y="60" width="168" height="36" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-title" x="212" y="83" style="font-size:12px;fill:#1e40af;">W_key · 路 0</text>
            <text class="svg-sub" x="358" y="82" text-anchor="end" style="font-family:var(--mono);font-size:8.5px;fill:#1e40af;">2048×2048</text>

            <rect x="200" y="102" width="168" height="36" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-title" x="212" y="125" style="font-size:12px;fill:#5b21b6;">W_key · 路 1</text>
            <text class="svg-sub" x="358" y="124" text-anchor="end" style="font-family:var(--mono);font-size:8.5px;fill:#5b21b6;">2048×2048</text>

            <rect x="200" y="144" width="168" height="36" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-title" x="212" y="167" style="font-size:12px;fill:#075985;">W_key · 路 2</text>
            <text class="svg-sub" x="358" y="166" text-anchor="end" style="font-family:var(--mono);font-size:8.5px;fill:#075985;">2048×2048</text>

            <rect x="200" y="186" width="168" height="36" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-title" x="212" y="209" style="font-size:12px;fill:#115e59;">W_key · 路 3</text>
            <text class="svg-sub" x="358" y="208" text-anchor="end" style="font-family:var(--mono);font-size:8.5px;fill:#115e59;">2048×2048</text>

            <line x1="194" y1="229" x2="508" y2="229" stroke="var(--bdr-strong)" stroke-width="1" stroke-dasharray="4 3" />

            <rect x="200" y="236" width="168" height="36" rx="6" fill="var(--teal-soft)" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="212" y="259" style="font-size:12px;fill:#0f766e;">W_value（共享）</text>
            <text class="svg-sub" x="358" y="258" text-anchor="end" style="font-family:var(--mono);font-size:8.5px;fill:#0f766e;">2048×2048</text>

            <!-- Connectors W^T -> 5 output slices -->
            <path d="M 368 78 L 414 78" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#kvpVioletArr)" />
            <path d="M 368 120 L 414 120" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#kvpVioletArr)" />
            <path d="M 368 162 L 414 162" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#kvpVioletArr)" />
            <path d="M 368 204 L 414 204" fill="none" stroke="#7c3aed" stroke-width="1.4" marker-end="url(#kvpVioletArr)" />
            <path d="M 368 254 L 414 254" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#kvpTealArr)" />

            <!-- 5 equal output slices -->
            <text class="svg-sub" x="459" y="51" text-anchor="middle" style="font-family:var(--mono);font-size:9px;fill:var(--ink-2);">切分 5×[T, 2048]</text>
            <rect x="418" y="60" width="82" height="36" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="459" y="82" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:#1e40af;">k₀ [T,2048]</text>

            <rect x="418" y="102" width="82" height="36" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="459" y="124" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:#5b21b6;">k₁ [T,2048]</text>

            <rect x="418" y="144" width="82" height="36" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="459" y="166" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:#075985;">k₂ [T,2048]</text>

            <rect x="418" y="186" width="82" height="36" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="459" y="208" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:#115e59;">k₃ [T,2048]</text>

            <rect x="418" y="236" width="82" height="36" rx="6" fill="var(--teal-soft)" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-sub" x="459" y="258" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:#0f766e;">v [T,2048]</text>

            <!-- Grouped bracket for 4 keys -> norm_key -->
            <path d="M 508 70 L 520 70 L 520 212 L 508 212" fill="none" stroke="#7c3aed" stroke-width="1.5" />
            <path d="M 520 141 L 560 141" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#kvpVioletArr)" />
            <rect class="n-violet" x="564" y="114" width="152" height="54" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="640" y="137" text-anchor="middle" style="font-size:12.5px;">→ norm_key</text>
            <text class="svg-sub" x="640" y="155" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;">4 路独立 · [T, 8192]</text>

            <!-- Direct path for shared value -> ple_gate (bypasses norm_key) -->
            <path d="M 500 254 L 560 254" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#kvpTealArr)" />
            <rect class="n-teal" x="564" y="229" width="152" height="50" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="640" y="251" text-anchor="middle" style="font-size:12.5px;">→ ple_gate</text>
            <text class="svg-sub" x="640" y="268" text-anchor="middle" style="font-size:9.2px;fill:#0f766e;">跳过 norm · 4 路共享</text>

            <!-- Bottom summary -->
            <text class="svg-label" x="370" y="304" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">[T, 2048] × Wᵀ [2048, 10240] = [T, 10240] → 4 份不同权重的 key + 1 份 4 路共享的 value</text>
          </svg>`,
    ple_gate: `<svg viewBox="0 0 760 462" role="img" aria-label="ple_gate 连续矩阵乘流程图：key 与转置残差按路点乘并过缩放开方 sigmoid 得到 g [4×1]，再直接与共享 value [1×2048] 相乘得到门控输出 [4×2048]">
            <defs>
              <marker id="pgSlateArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="pgVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
              <marker id="pgTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- ============ 输入层 (3 个) ============ -->
            <rect x="16" y="8" width="728" height="86" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="24" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输入（3 个 · 单 token）</text>

            <!-- Input 1: key [4×2048] -->
            <text class="svg-sub" x="118" y="36" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">key [4×2048]（norm_key）</text>
            <g>
              <rect x="44" y="42" width="148" height="44" rx="6" fill="#ffffff" stroke="var(--indigo-bdr, #818cf8)" stroke-width="1.5" />
              <rect x="45" y="43" width="146" height="10" rx="4" fill="#dbeafe" />
              <rect x="45" y="53.5" width="146" height="10" fill="#ede9fe" />
              <rect x="45" y="64" width="146" height="10" fill="#e0f2fe" />
              <rect x="45" y="74.5" width="146" height="10.5" rx="4" fill="#ccfbf1" />
              <line x1="44" y1="53" x2="192" y2="53" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="44" y1="64" x2="192" y2="64" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="44" y1="75" x2="192" y2="75" stroke="var(--bdr)" stroke-width="0.6" />
              <text class="svg-sub" x="118" y="50.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#1e40af;">k₀ [1×2048]</text>
              <text class="svg-sub" x="118" y="61" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#5b21b6;">k₁ [1×2048]</text>
              <text class="svg-sub" x="118" y="72" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#075985;">k₂ [1×2048]</text>
              <text class="svg-sub" x="118" y="82.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#115e59;">k₃ [1×2048]</text>
            </g>

            <!-- Input 2: residual h [4×2048] -->
            <text class="svg-sub" x="318" y="36" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">残差 h [4×2048]（norm_query）</text>
            <g>
              <rect x="244" y="42" width="148" height="44" rx="6" fill="#ffffff" stroke="var(--bdr-strong)" stroke-width="1.5" />
              <rect x="245" y="43" width="146" height="10" rx="4" fill="#dbeafe" />
              <rect x="245" y="53.5" width="146" height="10" fill="#ede9fe" />
              <rect x="245" y="64" width="146" height="10" fill="#e0f2fe" />
              <rect x="245" y="74.5" width="146" height="10.5" rx="4" fill="#ccfbf1" />
              <line x1="244" y1="53" x2="392" y2="53" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="244" y1="64" x2="392" y2="64" stroke="var(--bdr)" stroke-width="0.6" />
              <line x1="244" y1="75" x2="392" y2="75" stroke="var(--bdr)" stroke-width="0.6" />
              <text class="svg-sub" x="318" y="50.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#1e40af;">h₀ [1×2048]</text>
              <text class="svg-sub" x="318" y="61" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#5b21b6;">h₁ [1×2048]</text>
              <text class="svg-sub" x="318" y="72" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#075985;">h₂ [1×2048]</text>
              <text class="svg-sub" x="318" y="82.5" text-anchor="middle" style="font-family:var(--mono);font-size:7.2px;font-weight:700;fill:#115e59;">h₃ [1×2048]</text>
            </g>

            <!-- Input 3: shared value [1×2048] -->
            <text class="svg-sub" x="638" y="42" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">value [1×2048]（来自 kv_proj）</text>
            <rect class="n-teal" x="558" y="48" width="160" height="30" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="638" y="67" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--ink);">value（4 路共享）</text>

            <!-- ============ 连续变换区：同路点乘 → g [4×1] → g × value ============ -->
            <rect x="28" y="108" width="522" height="140" rx="10" fill="rgba(124,58,237,0.035)" stroke="var(--violet)" stroke-width="1.2" stroke-dasharray="6 4" />
            <text class="svg-label" x="40" y="124" style="font-weight:700;fill:var(--violet);font-size:9px;">同路点乘（4 路各自独立算一次）</text>

            <!-- key straight down then right into × -->
            <path d="M 118 86 L 118 188 L 301 188" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#pgSlateArr)" />
            <text class="svg-sub" x="208" y="181" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;fill:var(--ink-2);">kᵢ [1×2048]（i=0..3）</text>

            <!-- residual h straight down -> transpose -> hᵢᵀ -> × -->
            <path d="M 318 86 L 318 120" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#pgSlateArr)" />
            <text class="svg-sub" x="326" y="104" text-anchor="start" style="font-size:8px;fill:var(--ink-2);">按路转置</text>
            <rect class="n-slate" x="268" y="122" width="100" height="30" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="318" y="141" text-anchor="middle" style="font-family:var(--mono);font-size:8.8px;font-weight:700;fill:var(--ink);">hᵢᵀ [2048×1]</text>
            <path d="M 318 152 L 318 171" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#pgSlateArr)" />

            <!-- dot product operator × -->
            <circle cx="318" cy="188" r="15" fill="var(--surface)" stroke="#7c3aed" stroke-width="1.7" />
            <text class="svg-title" x="318" y="193" text-anchor="middle" style="font-size:15px;fill:var(--violet);">×</text>

            <!-- ÷√2048 & sqrt-sigmoid -> g [4×1] -->
            <path d="M 333 188 L 444 188" fill="none" stroke="#7c3aed" stroke-width="1.7" marker-end="url(#pgVioletArr)" />
            <text class="svg-sub" x="388" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">÷ √2048</text>
            <text class="svg-sub" x="388" y="182" text-anchor="middle" style="font-size:8px;font-weight:700;fill:var(--violet);">开方 sigmoid</text>
            <text class="svg-sub" x="388" y="202" text-anchor="middle" style="font-family:var(--mono);font-size:7.6px;fill:var(--ink-2);">拼成 4 路</text>

            <!-- g [4×1] -->
            <text class="svg-sub" x="490" y="138" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:var(--violet);">g [4×1]</text>
            <g>
              <rect x="446" y="144" width="88" height="88" rx="6" fill="#faf5ff" stroke="#7c3aed" stroke-width="1.7" />
              <rect x="450" y="148" width="46" height="14" rx="3" fill="#bfdbfe" />
              <rect x="450" y="170" width="32" height="14" rx="3" fill="#ddd6fe" />
              <rect x="450" y="192" width="18" height="14" rx="3" fill="#bae6fd" />
              <rect x="450" y="214" width="40" height="14" rx="3" fill="#99f6e4" />
              <line x1="446" y1="166" x2="534" y2="166" stroke="#c4b5fd" stroke-width="0.7" />
              <line x1="446" y1="188" x2="534" y2="188" stroke="#c4b5fd" stroke-width="0.7" />
              <line x1="446" y1="210" x2="534" y2="210" stroke="#c4b5fd" stroke-width="0.7" />
              <text class="svg-sub" x="519" y="158" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:#1e40af;">g₀</text>
              <text class="svg-sub" x="519" y="180" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:#5b21b6;">g₁</text>
              <text class="svg-sub" x="519" y="202" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:#075985;">g₂</text>
              <text class="svg-sub" x="519" y="224" text-anchor="middle" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:#115e59;">g₃</text>
            </g>

            <!-- g [4×1] straight down into outer product × -->
            <path d="M 490 232 L 490 275" fill="none" stroke="#7c3aed" stroke-width="1.7" marker-end="url(#pgVioletArr)" />
            <text class="svg-sub" x="480" y="262" text-anchor="end" style="font-family:var(--mono);font-size:8px;fill:var(--violet);font-weight:700;">g [4×1]</text>

            <!-- shared value straight down right lane then left into outer product × -->
            <path d="M 638 78 L 638 292 L 507 292" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#pgTealArr)" />
            <text class="svg-sub" x="648" y="186" text-anchor="start" style="font-family:var(--mono);font-size:8.2px;font-weight:700;fill:#0f766e;">value</text>
            <text class="svg-sub" x="648" y="198" text-anchor="start" style="font-family:var(--mono);font-size:7.6px;fill:#0f766e;">[1×2048]</text>
            <text class="svg-sub" x="580" y="284" text-anchor="middle" style="font-family:var(--mono);font-size:7.8px;fill:#0f766e;">共享 1 行</text>

            <!-- outer product operator × -->
            <circle cx="490" cy="292" r="15" fill="var(--surface)" stroke="#0d9488" stroke-width="1.7" />
            <text class="svg-title" x="490" y="297" text-anchor="middle" style="font-size:15px;fill:#0f766e;">×</text>
            <text class="svg-sub" x="466" y="295" text-anchor="end" style="font-family:var(--mono);font-size:8px;fill:var(--ink-2);">外积：[4×1] × [1×2048]</text>

            <!-- straight down to output -->
            <path d="M 490 307 L 490 350" fill="none" stroke="#7c3aed" stroke-width="1.8" marker-end="url(#pgVioletArr)" />

            <!-- ============ 输出层 (1 个) ============ -->
            <rect x="16" y="332" width="728" height="120" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="348" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">输出（1 个 · 单 token，T 行即 [T, 8192]）</text>

            <!-- left concise formula summary -->
            <text class="svg-sub" x="32" y="384" style="font-family:var(--mono);font-size:8.2px;fill:var(--ink-2);">① kᵢ [1×2048] × hᵢᵀ [2048×1] → gᵢ [1×1]（×4）</text>
            <text class="svg-sub" x="32" y="403" style="font-family:var(--mono);font-size:8.2px;fill:var(--ink-2);">② g [4×1] × value [1×2048] = [4×2048]</text>
            <text class="svg-sub" x="32" y="422" style="font-size:8px;fill:var(--muted);">4 路共用同一份 value，仅门控标量 gᵢ 不同（条长为示意）</text>

            <!-- output matrix [4×2048] -->
            <g>
              <rect x="366" y="352" width="248" height="88" rx="6" fill="#ffffff" stroke="#7c3aed" stroke-width="1.7" />
              <rect x="367" y="353" width="246" height="21" rx="4" fill="#eff6ff" />
              <rect x="367" y="374.5" width="246" height="21" fill="#f5f3ff" />
              <rect x="367" y="396" width="246" height="21" fill="#f0f9ff" />
              <rect x="367" y="417.5" width="246" height="21.5" rx="4" fill="#f0fdfa" />
              <line x1="366" y1="374" x2="614" y2="374" stroke="#c4b5fd" stroke-width="0.7" />
              <line x1="366" y1="396" x2="614" y2="396" stroke="#c4b5fd" stroke-width="0.7" />
              <line x1="366" y1="418" x2="614" y2="418" stroke="#c4b5fd" stroke-width="0.7" />
              <text class="svg-sub" x="380" y="367" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#1e40af;">g₀ × value</text>
              <text class="svg-sub" x="602" y="367" text-anchor="end" style="font-family:var(--mono);font-size:7.6px;fill:var(--ink-2);">[1×2048]</text>
              <text class="svg-sub" x="380" y="389" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#5b21b6;">g₁ × value</text>
              <text class="svg-sub" x="602" y="389" text-anchor="end" style="font-family:var(--mono);font-size:7.6px;fill:var(--ink-2);">[1×2048]</text>
              <text class="svg-sub" x="380" y="411" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#075985;">g₂ × value</text>
              <text class="svg-sub" x="602" y="411" text-anchor="end" style="font-family:var(--mono);font-size:7.6px;fill:var(--ink-2);">[1×2048]</text>
              <text class="svg-sub" x="380" y="433" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#115e59;">g₃ × value</text>
              <text class="svg-sub" x="602" y="433" text-anchor="end" style="font-family:var(--mono);font-size:7.6px;fill:var(--ink-2);">[1×2048]</text>
            </g>

            <!-- right destination label -->
            <path d="M 614 396 L 644 396" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#pgVioletArr)" />
            <text class="svg-sub" x="650" y="392" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--ink-2);">→ norm_conv</text>
            <text class="svg-sub" x="650" y="405" style="font-size:7.8px;fill:var(--muted);">→ 膨胀 ShortConv</text>
          </svg>`,
    ple_norm_key: `<svg viewBox="0 0 680 218" role="img" aria-label="norm_key：对 key 的 4 路分别独立做 RMSNorm，不跨路混合，输出送入 ple_gate">
            <defs>
              <marker id="nkArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="nkViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>
            <rect x="190" y="10" width="188" height="184" rx="10" fill="rgba(13,148,136,0.035)" stroke="var(--teal-bdr)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="284" y="26" text-anchor="middle" style="font-weight:700;fill:var(--teal);font-size:9px;">4 路各自独立 · 不跨路混合</text>

            <text class="svg-sub" x="92" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">来自 kv_proj [T, 8192]</text>
            <text class="svg-sub" x="476" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">归一化后 [T, 8192]</text>

            <!-- Lane 0 -->
            <rect x="20" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">key 路 0 [T, 2048]</text>
            <path d="M 164 50 L 208 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="34" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₀)</text>
            </g>
            <path d="M 358 50 L 402 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <rect x="404" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">k₀ [T, 2048]</text>

            <!-- Lane 1 -->
            <rect x="20" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">key 路 1 [T, 2048]</text>
            <path d="M 164 89 L 208 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="73" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₁)</text>
            </g>
            <path d="M 358 89 L 402 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <rect x="404" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">k₁ [T, 2048]</text>

            <!-- Lane 2 -->
            <rect x="20" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">key 路 2 [T, 2048]</text>
            <path d="M 164 128 L 208 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="112" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₂)</text>
            </g>
            <path d="M 358 128 L 402 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <rect x="404" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">k₂ [T, 2048]</text>

            <!-- Lane 3 -->
            <rect x="20" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">key 路 3 [T, 2048]</text>
            <path d="M 164 167 L 208 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="151" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₃)</text>
            </g>
            <path d="M 358 167 L 402 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nkArrow)" />
            <rect x="404" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">k₃ [T, 2048]</text>

            <!-- Downstream bracket -->
            <path d="M 554 46 L 564 46 L 564 171 L 554 171" fill="none" stroke="#7c3aed" stroke-width="1.5" />
            <path d="M 564 108 L 584 108" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#nkViolet)" />
            <rect class="n-violet" x="586" y="88" width="80" height="40" rx="7" stroke-width="1.5" />
            <text class="svg-sub" x="626" y="106" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--violet);">ple_gate</text>
            <text class="svg-sub" x="626" y="120" text-anchor="middle" style="font-size:8px;fill:var(--muted);">同路点乘</text>

            <text class="svg-label" x="340" y="209" text-anchor="middle" style="font-size:9.2px;">形状不变；每路独立均方根 rmsᵢ（标量）与零中心权重 wᵢ [2048]（可点击 RMSNorm 下钻）</text>
          </svg>`,
    ple_norm_query: `<svg viewBox="0 0 680 218" role="img" aria-label="norm_query：对 4 路残差分别独立做 RMSNorm，不跨路混合，输出送入 ple_gate">
            <defs>
              <marker id="nqArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="nqViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
            </defs>
            <rect x="190" y="10" width="188" height="184" rx="10" fill="rgba(13,148,136,0.035)" stroke="var(--teal-bdr)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="284" y="26" text-anchor="middle" style="font-weight:700;fill:var(--teal);font-size:9px;">4 路各自独立 · 不跨路混合</text>

            <text class="svg-sub" x="92" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">Layer 0 残差 [T, 4, 2048]</text>
            <text class="svg-sub" x="476" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">归一化后 [T, 8192]</text>

            <!-- Lane 0 -->
            <rect x="20" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">残差 路 0 [T, 2048]</text>
            <path d="M 164 50 L 208 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="34" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₀)</text>
            </g>
            <path d="M 358 50 L 402 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <rect x="404" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">h₀ [T, 2048]</text>

            <!-- Lane 1 -->
            <rect x="20" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">残差 路 1 [T, 2048]</text>
            <path d="M 164 89 L 208 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="73" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₁)</text>
            </g>
            <path d="M 358 89 L 402 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <rect x="404" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">h₁ [T, 2048]</text>

            <!-- Lane 2 -->
            <rect x="20" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">残差 路 2 [T, 2048]</text>
            <path d="M 164 128 L 208 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="112" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₂)</text>
            </g>
            <path d="M 358 128 L 402 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <rect x="404" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">h₂ [T, 2048]</text>

            <!-- Lane 3 -->
            <rect x="20" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">残差 路 3 [T, 2048]</text>
            <path d="M 164 167 L 208 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="151" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₃)</text>
            </g>
            <path d="M 358 167 L 402 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#nqArrow)" />
            <rect x="404" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">h₃ [T, 2048]</text>

            <!-- Downstream bracket -->
            <path d="M 554 46 L 564 46 L 564 171 L 554 171" fill="none" stroke="#7c3aed" stroke-width="1.5" />
            <path d="M 564 108 L 584 108" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#nqViolet)" />
            <rect class="n-violet" x="586" y="88" width="80" height="40" rx="7" stroke-width="1.5" />
            <text class="svg-sub" x="626" y="106" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--violet);">ple_gate</text>
            <text class="svg-sub" x="626" y="120" text-anchor="middle" style="font-size:8px;fill:var(--muted);">同路点乘</text>

            <text class="svg-label" x="340" y="209" text-anchor="middle" style="font-size:9.2px;">原残差另有一路跳连直达末尾 (+)；此处仅用于计算门控分数（可点击 RMSNorm 下钻）</text>
          </svg>`,
    ple_norm_conv: `<svg viewBox="0 0 680 218" role="img" aria-label="norm_conv：对门控输出的 4 路分别独立做 RMSNorm，不跨路混合，输出送入膨胀 ShortConv">
            <defs>
              <marker id="ncArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="ncTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>
            <rect x="190" y="10" width="188" height="184" rx="10" fill="rgba(13,148,136,0.035)" stroke="var(--teal-bdr)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="284" y="26" text-anchor="middle" style="font-weight:700;fill:var(--teal);font-size:9px;">4 路各自独立 · 不跨路混合</text>

            <text class="svg-sub" x="92" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">来自 ple_gate [T, 8192]</text>
            <text class="svg-sub" x="476" y="24" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">归一化后 [T, 8192]</text>

            <!-- Lane 0 -->
            <rect x="20" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">g₀×v [T, 2048]</text>
            <path d="M 164 50 L 208 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="34" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₀)</text>
            </g>
            <path d="M 358 50 L 402 50" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <rect x="404" y="34" width="144" height="32" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#1e40af;">c₀ [T, 2048]</text>

            <!-- Lane 1 -->
            <rect x="20" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">g₁×v [T, 2048]</text>
            <path d="M 164 89 L 208 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="73" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₁)</text>
            </g>
            <path d="M 358 89 L 402 89" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <rect x="404" y="73" width="144" height="32" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="93" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#5b21b6;">c₁ [T, 2048]</text>

            <!-- Lane 2 -->
            <rect x="20" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">g₂×v [T, 2048]</text>
            <path d="M 164 128 L 208 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="112" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₂)</text>
            </g>
            <path d="M 358 128 L 402 128" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <rect x="404" y="112" width="144" height="32" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="132" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#075985;">c₂ [T, 2048]</text>

            <!-- Lane 3 -->
            <rect x="20" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="92" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">g₃×v [T, 2048]</text>
            <path d="M 164 167 L 208 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <g data-concept="hc_rmsnorm" style="cursor:pointer;">
              <rect class="n-teal" x="210" y="151" width="148" height="32" rx="6" stroke-width="1.5" />
              <text class="svg-sub" x="284" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:var(--teal);text-decoration:underline;">RMSNorm (w₃)</text>
            </g>
            <path d="M 358 167 L 402 167" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#ncArrow)" />
            <rect x="404" y="151" width="144" height="32" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.4" />
            <text class="svg-sub" x="476" y="171" text-anchor="middle" style="font-family:var(--mono);font-size:9.8px;font-weight:700;fill:#115e59;">c₃ [T, 2048]</text>

            <!-- Downstream bracket -->
            <path d="M 554 46 L 564 46 L 564 171 L 554 171" fill="none" stroke="#0d9488" stroke-width="1.5" />
            <path d="M 564 108 L 584 108" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#ncTeal)" />
            <rect class="n-teal" x="586" y="88" width="80" height="40" rx="7" stroke-width="1.5" />
            <text class="svg-sub" x="626" y="106" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--teal);">ShortConv</text>
            <text class="svg-sub" x="626" y="120" text-anchor="middle" style="font-size:8px;fill:var(--muted);">k=4, d=3</text>

            <text class="svg-label" x="340" y="209" text-anchor="middle" style="font-size:9.2px;">门控输出另有一路 bypass 直达末尾 (+)；此处稳幅后再做膨胀因果卷积（可点击 RMSNorm 下钻）</text>
          </svg>`,
    ple_grouped_norm: `<svg viewBox="0 0 620 356" role="img" aria-label="三处分组归一化均按 4 路独立切分，并放大单路 RMSNorm 的主路径、跳过分支与可学习权重注入">
            <defs>
              <marker id="gnArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="gnTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- Top: 3 call sites split into 4 independent lanes -->
            <rect x="18" y="14" width="150" height="38" rx="8" fill="var(--indigo-soft)" stroke="var(--indigo-bdr)" stroke-width="1.5" />
            <text class="svg-title" x="30" y="31" style="font-size:11.5px;">norm_key</text>
            <text class="svg-sub" x="30" y="45" style="font-family:var(--mono);font-size:8.5px;">key [T, 8192]</text>
            <path d="M 168 33 L 194 33" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#gnArrow)" />
            <rect x="196" y="14" width="70" height="38" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.2" />
            <text class="svg-sub" x="231" y="37" text-anchor="middle" style="font-weight:700;fill:#1e40af;font-size:10px;">路 0</text>
            <rect x="272" y="14" width="70" height="38" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.2" />
            <text class="svg-sub" x="307" y="37" text-anchor="middle" style="font-weight:700;fill:#5b21b6;font-size:10px;">路 1</text>
            <rect x="348" y="14" width="70" height="38" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" />
            <text class="svg-sub" x="383" y="37" text-anchor="middle" style="font-weight:700;fill:#075985;font-size:10px;">路 2</text>
            <rect x="424" y="14" width="70" height="38" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.2" />
            <text class="svg-sub" x="459" y="37" text-anchor="middle" style="font-weight:700;fill:#115e59;font-size:10px;">路 3</text>
            <text class="svg-sub" x="506" y="36" style="font-size:9px;fill:var(--muted);">4×[T, 2048] 独立</text>

            <rect x="18" y="60" width="150" height="38" rx="8" fill="var(--slate-soft)" stroke="var(--bdr-strong)" stroke-width="1.5" />
            <text class="svg-title" x="30" y="77" style="font-size:11.5px;">norm_query</text>
            <text class="svg-sub" x="30" y="91" style="font-family:var(--mono);font-size:8.5px;">残差 [T, 8192]</text>
            <path d="M 168 79 L 194 79" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#gnArrow)" />
            <rect x="196" y="60" width="70" height="38" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.2" />
            <text class="svg-sub" x="231" y="83" text-anchor="middle" style="font-weight:700;fill:#1e40af;font-size:10px;">路 0</text>
            <rect x="272" y="60" width="70" height="38" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.2" />
            <text class="svg-sub" x="307" y="83" text-anchor="middle" style="font-weight:700;fill:#5b21b6;font-size:10px;">路 1</text>
            <rect x="348" y="60" width="70" height="38" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" />
            <text class="svg-sub" x="383" y="83" text-anchor="middle" style="font-weight:700;fill:#075985;font-size:10px;">路 2</text>
            <rect x="424" y="60" width="70" height="38" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.2" />
            <text class="svg-sub" x="459" y="83" text-anchor="middle" style="font-weight:700;fill:#115e59;font-size:10px;">路 3</text>
            <text class="svg-sub" x="506" y="82" style="font-size:9px;fill:var(--muted);">4×[T, 2048] 独立</text>

            <rect x="18" y="106" width="150" height="38" rx="8" fill="var(--violet-soft)" stroke="var(--violet-bdr)" stroke-width="1.5" />
            <text class="svg-title" x="30" y="123" style="font-size:11.5px;">norm_conv</text>
            <text class="svg-sub" x="30" y="137" style="font-family:var(--mono);font-size:8.5px;">门控 [T, 8192]</text>
            <path d="M 168 125 L 194 125" fill="none" stroke="#475569" stroke-width="1.4" marker-end="url(#gnArrow)" />
            <rect x="196" y="106" width="70" height="38" rx="6" fill="#dbeafe" stroke="#60a5fa" stroke-width="1.2" />
            <text class="svg-sub" x="231" y="129" text-anchor="middle" style="font-weight:700;fill:#1e40af;font-size:10px;">路 0</text>
            <rect x="272" y="106" width="70" height="38" rx="6" fill="#ede9fe" stroke="#a78bfa" stroke-width="1.2" />
            <text class="svg-sub" x="307" y="129" text-anchor="middle" style="font-weight:700;fill:#5b21b6;font-size:10px;">路 1</text>
            <rect x="348" y="106" width="70" height="38" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.2" />
            <text class="svg-sub" x="383" y="129" text-anchor="middle" style="font-weight:700;fill:#075985;font-size:10px;">路 2</text>
            <rect x="424" y="106" width="70" height="38" rx="6" fill="#ccfbf1" stroke="#2dd4bf" stroke-width="1.2" />
            <text class="svg-sub" x="459" y="129" text-anchor="middle" style="font-weight:700;fill:#115e59;font-size:10px;">路 3</text>
            <text class="svg-sub" x="506" y="128" style="font-size:9px;fill:var(--muted);">4×[T, 2048] 独立</text>

            <!-- Zoom connector from 路 1 down to detail box -->
            <path d="M 307 144 L 307 166" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#gnArrow)" />
            <text class="svg-sub" x="315" y="160" style="font-size:8.5px;fill:var(--muted);">放大单路（任一 token）</text>

            <!-- Bottom: Continuous single-group RMSNorm flow -->
            <rect x="18" y="170" width="584" height="170" rx="10" fill="rgba(241,245,249,0.52)" stroke="var(--bdr-strong)" stroke-width="1.3" stroke-dasharray="5 4" />
            <text class="svg-label" x="32" y="189" style="font-weight:700;fill:var(--ink-2);font-size:9.5px;">单路「路 i」RMSNorm 数据流（单个 token 的 2048 维，不减均值）</text>

            <!-- Input x -->
            <rect class="n-slate" x="34" y="232" width="84" height="44" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="76" y="251" text-anchor="middle" style="font-size:12px;">x</text>
            <text class="svg-sub" x="76" y="267" text-anchor="middle" style="font-family:var(--mono);font-size:9px;">[2048]</text>

            <!-- Split dot -->
            <circle cx="136" cy="254" r="3" fill="#475569" />
            <path d="M 118 254 L 154 254" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#gnArrow)" />
            <!-- x bypass over top straight into multiply -->
            <path d="M 136 254 L 136 208 L 352 208 L 352 238" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#gnArrow)" />
            <text class="svg-sub" x="244" y="202" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;fill:var(--ink-2);">x [2048] 旁路直通</text>

            <!-- Reduction box: rsqrt(mean(x^2)+eps) -->
            <rect class="n-violet" x="156" y="232" width="154" height="44" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="233" y="251" text-anchor="middle" style="font-size:11px;">rsqrt(Σx²/2048 + ε)</text>
            <text class="svg-sub" x="233" y="267" text-anchor="middle" style="font-family:var(--mono);font-size:8.5px;">归约 → 1 个标量</text>

            <path d="M 310 254 L 336 254" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#gnArrow)" />

            <!-- Normalize multiply operator -->
            <circle cx="352" cy="254" r="14" fill="var(--surface)" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="352" y="259" text-anchor="middle" style="font-size:15px;fill:#0f766e;">×</text>

            <path d="M 366 254 L 418 254" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#gnTeal)" />
            <text class="svg-sub" x="392" y="247" text-anchor="middle" style="font-family:var(--mono);font-size:8px;fill:#0f766e;">x / rms</text>

            <!-- Learnable (1+w) side input from bottom -->
            <rect class="n-indigo" x="378" y="294" width="110" height="30" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="433" y="313" text-anchor="middle" style="font-family:var(--mono);font-size:9.2px;font-weight:700;fill:var(--indigo);">(1 + w) [2048]</text>
            <path d="M 433 294 L 433 270" fill="none" stroke="#475569" stroke-width="1.5" marker-end="url(#gnArrow)" />

            <!-- Hadamard operator ⊙ -->
            <circle cx="433" cy="254" r="14" fill="var(--surface)" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="433" y="259" text-anchor="middle" style="font-size:14px;fill:#0f766e;">⊙</text>

            <path d="M 447 254 L 494 254" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#gnTeal)" />

            <!-- Output y -->
            <rect class="n-teal" x="496" y="232" width="88" height="44" rx="7" stroke-width="1.6" />
            <text class="svg-title" x="540" y="251" text-anchor="middle" style="font-size:12px;">输出 y</text>
            <text class="svg-sub" x="540" y="267" text-anchor="middle" style="font-family:var(--mono);font-size:9px;">[2048]</text>

            <text class="svg-label" x="310" y="335" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;fill:var(--muted);">w [2048] 零初始化（zero-centered）；y = x · rsqrt(sum(x²)/2048 + ε) ⊙ (1 + w)</text>
          </svg>`,
    ple_sum: `<svg viewBox="0 0 680 248" role="img" aria-label="三路同形状 [T, 4, 2048] 向量逐元素相加，保留主卷积分支、门控旁路与残差跳连，输出进入 Layer 1 GDN">
            <defs>
              <marker id="sumPopArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="sumTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- 3 continuous input tensors -->
            <rect class="n-teal" x="20" y="20" width="234" height="48" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="137" y="40" text-anchor="middle" style="font-size:12px;">silu(ShortConv 输出)</text>
            <text class="svg-sub" x="137" y="57" text-anchor="middle" style="font-family:var(--mono);font-size:9px;">[a₀, a₁, … , a₈₁₉₁] · 主卷积分支</text>

            <rect class="n-violet" x="20" y="88" width="234" height="48" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="137" y="108" text-anchor="middle" style="font-size:12px;">门控输出（g × value）</text>
            <text class="svg-sub" x="137" y="125" text-anchor="middle" style="font-family:var(--mono);font-size:9px;">[b₀, b₁, … , b₈₁₉₁] · bypass</text>

            <rect class="n-slate" x="20" y="156" width="234" height="48" rx="8" stroke-width="1.6" />
            <text class="svg-title" x="137" y="176" text-anchor="middle" style="font-size:12px;">4 路残差（Layer 0 输出）</text>
            <text class="svg-sub" x="137" y="193" text-anchor="middle" style="font-family:var(--mono);font-size:9px;">[c₀, c₁, … , c₈₁₉₁] · skip</text>

            <!-- Unbroken edges straight into (+) -->
            <path d="M 254 44 L 352 44 L 352 92" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#sumTealArr)" />
            <text class="svg-sub" x="303" y="37" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;fill:#0f766e;">[T, 4, 2048]</text>

            <path d="M 254 112 L 332 112" fill="none" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="5 3" marker-end="url(#sumPopArrow)" />
            <text class="svg-sub" x="293" y="105" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;fill:var(--violet);">[T, 4, 2048]</text>

            <path d="M 254 180 L 352 180 L 352 132" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#sumPopArrow)" />
            <text class="svg-sub" x="303" y="173" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;fill:var(--ink-2);">[T, 4, 2048]</text>

            <!-- Elementwise (+) operator -->
            <circle cx="352" cy="112" r="18" class="n-teal" stroke-width="1.8" />
            <text class="svg-title" x="352" y="118" text-anchor="middle" style="font-size:19px;">+</text>
            <text class="svg-sub" x="352" y="144" text-anchor="middle" style="font-size:8.2px;fill:var(--muted);">逐元素对齐</text>

            <!-- Arrow to output -->
            <path d="M 370 112 L 406 112" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#sumTealArr)" />

            <!-- 4-lane color-coded output tensor -->
            <text class="svg-sub" x="514" y="60" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--teal);">注入后 4 路残差 [T, 4, 2048]</text>
            <rect x="408" y="68" width="212" height="88" rx="8" fill="#ffffff" stroke="#0d9488" stroke-width="1.8" />
            <rect x="409" y="69" width="210" height="21" rx="5" fill="#eff6ff" />
            <rect x="409" y="90.5" width="210" height="21" fill="#f5f3ff" />
            <rect x="409" y="112" width="210" height="21" fill="#f0f9ff" />
            <rect x="409" y="133.5" width="210" height="21.5" rx="5" fill="#f0fdfa" />
            <line x1="408" y1="90" x2="620" y2="90" stroke="#99f6e4" stroke-width="0.7" />
            <line x1="408" y1="112" x2="620" y2="112" stroke="#99f6e4" stroke-width="0.7" />
            <line x1="408" y1="134" x2="620" y2="134" stroke="#99f6e4" stroke-width="0.7" />
            <text class="svg-sub" x="514" y="83" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#1e40af;">路 0: a₀+b₀+c₀  [T,2048]</text>
            <text class="svg-sub" x="514" y="105" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#5b21b6;">路 1: a₁+b₁+c₁  [T,2048]</text>
            <text class="svg-sub" x="514" y="127" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#075985;">路 2: a₂+b₂+c₂  [T,2048]</text>
            <text class="svg-sub" x="514" y="149" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:#115e59;">路 3: a₃+b₃+c₃  [T,2048]</text>

            <path d="M 620 112 L 642 112" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#sumTealArr)" />
            <text class="svg-sub" x="646" y="109" style="font-family:var(--mono);font-size:8.5px;font-weight:700;fill:var(--ink-2);">L1</text>
            <text class="svg-sub" x="646" y="121" style="font-family:var(--mono);font-size:8.5px;fill:var(--muted);">GDN</text>

            <!-- bottom code line -->
            <rect class="n-slate" x="20" y="218" width="640" height="22" rx="6" stroke-width="0" opacity="0.65" />
            <text class="svg-sub" x="340" y="233" text-anchor="middle" style="font-family:var(--mono);font-size:10px;">out = silu(conv1d(conv_input)) + gated_output + hidden_states</text>
          </svg>`,
  });
})(window.Qwen4Flow);
