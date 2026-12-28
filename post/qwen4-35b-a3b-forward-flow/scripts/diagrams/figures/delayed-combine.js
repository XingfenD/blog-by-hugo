(function (Q) {
  'use strict';
  Q.diagrams.figures['delayed-combine'] = `<svg viewBox="0 0 1240 1044" role="img" aria-label="普通残差立即写回与 Qwen4 跨层延迟写回左右对比示意图（拆分 H_combine 与 H_mix）">
            <defs>
              <marker id="dcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
              <marker id="dcTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
              <marker id="dcViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
              <marker id="dcS0" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#2563eb" />
              </marker>
              <marker id="dcS1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#ea580c" />
              </marker>
              <marker id="dcS2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#16a34a" />
              </marker>
              <marker id="dcS3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#e11d48" />
              </marker>
            </defs>

            <!-- Column headers -->
            <text class="svg-title" x="240" y="22" text-anchor="middle" style="font-size:13px;fill:var(--ink);">普通残差（层内立即写回）</text>
            <text class="svg-sub" x="240" y="40" text-anchor="middle" style="font-size:9.5px;fill:var(--muted);">+ 与 RMSNorm 分两步，每子层多一次显存读写</text>

            <line x1="486" y1="12" x2="486" y2="1026" stroke="var(--bdr)" stroke-width="1.2" stroke-dasharray="5 4" />

            <text class="svg-title" x="866" y="22" text-anchor="middle" style="font-size:13px;fill:var(--teal);">Qwen4（跨层延迟写回）</text>
            <!-- Compact legend on right header (aligned with 3 lanes) -->
            <line x1="538" y1="38" x2="564" y2="38" stroke="#0d9488" stroke-width="2" />
            <text class="svg-sub" x="570" y="42" style="font-size:9px;fill:var(--teal);font-weight:700;">attn_out / mlp_out [T, 2048]</text>
            <line x1="746" y1="38" x2="772" y2="38" stroke="#7c3aed" stroke-width="1.8" stroke-dasharray="4 3" />
            <text class="svg-sub" x="778" y="42" style="font-size:9px;fill:var(--violet);">inj_attn / inj_mlp [T, 4]</text>
            <line x1="944" y1="33" x2="970" y2="33" stroke="#2563eb" stroke-width="1.8" />
            <line x1="944" y1="36.5" x2="970" y2="36.5" stroke="#ea580c" stroke-width="1.8" />
            <line x1="944" y1="40" x2="970" y2="40" stroke="#16a34a" stroke-width="1.8" />
            <line x1="944" y1="43.5" x2="970" y2="43.5" stroke="#e11d48" stroke-width="1.8" />
            <text class="svg-sub" x="976" y="42" style="font-size:9px;">hidden_states / h' (4 路残差) [T, 4, 2048]</text>

            <!-- Incoming arrows -->
            <path class="svg-edge" d="M 240 50 L 240 110" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="248" y="64" style="font-size:9px;">hidden_states</text>

            <path d="M 666 50 L 666 91" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#dcTeal)" />
            <path d="M 866 50 L 866 91" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <path d="M 1051 50 L 1051 91" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 50 L 1061 91" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 50 L 1071 91" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 50 L 1081 91" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="674" y="64" style="fill:var(--teal);font-weight:700;font-size:9px;">mlp_out [T, 2048]</text>
            <text class="svg-label" x="874" y="64" style="fill:var(--violet);font-size:9px;">inj_mlp [T, 4]</text>
            <text class="svg-label" x="1090" y="64" style="font-size:9px;">hidden_states [T, 4, 2048]</text>

            <!-- ==================== LEFT COLUMN: Layer ℓ, ℓ+1, ℓ+2 (NO Delayed Combine) ==================== -->
            <!-- Left Layer ℓ (y: 72..354) -->
            <rect x="24" y="72" width="432" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="38" y="90" style="font-weight:700;">Layer ℓ</text>
            <rect class="n-slate" x="148" y="112" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="130" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 140 L 240 160" marker-end="url(#dcArrow)" />
            <path d="M 148 126 L 102 126 L 102 216 L 226 216" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="162" width="184" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="180" text-anchor="middle" style="font-weight:700;fill:var(--ink);">GDN / QSA</text>
            <path d="M 240 190 L 240 204" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#dcTeal)" />
            <circle cx="240" cy="216" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="221" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="220" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 attn_out</text>
            <path class="svg-edge" d="M 240 227 L 240 246" marker-end="url(#dcArrow)" />
            <rect class="n-slate" x="148" y="248" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="266" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 276 L 240 292" marker-end="url(#dcArrow)" />
            <path d="M 148 262 L 102 262 L 102 338 L 226 338" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="294" width="184" height="26" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="311" text-anchor="middle" style="font-weight:700;fill:var(--ink);">MoE</text>
            <circle cx="240" cy="338" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="343" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="342" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 mlp_out</text>

            <!-- Single wire across boundary (Layer ℓ -> ℓ+1) -->
            <path class="svg-edge" d="M 240 349 L 240 428" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="248" y="375" style="font-size:9px;">仅 hidden_states</text>

            <!-- Left Layer ℓ+1 (y: 390..672) -->
            <rect x="24" y="390" width="432" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="38" y="408" style="font-weight:700;">Layer ℓ+1</text>
            <rect class="n-slate" x="148" y="430" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="448" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 458 L 240 478" marker-end="url(#dcArrow)" />
            <path d="M 148 444 L 102 444 L 102 534 L 226 534" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="480" width="184" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="498" text-anchor="middle" style="font-weight:700;fill:var(--ink);">GDN / QSA</text>
            <path d="M 240 508 L 240 522" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#dcTeal)" />
            <circle cx="240" cy="534" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="539" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="538" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 attn_out</text>
            <path class="svg-edge" d="M 240 545 L 240 564" marker-end="url(#dcArrow)" />
            <rect class="n-slate" x="148" y="566" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="584" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 594 L 240 610" marker-end="url(#dcArrow)" />
            <path d="M 148 580 L 102 580 L 102 656 L 226 656" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="612" width="184" height="26" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="629" text-anchor="middle" style="font-weight:700;fill:var(--ink);">MoE</text>
            <circle cx="240" cy="656" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="661" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="660" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 mlp_out</text>

            <!-- Single wire across boundary (Layer ℓ+1 -> ℓ+2) -->
            <path class="svg-edge" d="M 240 667 L 240 746" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="248" y="693" style="font-size:9px;">仅 hidden_states</text>

            <!-- Left Layer ℓ+2 (y: 708..990) -->
            <rect x="24" y="708" width="432" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="38" y="726" style="font-weight:700;">Layer ℓ+2</text>
            <rect class="n-slate" x="148" y="748" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="766" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 776 L 240 796" marker-end="url(#dcArrow)" />
            <path d="M 148 762 L 102 762 L 102 852 L 226 852" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="798" width="184" height="28" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="816" text-anchor="middle" style="font-weight:700;fill:var(--ink);">GDN / QSA</text>
            <path d="M 240 826 L 240 840" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#dcTeal)" />
            <circle cx="240" cy="852" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="857" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="856" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 attn_out</text>
            <path class="svg-edge" d="M 240 863 L 240 882" marker-end="url(#dcArrow)" />
            <rect class="n-slate" x="148" y="884" width="184" height="28" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="240" y="902" text-anchor="middle" style="font-weight:700;fill:var(--ink);">RMSNorm</text>
            <path class="svg-edge" d="M 240 912 L 240 928" marker-end="url(#dcArrow)" />
            <path d="M 148 898 L 102 898 L 102 974 L 226 974" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#dcArrow)" />
            <rect class="n-teal" x="148" y="930" width="184" height="26" rx="6" stroke-width="1.5" />
            <text class="svg-sub" x="240" y="947" text-anchor="middle" style="font-weight:700;fill:var(--ink);">MoE</text>
            <circle cx="240" cy="974" r="10.5" fill="#ecfeff" stroke="#0d9488" stroke-width="1.6" />
            <text class="svg-title" x="240" y="979" text-anchor="middle" style="font-size:13px;fill:var(--teal);">+</text>
            <text class="svg-label" x="256" y="978" style="font-size:8.8px;fill:var(--teal);font-weight:700;">立即加回 mlp_out</text>

            <path class="svg-edge" d="M 240 985 L 240 1018" marker-end="url(#dcArrow)" />
            <text class="svg-sub" x="240" y="1034" text-anchor="middle" style="font-size:14px;fill:var(--muted);">…</text>

            <!-- ==================== RIGHT COLUMN: Layer ℓ, ℓ+1, ℓ+2 (Qwen4 Delayed Combine · H_combine + H_mix, h' bypasses H_mix) ==================== -->
            <!-- Right Layer ℓ (y: 72..354) -->
            <rect x="520" y="72" width="692" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="532" y="90" style="font-weight:700;">Layer ℓ</text>

            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect x="582" y="88" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="127" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">attn_hc</text>
              <rect x="590" y="93" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="109" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="129" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="145" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 141 L 962 141" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="141" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="141" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="141" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="141" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="135" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 153 L 666 176" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="169" style="font-size:9px;">block_input [T, 2048]</text>
            <path d="M 866 153 L 866 229" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <text class="svg-label" x="874" y="196" style="font-size:9px;fill:var(--violet);">inj_attn [T, 4]</text>
            <path d="M 1051 117 L 1051 229" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 117 L 1061 229" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 117 L 1071 229" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 117 L 1081 229" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="1090" y="196" style="font-size:8.8px;">h' [T, 4, 2048]</text>
            <g>
              <rect class="n-teal" x="590" y="178" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="197" text-anchor="middle" style="font-size:11.5px;">GDN / QSA</text>
            </g>
            <path d="M 666 208 L 666 229" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#dcTeal)" />
            <text class="svg-label" x="674" y="222" style="font-size:9px;fill:var(--teal);font-weight:700;">attn_out [T, 2048]</text>
            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect x="582" y="226" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="265" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">mlp_hc</text>
              <rect x="590" y="231" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="247" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="267" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="283" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 279 L 962 279" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="279" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="279" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="279" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="279" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="273" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 291 L 666 312" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="306" style="font-size:9px;">block_input [T, 2048]</text>
            <g data-concept="moe_block" style="cursor:pointer;">
              <rect class="n-teal" x="590" y="314" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="333" text-anchor="middle" style="font-size:11.5px;">MoE</text>
            </g>

            <!-- Cross-layer wires: Layer ℓ -> ℓ+1 -->
            <path d="M 666 344 L 666 409" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#dcTeal)" />
            <path d="M 866 291 L 866 409" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <path d="M 1051 255 L 1051 409" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 255 L 1061 409" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 255 L 1071 409" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 255 L 1081 409" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="674" y="375" style="fill:var(--teal);font-weight:700;font-size:9.2px;">mlp_out [T, 2048]</text>
            <text class="svg-label" x="874" y="375" style="fill:var(--violet);font-size:9.2px;">inj_mlp [T, 4]</text>
            <text class="svg-label" x="1090" y="375" style="font-size:9px;">h' [T, 4, 2048]</text>

            <!-- Right Layer ℓ+1 (y: 390..672) -->
            <rect x="520" y="390" width="692" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="532" y="408" style="font-weight:700;">Layer ℓ+1</text>

            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect x="582" y="406" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="445" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">attn_hc</text>
              <rect x="590" y="411" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="427" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="447" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="463" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 459 L 962 459" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="459" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="459" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="459" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="459" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="453" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 471 L 666 494" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="487" style="font-size:9px;">block_input [T, 2048]</text>
            <path d="M 866 471 L 866 547" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <text class="svg-label" x="874" y="514" style="font-size:9px;fill:var(--violet);">inj_attn [T, 4]</text>
            <path d="M 1051 435 L 1051 547" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 435 L 1061 547" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 435 L 1071 547" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 435 L 1081 547" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="1090" y="514" style="font-size:8.8px;">h' [T, 4, 2048]</text>
            <g>
              <rect class="n-teal" x="590" y="496" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="515" text-anchor="middle" style="font-size:11.5px;">GDN / QSA</text>
            </g>
            <path d="M 666 526 L 666 547" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#dcTeal)" />
            <text class="svg-label" x="674" y="540" style="font-size:9px;fill:var(--teal);font-weight:700;">attn_out [T, 2048]</text>
            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect x="582" y="544" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="583" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">mlp_hc</text>
              <rect x="590" y="549" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="565" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="585" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="601" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 597 L 962 597" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="597" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="597" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="597" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="597" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="591" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 609 L 666 630" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="624" style="font-size:9px;">block_input [T, 2048]</text>
            <g data-concept="moe_block" style="cursor:pointer;">
              <rect class="n-teal" x="590" y="632" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="651" text-anchor="middle" style="font-size:11.5px;">MoE</text>
            </g>

            <!-- Cross-layer wires: Layer ℓ+1 -> ℓ+2 -->
            <path d="M 666 662 L 666 727" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#dcTeal)" />
            <path d="M 866 609 L 866 727" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <path d="M 1051 573 L 1051 727" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 573 L 1061 727" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 573 L 1071 727" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 573 L 1081 727" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="674" y="693" style="fill:var(--teal);font-weight:700;font-size:9.2px;">mlp_out [T, 2048]</text>
            <text class="svg-label" x="874" y="693" style="fill:var(--violet);font-size:9.2px;">inj_mlp [T, 4]</text>
            <text class="svg-label" x="1090" y="693" style="font-size:9px;">h' [T, 4, 2048]</text>

            <!-- Right Layer ℓ+2 (y: 708..990) -->
            <rect x="520" y="708" width="692" height="282" rx="10" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4" stroke-dasharray="5 4" />
            <text class="svg-label" x="532" y="726" style="font-weight:700;">Layer ℓ+2</text>

            <g data-concept="attn_hc" style="cursor:pointer;">
              <rect x="582" y="724" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="763" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">attn_hc</text>
              <rect x="590" y="729" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="745" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="765" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="781" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 777 L 962 777" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="777" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="777" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="777" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="777" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="771" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 789 L 666 812" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="805" style="font-size:9px;">block_input [T, 2048]</text>
            <path d="M 866 789 L 866 865" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <text class="svg-label" x="874" y="832" style="font-size:9px;fill:var(--violet);">inj_attn [T, 4]</text>
            <path d="M 1051 753 L 1051 865" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 753 L 1061 865" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 753 L 1071 865" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 753 L 1081 865" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-label" x="1090" y="832" style="font-size:8.8px;">h' [T, 4, 2048]</text>
            <g>
              <rect class="n-teal" x="590" y="814" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="833" text-anchor="middle" style="font-size:11.5px;">GDN / QSA</text>
            </g>
            <path d="M 666 844 L 666 865" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#dcTeal)" />
            <text class="svg-label" x="674" y="858" style="font-size:9px;fill:var(--teal);font-weight:700;">attn_out [T, 2048]</text>
            <g data-concept="mlp_hc" style="cursor:pointer;">
              <rect x="582" y="862" width="568" height="70" rx="9" fill="rgba(99,102,241,0.03)" stroke="var(--indigo)" stroke-width="1.3" stroke-dasharray="5 4" />
              <text class="svg-label" x="576" y="901" text-anchor="end" style="font-size:9.5px;font-weight:700;fill:var(--indigo);">mlp_hc</text>
              <rect x="590" y="867" width="552" height="24" rx="6" fill="rgba(124,58,237,0.08)" stroke="var(--violet)" stroke-width="1.3" />
              <text class="svg-sub" x="866" y="883" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_combine</text>
              <rect x="590" y="903" width="370" height="24" rx="6" fill="rgba(13,148,136,0.08)" stroke="var(--teal)" stroke-width="1.3" />
              <text class="svg-sub" x="775" y="919" text-anchor="middle" style="font-size:10.5px;font-weight:700;fill:var(--ink);">H_mix</text>
              <path class="svg-edge" d="M 1081 915 L 962 915" marker-end="url(#dcArrow)" />
              <circle cx="1051" cy="915" r="2.6" fill="#2563eb" />
              <circle cx="1061" cy="915" r="2.6" fill="#ea580c" />
              <circle cx="1071" cy="915" r="2.6" fill="#16a34a" />
              <circle cx="1081" cy="915" r="2.6" fill="#e11d48" />
              <text class="svg-label" x="1008" y="909" text-anchor="middle" style="font-size:8.5px;font-weight:700;fill:var(--muted);">只读 h'</text>
            </g>
            <path class="svg-edge" d="M 666 927 L 666 948" marker-end="url(#dcArrow)" />
            <text class="svg-label" x="674" y="942" style="font-size:9px;">block_input [T, 2048]</text>
            <g data-concept="moe_block" style="cursor:pointer;">
              <rect class="n-teal" x="590" y="950" width="152" height="30" rx="7" stroke-width="1.6" />
              <text class="svg-title" x="666" y="969" text-anchor="middle" style="font-size:11.5px;">MoE</text>
            </g>

            <!-- Outgoing wires -->
            <path d="M 666 980 L 666 1018" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#dcTeal)" />
            <path d="M 866 927 L 866 1018" fill="none" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#dcViolet)" />
            <path d="M 1051 891 L 1051 1018" fill="none" stroke="#2563eb" stroke-width="1.7" marker-end="url(#dcS0)" />
            <path d="M 1061 891 L 1061 1018" fill="none" stroke="#ea580c" stroke-width="1.7" marker-end="url(#dcS1)" />
            <path d="M 1071 891 L 1071 1018" fill="none" stroke="#16a34a" stroke-width="1.7" marker-end="url(#dcS2)" />
            <path d="M 1081 891 L 1081 1018" fill="none" stroke="#e11d48" stroke-width="1.7" marker-end="url(#dcS3)" />
            <text class="svg-sub" x="866" y="1034" text-anchor="middle" style="font-size:14px;fill:var(--muted);">…</text>
          </svg>`;
})(window.Qwen4Flow);
