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
      '<text class="svg-title" x="' + mid + '" y="62" text-anchor="middle" style="font-family:var(--mono);font-size:12px;">' + formula + '</text>' +
      '<path class="svg-edge" d="M ' + mid + ' 80 V 98" marker-end="url(#hashArrMain)" />' +
      mods.join('') +
      '<g fill="none" stroke="#475569" stroke-width="1.15">' + arrowsTop.join('') + '</g>' +
      tables.join('') +
      '<g fill="none" stroke="#0d9488" stroke-width="1.25">' + arrowsBot.join('') + '</g>' +
      '<rect class="n-teal" x="' + (x0 + 8) + '" y="250" width="364" height="28" rx="6" stroke-width="1.4" />' +
      segDivs.join('') + segs.join('');
  }

  Q.diagrams.figures['ngram-hash'] =
    '<svg viewBox="0 0 820 356" style="max-width:820px;width:100%;height:auto;display:block;margin:0 auto;" data-concept="ngram_hash">' +
      '<defs>' +
        '<marker id="hashArrMain" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />' +
        '</marker>' +
        '<marker id="hashArrTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />' +
        '</marker>' +
      '</defs>' +
      branch(16, 0, '2-gram · 头 0–7', 'h₂ = t·m₀ ^ t₋₁·m₁', 'n-indigo', 'var(--indigo)', [0, 2, 1, 3, 0, 2, 1, 3]) +
      branch(424, 8, '3-gram · 头 8–15', 'h₃ = t·m₀ ^ t₋₁·m₁ ^ t₋₂·m₂', 'n-violet', 'var(--violet)', [1, 3, 0, 2, 1, 3, 0, 2]) +
      '<path d="M 206 278 V 300 H 320 V 310" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#hashArrTeal)" />' +
      '<path d="M 614 278 V 300 H 500 V 310" fill="none" stroke="#0d9488" stroke-width="1.6" marker-end="url(#hashArrTeal)" />' +
      '<text class="svg-sub" x="150" y="295" text-anchor="middle" style="font-size:9.5px;fill:var(--teal);font-weight:700;">8 × 128</text>' +
      '<text class="svg-sub" x="670" y="295" text-anchor="middle" style="font-size:9.5px;fill:var(--teal);font-weight:700;">8 × 128</text>' +
      '<g>' +
        '<rect class="n-teal" x="24" y="312" width="772" height="34" rx="8" stroke-width="1.7" />' +
        '<line x1="410" y1="312" x2="410" y2="346" stroke="var(--teal)" stroke-width="1.3" stroke-dasharray="4 3" />' +
        '<text class="svg-title" x="217" y="333" text-anchor="middle" style="font-size:12px;">[ 行0 | 行1 | … | 行7 ]</text>' +
        '<text class="svg-title" x="603" y="333" text-anchor="middle" style="font-size:12px;">[ 行8 | 行9 | … | 行15 ]</text>' +
      '</g>' +
    '</svg>';

  function exampleRow(cy, tokLabel, tokVal, mulLabel, prodVal, prodCls, edgeStroke, arrId) {
    var boxY = cy - 22;
    var mulY = cy - 46;
    var prodY = cy - 19;
    return '' +
      '<rect class="n-slate" x="16" y="' + boxY + '" width="80" height="44" rx="8" stroke-width="1.4" />' +
      '<text class="svg-sub" x="56" y="' + (cy - 5) + '" text-anchor="middle" style="font-family:var(--mono);font-size:11px;">' + tokLabel + '</text>' +
      '<text class="svg-title" x="56" y="' + (cy + 13) + '" text-anchor="middle" style="font-family:var(--mono);font-size:14px;">' + tokVal + '</text>' +
      '<path d="M 96 ' + cy + ' H 141" fill="none" stroke="var(--muted)" stroke-width="1.5" marker-end="url(#exArrMuted)" />' +
      '<rect class="n-slate" x="124" y="' + mulY + '" width="64" height="22" rx="5" stroke-width="1.2" />' +
      '<text class="svg-sub" x="156" y="' + (mulY + 15) + '" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:var(--ink-2);">' + mulLabel + '</text>' +
      '<path d="M 156 ' + (mulY + 22) + ' V ' + (cy - 15) + '" fill="none" stroke="var(--muted)" stroke-width="1.4" marker-end="url(#exArrMuted)" />' +
      '<circle class="n-slate" cx="156" cy="' + cy + '" r="13" stroke-width="1.4" />' +
      '<text class="svg-title" x="156" y="' + (cy + 5) + '" text-anchor="middle" style="font-size:15px;">×</text>' +
      '<path d="M 169 ' + cy + ' H 206" fill="none" stroke="' + edgeStroke + '" stroke-width="1.5" marker-end="url(#' + arrId + ')" />' +
      '<rect class="' + prodCls + '" x="208" y="' + prodY + '" width="72" height="38" rx="7" stroke-width="1.4" />' +
      '<text class="svg-title" x="244" y="' + (cy + 5) + '" text-anchor="middle" style="font-family:var(--mono);font-size:14px;">' + prodVal + '</text>';
  }

  Q.diagrams.figures['ngram-example'] =
    '<svg viewBox="0 0 820 258" style="max-width:820px;width:100%;height:auto;display:block;margin:0 auto;">' +
      '<defs>' +
        '<marker id="exArrMuted" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--muted)" />' +
        '</marker>' +
        '<marker id="exArrIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--indigo)" />' +
        '</marker>' +
        '<marker id="exArrViolet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">' +
          '<path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--violet)" />' +
        '</marker>' +
      '</defs>' +
      exampleRow(56, 't', '100', 'm₀ = 5', '500', 'n-indigo', 'var(--indigo)', 'exArrIndigo') +
      exampleRow(136, 't₋₁', '99', 'm₁ = 7', '693', 'n-indigo', 'var(--indigo)', 'exArrIndigo') +
      exampleRow(216, 't₋₂', '98', 'm₂ = 11', '1078', 'n-violet', 'var(--violet)', 'exArrViolet') +
      /* Bigram XOR */
      '<path d="M 280 56 H 334 V 79" fill="none" stroke="var(--indigo)" stroke-width="1.6" marker-end="url(#exArrIndigo)" />' +
      '<path d="M 280 136 H 334 V 113" fill="none" stroke="var(--indigo)" stroke-width="1.6" marker-end="url(#exArrIndigo)" />' +
      '<circle class="n-indigo" cx="334" cy="96" r="15" stroke-width="1.5" />' +
      '<text class="svg-title" x="334" y="102" text-anchor="middle" style="font-family:var(--mono);font-size:17px;fill:var(--indigo);">^</text>' +
      '<path d="M 349 96 H 380" fill="none" stroke="var(--indigo)" stroke-width="1.6" marker-end="url(#exArrIndigo)" />' +
      /* h2 = 833 */
      '<rect class="n-indigo" x="382" y="73" width="88" height="46" rx="8" stroke-width="1.5" />' +
      '<text class="svg-sub" x="426" y="90" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:var(--indigo);">h₂</text>' +
      '<text class="svg-title" x="426" y="109" text-anchor="middle" style="font-family:var(--mono);font-size:15px;">833</text>' +
      /* Branch from h2: straight to 2-gram output, down to Trigram XOR */
      '<path d="M 470 96 H 680" fill="none" stroke="var(--indigo)" stroke-width="1.6" marker-end="url(#exArrIndigo)" />' +
      '<circle cx="504" cy="96" r="3.2" fill="var(--indigo)" />' +
      '<path d="M 504 96 V 199" fill="none" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#exArrViolet)" />' +
      /* 1078 straight into Trigram XOR */
      '<path d="M 280 216 H 487" fill="none" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#exArrViolet)" />' +
      '<circle class="n-violet" cx="504" cy="216" r="15" stroke-width="1.5" />' +
      '<text class="svg-title" x="504" y="222" text-anchor="middle" style="font-family:var(--mono);font-size:17px;fill:var(--violet);">^</text>' +
      '<path d="M 519 216 H 550" fill="none" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#exArrViolet)" />' +
      /* h3 = 1911 */
      '<rect class="n-violet" x="552" y="193" width="88" height="46" rx="8" stroke-width="1.5" />' +
      '<text class="svg-sub" x="596" y="210" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:var(--violet);">h₃</text>' +
      '<text class="svg-title" x="596" y="229" text-anchor="middle" style="font-family:var(--mono);font-size:15px;">1911</text>' +
      '<path d="M 640 216 H 680" fill="none" stroke="var(--violet)" stroke-width="1.6" marker-end="url(#exArrViolet)" />' +
      /* Output head groups */
      '<rect class="n-indigo" x="682" y="73" width="122" height="46" rx="8" stroke-width="1.6" />' +
      '<text class="svg-title" x="743" y="92" text-anchor="middle" style="font-size:13px;fill:var(--indigo);">2-gram</text>' +
      '<text class="svg-sub" x="743" y="109" text-anchor="middle" style="font-family:var(--mono);font-size:11px;">头 0–7</text>' +
      '<rect class="n-violet" x="682" y="193" width="122" height="46" rx="8" stroke-width="1.6" />' +
      '<text class="svg-title" x="743" y="212" text-anchor="middle" style="font-size:13px;fill:var(--violet);">3-gram</text>' +
      '<text class="svg-sub" x="743" y="229" text-anchor="middle" style="font-family:var(--mono);font-size:11px;">头 8–15</text>' +
    '</svg>';
})(window.Qwen4Flow);
