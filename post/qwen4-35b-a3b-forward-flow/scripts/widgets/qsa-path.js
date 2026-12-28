(function (Q) {
  'use strict';
  // Shared only for this page load. The example keeps block scores fixed as i changes.
  const state = {i:13, budget:2, head:3, gate:1, mode:0, block:1};
  const tones = ['indigo','violet','teal','amber'];
  const range = n => Array.from({length:n}, (_,i) => i);
  const sum = a => a.reduce((s,v) => s+v,0);
  const raw = [[-1, 5, 3, 1], [1, -2, 2, 0], [3, 2, -1, 2], [2, -1, 1, 3]];
  const blocks = raw.map((values,b) => ({
    b, values, score:sum(values.map(v => Math.max(0,v))),
    positions:range(4).map(j => b*4+j)
  }));
  function selection(i = state.i) {
    const n = i+1, complete = Math.floor(n/4);
    const ranked = blocks.slice(0,complete).sort((a,b) => b.score-a.score);
    const chosen = ranked.slice(0,state.budget);
    const tail = range(n%4).map(j => complete*4+j);
    const ids = chosen.flatMap(x => x.positions).concat(tail);
    return {...state, i, complete, ranked, chosen, tail, ids, kv:Math.floor(state.head/8)};
  }
  const stage = html => `<div class="qc-stage">${html}</div>`;
  const arrow = (label, concept) => `<div class="qc-down">↓　${concept
    ? `<button class="qp-link" type="button" data-concept="${concept}">${label} ↗</button>`
    : label}</div>`;
  const result = html => `<div class="qc-equation">${html}</div>`;
  const row = (name, cells, block) => `<div class="qp-row"><strong>${name}</strong>${cells.map((v,j) =>
    `<span style="--tone:var(--${tones[block ?? j]})">${v}</span>`).join('')}</div>`;
  const headers = () => row('块号',blocks.map(x=>'b'+x.b));
  const scores = s => row('掩码后',blocks.map(x=>x.b<s.complete ? x.score : '−∞'));
  const tokens = s => `<div class="qp-tokens">${blocks.map(x => {
    const picked = s.chosen.includes(x);
    return `<div style="--tone:var(--${tones[x.b]})"><strong>b${x.b}</strong><div>${x.positions.map(p =>
      `<span class="${p>s.i ? 'future' : picked ? 'picked' : s.tail.includes(p) ? 'tail' : 'skip'}">${p}</span>`).join('')}</div>
      <small>${picked ? '入选' : x.b<s.complete ? '落选' : x.b===s.complete && s.tail.length ? '尾部' : '未来'}</small></div>`;
  }).join('')}</div>`;
  const indices = s => result(`<b>Sᵢ</b><span>[${s.ids.join(', ')}]</span>`);
  function score(s) {
    return stage(headers()+range(4).map(h => row('头 '+h,blocks.map(x => {
      const v=x.values[h];
      return v<0 ? `<del>${v}</del> → 0` : v;
    }))).join('')) + arrow('ReLU 后按列求和，屏蔽未来块','qsa_causal_mask') +
      stage(row('合计',blocks.map(x=>x.score))+row('块尾',blocks.map(x=>x.positions[3]))+scores(s));
  }
  function mask(s) {
    return stage(headers()+row('得分',blocks.map(x=>x.score))+row('块尾',blocks.map(x=>x.positions[3]))) +
      arrow('块尾 ≤ '+s.i) + stage(row('可见',blocks.map(x=>x.b<s.complete?'是':'否'))+scores(s)) +
      arrow('尾部单独保留','qsa_expand_blocks') + result(`${s.complete} 个完整块　尾部 [${s.tail.join(', ')}]`);
  }
  function top(s) {
    const slots = range(Math.min(4,s.budget)).map(j => s.chosen[j]?.b ?? '−1');
    return stage(headers()+scores(s)) + arrow('仅对可见块降序排列') +
      stage(`<div class="qp-rank">${s.ranked.map((x,j) =>
        `<span class="${j<s.budget?'on':''}">b${x.b} · ${x.score} 分</span>`).join('') || '暂无完整块'}</div>`) +
      arrow('写入块号 · '+(s.budget===512?'缓冲区前 4 项':'示例 2 个槽位')) +
      result(`<span>[${slots.join(', ')}]</span>　有效 ${s.chosen.length} 块`);
  }
  function choose(s) {
    return stage(headers()+scores(s)) + arrow('Top-K · 保留 '+s.chosen.length+' 个完整块','qsa_topk_select') +
      stage(tokens(s)) + arrow('按得分顺序展开，再接尾部','qsa_expand_blocks') + indices(s);
  }
  function heads(s) {
    return `<div class="qp-heads">${[0,1].map(k =>
      `<div class="${k===s.kv?'on':''}"><div>${range(8).map(j => {
        const h=k*8+j;
        return `<span class="${h===s.head?'active':''}">${h}</span>`;
      }).join('')}</div>↓<br>KV 头 ${k}</div>`).join('')}</div>`;
  }
  function projection(s) {
    return stage('Q [16 × 256]'+heads(s))+arrow('8 个查询头共享一组键和值')+
      result(`Q${s.head} → K${s.kv}、V${s.kv}　每头 256 维`);
  }
  function gather(s) {
    return stage(tokens(s))+arrow(`读取 KV 头 ${s.kv} · 跳过落选位置`)+indices(s)+
      arrow('同一组下标，分别按行读取','qsa_core_attn')+
      stage(['K','V'].map(name=>`<div class="qp-read"><b>${name}</b>${s.ids.map(p =>
        `<span style="--tone:var(--${tones[Math.floor(p/4)]})">${name}${p}</span>`).join('')}</div>`).join(''))+
      result(`K[Sᵢ]、V[Sᵢ]　各 [${s.ids.length} × 256]`);
  }
  function softmax(values) {
    const max=Math.max(...values), exps=values.map(x=>Math.exp(x-max)), total=sum(exps);
    return exps.map(x=>x/total);
  }
  function attention(s) {
    // Illustration of one output coordinate. Inputs are synthetic, not model traces.
    const dots=s.ids.map(p=>((p*7+s.head*3)%17-8)*4);
    const values=s.ids.map(p=>((p*3+s.kv)%9-4)/2);
    const weights=softmax(dots.map(x=>x/16));
    return {dots, values, weights, output:sum(weights.map((w,j)=>w*values[j]))};
  }
  function weightsTable(s, scale) {
    const {dots,values,weights,output}=attention(s), unscaled=softmax(dots);
    const bar = w => `<span class="qp-bar" style="--w:${100*w}%">${(w*100).toFixed(1)}%</span>`;
    const labels=scale ? ['位置','点积','÷16','原权重','缩放后'] : ['位置','点积÷16','权重','V₀','贡献'];
    const table=`<div class="qp-table"><div>${labels.map(l=>'<b>'+l+'</b>').join('')}</div>${s.ids.map((p,j)=>
      `<div><strong>${p}</strong>${scale ? `<span>${dots[j]}</span><span>${dots[j]/16}</span>${bar(unscaled[j])}${bar(weights[j])}` :
        `<span>${dots[j]/16}</span>${bar(weights[j])}<span>${values[j]}</span><span>${(weights[j]*values[j]).toFixed(3)}</span>`}</div>`).join('')}</div>`;
    const pct=w=>(100*Math.max(...w)).toFixed(1)+'%';
    return stage(table)+arrow(scale?'Softmax 最大权重对比':'逐位置求和 · 第 0 维')+
      result(scale ? `未缩放 ${pct(unscaled)} → 缩放后 ${pct(weights)}` : `O[${s.head}, 0] ≈ ${output.toFixed(4)}`);
  }
  function output(s) {
    const value=attention(s).output, gate=1/(1+Math.exp(-s.gate));
    return stage(heads(s))+arrow('第 0 维 · Sigmoid('+s.gate+') ≈ '+gate.toFixed(3))+
      result(`${value.toFixed(4)} × ${gate.toFixed(3)} ≈ ${(value*gate).toFixed(4)}`)+
      arrow('16 × 256 → 4096 · 合并头')+stage(`展平下标 ${s.head} × 256 + 0 = ${s.head*256}`)+
      arrow('乘 Wₒ [4096 × 2048]')+result('attn_out [1 × 2048]');
  }
  function rotation(s) {
    const width=s.mode>=2 ? 256 : 128, p=s.mode===1 ? s.block*4 : s.i;
    const x=Math.cos(p),y=Math.sin(p);
    return stage(`<div class="qp-width" style="grid-template-columns:64fr ${width-64}fr"><b>旋转 64</b><b>保留 ${width-64}</b></div>`)+
      arrow('示例频率 1 rad / 位置 · p = '+p)+
      stage(`<div class="qp-rotation"><div class="qp-circle"><i style="transform:rotate(${-p}rad)"></i></div>
      <div>一对通道 (1, 0)<br>↓　旋转 ${p} rad<br>(${x.toFixed(3)}, ${y.toFixed(3)})</div></div>`)+
      arrow('拼回未旋转通道')+result(`输出 [1 × ${width}]　旋转比例 ${6400/width}%`);
  }

  // Each row uses the same selection logic as Top-K, gather and attention.
  // vLLM qsa_selected_tokens computes these logical positions on demand.
  function indexMatrix(root, entry) {
    root.innerHTML = `
      <div class="qp-controls"><strong>示例 · T = 16</strong>
        <label>Top-K<select name="budget"><option value="2">演示 K=2</option><option value="512">模型 K=512</option></select></label>
        <span>每块 4 个位置 · 虚线为尾部 · −1 为空槽</span>
      </div>
      <div class="si-axes">
        <span><b>纵轴 i</b>：查询 token 位置（0–15，共 T 个）</span>
        <span><b>横轴 j</b>：稀疏筛选后留下的 K/V token（共 M 个）</span>
        <span><b>格内值 p</b>：原序列 token 下标</span>
        <span><b>Mᵢ</b>：该行有效 token 数</span>
      </div>
      <div class="si-scroll"><table aria-label="每行一个查询，每列一个读取槽位"></table></div>
      <div class="si-detail" aria-live="polite"></div>
      <div class="si-note">T 是查询行数。每行最多 512 个完整块和 3 个尾部位置，共 2051 个位置。vLLM 保存块号，读取时即时展开 S。</div>`;
    const table = root.querySelector('table');
    const budget = root.querySelector('select');
    budget.value = state.budget;
    const detail = root.querySelector('.si-detail');
    const tone = p => 'var(--'+tones[Math.floor(p/4)]+')';
    function draw() {
      const rows = range(16).map(i=>selection(i));
      const width = Math.max(...rows.map(r=>r.ids.length));
      table.innerHTML = `<thead><tr><th scope="col" title="行 i 为查询位置，列 j 为读取槽位">i ＼ j</th>${range(width).map(j=>
        `<th scope="col">j=${j}</th>`).join('')}<th scope="col" title="第 i 行有效位置数">Mᵢ</th></tr></thead>
        <tbody>${rows.map(({i,ids,tail})=>`<tr><th scope="row">i=${i}</th>${range(width).map(j=>{
          const p=ids[j];
          if(p===undefined) return '<td class="si-blank">−1</td>';
          return `<td><button type="button" data-i="${i}" data-j="${j}" style="--pos:${tone(p)}"
            class="${tail.includes(p)?'si-tail':''}" aria-label="查询 ${i}，槽位 ${j}，位置 ${p}">${p}</button></td>`;
        }).join('')}<td>${ids.length}</td></tr>`).join('')}</tbody>`;
      select(state.i,Math.min(entry.slot ?? 4,rows[state.i].ids.length-1));
      const scroll=table.parentElement;
      const active=table.querySelector('[aria-pressed=true]');
      const bounds=scroll.getBoundingClientRect(), cell=active.getBoundingClientRect();
      scroll.scrollTop+=cell.top-bounds.top-(bounds.height+table.tHead.offsetHeight-cell.height)/2;
      scroll.scrollLeft+=cell.left-bounds.left-(bounds.width+table.tHead.rows[0].cells[0].offsetWidth-cell.width)/2;
    }
    function select(i,j) {
      state.i=i;
      entry.slot=j;
      const s=selection(), p=s.ids[j], m=s.ids.length;
      const {dots,values,weights,output}=attention(s);
      const w=weights[j],v=values[j], b=Math.floor(p/4);
      const source=s.tail.includes(p)
        ? `尾部从 ${s.complete*4} 开始，偏移 ${p%4}`
        : `块 b${b} · 4 × ${b} + ${p%4} = ${p}`;
      for(const el of table.querySelectorAll('.si-active')) el.classList.remove('si-active');
      table.tBodies[0].rows[i].classList.add('si-active');
      table.tHead.rows[0].cells[j+1].classList.add('si-active');
      for(const button of table.querySelectorAll('button')) {
        const selected=+button.dataset.i===i && +button.dataset.j===j;
        button.setAttribute('aria-pressed',selected);
        button.tabIndex=selected?0:-1;
      }
      detail.innerHTML=`
        <div class="si-pick"><b>S[${i}, ${j}] = ${p}</b>
          <span>查询 ${i} 的第 ${j+1} 项 → K[${p}]、V[${p}]</span>
          <button type="button" data-concept="qsa_expand_blocks">${source} ↗</button></div>
        <div class="si-legend"><strong>主 KV · 头 ${s.kv}</strong>
          <span>Mᵢ = 4 × ${s.chosen.length} + ${s.tail.length} = ${m} · 删除线为跳过 · 灰色为未来</span></div>
        <button type="button" class="si-cache" data-concept="qsa_gather_kv" aria-label="查看按下标读取 K 和 V 的过程">
          ${range(16).map(t=>{
            const used=s.ids.includes(t);
            return `<span data-p="${t}" style="--pos:${tone(t)}" class="${t===p?'si-hit':used?'si-used':t>i?'si-future':'si-drop'}">
              <b>${t}</b><span>K${t}</span><span>V${t}</span></span>`;
          }).join('')}
        </button>
        <div class="si-calculation">
          <div><b>K[${p}] · 256 维键</b><span>q[${i}] 与键点积，缩放后做 Softmax</span>
            <strong>点积 ÷ 16 = ${dots[j]/16} → 权重 ${(w*100).toFixed(2)}%</strong></div>
          <div><b>V[${p}] · 256 维值向量</b><span>V[${p}, 0] = ${v}，乘以该位置的权重</span>
            <strong>${w.toFixed(4)} × (${v}) ≈ ${(w*v).toFixed(4)}</strong></div>
          <button type="button" data-concept="qsa_core_attn"><b>查询头 ${s.head} · 输出 ↗</b><span>对 ${m} 个位置的贡献求和</span>
            <strong>O[${i}, ${s.head}, 0] ≈ ${output.toFixed(4)}</strong></button>
        </div>`;
    }
    table.onclick=e=>{
      const btn=e.target.closest('button');
      if(btn)select(+btn.dataset.i,+btn.dataset.j);
    };
    table.onkeydown=e=>{
      const delta={ArrowUp:[-1,0],ArrowDown:[1,0],ArrowLeft:[0,-1],ArrowRight:[0,1]}[e.key];
      if(!delta)return;
      e.preventDefault();
      const i=Math.max(0,Math.min(15,state.i+delta[0]));
      const j=Math.max(0,Math.min(selection(i).ids.length-1,entry.slot+delta[1]));
      select(i,j);
      table.querySelector('[aria-pressed=true]').focus();
    };
    budget.onchange=()=>{state.budget=Number(budget.value);draw();};
    draw();
  }

  Q.qsaFlowState = () => {
    const s = selection();
    return {...s, blocks, tones, rows: range(16).map(selection), ...attention(s)};
  };

  Q.qsaExpandControls = () => `<div class="qp-controls"><strong>示例 · T = 16</strong>
    <label>当前正在算的 token（i）<input type="range" name="i" min="0" max="15" value="${state.i}"><output>${state.i}</output></label>
    <label>Top-K<select name="budget">
      <option value="2"${state.budget===2?' selected':''}>演示 K=2</option>
      <option value="512"${state.budget===512?' selected':''}>模型 K=512</option>
    </select></label>
    <span class="qp-tip">可点击左右矩阵任意行切换 i</span>
  </div>`;

  Q.bindQsaExpandControls = (root, diagram) => {
    const controls = root.querySelector('.qp-controls');
    const figure = root.querySelector('.flow-figure');
    if (!controls || !figure) return;
    const rangeInput = controls.querySelector('input[name="i"]');
    const output = controls.querySelector('output');
    const selectInput = controls.querySelector('select[name="budget"]');
    function redraw(focusRow) {
      rangeInput.value = state.i;
      output.textContent = state.i;
      selectInput.value = state.budget;
      figure.innerHTML = diagram(Q.qsaFlowState());
      Q.bindOperatorHighlights(figure, 'data-qsa-block');
      if (focusRow) {
        const target = figure.querySelector(`[data-expand-row="${focusRow.i}"][data-expand-side="${focusRow.side}"]`);
        if (target) target.focus({preventScroll: true});
      }
    }
    rangeInput.oninput = () => { state.i = Number(rangeInput.value); redraw(); };
    selectInput.onchange = () => { state.budget = Number(selectInput.value); redraw(); };
    figure.onclick = e => {
      if (e.target.closest('[data-concept]')) return;
      const row = e.target.closest('[data-expand-row]');
      if (!row) return;
      const next = Number(row.dataset.expandRow);
      if (next !== state.i) {
        state.i = next;
        redraw();
      }
    };
    figure.onkeydown = e => {
      const row = e.target.closest('[data-expand-row]');
      if (!row || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault();
      state.i = Number(row.dataset.expandRow);
      redraw({i: state.i, side: row.dataset.expandSide});
    };
    Q.bindOperatorHighlights(figure, 'data-qsa-block');
  };

  Q.qsaPath = {
    qsa_index_s: [indexMatrix],
    qsa_idx_score: [score,'i'], qsa_causal_mask: [mask,'i'],
    qsa_idx_topk: [choose,'i budget'], qsa_topk_select: [top,'i budget'],
    qsa_qkv: [projection,'head'],
    qsa_gather_kv: [gather,'i budget head'], qsa_core_attn: [s=>weightsTable(s,false),'i budget head'],
    qsa_attn_scale: [s=>weightsTable(s,true),'i budget head'],
    qsa_out: [output,'i budget head gate'], prope: [rotation,'mode i block']
  };
  const controls = {
    i:['当前正在算的 token（i）',0,15], head:['查询头',0,15], gate:['门控输入',-5,5],
    budget:['Top-K',[[2,'演示 K=2'],[512,'模型 K=512']]],
    mode:['位置来源',[[0,'索引查询'],[1,'索引块键'],[2,'主注意力查询'],[3,'主注意力键']]],
    block:['块号',range(4).map(b=>[b,'b'+b])]
  };
  Q.prepareRotation = (entry, parent) => {
    if (!entry.rotation) {
      const pooled = parent?.id==='qsa_avgpool';
      const main = parent?.id==='qsa_qkv';
      const source = entry.source;
      entry.rotation = {
        mode:pooled || source==='qsa_idx_compress-4-2' ? 1 : main ? (source==='qsa_qkv-1-rope' ? 3 : 2) : 0,
        block:pooled ? Number(parent.block ?? 0) : state.block
      };
    }
    Object.assign(state, entry.rotation);
  };
  Q.initQsaPath = (root,[render,keys], entry) => {
    if (render===indexMatrix) return indexMatrix(root,entry);
    root.innerHTML = `<div class="qp-controls"><strong>示例</strong>${keys.split(' ').map(key=>{
      const [title,opts,max]=controls[key];
      const widget=Array.isArray(opts)
        ? `<select name="${key}">${opts.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select>`
        : `<input type="range" name="${key}" min="${opts}" max="${max}"><output></output>`;
      return `<label>${title}${widget}</label>`;
    }).join('')}</div>${render!==rotation ? '<p class="qp-note" style="margin:6px 0 8px;font-size:12px;color:var(--muted);">下面展示的是：当前这个 token 最终能看到哪些历史 token（示例共 16 个 token，编号 0–15）。</p>' : ''}<div class="qp-body" aria-live="polite"></div>`;
    const fields=root.querySelectorAll('input,select');
    function update() {
      fields.forEach(el=>{
        el.value=state[el.name];
        if (el.nextElementSibling) el.nextElementSibling.textContent=el.value;
        if (render===rotation && el.name==='i')
          el.parentNode.firstChild.textContent=state.mode===3 ? '键位置' : '当前正在算的 token（i）';
        if (render===rotation && el.name!=='mode')
          el.parentNode.hidden=(el.name==='block')!==(state.mode===1);
      });
      root.querySelector('.qp-body').innerHTML=render(selection());
    }
    fields.forEach(el=>el.oninput=()=>{
      state[el.name]=Number(el.value);
      if (render===rotation && el.name!=='i') entry.rotation[el.name]=state[el.name];
      update();
    });
    update();
  };
})(window.Qwen4Flow);
