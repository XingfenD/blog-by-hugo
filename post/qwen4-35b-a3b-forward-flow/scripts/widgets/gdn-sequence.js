(function (Q) {
  'use strict';
  // Each position shares q and k. Each V head has its own [v, alpha, beta].
  const tokens = [
    {word:'我', q:[1,0], k:[1,0], heads:[[[2,1],0.9,0.5], [[1,2],0.8,0.75]]},
    {word:'爱', q:[0.6,0.8], k:[0,1], heads:[[[1,2],0.8,0.5], [[2,0],0.6,0.5]]},
    {word:'读', q:[1,0], k:[1,0], heads:[[[0,1],0.5,0.75], [[1,0],0.8,0.5]]},
    {word:'书', q:[0,1], k:[0.6,0.8], heads:[[[1,0],0.8,0.5], [[0,1],0.5,0.8]]}
  ];
  const read = (x, s) => s[0].map((_, j) => x[0]*s[0][j] + x[1]*s[1][j]);
  function replay(head) {
    let state = [[0,0],[0,0]];
    return tokens.map(({q,k,heads}) => {
      const [v,alpha,beta] = heads[head];
      const prev = state;
      const decayed = prev.map(row => row.map(x => x*alpha));
      const prediction = read(k, decayed);
      const error = v.map((x,j) => x - prediction[j]);
      const delta = k.map(x => error.map(e => beta*x*e));
      state = decayed.map((row,r) => row.map((x,c) => x + delta[r][c]));
      const y = read(q, state).map(v => v / Math.sqrt(128));
      return {prev, decayed, prediction, error, delta, state, y};
    });
  }
  const fmt = x => String(Number(x.toFixed(3)));
  const vector = x => '['+x.map(fmt).join(', ')+']';
  const name = i => 'S'+'₀₁₂₃₄'[i];
  function matrix(label, values, tone = '') {
    return `<div class="gs-item ${tone}"><strong>${label}</strong>
      <div class="gs-matrix">${values.flat().map(x => `<span>${fmt(x)}</span>`).join('')}</div></div>`;
  }

  const frames = [replay(0), replay(1)];
  // The §3.2 player and the operator diagrams use exactly the same recurrence.
  const selected = {head:0, index:3};
  Q.selectGdnStep = source => {
    const step = /^gdn-sequence-update([1-4])$/.exec(source);
    if (step) selected.index = Number(step[1])-1;
  };
  Q.gdnFlowState = () => {
    const {head,index} = selected;
    const {word,q,k,heads} = tokens[index];
    const [v,alpha,beta] = heads[head];
    return {...frames[head][index], word, q, k, v, alpha, beta, head, index, fmt, name};
  };
  Q.gdnFlowControls = () => `<div class="gd-controls">
    <strong>示例 2×2 · 实际每头 128×128</strong>
    <div role="group" aria-label="当前 token">${tokens.map(({word},i) =>
      `<button type="button" class="sc-btn" data-index="${i}" aria-pressed="${i===selected.index}">${word}</button>`).join('')}</div>
    <div role="group" aria-label="同组 V 头">${['A','B'].map((letter,h) =>
      `<button type="button" class="sc-btn" data-head="${h}" aria-pressed="${h===selected.head}">V 头 ${letter}</button>`).join('')}</div>
  </div>`;
  Q.bindGdnControls = (root, diagram) => {
    const controls=root.querySelector('.gd-controls');
    if(!controls) return;
    controls.onclick = event => {
      const button=event.target.closest('button');
      if(!button) return;
      const field=button.hasAttribute('data-head')?'head':'index';
      selected[field]=Number(button.dataset[field]);
      for(const item of button.parentNode.children) item.setAttribute('aria-pressed',item===button);
      root.querySelector('.flow-figure').innerHTML=diagram(Q.gdnFlowState());
    };
  };

  Q.initGdnSequence = function () {
    const section = document.querySelector('.gdn-sequence');
    const demo = document.getElementById('gs-demo');
    let head = 0, index = 0;
    section.querySelector('.gs-switch').addEventListener('click', event => {
      const selected = event.target.closest('button');
      if (!selected) return;
      for (const button of event.currentTarget.querySelectorAll('button')) {
        button.setAttribute('aria-pressed', button === selected);
        document.getElementById(button.getAttribute('aria-controls')).hidden = button !== selected;
      }
    });
    demo.querySelector('.gs-tokens').innerHTML = tokens.map(({word},i) =>
      `<button data-token="${i}"><b>${word}</b>${name(i)} → ${name(i+1)}</button>`).join('');

    function render() {
      const {q,k,heads,word} = tokens[index];
      const [v,alpha,beta] = heads[head];
      const {prev,decayed,prediction,error,delta,state,y} = frames[head][index];
      for (const button of demo.querySelectorAll('button')) {
        const {step,token,head:h} = button.dataset;
        if (step) button.disabled = !tokens[index + Number(step)];
        else button.setAttribute('aria-pressed', token !== undefined ? index === Number(token) : head === Number(h));
      }
      demo.querySelector('.gs-result').innerHTML = `
        <div class="gs-path">
          ${matrix('读入 '+name(index), prev)}
          <span class="gs-scale">× ${alpha}</span>
          ${matrix('衰减后 S̃', decayed)}
          <b>+</b>
          ${matrix('修正 β kᵀe', delta, 'gs-update')}
          <b>=</b>
          ${matrix('写回 '+name(index+1), state, 'gs-new')}
        </div>
        <div class="gs-values">
          <span>共享 q = ${vector(q)}　k = ${vector(k)}</span>
          <span>v = ${vector(v)}　α = ${alpha}　β = ${beta}</span>
          <span>预测 v̂ = k S̃ = ${vector(prediction)}</span>
          <span>差值 e = v − v̂ = ${vector(error)}</span>
        </div>
        <div class="gs-note"><strong>「${word}」的输出 y = (q / √128) ${name(index+1)} = ${vector(y)}</strong>　
          ${index ? '读入「'+tokens[index-1].word+'」写回的 '+name(index) : '从全零的 S₀ 开始'}，将 ${name(index+1)} 留给${tokens[index+1] ? '「'+tokens[index+1].word+'」' : '下一个 token'}。</div>`;
    }
    demo.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || button.disabled) return;
      const {step,token,head:h} = button.dataset;
      if (step) index += Number(step);
      else if (token !== undefined) index = Number(token);
      else head = Number(h);
      render();
      if (button.disabled) demo.querySelector('[data-token][aria-pressed="true"]').focus({preventScroll:true});
    });
    render();
  };
})(window.Qwen4Flow);
