(function (Q) {
  'use strict';
  Q.attentionSvg = function attentionSvg(id, title, desc, width, height) {
      const nodes = [], edges = [];
      const marker = id + '-arrow';
      const text = (x, y, label, cls, anchor = 'middle') =>
        `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anchor}">${label}</text>`;
      function add(key, content, concept) {
        const action = concept ? ` data-concept="${concept}" role="button" tabindex="0"` : '';
        nodes.push(`<g data-qa-node="${id}-${key}"${action}>${content}</g>`);
      }
      function box(key, x, y, w, name, shape, color, concept, h = 50) {
        const symbol = name === '×' || name === '⊙';
        const frame = symbol
          ? `<circle class="n-${color}" cx="${x}" cy="${y}" r="19"/>`
          : `<rect class="n-${color}" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="7"/>`;
        add(key, frame + text(x, y + (shape ? -4 : 5), name, symbol ? 'att-symbol' : 'svg-title')
          + (shape ? text(x, y+15, '['+shape+']', 'svg-sub') : ''), concept);
      }
      function edge(from, to, d, tone = 'muted') {
        const arrow = tone === 'muted' ? marker : marker + '-' + tone;
        const style = tone === 'muted' ? '' : ` style="stroke:var(--${tone})"${tone === 'violet' ? ' stroke-dasharray="5 4"' : ''}`;
        edges.push(`<path data-qa-edge="${id}-${from}-${to}" data-qa-from="${id}-${from}" data-qa-to="${id}-${to}"
          d="${d}" class="svg-edge"${style} marker-end="url(#${arrow})"/>`);
      }
      const line = (a,b,x,y,end) => edge(a,b,`M${x} ${y}H${end}`);
      const label = (x,y,s,color) => nodes.push(text(x,y,s,'att-label att-'+color,'start'));
      const render = (background = '') => `<svg class="attention-svg${background ? ' staged-flow' : ''}" viewBox="0 0 ${width} ${height}" role="group" aria-labelledby="${id}-title ${id}-desc">
        <title id="${id}-title">${title}</title><desc id="${id}-desc">${desc}</desc>
        <defs>${['muted','violet','teal'].map(tone => `<marker id="${tone === 'muted' ? marker : marker + '-' + tone}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path style="fill:var(--${tone})" d="M0 0L10 5L0 10Z"/></marker>`).join('')}</defs>
        ${background}${edges.join('')}${nodes.join('')}</svg>`;
      return {add, box, edge, line, label, text, render};
  };
})(window.Qwen4Flow);
