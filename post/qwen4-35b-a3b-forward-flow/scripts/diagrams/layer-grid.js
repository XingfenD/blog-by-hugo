(function (Q) {
  'use strict';
  Q.initLayerGrid = function () {
    const layerGrid40Svg = document.getElementById('layerGrid40Svg');
    if (layerGrid40Svg) {
      const parts = [];
      const gx = 20;
      const gW = 720;
      const gH = 46;
      const boxW = 72;
      const boxH = 26;
      const gap = 16;
      const rowStep = 58;
      const startY = 20;
      const bufX = 788;
      const bufW = 172;
      const bufH = 9 * rowStep + gH; // 568

      parts.push(`<defs>
        <marker id="lgArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
        </marker>
      </defs>`);

      for (let g = 0; g < 10; g++) {
        const y0 = startY + g * rowStep;

        // Group container
        parts.push(`<rect x="${gx}" y="${y0}" width="${gW}" height="${gH}" rx="8" fill="none" stroke="var(--bdr-strong)" stroke-width="1.2" />`);
        parts.push(`<text class="svg-label" x="${gx + 10}" y="${y0 - 4}" style="font-size:10px;font-weight:700;">组 ${g}</text>`);
        parts.push(`<text class="svg-sub" x="${gx + gW - 10}" y="${y0 - 4}" text-anchor="end" style="font-size:9.5px;font-family:var(--mono);">L${g * 4}–L${g * 4 + 3}</text>`);

        const by = y0 + 13;
        for (let k = 0; k < 4; k++) {
          const idx = g * 4 + k;
          const isQsa = k === 3;
          const ax = gx + 16 + (k * 2) * (boxW + gap);
          const mx = ax + boxW + gap;

          // Layer index centered above Attn box
          const lTag = idx === 0 ? `L0 · 预取` : (idx === 1 ? `L1 · PLE` : `L${idx}`);
          const lColor = (idx === 0 || idx === 1) ? 'fill:var(--violet);' : '';
          parts.push(`<text class="svg-sub" x="${ax + boxW / 2}" y="${y0 + 10}" text-anchor="middle" style="font-size:8.5px;font-family:var(--mono);font-weight:700;${lColor}">${lTag}</text>`);

          // Attention block
          const attnCls = isQsa ? 'n-indigo' : 'n-teal';
          const attnDash = idx === 1 ? ' stroke-dasharray="3 2"' : '';
          parts.push(`<rect class="${attnCls}" x="${ax}" y="${by}" width="${boxW}" height="${boxH}" rx="5" stroke-width="1.3"${attnDash} />`);
          parts.push(`<text class="svg-title" x="${ax + boxW / 2}" y="${by + 16.5}" text-anchor="middle" style="font-size:10.5px;">${isQsa ? 'QSA' : 'GDN'}</text>`);

          // Serial arrow: Attn -> MoE
          parts.push(`<line x1="${ax + boxW}" y1="${by + boxH / 2}" x2="${mx - 2}" y2="${by + boxH / 2}" stroke="var(--ink-3)" stroke-width="1.2" marker-end="url(#lgArr)" />`);

          // MoE block (serial right after Attn)
          parts.push(`<rect class="n-slate" x="${mx}" y="${by}" width="${boxW}" height="${boxH}" rx="5" stroke-width="1.1" />`);
          parts.push(`<text class="svg-sub" x="${mx + boxW / 2}" y="${by + 16.5}" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink-2);">MoE</text>`);

          // Serial arrow to next layer in group
          if (k < 3) {
            parts.push(`<line x1="${mx + boxW}" y1="${by + boxH / 2}" x2="${mx + boxW + gap - 2}" y2="${by + boxH / 2}" stroke="var(--ink-3)" stroke-width="1.2" marker-end="url(#lgArr)" />`);
          }

          // Clean dashed connector from QSA to right-side shared buffer (in inter-row gap, zero crossings)
          if (isQsa) {
            const qMidX = ax + boxW / 2;
            const stubY = y0 + gH + 6;
            parts.push(`<path d="M ${qMidX} ${by + boxH} L ${qMidX} ${stubY} L ${bufX} ${stubY}" fill="none" stroke="var(--indigo)" stroke-width="1.2" stroke-dasharray="3 2" />`);
            parts.push(`<circle cx="${bufX}" cy="${stubY}" r="2.6" fill="var(--indigo)" />`);
          }
        }
      }

      // Tall shared topk_indices_buffer on the right
      parts.push(`<rect x="${bufX}" y="${startY}" width="${bufW}" height="${bufH}" rx="10" fill="var(--indigo-soft)" stroke="var(--indigo)" stroke-width="1.5" stroke-dasharray="5 3" />`);
      parts.push(`<text x="${bufX + bufW / 2}" y="${startY + bufH / 2 - 14}" text-anchor="middle" style="font-size:12px;font-weight:700;font-family:var(--mono);fill:var(--indigo);">共享</text>`);
      parts.push(`<text x="${bufX + bufW / 2}" y="${startY + bufH / 2 + 4}" text-anchor="middle" style="font-size:11.5px;font-weight:700;font-family:var(--mono);fill:var(--indigo);">topk_indices_buffer</text>`);
      parts.push(`<text x="${bufX + bufW / 2}" y="${startY + bufH / 2 + 24}" text-anchor="middle" style="font-size:10px;fill:var(--ink-2);">10 个 QSA 层串行共用</text>`);

      layerGrid40Svg.innerHTML = parts.join('');
    }
  };
})(window.Qwen4Flow);
