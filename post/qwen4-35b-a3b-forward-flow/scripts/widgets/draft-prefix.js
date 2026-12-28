(function () {
  'use strict';
  const demo = document.getElementById('draft-prefix');
  const candidates = ['D', 'E', 'F'];
  function show(count) {
    const accepted = candidates.slice(0, count);
    const rejected = candidates.slice(count);
    const next = rejected.length ? 'X' : 'G';
    const committed = [...accepted, next];
    const history = ['B', 'C', ...accepted].slice(-2);
    demo.querySelectorAll('button').forEach((button, i) => {
      button.setAttribute('aria-pressed', String(i === count));
    });
    const status = rejected.length
      ? `在 ${rejected[0]} 处拒绝，丢弃 ${rejected.join('、')}，补采 X。`
      : '三枚草稿全部通过，主模型再采样 G。';
    demo.querySelector('[role="status"]').textContent =
      `${status}本轮提交 ${committed.join('、')}。下一轮处理 ${next} 时，前两个 token 为 ${history.join('、')}，因此查表使用 ${history[1]}${next} 和 ${history.join('')}${next}。`;
  }
  demo.querySelectorAll('button').forEach((button, i) => {
    button.addEventListener('click', () => show(i));
  });
  show(1);
})();
