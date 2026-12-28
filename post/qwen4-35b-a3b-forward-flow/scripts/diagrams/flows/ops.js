(function (Q) {
  'use strict';
  const {matrixSteps} = Q;
  function gateCurve(id, fn, xmax, step, color, samples) {
    const x = v => 60 + (v+4)*600/(xmax+4);
    const y = v => 215 - v*40/step;
    const label = (cx, cy, value, anchor = 'middle') =>
      `<text class="svg-sub" x="${cx}" y="${cy}" text-anchor="${anchor}">${value}</text>`;
    const points = Array.from({length: 201}, (_,i) => {
      const v = -4 + i*(xmax+4)/200;
      return x(v)+','+y(fn(v));
    });
    const grid = Array.from({length: 6}, (_,i) => {
      const v = i*step;
      return `<path d="M60 ${y(v)}H660" stroke="var(--bdr)"/>` + label(48,y(v)+4,+v.toFixed(2),'end');
    });
    const ticks = Array.from({length: xmax+5}, (_,i) => label(x(i-4),236,i-4));
    const marks = samples.map(v => {
      const cx = x(v), cy = y(fn(v));
      return `<circle cx="${cx}" cy="${cy}" r="4" fill="var(--${color})"/>`
        + label(cx-8,cy-12, `(${v}, ${+fn(v).toFixed(3)})`, 'end');
    });
    return `<svg class="gate-curve" viewBox="0 0 710 250" role="img" aria-label="${Q.concepts[id].title} 函数曲线">
      ${grid.join('')}${ticks.join('')}
      <path d="M60 215H660 M${x(0)} 15V215" stroke="var(--muted)" fill="none"/>
      ${label(681,219,'x')}
      <polyline points="${points.join(' ')}" stroke="var(--${color})" stroke-width="2.5" fill="none"/>
      ${marks.join('')}</svg>`;
  }

  // 与 attn_hc / residual 图一致：白底圆角框 + 浅色色带 + 深色行内标注
  const headPalette = [
    ['#dbeafe', '#1e40af'], ['#ede9fe', '#5b21b6'], ['#e0f2fe', '#075985'], ['#ccfbf1', '#115e59'],
    ['#fce7f3', '#9d174d'], ['#fee2e2', '#991b1b'], ['#ffedd5', '#9a3412'], ['#fef3c7', '#92400e'],
    ['#ecfccb', '#3f6212'], ['#dcfce7', '#166534'], ['#d1fae5', '#065f46'], ['#cffafe', '#155e75'],
    ['#e0e7ff', '#3730a3'], ['#f3e8ff', '#6b21a8'], ['#fae8ff', '#86198f'], ['#ffe4e6', '#9f1239']
  ];
  const subDigits = '₀₁₂₃₄₅₆₇₈₉';
  const headName = i => 'h' + String(i).split('').map(d => subDigits[+d]).join('');
  const shapeLabel = (x, y, text) =>
    `<text class="svg-sub" x="${x}" y="${y}" text-anchor="middle" style="font-size:12px;font-family:var(--mono);">${text}</text>`;
  const inlineLabel = (x, y, text) =>
    `<text x="${x}" y="${y}" text-anchor="middle" style="font-size:14px;font-weight:700;fill:var(--ink);">${text}</text>`;

  function flatTensor(id, x, y, w, h, colors) {
    const seg = w / colors.length;
    const cells = colors.map(([bg, fg], i) =>
      `<rect x="${x + i*seg}" y="${y}" width="${seg}" height="${h}" fill="${bg}"/>` +
      (i ? `<line x1="${x + i*seg}" y1="${y}" x2="${x + i*seg}" y2="${y + h}" stroke="var(--bdr)" stroke-width=".8"/>` : '') +
      `<text class="svg-sub" x="${x + (i + 0.5)*seg}" y="${y + h/2 + 4}" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:${fg};">${headName(i)}</text>`
    ).join('');
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>
      <g clip-path="url(#${id})">${cells}</g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4"/>`;
  }

  function stackedTensor(id, x, y, w, rowH, colors) {
    const h = rowH * colors.length;
    const cells = colors.map(([bg, fg], i) =>
      `<rect x="${x}" y="${y + i*rowH}" width="${w}" height="${rowH}" fill="${bg}"/>` +
      (i ? `<line x1="${x}" y1="${y + i*rowH}" x2="${x + w}" y2="${y + i*rowH}" stroke="var(--bdr)" stroke-width=".8"/>` : '') +
      `<text class="svg-sub" x="${x + w/2}" y="${y + i*rowH + rowH/2 + 4}" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:${fg};">${headName(i)}</text>`
    ).join('');
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/></clipPath>
      <g clip-path="url(#${id})">${cells}</g>
      <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="var(--bdr-strong)" stroke-width="1.4"/>`;
  }

  function splitHeadsFlow() {
    const four = headPalette.slice(0, 4);
    return `<svg class="attention-svg" viewBox="0 0 960 424" role="img" aria-label="分头：把展平的投影输出按颜色切成 H 个头">
      <defs><marker id="shArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path style="fill:var(--muted)" d="M0 0L10 5L0 10Z"/></marker></defs>

      <text class="svg-label" x="16" y="24" style="font-weight:700;fill:var(--ink-2);font-size:12.5px;">索引器查询 · 4 头 × 128 维</text>
      ${shapeLabel(190, 44, 'U [T, 512]')}
      ${flatTensor('shIn4', 40, 54, 320, 40, four)}
      ${shapeLabel(830, 30, 'Qⁱ [T, 4, 128]')}
      ${stackedTensor('shOut4', 760, 40, 140, 17, four)}
      <path class="svg-edge" d="M360 74H510"/>
      ${inlineLabel(558, 79, '分头')}
      <path class="svg-edge" d="M606 74H756" marker-end="url(#shArr)"/>

      <text class="svg-label" x="16" y="138" style="font-weight:700;fill:var(--ink-2);font-size:12.5px;">主注意力查询 · 16 头 × 256 维</text>
      ${shapeLabel(328, 244, 'Q_proj [T, 4096]')}
      ${flatTensor('shIn16', 40, 254, 576, 40, headPalette)}
      ${shapeLabel(830, 150, 'Q [T, 16, 256]')}
      ${stackedTensor('shOut16', 760, 162, 140, 14, headPalette)}
      <path class="svg-edge" d="M616 274H656"/>
      ${inlineLabel(686, 279, '分头')}
      <path class="svg-edge" d="M716 274H756" marker-end="url(#shArr)"/>
    </svg>`;
  }

  function mergeHeadsFlow() {
    return `<svg class="attention-svg" viewBox="0 0 960 292" role="img" aria-label="合并头：把 H 个头按颜色依次拼回 [T, H×D]">
      <defs><marker id="mhArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path style="fill:var(--muted)" d="M0 0L10 5L0 10Z"/></marker></defs>
      ${shapeLabel(140, 30, 'H [T, 16, 256]')}
      ${stackedTensor('mhIn', 70, 40, 140, 14, headPalette)}
      <path class="svg-edge" d="M210 152H244"/>
      ${inlineLabel(283, 157, '合并头')}
      <path class="svg-edge" d="M322 152H356" marker-end="url(#mhArr)"/>
      ${shapeLabel(648, 121, 'h [T, 4096]')}
      ${flatTensor('mhOut', 360, 131, 576, 42, headPalette)}
    </svg>`;
  }

  function transposeFlow() {
    const cell = (x, y, w, h, cols, rows, tone) => {
      let grid = '';
      for (let i = 1; i < cols; i++) grid += `M${x-w/2+w*i/cols} ${y-h/2}v${h}`;
      for (let i = 1; i < rows; i++) grid += `M${x-w/2} ${y-h/2+h*i/rows}h${w}`;
      return `<rect class="n-${tone}" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="2"/>
        <path class="n-${tone}" style="fill:none;stroke-width:.75" d="${grid}"/>`;
    };
    const label = (x, y, text, cls) => `<text class="${cls}" x="${x}" y="${y}" text-anchor="middle">${text}</text>`;
    const row = (cy, inName, inShape, outName, outShape, tone, x) => `
      ${label(x, cy-22, inName, 'svg-title')}
      ${cell(x, cy, 80, 28, 8, 4, tone)}
      ${label(x, cy+32, '['+inShape+']', 'svg-sub')}
      <path class="svg-edge" d="M${x+40} ${cy}H${x+272}"/>
      ${label(x+300, cy+5, '转置', 'svg-title')}
      <path class="svg-edge" d="M${x+328} ${cy}H${x+585}" marker-end="url(#trArr)"/>
      ${label(x+600, cy-48, outName, 'svg-title')}
      ${cell(x+600, cy, 28, 80, 4, 8, tone)}
      ${label(x+600, cy+58, '['+outShape+']', 'svg-sub')}`;
    return `<svg class="attention-svg" viewBox="0 0 960 280" role="img" aria-label="转置：交换矩阵的最后两个维度">
      <defs><marker id="trArr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path style="fill:var(--muted)" d="M0 0L10 5L0 10Z"/></marker></defs>
      ${row(72, 'K̄', 'B×128', 'K̄ᵀ', '128×B', 'indigo', 150)}
      ${row(196, 'K[S_i]', 'M×256', 'K[S_i]ᵀ', '256×M', 'slate', 150)}
    </svg>`;
  }

  Object.assign(Q.diagrams.flows, {
    softplus: gateCurve('softplus', x => Math.log1p(Math.exp(x)), 2, 0.5, 'indigo', [-2,0,2]),
    exp: gateCurve('exp', Math.exp, 0, 0.25, 'violet', [-3,-1,0]),
    silu: `<svg viewBox="0 0 580 208" role="img" aria-label="SiLU 函数曲线与 ReLU 对比">
            <defs>
              <marker id="siluAxis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-3)" />
              </marker>
            </defs>
            <!-- subtle grid -->
            <g stroke="var(--bdr)" stroke-width="0.8" opacity="0.65">
              <line x1="70" y1="30" x2="510" y2="30" />
              <line x1="70" y1="70" x2="510" y2="70" />
              <line x1="70" y1="110" x2="510" y2="110" />
              <line x1="70" y1="190" x2="510" y2="190" />
              <line x1="125" y1="22" x2="125" y2="196" />
              <line x1="180" y1="22" x2="180" y2="196" />
              <line x1="235" y1="22" x2="235" y2="196" />
              <line x1="345" y1="22" x2="345" y2="196" />
              <line x1="400" y1="22" x2="400" y2="196" />
              <line x1="455" y1="22" x2="455" y2="196" />
            </g>
            <!-- axes: origin at (290, 150), x scale = 55px/unit, y scale = 40px/unit -->
            <line x1="64" y1="150" x2="520" y2="150" stroke="var(--ink-3)" stroke-width="1.3" marker-end="url(#siluAxis)" />
            <line x1="290" y1="202" x2="290" y2="18" stroke="var(--ink-3)" stroke-width="1.3" marker-end="url(#siluAxis)" />
            <text class="svg-sub" x="528" y="154">x</text>
            <text class="svg-sub" x="298" y="24">y</text>

            <!-- tick labels -->
            <g class="svg-sub" text-anchor="middle">
              <text x="125" y="166">-3</text>
              <text x="180" y="166">-2</text>
              <text x="235" y="166">-1</text>
              <text x="281" y="166">0</text>
              <text x="345" y="166">1</text>
              <text x="400" y="166">2</text>
              <text x="455" y="166">3</text>
            </g>
            <g class="svg-sub" text-anchor="end">
              <text x="282" y="114">1</text>
              <text x="282" y="74">2</text>
              <text x="282" y="34">3</text>
              <text x="282" y="194">-1</text>
            </g>

            <!-- ReLU solid violet reference: y=0 for x<=0, y=x for x>0 -->
            <polyline fill="none" stroke="var(--violet)" stroke-width="1.8" opacity="0.9"
              points="70,150 290,150 455,30" />

            <!-- SiLU curve: y = x / (1 + exp(-x)) -->
            <!-- x=-4 -> -0.072 (70,152.9)
                 x=-3 -> -0.142 (125,155.7)
                 x=-2 -> -0.238 (180,159.5)
                 x=-1.28 -> -0.278 (219.6,161.1) min
                 x=-1 -> -0.269 (235,160.8)
                 x=-0.5 -> -0.189 (262.5,157.6)
                 x=0 -> 0 (290,150)
                 x=0.5 -> 0.311 (317.5,137.6)
                 x=1 -> 0.731 (345,120.8)
                 x=1.5 -> 1.226 (372.5,101.0)
                 x=2 -> 1.762 (400,79.5)
                 x=2.5 -> 2.310 (427.5,57.6)
                 x=3 -> 2.858 (455,35.7)
                 x=3.2 -> 3.073 (466,27.1) -->
            <path fill="none" stroke="var(--teal)" stroke-width="2.6" stroke-linecap="round"
              d="M 70 152.9 Q 125 156 180 159.5 T 220 161.1 Q 260 159 290 150 Q 320 137 345 120.8 Q 375 100 400 79.5 Q 430 55 466 27" />

            <!-- key points -->
            <circle cx="125" cy="155.7" r="3.5" fill="var(--teal)" />
            <circle cx="220" cy="161.1" r="3.8" fill="var(--violet)" />
            <circle cx="290" cy="150" r="3.5" fill="var(--teal)" />
            <circle cx="345" cy="120.8" r="3.5" fill="var(--teal)" />
            <circle cx="400" cy="79.5" r="3.5" fill="var(--teal)" />
            <circle cx="455" cy="35.7" r="3.5" fill="var(--teal)" />

            <text class="svg-label" x="218" y="182" text-anchor="middle" style="fill:var(--violet);">极小值 ≈ -0.28（x ≈ -1.28）</text>
            <text class="svg-sub" x="355" y="128">0.73</text>
            <text class="svg-sub" x="411" y="83">1.76</text>
            <text class="svg-sub" x="467" y="40">2.86</text>

            <!-- legend -->
            <line x1="78" y1="36" x2="104" y2="36" stroke="var(--teal)" stroke-width="2.6" />
            <text class="svg-sub" x="110" y="40">SiLU(x) = x · sigmoid(x)</text>
            <line x1="78" y1="54" x2="104" y2="54" stroke="var(--violet)" stroke-width="1.8" />
            <text class="svg-sub" x="110" y="58">ReLU(x) = max(0, x)（参考）</text>
          </svg>`,
    softmax: `<svg viewBox="0 0 640 248" role="img" aria-label="Softmax 数值稳定性三步计算与概率分布图">
            <defs>
              <marker id="smArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
            </defs>

            <!-- Top: 3-step numerical example (pure tensors in boxes, ops outside) -->
            <text class="svg-label" x="16" y="20" style="font-weight:700;fill:var(--violet);">数值示例（4 个打分，先减 max 防溢出）</text>

            <text class="svg-sub" x="78" y="42" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4] 输入 x</text>
            <rect class="n-slate" x="16" y="48" width="124" height="30" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="78" y="67" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">4, 3, 2, 1</text>

            <path class="svg-edge" d="M 140 63 L 180 63" marker-end="url(#smArr)" />
            <text class="svg-sub" x="160" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">- max</text>

            <text class="svg-sub" x="234" y="42" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4] 平移</text>
            <rect class="n-indigo" x="184" y="48" width="100" height="30" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="234" y="67" text-anchor="middle" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">0, -1, -2, -3</text>

            <path class="svg-edge" d="M 284 63 L 320 63" marker-end="url(#smArr)" />
            <text class="svg-sub" x="302" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">exp(·)</text>

            <text class="svg-sub" x="394" y="42" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4] 指数（和=1.553）</text>
            <rect class="n-teal" x="324" y="48" width="140" height="30" rx="6" stroke-width="1.4" />
            <text class="svg-sub" x="394" y="67" text-anchor="middle" style="font-family:var(--mono);font-size:8.6px;font-weight:700;fill:var(--ink);">1.0, 0.37, 0.14, 0.05</text>

            <path class="svg-edge" d="M 464 63 L 496 63" marker-end="url(#smArr)" />
            <text class="svg-sub" x="480" y="54" text-anchor="middle" style="font-family:var(--mono);font-size:8px;font-weight:700;fill:var(--violet);">÷ Σ</text>

            <text class="svg-sub" x="562" y="42" text-anchor="middle" style="font-size:8px;font-family:var(--mono);">[1×4] 权重（和=1.0）</text>
            <rect class="n-violet" x="500" y="48" width="124" height="30" rx="6" stroke-width="1.6" />
            <text class="svg-sub" x="562" y="67" text-anchor="middle" style="font-family:var(--mono);font-size:8.4px;font-weight:700;fill:var(--ink);">.64, .24, .09, .03</text>

            <line x1="16" y1="98" x2="624" y2="98" stroke="var(--bdr)" stroke-width="1" stroke-dasharray="4 3" />

            <!-- Bottom: Probability bar chart showing exponential amplification -->
            <text class="svg-label" x="16" y="118" style="font-weight:700;fill:var(--teal);">输出概率分布：差距每大 1，权重拉开 e ≈ 2.72 倍</text>

            <!-- Bar 1: x=4 -> 64.4% (max bar width = 410px) -->
            <text class="svg-sub" x="16" y="144" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">x₁ = 4</text>
            <rect x="74" y="132" width="410" height="16" rx="4" fill="#f1f5f9" />
            <rect x="74" y="132" width="264" height="16" rx="4" fill="#7c3aed" />
            <text class="svg-sub" x="494" y="144" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--violet);">64.4% (0.644)</text>

            <!-- Bar 2: x=3 -> 23.7% -->
            <text class="svg-sub" x="16" y="170" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">x₂ = 3</text>
            <rect x="74" y="158" width="410" height="16" rx="4" fill="#f1f5f9" />
            <rect x="74" y="158" width="97" height="16" rx="4" fill="#6366f1" />
            <text class="svg-sub" x="494" y="170" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--indigo);">23.7% (0.237)</text>

            <!-- Bar 3: x=2 -> 8.7% -->
            <text class="svg-sub" x="16" y="196" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">x₃ = 2</text>
            <rect x="74" y="184" width="410" height="16" rx="4" fill="#f1f5f9" />
            <rect x="74" y="184" width="36" height="16" rx="4" fill="#0d9488" />
            <text class="svg-sub" x="494" y="196" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--teal);">8.7%  (0.087)</text>

            <!-- Bar 4: x=1 -> 3.2% -->
            <text class="svg-sub" x="16" y="222" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--ink);">x₄ = 1</text>
            <rect x="74" y="210" width="410" height="16" rx="4" fill="#f1f5f9" />
            <rect x="74" y="210" width="13" height="16" rx="4" fill="#94a3b8" />
            <text class="svg-sub" x="494" y="222" style="font-family:var(--mono);font-size:9px;fill:var(--muted);">3.2%  (0.032)</text>
          </svg>`,
    sigmoid: gateCurve('sigmoid', x => 1/(1+Math.exp(-x)), 4, 0.25, 'violet', [-2, 0, 2]),
    relu: gateCurve('relu', x => Math.max(0, x), 4, 1, 'violet', [-2, 0, 2]),
    split_heads: splitHeadsFlow(),
    merge_heads: mergeHeadsFlow(),
    transpose: transposeFlow(),
    l2norm: `<svg viewBox="0 0 580 198" role="img" aria-label="L2Norm 几何投影到单位圆与数值示例">
            <defs>
              <marker id="l2nIndigo" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#6366f1" />
              </marker>
              <marker id="l2nTeal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- Left: Unit circle geometry -->
            <text class="svg-sub" x="122" y="20" text-anchor="middle" style="font-size:10px;font-weight:700;fill:var(--ink);">几何直观：投到单位球面上</text>
            <line x1="46" y1="146" x2="206" y2="146" stroke="var(--bdr-strong)" stroke-width="1" />
            <line x1="74" y1="172" x2="74" y2="34" stroke="var(--bdr-strong)" stroke-width="1" />
            <circle cx="74" cy="146" r="68" fill="none" stroke="#0d9488" stroke-width="1.2" stroke-dasharray="4 3" opacity="0.75" />
            <text class="svg-sub" x="148" y="160" style="font-family:var(--mono);font-size:8.5px;fill:var(--teal);">‖v‖₂ = 1</text>

            <!-- Original vector x = [3, 4], length = 5 -->
            <line x1="74" y1="146" x2="134" y2="66" stroke="#6366f1" stroke-width="2" stroke-dasharray="4 2" marker-end="url(#l2nIndigo)" />
            <circle cx="134" cy="66" r="3.2" fill="#6366f1" />
            <text class="svg-sub" x="141" y="62" style="font-family:var(--mono);font-size:9px;font-weight:700;fill:var(--indigo);">x = [3, 4]</text>
            <text class="svg-sub" x="141" y="75" style="font-family:var(--mono);font-size:8px;fill:var(--muted);">长度 = 5</text>

            <!-- Normalized vector x_hat = [0.6, 0.8], length = 1 -->
            <line x1="74" y1="146" x2="114.8" y2="91.6" stroke="#0d9488" stroke-width="2.6" marker-end="url(#l2nTeal)" />
            <circle cx="114.8" cy="91.6" r="3.6" fill="#0d9488" />
            <text class="svg-sub" x="80" y="88" text-anchor="end" style="font-family:var(--mono);font-size:8.8px;font-weight:700;fill:var(--teal);">x̂ = [0.6, 0.8]</text>
            <text class="svg-sub" x="80" y="100" text-anchor="end" style="font-family:var(--mono);font-size:8px;fill:var(--teal);">长度 = 1</text>

            <line x1="236" y1="22" x2="236" y2="176" stroke="var(--bdr)" stroke-width="1" stroke-dasharray="4 3" />

            <!-- Right: Step-by-step calculation -->
            <text class="svg-sub" x="260" y="20" style="font-size:10px;font-weight:700;fill:var(--ink);">计算步骤示例（x = [3, 4]）</text>

            <rect class="n-slate" x="260" y="34" width="296" height="30" rx="6" stroke-width="1.2" />
            <text class="svg-sub" x="272" y="53" style="font-family:var(--mono);font-size:9.5px;fill:var(--ink);">① 平方求和：3² + 4² = 9 + 16 = 25</text>

            <rect class="n-indigo" x="260" y="72" width="296" height="30" rx="6" stroke-width="1.2" />
            <text class="svg-sub" x="272" y="91" style="font-family:var(--mono);font-size:9.5px;fill:var(--ink);">② 开方求长：‖x‖₂ = √(25 + ε) ≈ 5</text>

            <rect class="n-teal" x="260" y="110" width="296" height="30" rx="6" stroke-width="1.2" />
            <text class="svg-sub" x="272" y="129" style="font-family:var(--mono);font-size:9.5px;font-weight:700;fill:var(--teal);">③ 逐项相除：x̂ = [3/5, 4/5] = [0.6, 0.8]</text>

            <rect class="n-violet" x="260" y="148" width="296" height="30" rx="6" stroke-width="1.2" />
            <text class="svg-sub" x="272" y="167" style="font-family:var(--mono);font-size:9.5px;fill:var(--violet);">④ 验算长度：0.6² + 0.8² = 0.36 + 0.64 = 1.0</text>
          </svg>`,
    select_last_pos: `<svg class="attention-svg" viewBox="0 0 820 264" role="img" aria-label="取最后一个位置：从 sample_hidden_states [T, 2048] 中只切出最后一行 t = T-1 得到 X [1, 2048]，直接送入 LM Head">
            <defs>
              <marker id="slpTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
            </defs>

            <!-- Input frame -->
            <rect x="16" y="14" width="292" height="236" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="28" y="34" style="font-weight:700;fill:var(--ink-2);font-size:11px;">输入 · 单条预填充示例（T = 4）</text>
            <text class="svg-sub" x="162" y="56" text-anchor="middle" style="font-family:var(--mono);font-size:11px;">sample_hidden_states [T, 2048]</text>

            <!-- 3 skipped rows -->
            <g opacity="0.62">
              <rect x="44" y="68" width="236" height="32" rx="5" fill="#f1f5f9" stroke="var(--bdr)" stroke-width="1" />
              <text class="svg-sub" x="58" y="88" style="font-family:var(--mono);font-size:11px;fill:var(--muted);">t = 0</text>
              <text class="svg-sub" x="122" y="88" style="font-size:11px;fill:var(--muted);">「你好」</text>
              <text class="svg-sub" x="266" y="88" text-anchor="end" style="font-size:10px;fill:var(--muted);">跳过</text>

              <rect x="44" y="106" width="236" height="32" rx="5" fill="#f1f5f9" stroke="var(--bdr)" stroke-width="1" />
              <text class="svg-sub" x="58" y="126" style="font-family:var(--mono);font-size:11px;fill:var(--muted);">t = 1</text>
              <text class="svg-sub" x="122" y="126" style="font-size:11px;fill:var(--muted);">「，」</text>
              <text class="svg-sub" x="266" y="126" text-anchor="end" style="font-size:10px;fill:var(--muted);">跳过</text>

              <rect x="44" y="144" width="236" height="32" rx="5" fill="#f1f5f9" stroke="var(--bdr)" stroke-width="1" />
              <text class="svg-sub" x="58" y="164" style="font-family:var(--mono);font-size:11px;fill:var(--muted);">t = 2</text>
              <text class="svg-sub" x="122" y="164" style="font-size:11px;fill:var(--muted);">「请问」</text>
              <text class="svg-sub" x="266" y="164" text-anchor="end" style="font-size:10px;fill:var(--muted);">跳过</text>
            </g>

            <text class="svg-sub" x="162" y="237" text-anchor="middle" style="font-size:10px;fill:var(--muted);">前 T−1 行不进 LM Head，省下 (T−1)×248,320 打分</text>

            <!-- Highlighted last row t = T-1 -->
            <rect x="44" y="184" width="236" height="36" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.9" />
            <text class="svg-sub" x="58" y="206" style="font-family:var(--mono);font-size:11.5px;font-weight:700;fill:#0f766e;">t = T−1</text>
            <text class="svg-sub" x="130" y="206" style="font-size:11.5px;font-weight:700;fill:#115e59;">「B」</text>
            <text class="svg-sub" x="266" y="206" text-anchor="end" style="font-family:var(--mono);font-size:10.5px;font-weight:700;fill:#0f766e;">[1, 2048]</text>

            <!-- Straight slice arrow -->
            <path d="M 280 202 L 470 202" fill="none" stroke="#0d9488" stroke-width="2" marker-end="url(#slpTealArr)" />
            <text class="svg-sub" x="382" y="180" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:#0f766e;">切片 [-1:]</text>
            <text class="svg-sub" x="382" y="194" text-anchor="middle" style="font-size:10px;fill:var(--muted);">零拷贝 · 无权重</text>

            <!-- Output frame -->
            <rect x="456" y="14" width="348" height="236" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="468" y="34" style="font-weight:700;fill:var(--ink-2);font-size:11px;">输出 · 送入 LM Head（P = 1）</text>

            <!-- Selected row X [1, 2048] -->
            <text class="svg-sub" x="556" y="175" text-anchor="middle" style="font-family:var(--mono);font-size:11px;font-weight:700;fill:#0f766e;">X [1, 2048]</text>
            <rect x="472" y="184" width="316" height="36" rx="6" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.9" />
            <text class="svg-sub" x="488" y="206" style="font-family:var(--mono);font-size:11.5px;font-weight:700;fill:#0f766e;">t = T−1（B）</text>
            <text class="svg-sub" x="774" y="206" text-anchor="end" style="font-family:var(--mono);font-size:10.5px;font-weight:700;fill:#0f766e;">[1, 2048]</text>

            <!-- Continue straight up to LM Head preview -->
            <path d="M 630 184 L 630 120" fill="none" stroke="#0d9488" stroke-width="1.8" marker-end="url(#slpTealArr)" />
            <text class="svg-sub" x="640" y="154" style="font-family:var(--mono);font-size:10.5px;fill:var(--ink-2);">× W_lmᵀ [2048×248320]</text>
            <rect class="n-teal" x="492" y="74" width="276" height="44" rx="7" stroke-width="1.6" />
            <text class="svg-title" x="630" y="93" text-anchor="middle" style="font-size:12px;">LM Head → logits [1, 248320]</text>
            <text class="svg-sub" x="630" y="109" text-anchor="middle" style="font-size:10.5px;">采样得到下一枚 token C</text>
          </svg>`,
    sampling: `<svg class="attention-svg" viewBox="0 0 880 318" role="img" aria-label="采样连续流程图：logits [1, 248320] 屏蔽无效位后分两条路径——贪心解码直接 argmax，随机采样经温度缩放、Top-K/Top-P 过滤、Softmax 转概率后抽样，汇合输出 token C [1]">
            <defs>
              <marker id="smpTealArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#0d9488" />
              </marker>
              <marker id="smpVioletArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#7c3aed" />
              </marker>
              <marker id="smpSlateArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="#475569" />
              </marker>
            </defs>

            <!-- Input frame -->
            <rect x="14" y="14" width="166" height="290" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="26" y="34" style="font-weight:700;fill:var(--ink-2);font-size:10.5px;">输入（来自 LM Head）</text>

            <rect class="n-slate" x="26" y="122" width="142" height="58" rx="7" stroke-width="1.6" />
            <text class="svg-title" x="97" y="145" text-anchor="middle" style="font-size:11.5px;">logits</text>
            <text class="svg-sub" x="97" y="162" text-anchor="middle" style="font-family:var(--mono);font-size:10px;">[1, 248320]</text>
            <text class="svg-sub" x="97" y="196" text-anchor="middle" style="font-size:9.5px;fill:var(--muted);">原始打分 (−∞, +∞)</text>
            <text class="svg-sub" x="97" y="211" text-anchor="middle" style="font-size:9.5px;fill:var(--muted);">第 i 位 = token_id i</text>
            <text class="svg-sub" x="97" y="226" text-anchor="middle" style="font-size:9.2px;fill:var(--muted);">padding 位先置 −∞</text>

            <!-- Split lines -->
            <circle cx="204" cy="151" r="3.5" fill="#475569" />
            <path d="M 168 151 L 204 151" fill="none" stroke="#475569" stroke-width="1.6" />

            <!-- Top branch: Greedy (T = 0) -->
            <path d="M 204 151 L 204 78 L 246 78" fill="none" stroke="#475569" stroke-width="1.6" marker-end="url(#smpSlateArr)" />
            <rect x="234" y="28" width="466" height="96" rx="10" fill="rgba(241,245,249,0.45)" stroke="var(--bdr-strong)" stroke-width="1.1" stroke-dasharray="5 3" />
            <text class="svg-label" x="246" y="46" style="font-weight:700;fill:var(--ink-2);font-size:10px;">贪心解码（temperature = 0 · 确定性）</text>

            <rect class="n-slate" x="248" y="58" width="142" height="40" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="319" y="75" text-anchor="middle" style="font-size:11px;">argmax</text>
            <text class="svg-sub" x="319" y="90" text-anchor="middle" style="font-size:9.2px;">取最大分数下标</text>

            <path d="M 390 78 L 728 78 L 728 124" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#smpTealArr)" />
            <text class="svg-sub" x="556" y="71" text-anchor="middle" style="font-size:9.8px;fill:var(--muted);">无需 Softmax（不改变大小顺序），直接得到最高分 token_id</text>

            <!-- Bottom branch: Stochastic sampling (T > 0) -->
            <path d="M 204 151 L 204 226 L 246 226" fill="none" stroke="#7c3aed" stroke-width="1.6" marker-end="url(#smpVioletArr)" />
            <rect x="234" y="148" width="466" height="156" rx="10" fill="rgba(124,58,237,0.035)" stroke="var(--violet)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="246" y="168" style="font-weight:700;fill:var(--violet);font-size:10px;">随机采样（temperature &gt; 0）</text>

            <!-- ÷ Temperature -->
            <rect class="n-violet" x="248" y="198" width="88" height="56" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="292" y="220" text-anchor="middle" style="font-size:11px;">÷ T</text>
            <text class="svg-sub" x="292" y="236" text-anchor="middle" style="font-size:9.2px;">温度缩放</text>
            <text class="svg-sub" x="292" y="248" text-anchor="middle" style="font-size:8.4px;fill:var(--muted);">logits / T</text>
            <path d="M 336 226 L 356 226" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#smpVioletArr)" />

            <!-- Top-K / Top-P -->
            <rect class="n-violet" x="358" y="198" width="102" height="56" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="409" y="220" text-anchor="middle" style="font-size:10.5px;">Top-K / Top-P</text>
            <text class="svg-sub" x="409" y="236" text-anchor="middle" style="font-size:9.2px;">截断长尾</text>
            <text class="svg-sub" x="409" y="248" text-anchor="middle" style="font-size:8.4px;fill:var(--muted);">其余置 −∞</text>
            <path d="M 460 226 L 480 226" fill="none" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#smpVioletArr)" />

            <!-- Softmax -->
            <g data-concept="softmax" role="button" tabindex="0" style="cursor:pointer;">
              <rect class="n-violet" x="482" y="198" width="96" height="56" rx="7" stroke-width="1.7" />
              <text class="svg-title" x="530" y="220" text-anchor="middle" style="font-size:11px;text-decoration:underline;">Softmax</text>
              <text class="svg-sub" x="530" y="236" text-anchor="middle" style="font-size:9.2px;">转为概率</text>
              <text class="svg-sub" x="530" y="248" text-anchor="middle" style="font-family:var(--mono);font-size:8.4px;fill:var(--violet);">p∈(0,1), Σ=1</text>
            </g>
            <path d="M 578 226 L 598 226" fill="none" stroke="#0d9488" stroke-width="1.5" marker-end="url(#smpTealArr)" />

            <!-- Sample by prob -->
            <rect class="n-teal" x="600" y="198" width="88" height="56" rx="7" stroke-width="1.5" />
            <text class="svg-title" x="644" y="220" text-anchor="middle" style="font-size:10.5px;">按概率抽样</text>
            <text class="svg-sub" x="644" y="236" text-anchor="middle" style="font-size:9.2px;">multinomial</text>
            <text class="svg-sub" x="644" y="248" text-anchor="middle" style="font-family:var(--mono);font-size:8.4px;fill:#0f766e;">抽 1 个下标</text>

            <text class="svg-sub" x="466" y="282" text-anchor="middle" style="font-size:9.2px;fill:var(--muted);">T 越小越尖锐确定；T 越大越平缓发散（仅在 Softmax 之后才是真正的概率分布）</text>

            <!-- Merge to Output -->
            <path d="M 688 226 L 728 226 L 728 178" fill="none" stroke="#0d9488" stroke-width="1.7" marker-end="url(#smpTealArr)" />

            <!-- Output frame -->
            <rect x="712" y="14" width="154" height="290" rx="10" fill="rgba(241,245,249,0.55)" stroke="var(--bdr-strong)" stroke-width="1.2" stroke-dasharray="5 3" />
            <text class="svg-label" x="724" y="34" style="font-weight:700;fill:var(--ink-2);font-size:10.5px;">输出</text>

            <rect class="n-teal" x="722" y="126" width="134" height="50" rx="7" stroke-width="1.8" />
            <text class="svg-title" x="789" y="147" text-anchor="middle" style="font-size:11.5px;">token C [1]</text>
            <text class="svg-sub" x="789" y="164" text-anchor="middle" style="font-family:var(--mono);font-size:9.5px;">token_id ∈ [0,248319]</text>
            <text class="svg-sub" x="789" y="196" text-anchor="middle" style="font-size:9.2px;fill:var(--muted);">送回主模型</text>
            <text class="svg-sub" x="789" y="210" text-anchor="middle" style="font-size:9.2px;fill:var(--muted);">或 MTP 首步起草</text>
          </svg>`,
  });
})(window.Qwen4Flow);
