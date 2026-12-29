(function (Q) {
  'use strict';
  const range = n => Array.from({length:n}, (_,i)=>i);
  const repeat = (n,fn) => range(n).map(fn).join('');
  const violet='violet', teal='teal', blue='indigo', gray='muted';
  const paint = tone => 'var(--'+tone+')';
  function cell(x,y,w,h,tone,alpha=.13) {
    return `<path class="qf-cell" d="M${x} ${y}h${w}v${h}h-${w}Z" fill="${paint(tone)}"
      fill-opacity="${alpha}" stroke="${paint(tone)}" stroke-opacity=".48" stroke-width=".9"/>`;
  }
  function ribbon(x,y,h,u,v,k,tone) {
    const mid=(x+u)/2;
    return `<path d="M${x} ${y}C${mid} ${y} ${mid} ${v} ${u} ${v}v${k}C${mid} ${v+k} ${mid} ${y+h} ${x} ${y+h}Z"
      fill="${paint(tone)}" fill-opacity=".16" stroke="${paint(tone)}" stroke-opacity=".35"/>`;
  }
  function grid(x,y,w,h,cols,rows,tone) {
    const d=repeat(cols-1,i=>'M'+(x+w*(i+1)/cols)+' '+y+'v'+h)+repeat(rows-1,i=>'M'+x+' '+(y+h*(i+1)/rows)+'h'+w);
    return cell(x,y,w,h,tone)+`<path d="${d}" stroke="${paint(tone)}" stroke-opacity=".45" stroke-width=".8"/>`;
  }
  function define(id,height,draw) {
    Q.diagrams.flows[id] = s => {
      const info=Q.concepts[id];
      const {add,edge,text,box,render}=Q.attentionSvg(id,info.title,info.desc,960,height);
      const title=(x,y,v)=>text(x,y,v,'svg-title');
      const sub=(x,y,v)=>text(x,y,v,'svg-sub');
      const val=(x,y,v)=>text(x,y,v,'flow-value');
      const stages=[];
      function stage(x,y,w,h,label,tone=blue) {
        stages.push(`<g class="flow-stage" style="color:${paint(tone)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>
          <text x="${x+14}" y="${y+24}">${label}</text></g>`);
      }
      function op(key,x,y,w,name,concept,tone=blue) {
        box(key,x,y,w,name,'',tone,concept,34);
      }
      function dot(key,x,y,label='×',tone=blue) {
        add(key,`<circle cx="${x}" cy="${y}" r="17" class="n-${tone}"/>`+text(x,y+6,label,'att-symbol'));
      }
      draw({add,edge,title,sub,val,stage,op,dot},s);
      return render(stages.join(''));
    };
  }

  Q.bindOperatorHighlights = (figure, attribute) => {
    const selector='['+attribute+']';
    const rows = figure.querySelectorAll(selector);
    if (!rows.length) return;
    let active;
    const highlight = position => {
      if (active === position) return;
      active = position;
      rows.forEach(row => {
        row.classList.toggle('qf-match',row.getAttribute(attribute) === position);
        row.classList.toggle('qf-dim',position != null && row.getAttribute(attribute) !== position);
      });
    };
    figure.onpointerover = e => highlight(e.target.closest(selector)?.getAttribute(attribute));
    figure.onpointerleave = () => highlight();
  };
  Q.operatorSvg = {define, paint, range, repeat, violet, teal, blue, gray, cell, ribbon, grid};
})(window.Qwen4Flow);
