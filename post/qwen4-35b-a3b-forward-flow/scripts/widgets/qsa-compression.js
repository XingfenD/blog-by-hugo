(function (Q) {
  'use strict';
  const flows = Q.diagrams.flows;
  flows.qsa_block_group = `<div class="qc-demo">
    <div class="qc-tools"><strong>示例 · 新到的键</strong>
      <div class="qc-count"><button type="button" aria-label="减少一个键">−</button>
        <output></output><button type="button" aria-label="增加一个键">+</button></div>
    </div>
    <div class="qc-sequence" aria-live="polite"></div>
  </div>`;

  function groupDemo(root, state) {
    const [minus, plus] = root.querySelectorAll('button');
    const sequence = root.querySelector('.qc-sequence');
    function update(count) {
      state.count = count;
      minus.disabled = count === 1;
      plus.disabled = count === 6;
      root.querySelector('output').textContent = count + ' 个';
      const total = 2 + count;
      const cells = (start, n) => Array.from({length:n}, (_, i) =>
        start+i < total ? `<span>k${start+i}</span>` : '<span class="qc-empty">·</span>').join('');
      const block = b => {
        const filled = Math.min(4, total - 4*b);
        const label = filled === 4 ? `完整块 b${b}` : '尾块';
        return `<div class="qc-block" style="--tone:var(--${b ? 'violet' : 'indigo'})">
          <strong>${label} · ${filled}/4</strong>
          <div class="qc-keys">${cells(4*b,4)}</div>
        </div>`;
      };
      const result = b => {
        const missing = 4*(b+1) - total;
        return missing > 0
          ? `<div class="qc-wait">保留 ${4-missing} 个键 · 还差 ${missing} 个</div>`
          : `<button type="button" data-concept="qsa_avgpool" data-block="${b}" class="qc-pooled">
            <strong>AvgPool ↗</strong><span>1 × 128</span></button>`;
      };
      const second = total > 4;
      sequence.innerHTML = `
        <div class="qc-stage qc-source">
          <div style="grid-column:span 2"><strong>上次保留</strong><div class="qc-keys">${cells(0,2)}</div></div>
          <div style="grid-column:span ${count}"><strong>新到</strong><div class="qc-keys">${cells(2,count)}</div></div>
        </div>
        <div class="qc-down">↓　按位置接续 · 每个键 128 维</div>
        <div class="qc-stage qc-pair">${block(0)}${second ? block(1) : ''}</div>
        <div class="qc-pair qc-arrows"><span>↓</span>${second ? '<span>↓</span>' : ''}</div>
        <div class="qc-stage qc-pair qc-results">${result(0)}${second ? result(1) : ''}</div>`;
    }
    minus.onclick = () => update(state.count-1);
    plus.onclick = () => update(state.count+1);
    update(state.count ?? 4);
  }

  const samples = [
    [[0, [2,6,8,4]], [1, [7,1,5,3]], [2, [1,3,2,4]], [127, [9,4,8,7]]],
    [[0, [3,9,7,5]], [1, [4,6,8,2]], [2, [6,2,1,5]], [127, [5,3,1,3]]]
  ];
  const rows = values => values.map(v => `<span>${v}</span>`).join('');
  flows.qsa_avgpool = '<div class="qc-demo"></div>';

  function averageDemo(root, state) {
    const block = state.block === '1' ? 1 : 0;
    const keys = Array.from({length:4}, (_,i) => 'k'+(4*block+i));
    const columns = samples[block].map(([dim,values]) => ({
      dim, values, sum: values.reduce((s,v) => s+v, 0)
    }));
    root.innerHTML = `
      <div class="qc-tools"><strong>示例 · b${block} · 首位置 ${4*block}</strong><span>[4 × 128] → [1 × 128]</span></div>
      <div class="qc-matrix" style="--key-bg:var(--${block ? 'violet' : 'indigo'}-soft)">
        <div>${rows(['维度',...keys,'列和','b'+block])}</div>
        ${columns.map(({dim,values,sum}) =>
          (dim === 127 ? `<div>${rows(Array(7).fill('…'))}</div>` : '') +
          `<button type="button" aria-label="第 ${dim} 维">${rows([dim,...values,sum,sum/4])}</button>`
        ).join('')}
      </div>
      <output class="qc-equation" aria-live="polite"></output>`;
    const buttons = root.querySelectorAll('button');
    function select(i) {
      state.column = i;
      buttons.forEach((button,j) => button.setAttribute('aria-pressed', i === j));
      const {dim, values, sum} = columns[i];
      root.querySelector('output').innerHTML = `<strong>第 ${dim} 维</strong>
        <span>(${values.join(' + ')}) ÷ 4 = ${sum/4}</span>`;
    }
    buttons.forEach((button,i) => button.onclick = () => select(i));
    select(state.column ?? 0);
  }

  Q.initCompressionDemo = (root,state) => {
    if (state.id === 'qsa_block_group') groupDemo(root,state);
    else averageDemo(root,state);
  };
})(window.Qwen4Flow);
