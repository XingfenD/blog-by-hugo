(function (Q) {
  'use strict';

  function branch(x0, headStart, label, formula, cls, colorHex, hitOffsets) {
    var colW = 41, gap = 5, step = colW + gap;
    var mods = [], tables = [], arrowsTop = [], arrowsBot = [], segs = [], segDivs = [];
    for (var i = 0; i < 8; i++) {
      var x = x0 + 8 + i * step;
      var cx = x + colW / 2;
      var h = headStart + i;
      var hitIdx = hitOffsets[i];
      var lines = '';
      for (var r = 0; r < 4; r++) {
        var ry = 172 + r * 14;
        if (r === hitIdx) {
          lines += '<rect class="svg-hit" x="' + (x + 3) + '" y="' + (ry - 5) + '" width="' + (colW - 6) + '" height="10" rx="2" />';
        } else {
          lines += '<line class="svg-rowline" x1="' + (x + 4) + '" y1="' + ry + '" x2="' + (x + colW - 4) + '" y2="' + ry + '" />';
        }
      }
      mods.push(
        '<rect class="' + cls + '" x="' + x + '" y="100" width="' + colW + '" height="34" rx="5" stroke-width="1.2" />' +
        '<text class="svg-sub" x="' + cx + '" y="115" text-anchor="middle" style="font-family:var(--mono);font-size:10.5px;font-weight:700;">p' + h + '</text>' +
        '<text class="svg-sub" x="' + cx + '" y="128" text-anchor="middle" style="font-size:8.5px;">取模</text>'
      );
      arrowsTop.push('<path d="M ' + cx + ' 134 V 150" marker-end="url(#hashArrMain)" />');
      tables.push(
        '<rect class="' + cls + '" x="' + x + '" y="152" width="' + colW + '" height="74" rx="4" stroke-width="1.2" />' +
        '<text class="svg-num" x="' + cx + '" y="164" text-anchor="middle" style="font-size:9px;">' + h + '</text>' +
        lines
      );
      arrowsBot.push('<path d="M ' + cx + ' 226 V 248" marker-end="url(#hashArrTeal)" />');
      if (i > 0) {
        var dx = x0 + 8 + i * 45.5;
        segDivs.push('<line x1="' + dx + '" y1="250" x2="' + dx + '" y2="278" stroke="var(--teal)" stroke-width="1" stroke-opacity="0.5" />');
      }
      segs.push(
        '<text class="svg-sub" x="' + (x0 + 8 + (i + 0.5) * 45.5) + '" y="268" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--teal);">行' + h + '</text>'
      );
    }
    var mid = x0 + 190;
    return '' +
      '<rect x="' + x0 + '" y="8" width="380" height="284" rx="11" fill="rgba(100,116,139,0.03)" stroke="' + colorHex + '" stroke-opacity="0.45" stroke-width="1.2" stroke-dasharray="5 3" />' +
      '<text class="svg-label" x="' + (x0 + 12) + '" y="26" style="font-size:11px;font-weight:700;fill:' + colorHex + ';">' + label + '</text>' +
      '<rect class="' + cls + '" x="' + (x0 + 8) + '" y="36" width="364" height="44" rx="8" stroke-width="1.4" />' +
      '<text class="svg-title" x="' + mid + '" y="56" text-anchor="middle" style="font-family:var(--mono);font-size:12px;">' + formula + '</text>' +
      '<text class="svg-sub" x="' + mid + '" y="72" text-anchor="middle" style="font-size:9.5px;">哈希值（奇数乘子相乘后逐位异或）</text>' +
      '<path class="svg-edge" d="M ' + mid + ' 80 V 98" marker-end="url(#hashArrMain)" />' +
      mods.join('') +
      '<g fill="none" stroke="#475569" stroke-width="1.15">' + arrowsTop.join('') + '</g>' +
      tables.join('') +
      '<g fill="none" stroke="#0d9488" stroke-width="1.25">' + arrowsBot.join('') + '</g>' +
      '<rect class="n-teal" x="' + (x0 + 8) + '" y="250" width="364" height="28" rx="6" stroke-width="1.4" />' +
      segDivs.join('') + segs.join('');
  }

  Q.diagrams.figures['ngram-hash'] =
    '<svg viewBox="0 0 820 356" style="max-width:820px;width:100%;height:auto;display:block;margin:0 auto;" role="img" aria-label="bigram 头 0–7 与 trigram 头 8–15 各自取模命中 8 行，最终首尾拼接成 16 行 × 128 维 = [2048]" data-concept="ngram_hash">' +
      '<defs>' +
        '<marker id="hashArrMain" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />' +
        '</marker>' +
        '<marker id="hashArrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />' +
        '</marker>' +
      '</defs>' +
      branch(16, 0, 'bigram · 头 0–7（2-gram 查 8 张子表）', 'h₂ = t·m₀ ^ t₋₁·m₁', 'n-indigo', 'var(--indigo)', [0, 2, 1, 3, 0, 2, 1, 3]) +
      branch(424, 8, 'trigram · 头 8–15（3-gram 查 8 张子表）', 'h₃ = t·m₀ ^ t₋₁·m₁ ^ t₋₂·m₂', 'n-violet', 'var(--violet)', [1, 3, 0, 2, 1, 3, 0, 2]) +
      '<path d="M 206 278 V 300 H 320 V 310" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#hashArrTeal)" />' +
      '<path d="M 614 278 V 300 H 500 V 310" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#hashArrTeal)" />' +
      '<text class="svg-sub" x="150" y="295" text-anchor="middle" style="font-size:9.5px;fill:var(--teal);font-weight:700;">8 × 128 = 1024 维</text>' +
      '<text class="svg-sub" x="670" y="295" text-anchor="middle" style="font-size:9.5px;fill:var(--teal);font-weight:700;">8 × 128 = 1024 维</text>' +
      '<g>' +
        '<rect class="n-teal" x="24" y="312" width="772" height="34" rx="8" stroke-width="1.7" />' +
        '<line x1="410" y1="312" x2="410" y2="346" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="4 3" />' +
        '<text class="svg-title" x="217" y="333" text-anchor="middle" style="font-size:12px;">[ 行0 | 行1 | … | 行7 ]</text>' +
        '<text class="svg-title" x="603" y="333" text-anchor="middle" style="font-size:12px;">[ 行8 | 行9 | … | 行15 ]</text>' +
      '</g>' +
    '</svg>';
})(window.Qwen4Flow);
