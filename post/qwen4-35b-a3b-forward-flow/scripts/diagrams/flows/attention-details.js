(function (Q) {
  'use strict';
  const {matrixSteps} = Q;
  const normal = 'muted', gate = 'violet', core = 'teal';

  function drawIndexCompression({tensor, op, chain, feed, add, text}) {
    const input = tensor('input', 54, 211, 'block_input', 'T×2048');
    const q = op('0-1', 146, 112, '×'), k = op('2-1', 146, 329, '×');
    feed(tensor('0-2', 146, 53, 'W_Qⁱ', '2048×512', 'indigo'), q);
    feed(tensor('2-2', 146, 274, 'W_Kⁱ', '2048×128', 'indigo'), k);
    chain(normal, input, q, tensor('q', 235, 112, '查询投影', 'T×512'),
      op('0-3', 366, 112, '分头', '', 'indigo', 96), tensor('0-4', 540, 112, 'U', 'T×4×128'),
      op('1-1', 668, 112, 'RMSNorm', '', 'indigo', 88),
      op('1-2', 764, 112, 'PRoPE', '', 'indigo', 72), tensor('1-3', 907, 112, 'Qⁱ', 'T×4×128', core));

    // Both matrices use the same row pitch and feature width. Each band spans
    // exactly four input rows and ends at one pooled row.
    const row = 16, width = 96, mid = 329;
    const left = 318, right = 492;
    function grid(x, y, count, block) {
      const h = count * row;
      let lines = '', labels = '';
      for (let c = 32; c < width; c += 8) lines += `M${x+c} ${y}v${h}`;
      for (let r = 0; r < count; r++) {
        if (r) lines += `M${x} ${y+r*row}h${width}`;
        const name = count === 1 ? 'b'+block : 'k'+(block*4+r);
        labels += text(x+16, y+r*row+12, name, 'flow-value');
      }
      return `<path class="qsa-cells" d="M${x} ${y}h${width}v${h}h-${width}Z"
        fill="currentColor" fill-opacity=".16" stroke="currentColor"/>
        <path d="${lines}" fill="none" stroke="currentColor" stroke-opacity=".5"/>${labels}`;
    }
    let blocks = '', pooled = '';
    ['indigo','violet','teal','amber'].forEach((tone, b) => {
      const y = mid + (b-2)*4*row, z = mid + (b-2)*row;
      blocks += `<g style="color:var(--${tone})">${grid(left,y,4,b)}</g>`;
      pooled += `<g style="color:var(--${tone})">
        <path class="qsa-band" d="M${left+width} ${y}L${right} ${z}v${row}L${left+width} ${y+4*row}Z"
          fill="currentColor" fill-opacity=".13" stroke="currentColor" stroke-opacity=".45"/>
        ${grid(right,z,1,b)}
      </g>`;
    });
    add('pool', `
      <g data-qa-node="qsa_idx_compress-blocks" data-concept="qsa_block_group"
         role="button" tabindex="0" aria-label="接续分块，每 4 个连续键一组">
        ${text(366, 174, '接续分块', 'svg-title')}
        ${text(366, 192, '[B×4×128]', 'svg-sub')}
        ${blocks}${text(366, 478, '16 × 128', 'flow-value')}
      </g>
      <g data-qa-node="qsa_idx_compress-3-1" data-concept="qsa_avgpool"
         role="button" tabindex="0" aria-label="AvgPool，逐列取平均，4 行压成 1 行">
        ${text(540, 251, 'AvgPool', 'svg-title')}
        ${text(540, 270, '4 行 → 1 行', 'flow-value')}
        ${text(540, 288, '[B×128]', 'svg-sub')}
        ${pooled}${text(540, 382, '4 × 128', 'flow-value')}
      </g>
      ${text(540, 409, '块首位置', 'svg-title')}${text(540, 428, '0, 4, 8, 12', 'svg-sub')}`);
    const pool = {key:'pool', x:(left+right+width)/2, y:mid, r:(right+width-left)/2};
    const norm = op('4-1', 668, mid, 'RMSNorm', '', 'indigo', 88);
    const rope = op('4-2', 764, mid, 'PRoPE', '', 'indigo', 72);
    const transpose = op('5-1', 838, mid, '转置', '', 'indigo', 48);
    chain(normal, input, k, tensor('2-3', 235, mid, 'Kⁱ', 'T×128'), pool, norm, rope, transpose);
    chain(core, transpose, tensor('5-2', 916, mid, 'K̄ᵀ', '128×B', core));
  }

  // One logical row over time. A missing write extends the last selection.
  // vLLM 937ab3837e: v1/worker/gpu/spec_decode/{eagle/utils,mtp/speculator}.py
  function topkBuffer() {
    function lane(title, steps, writes, mode) {
      let values, version = -1;
      const events = steps.map((step, i) => {
        const write = writes[i];
        if (write) {
          version++;
          values = write;
        }
        const tone = ['violet', 'indigo', 'amber'][version];
        const nextReads = i+1 < steps.length && !writes[i+1];
        const slots = write ? values.map(n => `<b>${n}</b>`).join('') + '<span>…</span>' : '';
        return `<div class="tb-event" data-write="${!!write}" style="--tb-tone:var(--${tone})">
          <div class="tb-action">${step} · ${write ? (i ? '重选' : '选块') : '沿用'}</div>
          <div class="tb-row">
            <div class="tb-slots">${slots}</div>
            ${nextReads || !write ? '<i class="tb-line"></i>' : ''}
            <i class="tb-port"></i>
          </div>
          <div class="tb-read">读 <strong>${values.join(' ')}</strong></div>
        </div>`;
      }).join('');
      return `<div class="tb-lane" data-mode="${mode}">
        <div class="tb-title"><strong>${title}</strong><span>${version+1} 次选块写入 · ${steps.length} 次读取</span></div>
        <div class="tb-events">${events}</div>
      </div>`;
    }
    const draft = ['第 1 步','第 2 步','第 3 步'];
    const first = [3,1,7,5];
    return `<div class="tb-demo">
      <div class="tb-tools"><span>示例 · 同一请求的一行，仅显示前 4 个块号</span>
        <label><input type="checkbox" role="switch" checked> MTP 索引共享</label>
      </div>
      ${lane('主模型 · 逐层覆盖', ['L3','L7','L11'], [[2,8,4,1],[5,0,7,3],[1,6,9,2]], 'main')}
      ${lane('MTP · 沿用第 1 步块号', draft, [first,null,null], 'shared')}
      ${lane('MTP · 每步重新选块', draft, [first,[4,8,2,6],[7,0,5,3]], 'fresh')}
    </div>`;
  }

  Object.assign(Q.diagrams.flows, {
    qsa_idx_compress: matrixSteps('qsa_idx_compress', 488, drawIndexCompression, [
      [111, 289, '索引投影'], [299, 607, '查询分头与键压缩', gate], [617, 955, '归一化与位置编码', core],
    ]),
    qsa_topk_buffer: topkBuffer(),
  });
})(window.Qwen4Flow);
