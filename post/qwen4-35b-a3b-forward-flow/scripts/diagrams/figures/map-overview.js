(function (Q) {
  'use strict';
  Q.diagrams.figures['map-overview'] = `<svg viewBox="0 0 1000 748">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
            </marker>
          </defs>

          <!-- loop group wrapping Layer 0, PLE, Layer 1, and Layers 2-39 -->
          <rect x="24" y="284" width="472" height="354" rx="14" fill="none" stroke="var(--bdr-strong)" stroke-width="1.6" stroke-dasharray="6 4" />
          <text class="svg-label" x="40" y="303" style="font-weight:700">10 × (3 GDN + 1 QSA)</text>

          <!-- edges -->
          <path class="svg-edge" data-qa-edge="a1" data-qa-from="n1" data-qa-to="n2" d="M 260 92 L 260 120" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a2" data-qa-from="n2" data-qa-to="n3" d="M 260 176 L 260 204" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a3" data-qa-from="n3" data-qa-to="n4" d="M 260 260 L 260 314" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a4" data-qa-from="n4" data-qa-to="n_ple" d="M 260 370 L 260 396" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a4b" data-qa-from="n_ple" data-qa-to="n5" d="M 260 452 L 260 478" marker-end="url(#arrow)" />
          <path class="svg-edge-dash" data-qa-edge="a5" data-qa-from="n5" data-qa-to="n6" d="M 260 534 L 260 560" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a8" data-qa-from="n6" data-qa-to="n7" d="M 260 616 L 260 666" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a7" data-qa-from="n4" data-qa-to="p1" d="M 472 342 L 610 342" marker-end="url(#arrow)" />
          <path class="svg-edge" data-qa-edge="a6" data-qa-from="p1" data-qa-to="n_ple" d="M 788 370 L 788 424 L 472 424" marker-end="url(#arrow)" />

          <!-- edge labels -->
          <text class="svg-label" x="541" y="332" text-anchor="middle">异步预取</text>
          <text class="svg-label" x="630" y="416" text-anchor="middle">16 × 128</text>

          <!-- nodes -->
          <g data-qa-node="n1">
            <rect class="n-slate" x="48" y="36" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="60">token_ids</text>
            <text class="svg-sub" x="64" y="80">[T]</text>
          </g>

          <g data-qa-node="n2">
            <rect class="n-teal" x="48" y="120" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="144">Token Embedding</text>
            <text class="svg-sub" x="64" y="164">[T, 2048]</text>
          </g>

          <g data-qa-node="n3">
            <rect class="n-teal" x="48" y="204" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="228">复制 ×4</text>
            <text class="svg-sub" x="64" y="248">[T, 4, 2048]</text>
          </g>

          <g data-qa-node="n4">
            <rect class="n-indigo" x="48" y="314" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="338">Layer 0</text>
            <text class="svg-sub" x="64" y="358">GDN + MoE</text>
          </g>

          <g data-qa-node="n_ple" data-node="ple_lookup">
            <rect class="n-violet" x="48" y="396" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="420">PLE（仅 Layer 1 入口）</text>
            <text class="svg-sub" x="64" y="440">[T, 4, 2048]</text>
          </g>

          <g data-qa-node="n5">
            <rect class="n-indigo" x="48" y="478" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="502">Layer 1</text>
            <text class="svg-sub" x="64" y="522">GDN + MoE</text>
          </g>

          <g data-qa-node="n6">
            <rect class="n-slate" x="48" y="560" width="424" height="56" rx="10" stroke-width="1.6" stroke-dasharray="6 4" />
            <text class="svg-title" x="64" y="593">Layer 2–39</text>
          </g>

          <g data-qa-node="n7">
            <rect class="n-teal" x="48" y="666" width="424" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="64" y="690">最终混合器 · LM Head · MTP-3</text>
            <text class="svg-sub" x="64" y="710">[T, 2048] / [T, 4, 2048]</text>
          </g>

          <g data-qa-node="p1" data-node="ple_lookup">
            <rect class="n-violet" x="610" y="314" width="356" height="56" rx="10" stroke-width="1.6" />
            <text class="svg-title" x="626" y="338">N-gram 表（主机内存）</text>
            <text class="svg-sub" x="626" y="358">16 × ~10M × 128</text>
          </g>
        </svg>`;
})(window.Qwen4Flow);
