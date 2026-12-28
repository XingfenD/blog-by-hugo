(function (Q) {
  'use strict';
  const STREAMS = ['#2563eb', '#ea580c', '#16a34a', '#e11d48'];

  function markerDefs(prefix) {
    const base = ['muted', 'violet', 'teal'].map(tone =>
      `<marker id="${prefix}-${tone}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">`
      + `<path style="fill:var(--${tone})" d="M0 0L10 5L0 10Z"/></marker>`
    ).join('');
    const stream = STREAMS.map((color, i) =>
      `<marker id="${prefix}-s${i}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto">`
      + `<path style="fill:${color}" d="M1 1.5L9 5L1 8.5Z"/></marker>`
    ).join('');
    return `<defs>${base}${stream}</defs>`;
  }

  function buildMtpStep() {
    const p = 'ms';
    const bg = [];
    const edges = [];
    const nodes = [];

    const stage = (x, y, w, h, title, tone) => {
      bg.push(
        `<g class="flow-stage" style="color:var(--${tone})">`
        + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`
        + `<text x="${x + 12}" y="${y + 20}">${title}</text></g>`
      );
    };

    const op = (key, x, y, w, h, label, cls, concept) => {
      const act = concept ? ` data-concept="${concept}" role="button" tabindex="0"` : '';
      nodes.push(
        `<g data-qa-node="${p}-${key}"${act}>`
        + `<rect class="n-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`
        + `<text class="svg-title" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${label}</text></g>`
      );
    };

    const dataBox = (key, x, y, w, h, name, shape, cls = 'slate', concept) => {
      const act = concept ? ` data-concept="${concept}" role="button" tabindex="0"` : '';
      nodes.push(
        `<g data-qa-node="${p}-${key}"${act}>`
        + `<rect class="n-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`
        + `<text class="svg-title" x="${x + w / 2}" y="${y + h / 2 - 2}" text-anchor="middle">${name}</text>`
        + `<text class="svg-sub" x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle">${shape}</text></g>`
      );
    };

    const streamGrid = (key, x, y, w, name, shape, dashed = false) => {
      const rh = 14;
      const rows = STREAMS.map((color, i) => {
        const ry = y + i * rh;
        return `<rect x="${x}" y="${ry}" width="${w}" height="${rh}" fill="${color}" fill-opacity="${dashed ? 0.08 : 0.16}" stroke="${color}" stroke-width="1.2"${dashed ? ' stroke-dasharray="3 2"' : ''}/>`
          + `<rect x="${x}" y="${ry}" width="5" height="${rh}" fill="${color}" fill-opacity="${dashed ? 0.45 : 0.85}"/>`;
      }).join('');
      const caption = `<text class="svg-title" x="${x + w / 2}" y="${y + 4 * rh + 17}" text-anchor="middle">${name}</text>`
        + `<text class="svg-sub" x="${x + w / 2}" y="${y + 4 * rh + 32}" text-anchor="middle">${shape}</text>`;
      nodes.push(`<g data-qa-node="${p}-${key}">${rows}${caption}</g>`);
    };

    const edge = (from, to, d, tone = 'muted') => {
      const dash = tone === 'violet' ? ' stroke-dasharray="5 4"' : '';
      const style = tone === 'muted' ? '' : ` style="stroke:var(--${tone})"`;
      edges.push(
        `<path data-qa-edge="${p}-${from}-${to}" data-qa-from="${p}-${from}" data-qa-to="${p}-${to}"`
        + ` d="${d}" class="svg-edge"${style}${dash} marker-end="url(#${p}-${tone})"/>`
      );
    };

    const streamRun = (from, to, x1, x2, y0) => {
      STREAMS.forEach((color, i) => {
        const y = y0 + i * 14 + 7;
        edges.push(
          `<path data-qa-edge="${p}-${from}-${to}-s${i}" data-qa-from="${p}-${from}" data-qa-to="${p}-${to}"`
          + ` d="M${x1} ${y}H${x2}" fill="none" stroke="${color}" stroke-width="1.8" marker-end="url(#${p}-s${i})"/>`
        );
      });
    };

    const tapUp = (from, to, xTap, y0, yTarget) => {
      STREAMS.forEach((color, i) => {
        const sx = xTap - 9 + i * 6;
        const sy = y0 + i * 14 + 7;
        edges.push(
          `<circle cx="${sx}" cy="${sy}" r="2.6" fill="${color}"/>`
          + `<path data-qa-edge="${p}-${from}-${to}-t${i}" data-qa-from="${p}-${from}" data-qa-to="${p}-${to}"`
          + ` d="M${sx} ${sy}V${yTarget}" fill="none" stroke="${color}" stroke-width="1.35" stroke-opacity="0.82"/>`
        );
      });
      edges.push(
        `<path d="M${xTap - 9} ${yTarget}H${xTap + 9}" fill="none" stroke="var(--teal)" stroke-width="1.8"/>`
        + `<path d="M${xTap} ${yTarget}V${yTarget - 14}" fill="none" stroke="var(--teal)" stroke-width="1.8" marker-end="url(#${p}-teal)"/>`
      );
    };

    // Stages
    stage(10, 8, 404, 306, '① residual_linear_shared', 'indigo');
    stage(422, 8, 500, 306, '② QSA + MoE', 'teal');
    stage(934, 8, 368, 306, '③ Scheme A', 'teal');

    // Stage 1: upper 1-stream embedding branch
    dataBox('tok', 20, 78, 52, 40, 'token', '[T]', 'slate');
    op('emb', 86, 80, 56, 36, 'embed', 'slate');
    op('norm-e', 156, 80, 74, 36, 'RMSNorm', 'indigo', 'hc_rmsnorm');
    op('fc-e', 244, 80, 112, 36, 'fc_embedding', 'teal', 'mtp_fc_fusion');
    // e' single-row strip (height 14px = 1 stream unit)
    nodes.push(
      `<g data-qa-node="${p}-ep">`
      + `<rect x="370" y="91" width="20" height="14" fill="var(--teal)" fill-opacity="0.22" stroke="var(--teal)" stroke-width="1.4"/>`
      + `<text class="svg-title" x="380" y="67" text-anchor="middle">e′</text>`
      + `<text class="svg-sub" x="380" y="83" text-anchor="middle">[T, 2048]</text></g>`
    );

    edge('tok', 'emb', 'M72 98H86');
    edge('emb', 'norm-e', 'M142 98H156');
    edge('norm-e', 'fc-e', 'M230 98H244');
    edge('fc-e', 'ep', 'M356 98H370', 'teal');

    // 1 -> 4 broadcast band from e' (14px tall) into attn_hc H_combine top
    const bandTop = 91, bandBot = 105;
    bg.push(
      `<path d="M390 ${bandTop} C450 ${bandTop} 498 132 498 198 H446 C446 144 426 ${bandBot} 390 ${bandBot} Z"`
      + ` fill="var(--teal)" fill-opacity="0.13" stroke="var(--teal)" stroke-width="1.2"/>`
    );
    STREAMS.forEach((color, i) => {
      const tx = 452 + i * 13.5;
      edges.push(
        `<path data-qa-edge="${p}-ep-ac-b${i}" data-qa-from="${p}-ep" data-qa-to="${p}-attn-comb"`
        + ` d="M390 98 C434 98 ${tx} 140 ${tx} 198" fill="none" stroke="${color}" stroke-width="1.3" stroke-opacity="0.72" marker-end="url(#${p}-s${i})"/>`
      );
    });
    nodes.push(
      `<rect x="404" y="138" width="24" height="18" rx="4" fill="var(--surface)" stroke="var(--teal)" stroke-width="1"/>`
      + `<text class="svg-sub" x="416" y="151" text-anchor="middle" style="fill:var(--teal);font-weight:700;">×1</text>`
    );

    // Stage 1: lower 4-stream hidden branch
    streamGrid('h-in', 20, 198, 122, 'h', '[T, 4, 2048]');
    op('norm-h', 156, 198, 74, 56, 'RMSNorm', 'indigo', 'hc_rmsnorm');
    op('fc-h', 244, 198, 112, 56, 'fc_hidden', 'indigo', 'mtp_fc_fusion');
    dataBox('wh', 250, 272, 100, 34, 'W_h', '[2048, 2048]', 'slate', 'mtp_fc_fusion');

    streamRun('h-in', 'norm-h', 142, 156, 198);
    streamRun('norm-h', 'fc-h', 230, 244, 198);
    edge('wh', 'fc-h', 'M300 272V254');

    // Stage 2: 4-stream highway + single-stream QSA / MoE
    op('attn-comb', 430, 198, 84, 56, 'H_combine', 'violet', 'attn_hc');
    streamRun('fc-h', 'attn-comb', 356, 430, 198);

    op('attn-mix', 528, 88, 56, 40, 'H_mix', 'teal', 'attn_hc');
    tapUp('attn-comb', 'attn-mix', 544, 198, 142);

    op('qsa', 604, 88, 60, 40, 'QSA', 'teal', 'qsa_core_attn');
    dataBox('idx-s', 606, 30, 56, 34, 'S', '[T, M]', 'violet', 'qsa_index_s');
    edge('attn-mix', 'qsa', 'M584 108H604');
    edge('idx-s', 'qsa', 'M634 64V88', 'violet');

    op('mlp-comb', 686, 198, 84, 56, 'H_combine', 'violet', 'mlp_hc');
    streamRun('attn-comb', 'mlp-comb', 514, 686, 198);
    edge('attn-mix', 'mlp-comb', 'M570 128V166H706V198', 'violet');
    edge('qsa', 'mlp-comb', 'M664 108H750V198', 'teal');
    nodes.push(`<g data-qa-node="${p}-inj-attn" data-concept="hc_inj_scale" role="button" tabindex="0"><text class="svg-sub" x="638" y="160" text-anchor="middle" style="fill:var(--violet);">inj_attn</text></g>`);

    op('mlp-mix', 782, 88, 56, 40, 'H_mix', 'teal', 'mlp_hc');
    tapUp('mlp-comb', 'mlp-mix', 798, 198, 142);

    op('moe', 854, 88, 60, 40, 'MoE', 'teal', 'moe_block');
    edge('mlp-mix', 'moe', 'M838 108H854');

    // Stage 3: Final mixer -> Scheme A dual output
    op('fin-comb', 946, 198, 84, 56, 'H_combine', 'violet', 'delayed_combine_tuple');
    streamRun('mlp-comb', 'fin-comb', 770, 946, 198);
    edge('mlp-mix', 'fin-comb', 'M824 128V166H966V198', 'violet');
    edge('moe', 'fin-comb', 'M914 108H1010V198', 'teal');
    nodes.push(`<g data-qa-node="${p}-inj-mlp" data-concept="hc_inj_scale" role="button" tabindex="0"><text class="svg-sub" x="894" y="160" text-anchor="middle" style="fill:var(--violet);">inj_mlp</text></g>`);

    streamGrid('multi-h', 1048, 198, 86, 'multi_hidden', '[T, 4, 2048]');
    streamRun('fin-comb', 'multi-h', 1030, 1048, 198);

    // Carry-over branch (4 streams straight out)
    streamGrid('next-h', 1178, 198, 86, 'h_next', '[T, 4, 2048]', true);
    streamRun('multi-h', 'next-h', 1134, 1178, 198);

    // Read-out branch (4 -> 1 upward tap -> H_mix -> LM Head -> 采样 -> token')
    op('fin-mix', 1036, 88, 56, 40, 'H_mix', 'teal', 'hc_mix');
    tapUp('multi-h', 'fin-mix', 1064, 198, 142);

    op('lm-head', 1108, 88, 64, 40, 'LM Head', 'teal');
    dataBox('wlm', 1084, 30, 112, 34, 'W_lmᵀ', '[2048, 248320]', 'slate');
    op('sample', 1186, 88, 46, 40, '采样', 'teal', 'sampling');
    dataBox('tok-out', 1246, 88, 48, 40, 'token′', '[T]', 'teal');

    edge('fin-mix', 'lm-head', 'M1092 108H1108', 'teal');
    edge('wlm', 'lm-head', 'M1140 64V88');
    edge('lm-head', 'sample', 'M1172 108H1186');
    edge('sample', 'tok-out', 'M1232 108H1246', 'teal');

    return `<svg class="attention-svg staged-flow" viewBox="0 0 1312 322">`
      + markerDefs(p) + bg.join('') + edges.join('') + nodes.join('') + `</svg>`;
  }

  function buildMtpRollout() {
    const p = 'mr';
    const bg = [];
    const edges = [];
    const nodes = [];

    const slotColors = ['#0d9488', '#6d28d9', '#2563eb', '#64748b'];
    const slotLabels = ['b₀', 'b₂', 'b₅', '…'];

    const edge = (from, to, d, tone = 'muted') => {
      const dash = tone === 'violet' ? ' stroke-dasharray="5 4"' : '';
      const style = tone === 'muted' ? '' : ` style="stroke:var(--${tone})"`;
      edges.push(
        `<path data-qa-edge="${p}-${from}-${to}" data-qa-from="${p}-${from}" data-qa-to="${p}-${to}"`
        + ` d="${d}" class="svg-edge"${style}${dash} marker-end="url(#${p}-${tone})"/>`
      );
    };

    const op = (key, x, y, w, h, label, cls, concept, skipped = false) => {
      const act = concept ? ` data-concept="${concept}" role="button" tabindex="0"` : '';
      if (skipped) {
        nodes.push(
          `<g data-qa-node="${p}-${key}" opacity="0.46">`
          + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="none" stroke="var(--bdr-strong)" stroke-width="1.3" stroke-dasharray="4 3"/>`
          + `<text class="svg-sub" x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle">${label}</text></g>`
        );
        return;
      }
      nodes.push(
        `<g data-qa-node="${p}-${key}"${act}>`
        + `<rect class="n-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`
        + `<text class="svg-title" x="${x + w / 2}" y="${y + h / 2 + 5}" text-anchor="middle">${label}</text></g>`
      );
    };

    // Track 1: Physical buffer lane (persistent across Step 1..3)
    bg.push(
      `<g class="flow-stage" style="color:var(--violet)">`
      + `<rect x="148" y="24" width="878" height="68" rx="10"/>`
      + `</g>`
    );

    const steps = [
      { id: 's1', x0: 152, pos: 'pos = p', tokIn: 'C', tokOut: 'D', hOut: 'h₁', active: true },
      { id: 's2', x0: 454, pos: 'pos = p+1', tokIn: 'D', tokOut: 'E', hOut: 'h₂', active: false },
      { id: 's3', x0: 756, pos: 'pos = p+2', tokIn: 'E', tokOut: 'F', hOut: 'h₃', active: false }
    ];
    steps.forEach((st, idx) => {
      bg.push(
        `<rect x="${st.x0}" y="106" width="266" height="222" rx="10" fill="var(--surface-subtle)" fill-opacity="0.45" stroke="var(--bdr)" stroke-dasharray="5 4"/>`
        + `<text class="svg-title" x="${st.x0 + 12}" y="124">Step ${idx + 1}</text>`
        + `<text class="svg-sub" x="${st.x0 + 254}" y="124" text-anchor="end">${st.pos}</text>`
      );
    });

    // Left track labels
    nodes.push(
      `<g data-qa-node="${p}-buf-lbl" data-concept="qsa_topk_buffer" role="button" tabindex="0">`
      + `<rect class="n-violet" x="12" y="34" width="122" height="48" rx="7"/>`
      + `<text class="svg-title" x="73" y="54" text-anchor="middle">topk_buffer</text>`
      + `<text class="svg-sub" x="73" y="71" text-anchor="middle">[T, 512]</text></g>`
    );

    // Main model source (left)
    nodes.push(
      `<g data-qa-node="${p}-src-tok">`
      + `<rect class="n-slate" x="26" y="196" width="88" height="38" rx="7"/>`
      + `<text class="svg-title" x="70" y="213" text-anchor="middle">C</text>`
      + `<text class="svg-sub" x="70" y="228" text-anchor="middle">[1]</text></g>`
    );
    const hY = 264;
    const h0Rows = STREAMS.map((color, i) =>
      `<rect x="26" y="${hY + i * 10}" width="88" height="10" fill="${color}" fill-opacity="0.18" stroke="${color}" stroke-width="1"/>`
      + `<rect x="26" y="${hY + i * 10}" width="4" height="10" fill="${color}" fill-opacity="0.85"/>`
    ).join('');
    nodes.push(
      `<g data-qa-node="${p}-h0">${h0Rows}`
      + `<text class="svg-title" x="70" y="320" text-anchor="middle">h₀</text>`
      + `<text class="svg-sub" x="70" y="335" text-anchor="middle">[1, 4, 2048]</text></g>`
    );

    // Buffer slots (v1 persisted unchanged across all 3 steps, wrapped in one unified block frame)
    steps.forEach((st, idx) => {
      const bx = st.x0 + 20;
      const by = 48;
      const cells = slotLabels.map((lbl, ci) => {
        const cx = bx + ci * 40;
        const c = slotColors[ci];
        return `<rect class="qsa-cells" x="${cx}" y="${by}" width="40" height="28" style="fill:${c};fill-opacity:0.2;stroke:${c};stroke-width:1;"/>`
          + `<text class="svg-sub" x="${cx + 20}" y="${by + 18}" text-anchor="middle" style="fill:var(--ink);font-weight:700;">${lbl}</text>`;
      }).join('');
      const posCell = `<rect class="qsa-cells" x="${bx + 160}" y="${by}" width="54" height="28" style="fill:var(--violet-soft);stroke:var(--violet);stroke-width:1;"/>`
        + `<text class="svg-sub" x="${bx + 187}" y="${by + 18}" text-anchor="middle" style="fill:var(--violet);font-weight:700;">p</text>`;
      const outer = `<rect x="${bx}" y="${by}" width="214" height="28" rx="4" style="fill:none;stroke:var(--violet);stroke-width:1.5;"/>`;
      nodes.push(
        `<g data-qa-node="${p}-v1-${st.id}" data-concept="qsa_topk_buffer" role="button" tabindex="0">`
        + `<text class="svg-sub" x="${bx}" y="${by - 6}" style="fill:var(--violet);font-weight:700;">v1</text>`
        + `${cells}${posCell}${outer}</g>`
      );
      if (idx < 2) {
        const x1 = bx + 214;
        const x2 = steps[idx + 1].x0 + 20;
        edges.push(
          `<path d="M${x1} 62H${x2}" fill="none" stroke="var(--violet)" stroke-width="2" stroke-opacity="0.55"/>`
          + `<rect x="${(x1 + x2) / 2 - 11}" y="52" width="22" height="20" rx="5" fill="var(--surface)" stroke="var(--violet)" stroke-width="1.2"/>`
          + `<text class="svg-sub" x="${(x1 + x2) / 2}" y="66" text-anchor="middle" style="fill:var(--violet);font-weight:700;">=</text>`
        );
      }
    });

    // Step internals
    steps.forEach((st, idx) => {
      const ix = st.x0 + 12;
      const tkx = st.x0 + 84;
      const qx = st.x0 + 150;
      const mx = st.x0 + 210;

      // Track 2: Indexer & Top-K
      op(`idx-${st.id}`, ix, 134, 58, 32, 'Indexer', 'violet', st.active ? 'qsa_idx_score' : null, !st.active);
      op(`tk-${st.id}`, tkx, 134, 54, 32, 'Top-K', 'violet', st.active ? 'qsa_topk_select' : null, !st.active);

      if (st.active) {
        edge(`idx-${st.id}`, `tk-${st.id}`, `M${ix + 58} 150H${tkx}`, 'violet');
        edge(`tk-${st.id}`, `v1-${st.id}`, `M${tkx + 27} 134V76`, 'violet');
      }

      // Track 3: QSA & MoE
      op(`qsa-${st.id}`, qx, 196, 48, 38, 'QSA', 'teal', 'qsa_core_attn');
      op(`moe-${st.id}`, mx, 196, 46, 38, 'MoE', 'teal', 'moe_block');
      edge(`qsa-${st.id}`, `moe-${st.id}`, `M${qx + 48} 215H${mx}`, 'teal');

      // READ DOWN from v1 -> QSA (lands squarely on v1 bottom border at x0+174)
      const rx = qx + 24;
      edge(`v1-${st.id}`, `qsa-${st.id}`, `M${rx} 76V196`, 'violet');

      // Token stream into QSA (and into Indexer ONLY on Step 1)
      const prevRight = idx === 0 ? 114 : steps[idx - 1].x0 + 292;
      edge(idx === 0 ? 'src-tok' : `tok-${steps[idx - 1].id}`, `qsa-${st.id}`, `M${prevRight} 215H${qx}`);
      if (st.active) {
        const tapX = ix + 29;
        edges.push(`<circle cx="${tapX}" cy="215" r="3" fill="var(--muted)"/>`);
        edge('src-tok', `idx-${st.id}`, `M${tapX} 215V166`);
      }

      // Output token pill between steps
      const pillX = st.x0 + 270;
      nodes.push(
        `<g data-qa-node="${p}-tok-${st.id}">`
        + `<rect class="n-teal" x="${pillX}" y="201" width="22" height="28" rx="6"/>`
        + `<text class="svg-title" x="${pillX + 11}" y="220" text-anchor="middle">${st.tokOut}</text></g>`
      );
      edge(`moe-${st.id}`, `tok-${st.id}`, `M${mx + 46} 215H${pillX}`, 'teal');

      // Track 4: 4-stream residual state advancing every step (centered under MoE)
      const hBoxX = st.x0 + 208;
      const hBoxW = 50;
      const hx1 = idx === 0 ? 114 : steps[idx - 1].x0 + 208 + hBoxW;
      STREAMS.forEach((color, si) => {
        const sy = hY + si * 10 + 5;
        edges.push(
          `<path d="M${hx1} ${sy}H${hBoxX}" fill="none" stroke="${color}" stroke-width="1.6" marker-end="url(#${p}-s${si})"/>`
        );
      });
      const hRows = STREAMS.map((color, si) =>
        `<rect x="${hBoxX}" y="${hY + si * 10}" width="${hBoxW}" height="10" fill="${color}" fill-opacity="0.2" stroke="${color}" stroke-width="1"/>`
      ).join('');
      nodes.push(
        `<g data-qa-node="${p}-h-${st.id}">${hRows}`
        + `<text class="svg-sub" x="${hBoxX + hBoxW / 2}" y="${hY + 55}" text-anchor="middle" style="fill:var(--ink);font-weight:700;">${st.hOut}</text></g>`
      );
      // Read incoming h (before hBoxX) into QSA; write updated state from MoE center into hBox center
      edges.push(
        `<path d="M${qx + 24} 264V234" fill="none" stroke="var(--muted)" stroke-width="1.3" stroke-dasharray="3 2" marker-end="url(#${p}-muted)"/>`
        + `<path d="M${mx + 23} 234V264" fill="none" stroke="var(--teal)" stroke-width="1.4" marker-end="url(#${p}-teal)"/>`
      );
    });

    // Right side: atomic data strip [C D E F] -> 主模型验证 -> 拒绝采样
    const vx = 1072;
    nodes.push(
      `<g data-qa-node="${p}-cand">`
      + ['C', 'D', 'E', 'F'].map((ch, i) => {
        const cx = vx + i * 28;
        return `<rect x="${cx}" y="138" width="24" height="28" rx="4" fill="${i === 0 ? 'var(--slate-soft)' : 'var(--teal-soft)'}" stroke="var(--teal)" stroke-width="1.2"/>`
          + `<text class="svg-sub" x="${cx + 12}" y="157" text-anchor="middle" style="fill:var(--ink);font-weight:700;">${ch}</text>`;
      }).join('')
      + `</g>`
    );
    op('verify', vx, 196, 108, 38, '主模型验证', 'teal');
    op('reject', vx, 264, 108, 38, '拒绝采样', 'teal');

    edge('cand', 'verify', `M${vx + 54} 166V196`, 'teal');
    edge('tok-s3', 'verify', `M1048 215H${vx}`, 'teal');
    edge('verify', 'reject', `M${vx + 54} 234V264`, 'teal');

    return `<svg class="attention-svg staged-flow" viewBox="0 0 1200 346">`
      + markerDefs(p) + bg.join('') + edges.join('') + nodes.join('') + `</svg>`;
  }

  function buildMtpFusionPopup() {
    const p = 'mf';
    const bg = [];
    const edges = [];
    const nodes = [];

    const stage = (x, y, w, h, title, tone) => {
      bg.push(
        `<g class="flow-stage" style="color:var(--${tone})">`
        + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`
        + `<text x="${x + 12}" y="${y + 20}">${title}</text></g>`
      );
    };

    const edge = (from, to, d, tone = 'muted') => {
      const style = tone === 'muted' ? '' : ` style="stroke:var(--${tone})"`;
      edges.push(
        `<path data-qa-edge="${p}-${from}-${to}" data-qa-from="${p}-${from}" data-qa-to="${p}-${to}"`
        + ` d="${d}" class="svg-edge"${style} marker-end="url(#${p}-${tone})"/>`
      );
    };

    const dataBox = (key, x, y, w, h, name, shape, cls = 'slate') => {
      nodes.push(
        `<g data-qa-node="${p}-${key}">`
        + `<rect class="n-${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>`
        + `<text class="svg-title" x="${x + w / 2}" y="${y + h / 2 - 2}" text-anchor="middle">${name}</text>`
        + `<text class="svg-sub" x="${x + w / 2}" y="${y + h / 2 + 13}" text-anchor="middle">${shape}</text></g>`
      );
    };

    const rows4 = (key, x, y, w, name, shape, overlayTeal = false) => {
      const rh = 18;
      const r = STREAMS.map((color, i) => {
        const ry = y + i * rh;
        return `<rect x="${x}" y="${ry}" width="${w}" height="${rh}" fill="${color}" fill-opacity="0.16" stroke="${color}" stroke-width="1.2"/>`
          + `<rect x="${x}" y="${ry}" width="6" height="${rh}" fill="${color}" fill-opacity="0.85"/>`
          + (overlayTeal
            ? `<rect x="${x + w - 18}" y="${ry + 3}" width="14" height="${rh - 6}" rx="2" fill="var(--teal)" fill-opacity="0.32" stroke="var(--teal)" stroke-width="0.9"/>`
            : '')
          + `<text class="svg-sub" x="${x + 16}" y="${ry + 13}" style="fill:var(--ink);font-weight:700;">${i}</text>`;
      }).join('');
      nodes.push(
        `<g data-qa-node="${p}-${key}">${r}`
        + `<text class="svg-title" x="${x + w / 2}" y="${y + 4 * rh + 18}" text-anchor="middle">${name}</text>`
        + `<text class="svg-sub" x="${x + w / 2}" y="${y + 4 * rh + 34}" text-anchor="middle">${shape}</text></g>`
      );
    };

    const mulCircle = (key, cx, cy, tone) => {
      nodes.push(
        `<g data-qa-node="${p}-${key}">`
        + `<circle class="n-${tone}" cx="${cx}" cy="${cy}" r="18"/>`
        + `<text class="att-symbol" x="${cx}" y="${cy + 7}" text-anchor="middle">×</text></g>`
      );
    };

    // Stage frames
    stage(10, 8, 434, 294, '① 独立线性投影（无 bias）', 'indigo');
    stage(460, 8, 410, 294, '② 1 路等权广播加到 4 路', 'teal');

    // Upper branch: e_n [1, 2048] x W_e^T [2048, 2048] -> e' [1, 2048]
    nodes.push(
      `<g data-qa-node="${p}-en">`
      + `<rect x="26" y="96" width="112" height="18" fill="var(--teal)" fill-opacity="0.18" stroke="var(--teal)" stroke-width="1.3"/>`
      + `<rect x="26" y="96" width="6" height="18" fill="var(--teal)" fill-opacity="0.85"/>`
      + `<text class="svg-title" x="82" y="72" text-anchor="middle">e_n</text>`
      + `<text class="svg-sub" x="82" y="88" text-anchor="middle">[1, 2048]</text></g>`
    );
    dataBox('we', 160, 34, 114, 38, 'W_eᵀ（fc_emb）', '[2048, 2048]', 'teal');
    mulCircle('mul-e', 217, 105, 'teal');
    nodes.push(
      `<g data-qa-node="${p}-ep">`
      + `<rect x="292" y="96" width="112" height="18" fill="var(--teal)" fill-opacity="0.24" stroke="var(--teal)" stroke-width="1.4"/>`
      + `<rect x="292" y="96" width="6" height="18" fill="var(--teal)" fill-opacity="0.85"/>`
      + `<text class="svg-title" x="348" y="72" text-anchor="middle">e′</text>`
      + `<text class="svg-sub" x="348" y="88" text-anchor="middle">[1, 2048]</text></g>`
    );
    edge('en', 'mul-e', 'M138 105H199', 'teal');
    edge('we', 'mul-e', 'M217 72V87', 'teal');
    edge('mul-e', 'ep', 'M235 105H292', 'teal');

    // Lower branch: h_n [4, 2048] x shared W_h^T [2048, 2048] -> h_fc [4, 2048]
    rows4('hn', 26, 166, 112, 'h_n', '[4, 2048]');
    mulCircle('mul-h', 217, 202, 'indigo');
    dataBox('wh', 152, 250, 130, 38, 'W_hᵀ（4 路共享）', '[2048, 2048]', 'indigo');
    rows4('hfc', 292, 166, 112, 'h_fc', '[4, 2048]');

    // 4 colored streams into mul-h and out of mul-h
    STREAMS.forEach((color, i) => {
      const sy = 166 + i * 18 + 9;
      edges.push(
        `<path d="M138 ${sy} C166 ${sy} 174 202 199 202" fill="none" stroke="${color}" stroke-width="1.6"/>`
        + `<path d="M235 202 C260 202 268 ${sy} 292 ${sy}" fill="none" stroke="${color}" stroke-width="1.6" marker-end="url(#${p}-s${i})"/>`
      );
    });
    edge('wh', 'mul-h', 'M217 250V220');

    // Broadcast band: 1-row e' (y=96..114) -> 4 rows of '+' (x=520, y=166..238)
    bg.push(
      `<path d="M404 96 C474 96 544 126 544 166 H496 C496 138 456 114 404 114 Z"`
      + ` fill="var(--teal)" fill-opacity="0.14" stroke="var(--teal)" stroke-width="1.2"/>`
    );
    STREAMS.forEach((color, i) => {
      const tx = 502 + i * 12;
      edges.push(
        `<path d="M404 105 C456 105 ${tx} 134 ${tx} 166" fill="none" stroke="${color}" stroke-width="1.35" stroke-opacity="0.75" marker-end="url(#${p}-s${i})"/>`
      );
    });
    nodes.push(
      `<rect x="464" y="128" width="24" height="18" rx="4" fill="var(--surface)" stroke="var(--teal)" stroke-width="1"/>`
      + `<text class="svg-sub" x="476" y="141" text-anchor="middle" style="fill:var(--teal);font-weight:700;">×1</text>`
    );

    // 4-row '+' merge node
    nodes.push(
      `<g data-qa-node="${p}-add">`
      + `<rect class="n-teal" x="494" y="166" width="52" height="72" rx="8"/>`
      + `<text class="att-symbol" x="520" y="209" text-anchor="middle">+</text></g>`
    );
    STREAMS.forEach((color, i) => {
      const sy = 166 + i * 18 + 9;
      edges.push(
        `<path d="M404 ${sy}H494" fill="none" stroke="${color}" stroke-width="1.8" marker-end="url(#${p}-s${i})"/>`
        + `<path d="M546 ${sy}H586" fill="none" stroke="${color}" stroke-width="1.8" marker-end="url(#${p}-s${i})"/>`
      );
    });

    // Fused 4-row output h1 (with teal e' stripe inside each row!) -> attn_hc
    rows4('h1', 586, 166, 128, 'h₁ = h_fc + e′', '[4, 2048]', true);
    nodes.push(
      `<g data-qa-node="${p}-next" data-concept="attn_hc" role="button" tabindex="0">`
      + `<rect class="n-violet" x="758" y="176" width="96" height="52" rx="8"/>`
      + `<text class="svg-title" x="806" y="199" text-anchor="middle">attn_hc</text>`
      + `<text class="svg-sub" x="806" y="216" text-anchor="middle">QSA 草稿层</text></g>`
    );
    STREAMS.forEach((color, i) => {
      const sy = 166 + i * 18 + 9;
      edges.push(
        `<path d="M714 ${sy}H758" fill="none" stroke="${color}" stroke-width="1.7" marker-end="url(#${p}-s${i})"/>`
      );
    });

    return `<svg class="attention-svg staged-flow" viewBox="0 0 880 310">`
      + markerDefs(p) + bg.join('') + edges.join('') + nodes.join('') + `</svg>`;
  }

  Q.diagrams.figures['mtp-step'] = buildMtpStep();
  Q.diagrams.figures['mtp-rollout'] = buildMtpRollout();
  Q.diagrams.flows.mtp_fc_fusion = buildMtpFusionPopup();
})(window.Qwen4Flow);
