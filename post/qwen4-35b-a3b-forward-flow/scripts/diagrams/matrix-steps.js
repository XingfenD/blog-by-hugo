(function (Q) {
  'use strict';
  const links = {
    ShortConv: 'gdn_short_conv', SiLU: 'silu', L2Norm: 'l2norm',
    Softplus: 'softplus', Exp: 'exp', Softmax: 'softmax',
    RMSNorm: 'hc_rmsnorm', Sigmoid: 'sigmoid', ReLU: 'relu',
    '分头': 'split_heads', '合并头': 'merge_heads',
    '转置': 'transpose', '转置 K[S_i]': 'transpose',
    PRoPE: 'prope', '接续分块': 'qsa_block_group', AvgPool: 'qsa_avgpool',
    '因果掩码': 'qsa_causal_mask', 'Top-K': 'qsa_topk_select',
    '展开块号': 'qsa_expand_blocks', '取键': 'qsa_gather_kv',
    '取值': 'qsa_gather_kv', 's_i ÷ √256': 'qsa_attn_scale'
  };

  // Each chain reuses its input node. A second input joins the operator vertically.
  Q.matrixSteps = function matrixSteps(id, height, draw, stages = []) {
    const {title, desc} = Q.concepts[id];
    const {add, box, edge, text, render} = Q.attentionSvg(id, title, desc, 960, height);
    const background = stages.map(([left, right, title, tone = 'indigo']) => `
      <g class="flow-stage" style="color:var(--${tone})">
        <rect x="${left}" y="4" width="${right-left}" height="${height-8}" rx="12"/>
        <text x="${left+16}" y="29">${title}</text>
      </g>`).join('');

    function tensor(key, x, y, name, shape, color = 'slate') {
      if (background && name.startsWith('W_')) {
        add(key, `<g transform="translate(${x} ${y})">
          <rect class="n-indigo" x="-22" y="-13" width="44" height="26" rx="3"/>
          <path class="matrix-grid n-indigo" d="M-11 -13v26 M0 -13v26 M11 -13v26 M-22 -4h44 M-22 4h44"/>
          ${text(31,-2,name,'svg-title','start')}${text(31,14,'['+shape+']','svg-sub','start')}
        </g>`);
        return {key, x, y, r:22, top:14, bottom:14};
      }
      const row = shape.startsWith('1×'), h = row ? 12 : 28;
      let grid = '';
      for (let i = 1; i < 8; i++) grid += `M${x-40+i*10} ${y-h/2}v${h}`;
      if (!row) for (let i = -1; i <= 1; i++) grid += `M${x-40} ${y+i*7}h80`;
      add(key, text(x, y-h/2-8, name, 'svg-title') +
        `<rect class="n-${color}" x="${x-40}" y="${y-h/2}" width="80" height="${h}" rx="2"/>
         <path class="n-${color} matrix-grid" style="fill:none;stroke-width:.75" d="${grid}"/>` +
        text(x, y+h/2+18, '['+shape+']', 'svg-sub'));
      return {key, x, y, r:40, top:h/2+26, bottom:h/2+24};
    }

    function strip(key, x, y, label, cells, shape, color) {
      const width = 156 / cells.length;
      const values = cells.map((value, i) => {
        const left = x - 78 + i * width;
        return `<rect class="n-${color}" x="${left+1}" y="${y-16}" width="${width-2}" height="32" rx="4"/>`
          + text(left+width/2, y+5, value, 'flow-value');
      }).join('');
      add(key, text(x, y-26, label, 'svg-title') + values + text(x, y+36, '['+shape+']', 'svg-sub'));
      return {key, x, y, r:78, top:42, bottom:40};
    }

    function op(key, x, y, name, shape = '', color = 'indigo', width = 100) {
      const binary = ['×','⊙','+','∪'].includes(name);
      if (binary) {
        add(key, `<circle class="n-${color}" cx="${x}" cy="${y}" r="19"/>` +
          text(x, y+6, name, 'att-symbol'));
      } else {
        box(key, x, y, width, name, shape, color, links[name], shape ? 50 : 38);
      }
      const half = shape ? 25 : 19;
      return {key, x, y, r:binary ? 19 : width/2, top:half, bottom:half};
    }

    function chain(tone, ...nodes) {
      nodes.slice(1).forEach((b, i) => {
        const a = nodes[i], start = a.x+a.r, dir = Math.sign(b.y-a.y);
        const bend = dir ? `H${start+20}V${b.y}` : '';
        edge(a.key, b.key, `M${start} ${a.y+dir*9}${bend}H${b.x-b.r-1}`, tone);
      });
    }
    function feed(a, b, tone) {
      const down = a.y < b.y;
      const from = down ? a.y+a.bottom : a.y-a.top;
      const to = down ? b.y-b.top-1 : b.y+b.bottom+1;
      edge(a.key, b.key, `M${a.x} ${from}V${to}`, tone);
    }
    draw({tensor, strip, op, chain, feed, add, text});
    return render(background);
  };
})(window.Qwen4Flow);
