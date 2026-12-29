(function (Q) {
  'use strict';
  const {define, paint, range, repeat, violet, teal, blue, gray, cell, ribbon, grid} = Q.operatorSvg;
  define('qsa_idx_score',416,({stage,add,edge,title,sub,val,op,dot},s)=>{
    stage(5,4,368,408,'四个查询头 × 四个块键');
    stage(381,4,306,408,'负分归零 · 按列归约',violet);
    stage(695,4,260,408,'因果掩码 · 示例 i = '+s.i,teal);
    const matrix=(x,y,relu)=>repeat(4,b=>{
      const {values}=s.blocks[b];
      return sub(x+18+b*36,y-9,'b'+b)+repeat(4,h=>{
        const v=values[h], neg=v<0;
        return cell(x+36*b,y+31*h,36,31,neg?gray:s.tones[b],neg ? .06 : .19)
          +val(x+36*b+18,y+31*h+20,relu?Math.max(0,v):v);
      });
    });
    add('0-0',title(78,165,'Qⁱ[i]')+grid(22,196,112,124,8,4,blue)+sub(78,343,'[4×128]'));
    add('0-2',title(168,59,'块键 K̄ᵀ  [128×4]')+repeat(4,b=>grid(106+b*31,72,31,72,1,8,s.tones[b])));
    dot('0-1',168,258);
    edge('0-0','0-1','M134 258H150');
    edge('0-2','0-1','M168 144V240');
    add('0-3',title(287,156,'点积 R')+matrix(215,196,false)+sub(287,343,'[4×4]'));
    edge('0-1','0-3','M185 258H214');
    op('1-1',426,258,62,'ReLU','relu');
    edge('0-3','1-1','M359 258H394');
    add('1-2',title(591,156,'R⁺  [4×4]')+matrix(519,196,true));
    edge('1-1','1-2','M457 258H518');
    add('2-0',title(591,64,'沿查询头求和')+sub(591,86,'[1, 1, 1, 1] × R⁺'));
    add('2-1',repeat(4,j=>val(537+36*j,345,'Σ')));
    const scores=(x,y,masked)=>repeat(4,b=>cell(x+b*36,y,36,31,masked && b>=s.complete?gray:s.tones[b])+
      val(x+b*36+18,y+20,masked && b>=s.complete?'−∞':s.blocks[b].score));
    add('2-3',scores(519,360,false)+sub(461,380,'s [1×4]'));
    for(let j=0;j<4;j++){
      edge('1-2','2-1','M'+(537+36*j)+' 320V332',violet);
      edge('2-1','2-3','M'+(537+36*j)+' 348V359',violet);
    }
    op('3-1',749,375,82,'因果掩码','qsa_causal_mask',violet);
    edge('2-3','3-1','M663 375H707',violet);
    add('visible',title(824,67,'块尾 ≤ 查询位置')+repeat(4,b=>{
      const y=85+56*b, ok=b<s.complete;
      return cell(715,y,218,47,ok?s.tones[b]:gray,ok ? .15 : .04)+val(739,y+28,'b'+b)
        +sub(812,y+28,(4*b+3)+(ok?' ≤ ':' > ')+s.i)+val(902,y+28,ok?'可见':'屏蔽');
    }),'qsa_causal_mask');
    edge('visible','3-1','M749 300V357',violet);
    add('3-2',title(875,342,'Iᵢ  [1×4]')+scores(800,360,true));
    edge('3-1','3-2','M790 375H799',violet);
  });

  define('qsa_idx_topk',434,({stage,add,edge,title,sub,val,op,dot},s)=>{
    const m=s.ids.length, l=s.chosen.length, r=s.tail.length;
    stage(5,4,950,140,'块级打分　·　示例 i = '+s.i+'，'+(s.budget===2?'演示 Top-K = 2':'模型 Top-K = 512'),violet);
    stage(5,152,950,144,'展开完整块　·　每块 4 个位置',blue);
    stage(5,304,950,126,'合并尾部',teal);
    add('count',title(494,332,'M = 4 × '+l+' + '+r+' = '+m));
    const start=184, step=188;
    add('0-0',title(85,67,'Iᵢ  [1×4]')+sub(85,91,'候选块')+repeat(4,b=>{
      const x=start+b*step, v=b<s.complete, keep=s.chosen.includes(s.blocks[b]);
      return cell(x,42,172,48,keep?s.tones[b]:gray,keep ? .18 : .04)+val(x+21,70,'b'+b)
        +(v ? cell(x+45,60,s.blocks[b].score*9,10,s.tones[b],keep ? .72 : .14) : '')
        +val(x+146,70,v?s.blocks[b].score:'−∞');
    }));
    op('0-1',86,123,100,'Top-K','qsa_topk_select',violet);
    edge('0-0','0-1','M86 94V105',violet);
    add('0-2',repeat(4,b=>{
      const x=start+b*step, j=s.chosen.indexOf(s.blocks[b]);
      return j>=0?cell(x,107,172,30,s.tones[b],.20)+title(x+86,127,'入选 b'+b+' · 第 '+(j+1)+' 名')
        :sub(x+86,127,b<s.complete?'落选':'已屏蔽');
    }),'qsa_topk_select');
    edge('0-1','0-2','M136 123H183',violet);
    op('1-1',86,227,106,'展开块号','qsa_expand_blocks',violet);
    add('1-2',sub(86,268,'[1×'+(4*l)+']')+repeat(4,b=>{
      const x=start+b*step, keep=s.chosen.includes(s.blocks[b]);
      if(keep)edge('0-2','1-2','M'+(x+86)+' 137V203',violet);
      return repeat(4,j=>{
        const p=4*b+j, tail=s.tail.includes(p),tone=keep||tail?s.tones[b]:gray;
        return cell(x+43*j,204,43,44,tone,keep||tail ? .21 : .035)
          +(keep||tail?val:sub)(x+43*j+21,231,p);
      })+sub(x+86,271,keep?'4b … 4b + 3':b===s.complete && r?'尾部 '+r+' 个':b<s.complete?'跳过':'未来位置');
    }),'qsa_expand_blocks');
    edge('1-1','1-2','M139 227H183',violet);
    add('2-2',title(86,363,'尾部 [1×'+r+']')+val(86,390,'['+s.tail.join(', ')+']'));
    dot('2-1',184,375,'∪',violet);
    edge('2-2','2-1','M142 375H166',violet);
    edge('1-2','2-1','M184 248V357',violet);
    const w=Math.min(61,690/m);
    add('2-3',title(278,345,'Sᵢ  [1×'+m+']')+s.ids.map((p,j)=>
      cell(232+w*j,355,w,40,s.tones[p>>2],.21)+val(232+w*(j+.5),380,p)).join('')+sub(352,417,'按得分顺序展开，再接尾部'));
    edge('2-1','2-3','M201 375H231',teal);
  });

  function vRibbon(x1,w1,y1,x2,w2,y2,tone,dashed) {
    const ym=(y1+y2)/2;
    return `<path d="M${x1} ${y1}C${x1} ${ym} ${x2} ${ym} ${x2} ${y2}h${w2}C${x2+w2} ${ym} ${x1+w1} ${ym} ${x1+w1} ${y1}Z"
      fill="${paint(tone)}" fill-opacity="${dashed?.13:.18}" stroke="${paint(tone)}" stroke-opacity=".5" stroke-width="1"${dashed?' stroke-dasharray="4 3"':''}/>`;
  }

  define('qsa_expand_blocks',476,({stage,add,edge,title,sub,val,op},s)=>{
    const rows=s.rows, l=s.chosen.length, r=s.tail.length, m=s.ids.length;
    const maxM=Math.max(...rows.map(row=>row.ids.length));
    const y0=92, rh=20, rowY=y0+s.i*rh+rh/2;
    const tag=(key,body)=>`<g data-qsa-block="${key}">${body}</g>`;
    const dashCell=(x,y,w,h,tone,alpha=.2)=>
      `<rect class="qf-cell" x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${paint(tone)}" fill-opacity="${alpha}" stroke="${paint(tone)}" stroke-opacity=".78" stroke-width="1.15" stroke-dasharray="4 2"/>`;
    const emptyCell=(x,y,w,h,active)=>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" fill="var(--code-bg)" fill-opacity="${active?.75:.32}" stroke="var(--bdr)" stroke-width=".7" stroke-dasharray="2 2"/>`;
    const mono=(x,y,txt,size,fill,weight=600,anchor='middle')=>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" style="font:${weight} ${size}px var(--mono);fill:${fill};">${txt}</text>`;
    const subIdx=String(s.i).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);

    stage(5,4,176,468,'① 块号缓冲',violet);
    stage(193,4,342,468,'② 展开第 '+s.i+' 行 · 拼接尾部',blue);
    stage(549,4,406,468,'③ 构造下标矩阵 S',teal);

    // Stage 1: topk_indices_buffer [16 x K]
    add('buf-head',`<rect x="16" y="37" width="154" height="24" rx="6" class="n-indigo"/>`
      +`<text x="93" y="53" text-anchor="middle" style="font:700 11.5px var(--mono);fill:var(--indigo);">topk_indices_buffer ↗</text>`,'qsa_topk_buffer');
    add('buf-sub',sub(93,77,s.budget===2?'[16×2] · 演示 K=2':'[16×512] · 前 4 列'));
    const bufCols=s.budget===2?2:4, bufCw=bufCols===2?44:28;
    const bufX=bufCols===2?52:38, bufW=bufCols*bufCw, bufRight=bufCols===2?148:172;
    add('buf',rows.map((row,idx)=>{
      const ry=y0+idx*rh, active=idx===s.i;
      const bg=`<rect class="exp-row-bg" x="12" y="${ry+1}" width="${bufRight-12}" height="${rh-2}" rx="4" fill="${active?'var(--violet-soft)':'transparent'}" stroke="${active?'var(--violet)':'none'}" stroke-width="1.5"/>`;
      const cells=range(bufCols).map(c=>{
        const blk=row.chosen[c], cx=bufX+c*bufCw;
        if(!blk) return emptyCell(cx+1,ry+2,bufCw-2,rh-4,active)+mono(cx+bufCw/2,ry+14,active?'−1':'·',10.5,'var(--ink-3)',active?600:400);
        const tone=s.tones[blk.b];
        const body=cell(cx+1,ry+2,bufCw-2,rh-4,tone,active?.28:.11)+mono(cx+bufCw/2,ry+14,'b'+blk.b,11,active?'var(--ink)':'var(--muted)',active?700:500);
        return active?tag('b'+blk.b,body):body;
      }).join('');
      const dots=bufCols===4?mono(bufX+bufW+10,ry+14,'…',11,'var(--muted)',400):'';
      return `<g data-expand-row="${idx}" data-expand-side="buf" role="button" tabindex="0" aria-pressed="${active}" aria-label="切换到查询位置 i=${idx}">${bg}${mono(bufX-7,ry+14,idx,11,active?'var(--ink)':'var(--muted)',active?700:500,'end')}${cells}${dots}</g>`;
    }).join('')+sub(93,434,'每行存 L ≤ K 个块号')+sub(93,453,'未满位填 −1'));

    // Stage 2: 1->4 block expansion + unpooled tail merge -> S_i
    const cx2=364;
    const slotsCount=bufCols, slotW=slotsCount===2?38:30, slotsW=slotsCount*slotW;
    const slotsLeft=slotsCount===2?224:212, slotsCx=slotsLeft+slotsW/2;
    const tailSrcCx=462, tSrcW=26;
    const gap=(l>0 && r>0)?12:0;
    const mw=Math.min(24,Math.floor((318-gap)/Math.max(1,m)));
    const expW=4*l*mw, tailW=r*mw, midTotal=expW+gap+tailW;
    const expLeft=cx2-midTotal/2, tailMidLeft=expLeft+expW+gap;

    // Top-left: row i block slots
    add('slots',sub(slotsCx,67,'第 '+s.i+' 行块号（L='+l+'）')+range(slotsCount).map(k=>{
      const x=slotsLeft+k*slotW, blk=s.chosen[k];
      if(!blk) return emptyCell(x,78,slotW,28,true)+mono(x+slotW/2,97,'−1',12,'var(--muted)',600);
      const tone=s.tones[blk.b];
      return tag('b'+blk.b,cell(x,78,slotW,28,tone,.24)+val(x+slotW/2,97,'b'+blk.b));
    }).join('')+(slotsCount===4?mono(slotsLeft+slotsW+9,97,'…',12,'var(--muted)',600):''));
    edge('buf','slots',`M${bufRight} ${rowY}H187V92H${slotsLeft-2}`,violet);

    // Top-right: unpooled tail tokens (R = (i+1) mod 4)
    const tSrcTotal=r>0?r*tSrcW:80, tSrcLeft=tailSrcCx-tSrcTotal/2;
    const tailTone=s.tones[Math.min(3,s.complete)];
    add('tail-src',sub(tailSrcCx,67,'未满尾部（R='+r+'）')+(r>0
      ? tag('tail',s.tail.map((p,j)=>dashCell(tSrcLeft+j*tSrcW+1,78,tSrcW-2,28,tailTone,.2)+val(tSrcLeft+(j+.5)*tSrcW,97,p)).join(''))
      : `<rect x="422" y="78" width="80" height="28" rx="5" fill="var(--code-bg)" fill-opacity=".45" stroke="var(--bdr-strong)" stroke-dasharray="4 3"/>`
        +sub(tailSrcCx,96,'无尾块')+sub(tailSrcCx,122,'R = 0 · 不追加')));

    // Expanding ribbons (1->4 for each chosen block, 1->1 dashed for tail)
    const expRibbons=s.chosen.map((blk,k)=>{
      const tone=s.tones[blk.b], x1=slotsLeft+k*slotW, x2=expLeft+4*k*mw;
      const t=.55, ease=3*t*t-2*t*t*t;
      const midX=(x1+slotW/2)+ease*((x2+2*mw)-(x1+slotW/2));
      return tag('b'+blk.b,vRibbon(x1,slotW,106,x2,4*mw,194,tone,false)
        +mono(midX,158,'×4',11,paint(tone),700));
    }).join('');
    const tailRibbon=r>0 ? tag('tail',vRibbon(tSrcLeft,tSrcTotal,106,tailMidLeft,tailW,194,tailTone,true)
      +mono((tailSrcCx+tailMidLeft+tailW/2)/2,154,'1:1',10.5,paint(tailTone),700)) : '';
    add('ribbons',expRibbons+tailRibbon+(l===0?sub(slotsCx,146,'尚无完整块')+sub(slotsCx,164,'−1 空槽跳过'):''));

    // Middle row: 4L expanded positions + R tail positions
    const expCells=s.chosen.map((blk,k)=>{
      const tone=s.tones[blk.b];
      return tag('b'+blk.b,blk.positions.map((p,j)=>{
        const x=expLeft+(4*k+j)*mw;
        return cell(x,194,mw,28,tone,.22)+mono(x+mw/2,213,p,mw<=20?11:12,'var(--ink)',700);
      }).join(''));
    }).join('');
    const tailCells=r>0 ? tag('tail',s.tail.map((p,j)=>{
      const x=tailMidLeft+j*mw;
      return dashCell(x+1,194,mw-2,28,tailTone,.2)+mono(x+mw/2,213,p,mw<=20?11:12,'var(--ink)',700);
    }).join('')) : '';
    add('expanded',expCells+tailCells
      +(l>0?sub(expLeft+expW/2,239,'展开 4×'+l+' = '+(4*l)):'')
      +(r>0?sub(tailMidLeft+tailW/2,239,'尾部 '+r):''));

    // Merge arrows into contiguous S_i [1 x M_i]
    const sTotal=m*mw, sLeft=cx2-sTotal/2, sRight=sLeft+sTotal;
    if(l>0 && r>0) {
      const expMid=expLeft+expW/2, tailMid=tailMidLeft+tailW/2;
      edge('expanded','si',`M${expMid} 246V270H${sLeft+expW/2}V293`,violet);
      edge('expanded','si',`M${tailMid} 246V270H${sLeft+expW+tailW/2}V293`,teal);
    } else {
      edge('expanded','si',`M${cx2} 246V293`,l>0?violet:teal);
    }

    // Contiguous S_i row + formula + compact legend
    add('si',s.ids.map((p,j)=>{
      const isTail=j>=4*l, tone=s.tones[p>>2], x=sLeft+j*mw;
      const box=isTail?dashCell(x+1,296,mw-2,28,tone,.22):cell(x,296,mw,28,tone,.24);
      return tag(isTail?'tail':'b'+(p>>2),box+mono(x+mw/2,315,p,mw<=20?11:12,'var(--ink)',700));
    }).join('')
      +`<text x="${cx2}" y="346" text-anchor="middle" style="font:700 13px var(--mono);fill:var(--teal);">S${subIdx} [1×${m}] · M${subIdx} = 4 × ${l} + ${r} = ${m}</text>`
      +sub(cx2,368,'块 b 展开为 4b … 4b+3，末尾直拼尾部')
      +sub(cx2,388,'模型上限：4 × 512 + 3 = 2051 个位置'));

    add('legend',`<rect x="206" y="408" width="316" height="52" rx="8" fill="var(--surface)" fill-opacity=".85" stroke="var(--bdr)" stroke-width="1"/>`
      +range(4).map(b=>{
        const lx=216+b*77;
        return cell(lx,417,11,11,s.tones[b],.3)+mono(lx+16,426,'b'+b+' '+4*b+'–'+(4*b+3),10,'var(--muted)',600,'start');
      }).join('')
      +dashCell(231,439,12,11,'amber',.25)+`<text x="249" y="448" style="font:500 11.5px var(--sans);fill:var(--muted);">虚线 = 尾部直通</text>`
      +emptyCell(367,439,12,11,true)+`<text x="385" y="448" style="font:500 11.5px var(--sans);fill:var(--muted);">−1 = 空槽填充</text>`);

    // Stage 3: Full S [16 x M] matrix
    add('s-head',`<rect x="652" y="37" width="200" height="24" rx="6" class="n-teal"/>`
      +`<text x="752" y="53" text-anchor="middle" style="font:700 12px var(--mono);fill:var(--teal);">下标矩阵 S [16×${maxM}] ↗</text>`,'qsa_index_s');
    const sw=maxM<=11?28:20, sMatX=584, sMatW=maxM*sw, mColX=sMatX+sMatW+20;
    add('s-cols',mono(576,84,'i',11,'var(--muted)',700,'end')
      +range(maxM).map(j=>mono(sMatX+(j+.5)*sw,84,j,10.5,'var(--muted)',500)).join('')
      +mono(mColX,84,'Mᵢ',11,'var(--teal)',700));

    add('s-matrix',rows.map((row,idx)=>{
      const ry=y0+idx*rh, active=idx===s.i;
      const bg=`<rect class="exp-row-bg" x="557" y="${ry+1}" width="388" height="${rh-2}" rx="4" fill="${active?'var(--teal-soft)':'transparent'}" stroke="${active?'var(--teal)':'none'}" stroke-width="1.5"/>`;
      const cells=range(maxM).map(j=>{
        const p=row.ids[j], cx=sMatX+j*sw;
        if(p===undefined) return `<rect x="${cx+1}" y="${ry+2}" width="${sw-2}" height="${rh-4}" rx="2" fill="var(--code-bg)" fill-opacity="${active?.65:.24}"/>`
          +mono(cx+sw/2,ry+14,active?'−1':'·',10,'var(--ink-3)',active?600:400);
        const isTail=row.tail.includes(p), tone=s.tones[p>>2];
        const box=`<rect class="qf-cell" x="${cx+1}" y="${ry+2}" width="${sw-2}" height="${rh-4}" rx="2" fill="${paint(tone)}" fill-opacity="${active?.28:.11}" stroke="${paint(tone)}" stroke-opacity="${active?.8:.36}" stroke-width="${active?1.1:.7}"${isTail?' stroke-dasharray="3 2"':''}/>`;
        const txt=mono(cx+sw/2,ry+14,p,sw<=20?10:11,active?'var(--ink)':'var(--muted)',active?700:500);
        return active?tag(isTail?'tail':'b'+(p>>2),box+txt):box+txt;
      }).join('');
      return `<g data-expand-row="${idx}" data-expand-side="mat" role="button" tabindex="0" aria-pressed="${active}" aria-label="查看 S 矩阵第 ${idx} 行">${bg}${mono(576,ry+14,idx,11,active?'var(--ink)':'var(--muted)',active?700:500,'end')}${cells}${mono(mColX,ry+14,row.ids.length,11,active?'var(--teal)':'var(--muted)',active?700:500)}</g>`;
    }).join(''));
    edge('si','s-matrix',`M${sRight} 310H542V${rowY}H556`,teal);

    // Downstream arrow to gather KV
    op('gather',752,447,156,'按 S 取 K/V ↗','qsa_gather_kv',teal);
    edge('s-matrix','gather','M752 412V429',teal);
  });

  function sparse({stage,add,edge,title,sub,val,op,dot},s,detail) {
    // Reorder K, V and their corresponding attention weights together to keep ribbons uncrossed.
    const trace=(p,body)=>`<g data-qsa-position="${p}">${body}</g>`;
    const order=[...s.ids].sort((a,b)=>a-b);
    const m=order.length, left=50, right=detail?622:275, width=detail?300:118;
    const y0=108, pitch=19, y1=y0+(16-m)*pitch/2;
    const tone=p=>s.tones[Math.floor(p/4)];
    stage(5,4,left+width+10,449,'主缓存 · KV 头 '+s.kv);
    stage(left+width+23,4,right-left-5,449,'按 Sᵢ 取行 · '+(s.i+1)+' → '+m,violet);
    const row=(x,y,p,used)=>{
      const color=used?tone(p):gray;
      return repeat(2,j=>grid(x+j*(width/2+2),y,width/2-2,pitch,detail?12:5,1,color));
    };
    const code=detail?'idx':'indices';
    const sw=Math.min(detail?32:20,(detail?300:152)/m), sx=right+width/2-sw*m/2, sy=66, sh=22;
    const sRow=order.map((p,j)=>trace(p,cell(sx+j*sw,sy,sw,sh,tone(p),.22)+val(sx+(j+.5)*sw,sy+15,p))).join('');
    add(code,title(right+width/2,42,'Sᵢ  [1×'+m+']')+sub(right+width/2,58,'i = '+s.i+(s.budget===2?' · Top-K = 2':' · Top-K = 512'))+sRow,detail?null:'qsa_idx_topk');
    add('cache',title(left+width/4,65,'K')+title(left+3*width/4,65,'V')+sub(left+width/2,87,'各 [16×256]')+
      repeat(16,p=>{
        const used=order.includes(p),y=y0+pitch*p;
        const content=sub(left-17,y+14,p)+`<g opacity="${used?1:p>s.i ? .16 : .36}">${row(left,y,p,used)}</g>`;
        return used ? trace(p,content) : content;
      })+sub(left+width/2,434,'淡色行未读取'));
    add('bands',order.map((p,j)=>trace(p,ribbon(left+width,y0+p*pitch,pitch,right,y1+j*pitch,pitch,tone(p)))).join(''));
    const k=detail?'K-read':'0-1', v=detail?'V-read':'1-1';
    const link=detail?null:'qsa_gather_kv';
    [k,v].forEach((key,h)=>{
      const x=right+h*(width/2+2);
      add(key,title(x+width/4,y1-7,h?'取 V':'取 K')+order.map((p,j)=>{
        const y=y1+j*pitch;
        return trace(p,cell(x,y,width/2-2,pitch,tone(p),.17)
          +val(x+width/4,y+14,(h?'v':'k')+p));
      }).join(''),link);
    });
    add('shape',sub(right+width/2,y1+pitch*m+20,'各 ['+m+'×256]')+sub(right+width/2,y1+pitch*m+37,'按位置对齐'));
    if (y1 - 21 > sy + sh + 4) {
      edge(code,k,'M'+(right+width/2-10)+' '+(sy+sh)+'V'+(sy+sh+6)+'H'+(right+width/4)+'V'+(y1-21),violet);
      edge(code,v,'M'+(right+width/2+10)+' '+(sy+sh)+'V'+(sy+sh+6)+'H'+(right+3*width/4)+'V'+(y1-21),violet);
    }
    if(detail) return;
    add('pair',`<path d="M395 ${y1}h5v${m*pitch}h-5" fill="none" stroke="var(--muted)"/>`);
    stage(424,4,531,449,'单头稀疏注意力 · Q'+s.head+' × KV'+s.kv,teal);
    op('0-2',488,154,91,'转置 K[Sᵢ]','transpose');
    edge('pair','0-2','M400 255H415V154H442');
    dot('2-1',582,154);
    add('2-0',title(582,60,'qᵢ  [1×256]')+grid(530,70,104,16,13,1,blue));
    edge('2-0','2-1','M582 86V136');
    edge('0-2','2-1','M534 154H564');
    add('kshape',sub(499,194,'[256×'+m+']'));
    op('3-1',672,154,92,'÷ √256','qsa_attn_scale');
    op('3-2',793,154,98,'Softmax','softmax');
    edge('2-1','3-1','M599 154H625');
    edge('3-1','3-2','M718 154H743');
    add('logits',sub(672,119,'sᵢ [1×'+m+']'));
    const stride=Math.min(34,300/m), x0=793-stride*m/2;
    const peak=Math.max(...s.weights);
    add('weights',title(793,213,'注意力权重  [1×'+m+']')+order.map((p,j)=>{
      const w=s.weights[s.ids.indexOf(p)], x=x0+j*stride,h=65*w/peak;
      return trace(p,cell(x,225,stride,72,tone(p),.05)+cell(x+2,297-h,stride-4,h,tone(p),.62)+sub(x+stride/2,314,p));
    }).join(''));
    edge('3-2','weights','M793 171V197',teal);
    add('1-2',title(530,293,'V[Sᵢ]')+sub(530,447,'['+m+'×256]')+repeat(m,j=>trace(order[j],grid(474,370+(j-m/2)*8,112,8,8,1,tone(order[j])))));
    dot('4-1',793,370,'×',teal);
    edge('weights','4-1','M793 320V352',teal);
    edge('1-2','4-1','M586 370H775');
    edge('pair','1-2','M400 265H415V370H473');
    add('4-3',title(892,350,'oᵢ')+grid(843,362,98,16,12,1,teal)+sub(892,399,'[1×256]'));
    edge('4-1','4-3','M810 370H842',teal);
  }
  define('qsa_core_attn',457,sparse);
  define('qsa_gather_kv',457,(d,s)=>sparse(d,s,true));

  define('qsa_qkv',454,({stage,add,edge,title,sub,val,op,dot},s)=>{
    stage(5,4,276,446,'共享输入与线性投影');
    stage(289,4,304,446,'分头 · Q、K 归一化与旋转',violet);
    stage(601,4,354,446,'16 个 Q 头 · 每 8 个共享一组 KV',teal);
    add('input',title(63,193,'block_input')+grid(18,205,90,28,8,3,gray)+sub(63,251,'[T×2048]'));
    ['Q','K','V'].forEach((name,i)=>{
      const y=[113,271,395][i], n=i?2:16;
      const shape='[T×'+n+'×256]',p=i+'-';
      dot(p+'1',146,y);
      add(p+'2',title(210,y-61,'W_'+name)+grid(124,y-73,44,22,4,2,blue)+sub(222,y-44,'[2048×'+n*256+']'));
      edge(p+'2',p+'1','M146 '+(y-51)+'V'+(y-18));
      edge('input',p+'1','M108 '+(211+i*8)+'H118V'+y+'H128');
      const w=i?10:80;
      add(p+'proj',grid(229-w/2,y-12,w,24,n,2,blue)+sub(229,y+32,'[T×'+n*256+']'));
      edge(p+'1',p+'proj','M163 '+y+'H'+(228-w/2));
      op(p+'split',335,y,70,'分头','split_heads');
      edge(p+'proj',p+'split','M'+(229+w/2)+' '+y+'H299');
      add(p+'shape',sub(342,y+38,shape));
      if(i!==2) {
        op(p+'norm',437,y,94,'RMSNorm','hc_rmsnorm');
        op(p+'rope',541,y,78,'PRoPE','prope');
        edge(p+'split',p+'norm','M370 '+y+'H389');
        edge(p+'norm',p+'rope','M484 '+y+'H501');
      }
      edge(i===2?p+'split':p+'rope',p+'out','M'+(i===2?370:580)+' '+y+'H616',teal);
      const groups=repeat(2,g=>{
        const x=617+164*g,t=g?teal:blue;
        if(!i) return repeat(8,j=>cell(x+j*19.5,y-17,19.5,34,t,s.head===8*g+j ? .4 : .13)+val(x+j*19.5+10,y+5,8*g+j))
          +ribbonVertical(x,130,156,x+57,213,42,t)+val(x+78,173,'8 : 1');
        return cell(x,y-17,156,34,t,s.kv===g ? .24 : .10)+title(x+78,y+5,name+g+' · 256 维');
      });
      add(p+'out',title(777,y-(i?27:32),name+'  '+shape)+groups);
    });
    add('shared',repeat(2,g=>sub(695+164*g,334,'Q'+(8*g)+'–Q'+(8*g+7)+' 共用')));
  });

  function ribbonVertical(x,y,w,u,v,k,tone) {
    return `<path d="M${x} ${y}h${w}L${u+k} ${v}h-${k}Z" fill="${paint(tone)}"
      fill-opacity=".14" stroke="${paint(tone)}" stroke-opacity=".45"/>`;
  }

  define('qsa_out',476,({stage,add,edge,title,sub,val,op,dot},s)=>{
    stage(5,4,950,116,'生成 4096 个门控系数',violet);
    stage(5,128,950,167,'相同头、相同通道逐元素相乘',teal);
    stage(5,302,950,170,'合并头 · 输出投影将宽度减半');
    add('0-0',title(106,59,'block_input')+grid(28,70,156,22,8,2,gray)+sub(106,109,'[T×2048]'));
    dot('0-1',257,81);
    add('0-2',grid(222,18,70,22,8,2,blue)+sub(352,35,'W_z [2048×4096]'));
    edge('0-0','0-1','M184 81H239');
    edge('0-2','0-1','M257 40V63');
    op('0-3',377,81,108,'Sigmoid','sigmoid',violet);
    op('0-4',507,81,72,'分头','split_heads',violet);
    edge('0-1','0-3','M274 81H322',violet);
    edge('0-3','0-4','M431 81H470',violet);
    const heads=(x,y,tone)=>repeat(16,h=>grid(x+18*h,y,17,38,1,4,tone || (h<8?blue:teal)));
    add('G',title(754,48,'G  [T×16×256]')+heads(610,62,violet));
    edge('0-4','G','M543 81H609',violet);
    add('1-0',title(187,193,'O  [T×16×256]')+heads(43,208)+sub(187,269,'16 头 × 256 维'));
    dot('gate',467,227,'⊙',violet);
    edge('G','gate','M754 100V165H467V209',violet);
    edge('1-0','gate','M330 227H449',teal);
    const g=1/(1+Math.exp(-s.gate));
    add('scalar',sub(467,265,'头 '+s.head+' · 第 0 维')+val(467,284,s.output.toFixed(3)+' × '+g.toFixed(3)));
    add('1-3',title(754,193,'H  [T×16×256]')+heads(610,208)+sub(754,269,'逐元素门控后'));
    edge('gate','1-3','M484 227H609',teal);
    op('2-1',754,325,86,'合并头','merge_heads');
    edge('1-3','2-1','M754 273V307',teal);
    add('2-2',repeat(16,h=>grid(130+h*42,353,42,21,4,1,h<8?blue:teal))+sub(64,368,'[T×4096]'));
    edge('2-1','2-2','M754 342V352',teal);
    dot('3-1',466,404);
    edge('2-2','3-1','M466 374V386');
    add('3-2',title(708,409,'Wₒ  [4096×2048]')+grid(540,390,54,28,6,3,blue));
    edge('3-2','3-1','M540 404H484');
    add('3-3',grid(298,436,336,21,32,1,teal)+title(755,452,'attn_out  [T×2048]'));
    edge('3-1','3-3','M466 421V435',teal);
  });
  define('prope',397,({stage,add,edge,title,sub,val},s)=>{
    const p=s.mode===1 ? s.block*4 : s.i;
    const source=['索引查询','索引块键 b'+s.block,'主注意力查询','主注意力键'][s.mode];
    stage(5,4,950,110,'按通道切分 · '+source+'，位置 p = '+p);
    stage(5,122,950,135,'',violet);
    stage(5,265,950,128,'',teal);
    [128,256].forEach((dim,j)=>{
      const x=j?428:70, w=dim*1.875;
      const key='head'+j;
      const split=y=>grid(x,y,120,30,8,1,violet)+grid(x+120,y,w-120,30,(dim-64)/8,1,teal);
      add(key,title(x+w/2,58,(j?'主注意力':'索引器')+'  [1×'+dim+']')+split(70));
      add(key+'-rotate',cell(x,162,120,60,violet)+title(x+60,187,'旋转 64 维')+sub(x+60,209,'θ = p · ωⱼ'));
      add(key+'-keep',cell(x+120,162,w-120,60,teal)+title(x+(w+120)/2,197,'保留 '+(dim-64)+' 维'));
      add(key+'-out',split(316)+val(x+w/2,372,'64 / '+dim+' = '+(6400/dim)+'%'));
      for(const [suffix,c,tone] of [['-rotate',x+60,violet],['-keep',x+(w+120)/2,teal]]){
        edge(key,key+suffix,'M'+c+' 100V161',tone);
        edge(key+suffix,key+'-out','M'+c+' 222V315',tone);
      }
    });
  });
})(window.Qwen4Flow);
