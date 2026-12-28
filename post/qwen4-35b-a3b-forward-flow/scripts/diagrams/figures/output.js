(function (Q) {
  'use strict';
  const {add, box, edge, text, render} = Q.attentionSvg('output', 'Layer 39 → 最终混合器 → LM Head 与 MTP',
    'Layer 39 依次经过 attn_hc、QSA、mlp_hc 和 MoE，再由最终混合器写回。左侧读出一路完成采样，右侧保留四路，与采样得到的 token 一同送入 MTP。', 900, 1074);

  // Match the three incoming lanes and stream order in the Qwen4 half of §2.3.
  const streams = ['#2563eb', '#ea580c', '#16a34a', '#e11d48'];
  const label = (x, y, value, color = 'muted', weight = 500) =>
    `<text x="${x}" y="${y}" style="font-size:13px;fill:var(--${color});font-weight:${weight}">${value}</text>`;
  const frame = (y, height, title) => `
    <rect x="10" y="${y}" width="880" height="${height}" rx="12" fill="none"
      stroke="var(--bdr-strong)" stroke-dasharray="6 5"/>
    ${label(24, y+23, title, 'muted', 700)}`;

  const background = `
    <defs>${streams.map((color,i) => `
      <marker id="out-stream-${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">
        <path style="fill:${color}" d="M1 1.5L9 5L1 8.5Z"/>
      </marker>`).join('')}
    </defs>
    ${frame(48, 449, 'Layer 39')}
    ${frame(546, 141, '最终混合器')}
    ${frame(900, 160, 'MTP · 可选')}
    ${[105, 330, 593].map(y => `
      <rect x="108" y="${y-29}" width="684" height="108" rx="10" fill="rgba(99,102,241,.03)"
        stroke="var(--indigo)" stroke-dasharray="6 5"/>`).join('')}`;

  // Each read taps the four streams without consuming them.
  function mixer(prefix, y, next, end, concept) {
    const write = prefix+'write', read = prefix+'read', state = prefix+'state';
    if (concept) add(prefix+'name', label(25, y+31, concept, 'indigo', 700));
    box(write, 450, y, 660, 'H_combine', '', 'violet', concept, 34);
    box(read, 341, y+51, 442, 'H_mix', '', 'teal', concept, 34);
    edge(state, read, `M672 ${y+51}H564`);
    add(state, streams.map((color, i) => {
      const x = 630 + 14*i;
      return stream(x, i, write, next, y+17, end)
        + `<circle cx="${x}" cy="${y+51}" r="3.5" style="fill:${color};stroke:none"/>`;
    }).join('') + label(570, y+41, '只读 h′', 'muted', 700)
      + label(687, y+55, 'h′ [T, 4, 2048]'));
  }
  function stream(x, i, from, to, start, end) {
    return `<path data-qa-edge="output-${from}-${to}-${i}" data-qa-from="output-${from}" data-qa-to="output-${to}"
      d="M${x} ${start}V${end}" stroke="${streams[i]}" stroke-width="2" marker-end="url(#out-stream-${i})"/>`;
  }

  add('prev', label(16, 27, '来自 Layer 38', 'muted', 700) +
    label(214, 27, 'mlp_out [T, 2048]', 'teal', 700));
  add('prev-s', label(442, 27, 'inj_mlp [T, 4]', 'violet'));
  add('hidden', label(687, 27, 'hidden_states [T, 4, 2048]') +
    streams.map((_, i) => stream(630+14*i, i, 'hidden', 'attn-write', 8, 87)).join(''));
  edge('prev','attn-write','M202 8V87','teal');
  edge('prev-s','attn-write','M430 8V87','violet');

  mixer('attn-', 105, 'mlp-write', 312, 'attn_hc');
  edge('attn-read','qsa','M202 173V210');
  add('attn-input', label(214, 202, 'block_input [T, 2048]'));
  add('qsa', `<a href="#p4-1" aria-label="查看第四章 QSA 稀疏注意力">
    <rect class="n-teal" x="109" y="211" width="186" height="38" rx="7"/>
    ${text(202,235,'QSA 稀疏注意力','svg-title')}</a>`);
  edge('qsa','mlp-write','M202 249V312','teal');
  add('attn-output', label(214, 282, 'attn_out [T, 2048]', 'teal', 700));
  edge('attn-read','mlp-write','M430 173V312','violet');
  add('attn-s', label(442, 235, 'inj_attn [T, 4]', 'violet'));

  mixer('mlp-', 330, 'write', 575, 'mlp_hc');
  edge('mlp-read','mlp','M202 398V434');
  add('mlp-input', label(214, 426, 'block_input [T, 2048]'));
  box('mlp', 202, 454, 186, 'MoE', '', 'teal', 'moe_block', 38);
  add('s', label(442, 462, 'inj_mlp [T, 4]', 'violet'));
  add('mlp-label', label(214, 526, 'mlp_out [T, 2048]', 'teal', 700));
  edge('mlp','write','M202 473V575','teal');
  edge('mlp-read','write','M430 398V575','violet');

  mixer('', 593, 'buffer', 773);
  add('multi', label(687, 737, 'multi_hidden [T, 4, 2048]'));
  edge('read','select','M202 661V716');
  add('sample', label(214, 706, 'sample_hidden_states [T, 2048]'));
  box('select', 202, 733, 212, '取最后一个位置', '', 'slate', 'select_last_pos', 32);
  edge('select','head','M202 749V773');
  add('row', label(214, 767, 'X [1, 2048]'));
  box('head', 202, 792, 212, 'LM Head', '', 'teal', null, 36);
  add('weight', text(412, 783, 'W_lmᵀ', 'svg-title') + text(412, 802, '[2048×248320]', 'svg-sub'));
  edge('weight','head','M350 792H309');
  edge('head','token','M202 810V845');
  add('logits', label(214, 833, 'logits [1, 248320]'));
  box('token', 202, 864, 212, '采样', '', 'teal', 'sampling', 36);

  box('buffer', 651, 792, 264, '展平 · 写入 MTP 缓冲区', '', 'teal', null, 36);
  edge('buffer','pick','M651 810V845','teal');
  add('flat', label(663, 833, '[T, 8192]', 'teal'));
  box('pick', 651, 864, 264, '取对应行 · 恢复四路', '', 'slate', null, 36);
  edge('pick','draft','M651 882V945','teal');
  add('draft-state', label(663, 929, 'h′ [1, 4, 2048]', 'teal'));
  edge('token','draft','M202 882V945');
  add('input-id', label(214, 929, 'token C [1]'));
  add('draft', `<a href="#mtp-arch">
    <rect class="n-teal" x="120" y="946" width="660" height="36" rx="7"/>
    ${text(450, 969, 'MTP 首步 · 起草', 'svg-title')}</a>`);
  edge('draft','candidate','M202 982V1007','teal');
  box('candidate', 202, 1025, 164, '候选 D [1]', '', 'teal', null, 34);
  edge('draft','next','M651 982V1007','teal');
  box('next', 651, 1025, 258, '下一步四路状态 [1, 4, 2048]', '', 'teal', null, 34);
  Q.diagrams.figures.output = render(background);
})(window.Qwen4Flow);
