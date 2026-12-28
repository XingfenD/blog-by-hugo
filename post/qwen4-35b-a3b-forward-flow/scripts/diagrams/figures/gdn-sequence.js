(function (Q) {
  'use strict';
  const {add, box, edge, text, render} = Q.attentionSvg(
    'gdn-sequence', 'GDN 单头沿 token 序列更新状态',
    '我、爱、读、书依次更新同一个状态矩阵。每个新状态供当前位置读取，再传给下一位置。', 1000, 622
  );
  const digits = '₀₁₂₃₄';
  const stateX = i => 48 + 225*i;
  const down = (from, to, x, start, end, tone) =>
    edge(from, to, `M${x} ${start}V${end}`, tone);

  function stage(key, y, h, title, tone) {
    add(key, `<rect x="6" y="${y}" width="988" height="${h}" rx="11"
      fill="var(--${tone}-soft)" fill-opacity=".36" stroke="var(--${tone}-bdr)" stroke-dasharray="5 4"/>`
      + text(20, y+21, title, 'att-label att-'+tone, 'start'));
  }

  stage('input', 6, 218, '01 · 序列输入与投影', 'indigo');
  stage('cache', 238, 164, '02 · 递推', 'teal');
  stage('output', 416, 199, '03 · 用查询读取新状态', 'teal');

  box('project', 500, 124, 910, 'Q、K、V 投影 → ShortConv → SiLU → 分头（Q、K 再做 L2Norm）　｜　并行计算门控 α、β', '', 'indigo', null, 38);
  box('Y', 500, 582, 950, 'Y [4 × 128]　按行堆叠 y₁、y₂、y₃、y₄', '', 'teal', null, 40);

  function state(i) {
    const x = stateX(i), tone = i ? 'teal' : 'slate';
    add('s'+i, text(x, 279, 'S'+digits[i], 'svg-title') +
      text(x, 297, '[128×128]', 'svg-sub') +
      `<rect class="n-${tone}" x="${x-24}" y="307" width="48" height="48" rx="3"/>
       <path class="n-${tone}" style="fill:none;stroke-width:.8"
         d="M${x-12} 307v48 M${x} 307v48 M${x+12} 307v48 M${x-24} 319h48 M${x-24} 331h48 M${x-24} 343h48"/>`
      + (!i ? text(x, 377, '全零', 'svg-sub') : ''));
  }

  state(0);
  ['我','爱','读','书'].forEach((word, i) => {
    const t = i+1, n = digits[t], x = stateX(i)+112, sx = stateX(t);
    const input = 'input'+t, kv = 'kv'+t, gates = 'gates'+t, update = 'update'+t;
    box(input, x, 62, 198, `「${word}」　x${n}`, '1 × 2048', 'slate');
    down(input, 'project', x, 87, 104);
    box(kv, x-48, 184, 112, `k${n}、v${n}`, '1 × 128', 'indigo');
    box(gates, x+60, 184, 84, `α${n}、β${n}`, '1 × 1', 'violet');
    down('project', kv, x-48, 143, 158);
    down('project', gates, x+60, 143, 158, 'violet');

    state(t);
    box(update, x, 331, 138, 'Delta 状态更新', '', 'teal', 'gdn_delta', 48);
    down(kv, update, x-48, 209, 306);
    down(gates, update, x+60, 209, 306, 'violet');
    edge('s'+i, update, `M${stateX(i)+24} 331H${x-70}`, 'teal');
    edge(update, 's'+t, `M${x+69} 331H${sx-25}`, 'teal');

    box('q'+t, x, 479, 132, '投影查询 q'+n, '1 × 128', 'indigo');
    box('read'+t, sx, 479, 38, '×', '', 'teal');
    edge('q'+t, 'read'+t, `M${x+66} 479H${sx-20}`);
    down('s'+t, 'read'+t, sx, 355, 459, 'teal');
    down('read'+t, 'Y', sx, 498, 561, 'teal');
    add('y'+t, text(sx-10, 536, `y${n} [1 × 128]`, 'svg-sub', 'end'));
  });
  Q.diagrams.figures['gdn-sequence'] = render();
})(window.Qwen4Flow);
