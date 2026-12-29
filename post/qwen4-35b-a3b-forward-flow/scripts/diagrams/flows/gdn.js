(function (Q) {
  'use strict';
  const {define,repeat,cell,grid,blue,teal,gray,violet} = Q.operatorSvg;
  const amber='amber';
  // The four cells represent the 2D recurrence from §3.2, not channels sampled from a checkpoint.
  function matrix(d,key,x,y,label,data,tone,concept,size=112) {
    const w=size/2;
    const peak=Math.max(1,...data.flat().map(Math.abs));
    d.add(key,d.title(x,y-w-13,label)+data.flat().map((v,i)=>{
      const a=x-w+(i%2)*w, b=y-w+Math.floor(i/2)*w;
      return cell(a,b,w,w,v<0?amber:tone,.06+.25*Math.abs(v)/peak)
        +d.val(a+w/2,b+w/2+5,Number(v.toFixed(3)));
    }).join(''),concept);
  }
  function vector(d,key,x,y,label,data,tone=blue,w=104) {
    d.add(key,d.title(x,y-25,label)+data.map((v,i)=>
      cell(x+(i-1)*w/2,y-15,w/2,30,tone)+d.val(x+(i-.5)*w/2,y+5,Number(v.toFixed(3)))
    ).join(''));
  }
  function gate(d,key,x,y,label,concept) {
    d.op(key,x,y,98,label,concept,violet);
  }
  define('gdn_delta',470,(d,s)=>{
    const {stage,add,edge,dot,title,sub,val}=d;
    stage(5,4,324,462,'遗忘门 · 保留旧状态');
    stage(337,4,352,462,'键读出预测 · 写入差值',violet);
    stage(697,4,258,462,'新状态 · 查询读出',teal);
    matrix(d,'prev',79,326,s.name(s.index),s.prev,blue);
    gate(d,'alpha',174,222,'α = '+s.alpha,'gdn_forget_gate');
    dot('decay',174,326,'·',violet);
    edge('prev','decay','M135 326H156');
    edge('alpha','decay','M174 239V308',violet);
    matrix(d,'decayed',260,326,'衰减后 S̃',s.decayed,teal);
    edge('decay','decayed','M191 326H203',teal);
    add('dims',sub(79,408,'[128×128]')+sub(260,408,'[128×128]'));
    vector(d,'key',197,157,'共享键 kₜ',s.k);
    dot('predict',299,157);
    edge('key','predict','M249 157H281');
    edge('decayed','predict','M305 270V174',teal);
    vector(d,'prediction',393,157,'预测 v̂ₜ',s.prediction,teal,92);
    edge('predict','prediction','M316 157H346',teal);
    vector(d,'value',472,84,'当前值 vₜ',s.v,blue,90);
    dot('error',472,157,'−');
    edge('value','error','M472 99V139');
    edge('prediction','error','M439 157H454');
    vector(d,'diff',550,157,'差值 eₜ',s.error,blue,92);
    edge('error','diff','M489 157H503');
    add('kt',title(642,52,'kₜᵀ')+s.k.map((v,j)=>cell(619,60+28*j,46,28,blue)+val(642,79+28*j,v)).join(''));
    dot('outer',642,157);
    edge('kt','outer','M642 116V139');
    edge('diff','outer','M596 157H624');
    dot('scale',642,231,'·',violet);
    gate(d,'beta',538,231,'β = '+s.beta,'gdn_write_gate');
    edge('outer','scale','M642 174V213');
    edge('beta','scale','M587 231H624',violet);
    add('outer-shape',sub(424,224,'外积 kₜᵀ × eₜ')+sub(424,243,'[128×128]'));
    matrix(d,'update',633,344,'修正 ΔS',s.delta,violet,null,104);
    edge('scale','update','M642 248V266',violet);
    dot('write',731,344,'+',teal);
    edge('update','write','M685 344H713',teal);
    edge('decayed','write','M316 344H348V430H731V362',teal);
    add('carry',sub(477,418,'保留衰减后的状态 S̃'));
    matrix(d,'state',839,344,'写回 '+s.name(s.index+1),s.state,teal);
    edge('write','state','M748 344H782',teal);
    add('next',title(839,450,'传给下一个 token'));
    edge('state','next','M839 400V431',teal);
    vector(d,'query',770,100,'qₜ / √128',s.q.map(x=>x/Math.sqrt(128)),blue,108);
    dot('read',770,189);
    edge('query','read','M770 115V171');
    edge('state','read','M783 308H770V207',teal);
    vector(d,'output',874,189,'读出 yₜ',s.y,teal,128);
    edge('read','output','M787 189H809',teal);
    add('out-shape',sub(874,227,'[1×128]'));
  });

  define('gdn_qkv',458,({stage,add,edge,title,sub,val,op,dot})=>{
    stage(5,4,277,450,'线性投影 · 2048 / 2048 / 4096');
    stage(290,4,366,450,'逐通道因果卷积 · 激活与分头',violet);
    stage(664,4,291,450,'GVA · 每组 1 个 Q、1 个 K、2 个 V',teal);
    add('input',title(57,211,'block_input')+grid(17,221,80,28,8,3,gray)+sub(57,270,'[T×2048]'));
    ['Q','K','V'].forEach((name,i)=>{
      const y=[114,250,389][i], p=i+'-', n=i===2?32:16, width=n*128;
      dot(p+'1',143,y);
      add(p+'2',grid(125,y-62,36,24,4,3,blue)+title(214,y-53,'W_'+name.toLowerCase())+sub(214,y-36,'[2048×'+width+']'));
      edge(p+'2',p+'1','M143 '+(y-38)+'V'+(y-18));
      edge('input',p+'1','M97 '+(227+i*8)+'H110V'+y+'H125');
      add(p+'proj',grid(221-n*1.5,y-14,n*3,28,n/2,3,blue)+sub(221,y+36,'[T×'+width+']'));
      edge(p+'1',p+'proj','M160 '+y+'H'+(220-n*1.5));
      op(p+'conv',348,y,98,'ShortConv','gdn_short_conv');
      op(p+'act',444,y,60,'SiLU','silu');
      op(p+'split',518,y,56,'分头','split_heads');
      edge(p+'proj',p+'conv','M'+(221+n*1.5)+' '+y+'H298');
      edge(p+'conv',p+'act','M397 '+y+'H413');
      edge(p+'act',p+'split','M474 '+y+'H489');
      if(i<2) {
        op(p+'norm',605,y,84,'L2Norm','l2norm');
        edge(p+'split',p+'norm','M546 '+y+'H562');
      }
      const dx=16;
      add(p+'out',title(809,i===2?351:y-31,name+'  [T×'+n+'×128]')+repeat(16,b=>{
        const x=681+dx*b, t=b%2?teal:blue;
        const heads = i===2 ? cell(x,y-19,7,38,t,.23)+cell(x+7.5,y-19,7,38,t,.14)
          : cell(x,y-19,14.5,38,t,.2);
        return `<g data-gdn-group="${b}">${heads}</g>`;
      })+(i===1?'':sub(809,y+40,n+' 头 · 每头 128 维')));
      edge(p+(i<2?'norm':'split'),p+'out','M'+(i<2?647:546)+' '+y+'H680',teal);
    });
    add('group',repeat(16,b=>{
      const x=688+b*16;
      return `<path data-gdn-group="${b}" d="M${x} 269v37l-4 18m4 -18l4 18" fill="none" stroke="var(--${b%2?teal:blue})"/>`;
    }),'gdn_delta');
  });

  const projections=[
    ['forget','W_α','a','遗忘门 α'],
    ['write','W_β','u_β','写入门 β'],
    ['output','W_z','u_z','输出门 G']
  ];
  projections.forEach(([kind,weight,result,label])=>{
    const channel=kind==='output', n=channel?4096:32;
    define('gdn_'+kind+'_proj',360,({stage,add,edge,title,sub,val,dot,op})=>{
      stage(5,4,950,112,'输入向量与投影权重');
      stage(5,124,950,102,'投影宽度 · '+(channel?'扩展到 2 倍':'压缩至 1/64'),violet);
      stage(5,234,950,122,channel?'按头分组':'放大 32 个标量',teal);
      add('input',title(231,50,'block_input  [T×2048]')+grid(55,64,352,26,32,2,gray));
      dot('mul',481,77);
      const w=channel?268:42;
      add('weight',title(699,43,weight+'  [2048×'+n+']')+grid(699-w/2,53,w,48,channel?32:4,6,blue));
      edge('input','mul','M407 77H463');
      edge('weight','mul','M'+(699-w/2)+' 77H499');
      const ow=channel?704:5.5;
      add('out',title(481,156,result+'  [T×'+n+']')+grid(481-ow/2,171,ow,26,channel?64:1,2,violet));
      edge('mul','out','M481 94V138');
      const x=channel?129:478.25;
      add('fan',`<path d="M${x} 197h${ow}L774 276H190Z" fill="var(--violet)" fill-opacity=".08"
        stroke="var(--violet)" stroke-opacity=".45" stroke-dasharray="4 3"/>`);
      add('heads',repeat(32,h=>grid(190+h*18.25,276,17,37,channel?3:1,2,h%2?blue:violet))+
        sub(482,338,channel?'32 × 128 = 4096':'32 × 1 = 32'),'gdn_'+kind+'_gate');
      op('next',871,294,118,label,'gdn_'+kind+'_gate',violet);
      edge('heads','next','M773 294H811',violet);
    });
  });

  define('gdn_forget_gate',395,(d,s)=>{
    const {stage,add,edge,title,sub,op,dot}=d;
    stage(5,4,432,204,'偏置与 Softplus');
    stage(445,4,510,204,'每个 V 头独立计算保留系数',violet);
    stage(5,216,950,175,'旧状态的每个元素乘同一个 αₜ',teal);
    const strip=(key,x,y,label,tone,concept)=>add(key,title(x,y-22,label)+grid(x-50,y-11,100,22,16,2,tone),concept);
    strip('a',73,154,'a  [T×32]',blue,'gdn_forget_proj');
    dot('bias',169,154,'+');
    add('b',sub(169,49,'b_α [1×32]')+grid(119,57,100,11,16,1,blue));
    add('broadcast-b',sub(169,100,'沿 T 广播'));
    edge('b','broadcast-b','M169 68V84');
    edge('broadcast-b','bias','M169 104V136');
    edge('a','bias','M123 154H151');
    op('softplus',261,154,96,'Softplus','softplus');
    edge('bias','softplus','M186 154H212');
    strip('u',375,154,'u  [T×32]',blue);
    edge('softplus','u','M309 154H324');
    add('A',sub(515,50,'−exp(A) [1×32]')+grid(465,58,100,11,16,1,violet));
    add('broadcast-A',sub(515,100,'沿 T 广播'));
    edge('A','broadcast-A','M515 69V84',violet);
    dot('scale',515,154,'⊙',violet);
    edge('broadcast-A','scale','M515 104V136',violet);
    edge('u','scale','M425 154H497');
    op('exp',627,154,84,'Exp','exp',violet);
    edge('scale','exp','M532 154H584',violet);
    strip('out',821,154,'α  [T×32]',violet);
    edge('exp','out','M669 154H770',violet);
    matrix(d,'prev',292,323,s.name(s.index),s.prev,blue,null,104);
    dot('apply',533,323,'·',violet);
    gate(d,'selected',533,260,'α = '+s.alpha,'gdn_delta');
    edge('out','selected','M821 165V229H533V242',violet);
    edge('selected','apply','M533 277V305',violet);
    edge('prev','apply','M344 323H515');
    matrix(d,'decay',769,323,'衰减后 S̃',s.decayed,teal,'gdn_delta',104);
    edge('apply','decay','M550 323H716',teal);
    add('percent',title(533,370,'保留 '+Math.round(s.alpha*100)+'%'));
  });

  define('gdn_write_gate',415,(d,s)=>{
    const {stage,add,edge,title,sub,op,dot}=d;
    stage(5,4,321,407,'按头生成写入系数',violet);
    stage(334,4,331,407,'键列向量 × 差值行向量');
    stage(673,4,282,407,'将修正加回状态',teal);
    add('logits',title(160,74,'u_β  [T×32]')+grid(32,89,256,36,32,3,blue),'gdn_write_proj');
    op('sigmoid',160,173,102,'Sigmoid','sigmoid',violet);
    edge('logits','sigmoid','M160 125V155');
    add('out',title(160,228,'β  [T×32]')+grid(32,239,256,36,32,3,violet));
    edge('sigmoid','out','M160 190V211',violet);
    gate(d,'selected',160,329,'β = '+s.beta,'gdn_delta');
    edge('out','selected','M160 275V311',violet);
    add('ratio',sub(160,380,'修正幅度 '+Math.round(100*s.beta)+'%'));
    vector(d,'error',505,87,'eₜ = vₜ − v̂ₜ',s.error);
    add('key',title(392,143,'kₜᵀ')+s.k.map((v,i)=>cell(368,155+i*32,48,32,blue)+d.val(392,176+i*32,v)).join(''));
    dot('outer',505,187);
    edge('error','outer','M505 102V169');
    edge('key','outer','M416 187H487');
    dot('scale',505,329,'·',violet);
    edge('outer','scale','M505 204V311');
    add('shape',sub(584,217,'kₜᵀ × eₜ')+sub(584,237,'[128×128]'));
    edge('selected','scale','M209 329H487',violet);
    matrix(d,'correction',603,329,'ΔS',s.delta,violet,null,96);
    edge('scale','correction','M522 329H554',teal);
    matrix(d,'old',729,153,'衰减后 S̃',s.decayed,teal,'gdn_forget_gate',100);
    dot('write',729,329,'+',teal);
    edge('old','write','M729 203V311',teal);
    edge('correction','write','M651 329H711',teal);
    matrix(d,'state',860,329,'写回 '+s.name(s.index+1),s.state,teal,'gdn_delta',122);
    edge('write','state','M746 329H798',teal);
  });

  define('gdn_output_gate',426,({stage,add,edge,title,sub,op,dot})=>{
    stage(5,4,950,118,'输出门 · 每个通道一个系数',violet);
    stage(5,130,950,155,'逐头归一化 · 逐元素门控',teal);
    stage(5,293,950,129,'合并 32 个头 · 输出投影');
    const heads=(x,y,tone)=>repeat(32,h=>grid(x+9*h,y,8,40,1,4,tone || (h%2?blue:teal)));
    add('logits',title(132,56,'u_z  [T×4096]')+grid(24,69,216,24,32,2,blue),'gdn_output_proj');
    op('sigmoid',321,81,102,'Sigmoid','sigmoid',violet);
    op('split',488,81,78,'分头','split_heads');
    edge('logits','sigmoid','M240 81H269');
    edge('sigmoid','split','M372 81H448',violet);
    add('out',title(765,51,'G  [T×32×128]')+heads(621,61,violet));
    edge('split','out','M527 81H620',violet);
    add('Y',title(168,191,'Y  [T×32×128]')+heads(24,203)+sub(168,265,'32 头 × 128 通道'),'gdn_delta');
    op('norm',397,223,102,'RMSNorm','hc_rmsnorm');
    dot('gate',537,223,'⊙',violet);
    edge('Y','norm','M311 223H345',teal);
    edge('norm','gate','M448 223H519',teal);
    edge('out','gate','M765 101V153H537V205',violet);
    add('H',title(765,191,'H  [T×32×128]')+heads(621,203));
    edge('gate','H','M554 223H620',teal);
    op('merge',765,275,82,'合并头','merge_heads');
    edge('H','merge','M765 243V257',teal);
    add('flat',title(368,328,'h  [T×4096]')+grid(173,342,390,28,32,2,teal));
    edge('merge','flat','M765 292V301H520V341',teal);
    dot('proj',627,356);
    edge('flat','proj','M563 356H609');
    add('weight',sub(627,401,'Wₒ [4096×2048]'));
    edge('weight','proj','M627 386V374');
    add('result',grid(710,342,195,28,16,2,teal)+sub(807,395,'attn_out [T×2048]'));
    edge('proj','result','M644 356H709',teal);
  });
})(window.Qwen4Flow);
