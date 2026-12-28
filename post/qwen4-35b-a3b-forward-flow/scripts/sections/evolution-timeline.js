(function (Q) {
  'use strict';

  var NEXT = 'tl-rel-qwen3-next';
  var V35 = 'tl-rel-qwen3-5';
  var BASE = 'tl-rel-qwen3-8-base';
  var FLASH = 'tl-rel-qwen3-8-flash';
  var V4 = 'tl-rel-qwen4-35b';

  // Mechanisms describe model adoption. A kernel PR may only implement an optional runtime path.
  var mechanisms = {
    qsa: 'QSA 稀疏注意力',
    gr: 'Gated Residual',
    ple: 'PLE / N-gram',
    gate: 'GDN Sigmoid 输出门',
    share: 'MTP 复用 QSA 索引',
    hybrid: 'GDN 混合注意力',
    mtp: '1 层 MTP',
    service: '型号接入与部署',
    sampler: '通用采样'
  };

  var ITEMS = [
    {
      kind: 'model',
      id: NEXT,
      date: '2025-09-11',
      sortMerged: '2025-09-11T00:00:00Z',
      sortCreated: '2025-09-11T00:00:00Z',
      badge: '模型发布',
      title: 'Qwen3-Next-80B-A3B',
      meta: '开源 · Base / Instruct / Thinking',
      desc: '首次引入混合注意力骨架与配套组件。',
      mechs: [
        { text: '3:1 GDN + Gated Attn', cls: 'is-base' },
        { text: 'zero-centered RMSNorm', cls: 'is-base' },
        { text: 'Partial RoPE', cls: 'is-base' },
        { text: '1 层 MTP', cls: 'is-base' }
      ]
    },
    {
      kind: 'vllm',
      target: NEXT,
      sortMerged: '2025-09-11T07:32:00Z',
      commit: 'e93f4cc9e3',
      pr: 24526,
      topics: ['hybrid', 'mtp'],
      stage: '架构接入',
      desc: '合入 <strong>Qwen3-Next</strong> 混合注意力模型实现（<code>qwen3_next.py</code>）。',
      mechs: [
        { text: '3:1 GDN 混合骨架', cls: 'is-base' },
        { text: '1 层 MTP', cls: 'is-base' }
      ],
      durationText: '审校约 38 小时'
    },
    {
      kind: 'vllm',
      target: V35,
      sortMerged: '2026-02-09T13:12:00Z',
      commit: '9562912cea',
      pr: 34110,
      topics: ['hybrid', 'mtp'],
      stage: '型号适配',
      desc: '预合并 <strong>Qwen3.5</strong> 支持（<code>qwen3_5.py</code>），沿用并扩展混合骨架。',
      mechs: [
        { text: 'GDN + Full Attn', cls: 'is-base' },
        { text: '1 层 MTP', cls: 'is-base' }
      ],
      durationText: '10 小时合入'
    },
    {
      kind: 'model',
      id: V35,
      short: 'Qwen3.5',
      date: '2026-02-16',
      sortMerged: '2026-02-16T00:00:00Z',
      sortCreated: '2026-02-16T00:00:00Z',
      badge: '模型发布',
      title: 'Qwen3.5（397B-A17B / Plus）',
      meta: '开源 · 除夕发布',
      desc: '原生多模态旗舰系列，继续采用混合架构与高稀疏度 MoE。',
      mechs: [
        { text: 'GDN + Full Attn', cls: 'is-base' },
        { text: '1 层 MTP', cls: 'is-base' },
        { text: '高稀疏 MoE', cls: 'is-base' }
      ]
    },
    {
      kind: 'note',
      id: BASE,
      date: '2026-08-14',
      sortMerged: '2026-08-14T00:00:00Z',
      sortCreated: '2026-08-14T00:00:00Z',
      badge: '对照基准',
      title: 'Qwen3.8-27B',
      meta: '开源 · <code>model_type: qwen3_5</code>',
      desc: '前代代码对照基准（<code>full_attention_interval: 4</code>）。',
      mechs: [
        { text: 'swish 输出门（SiLU）', cls: 'is-base' },
        { text: '无 QSA / GR / PLE', cls: 'is-util' }
      ]
    },
    {
      kind: 'model',
      major: true,
      id: FLASH,
      date: '2026-08-26',
      sortMerged: '2026-08-26T00:00:00Z',
      sortCreated: '2026-08-26T00:00:00Z',
      badge: '模型发布',
      title: 'Qwen3.8-Flash-Next',
      meta: '开源 · Qwen4 架构预览（全球滚动至 08-27）',
      desc: '125B 主干（6B 激活）+ 51B N-gram 表，首次完整落地 Qwen4 核心新机制。',
      mechs: [
        { text: 'QSA 稀疏注意力' },
        { text: 'Gated Residual' },
        { text: 'PLE / N-gram' },
        { text: 'GDN Sigmoid 门', reuse: true },
        { text: 'MTP 复用 QSA 索引', reuse: true },
        { text: 'Muon 优化器' }
      ]
    },
    {
      kind: 'vllm',
      major: true,
      target: FLASH,
      sortMerged: '2026-08-31T05:57:00Z',
      commit: 'e126687a9a',
      pr: 53896,
      reusedBy: [V4],
      topics: ['qsa', 'gr', 'ple', 'gate', 'share', 'hybrid', 'mtp'],
      stage: '架构接入',
      desc: '<strong>共享架构首落</strong>：新增 <code>vllm/models/qwen4_exp/</code>（124 文件），接入 QSA、四路门控残差、PLE 等机制。',
      mechs: [
        { text: 'QSA 稀疏注意力' },
        { text: 'Gated Residual' },
        { text: 'PLE / N-gram' },
        { text: 'GDN Sigmoid 门', reuse: true },
        { text: 'MTP 复用 QSA 索引', reuse: true }
      ],
      durationText: '审校 5 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-09-02T04:32:16Z',
      commit: 'f870b92976',
      pr: 54517,
      topics: ['ple'],
      stage: '算子优化',
      desc: '融合 Qwen4Exp 的 <code>ple_gate</code> 等算子。',
      mechs: [
        { text: 'PLE kernel 融合' }
      ],
      durationText: '审校 ~2 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-09-07T12:15:45Z',
      commit: '94e26dd3dd',
      pr: 54890,
      reusedBy: [V4],
      topics: ['qsa'],
      stage: '缓存优化',
      desc: '为 QSA 稀疏索引器提供低精度缓存支持。',
      mechs: [
        { text: 'QSA FP8 索引缓存' }
      ],
      durationText: '审校 ~5 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-09-09T14:32:35Z',
      commit: '3116c5d06b',
      pr: 54371,
      reusedBy: [V4],
      topics: ['ple'],
      stage: '内存优化',
      desc: '支持主机内存卸载与张量并行。',
      mechs: [
        { text: 'UVA PLE 主机卸载' },
        { text: 'Engram TP' }
      ],
      durationText: '审校 11 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-09-16T15:07:52Z',
      commit: 'dff1bde84d',
      pr: 55557,
      topics: ['qsa'],
      stage: '缓存优化',
      desc: 'QSA 主注意力 KV 缓存支持低精度格式。',
      mechs: [
        { text: 'QSA KV fp8_e4m3' }
      ],
      durationText: '审校 ~10 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-10-14T00:24:55Z',
      commit: '4e0681ed56',
      pr: 56273,
      topics: ['ple'],
      stage: '量化支持',
      desc: 'Qwen4Exp 首个 packed NVFP4 PLE 量化支持。',
      mechs: [
        { text: 'NVFP4 PLE' }
      ],
      durationText: '审校 ~33 天'
    },
    {
      kind: 'note',
      date: '2026-11-16',
      sortMerged: '2026-11-16T00:00:00Z',
      sortCreated: '2026-11-16T00:00:00Z',
      badge: '闭源旗舰',
      title: 'Qwen4-Max',
      meta: '闭源 API · 不在 vLLM 中',
      desc: 'Qwen4 世代首个闭源旗舰型号上线（早于开源的 Qwen4-35B-A3B 约 18 天）。'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-11-19T14:46:03Z',
      commit: '5e921de215',
      pr: 59209,
      topics: ['qsa'],
      stage: '缓存优化',
      desc: '首次合入 HiSparse for QSA 支持（<code>#74707</code> 前置里程碑）。',
      mechs: [
        { text: 'HiSparse for QSA' }
      ],
      durationText: '审校 ~51 天'
    },
    {
      kind: 'vllm',
      target: FLASH,
      sortMerged: '2026-11-30T05:46:46Z',
      commit: '94e09ea83c',
      pr: 58449,
      reusedBy: [V4],
      topics: ['share', 'mtp'],
      stage: '算子优化',
      desc: '元数据更新融合到 GPU，后两步可进 CUDA Graph。',
      mechs: [
        { text: 'MTP 复用 QSA 索引', reuse: true },
        { text: '元数据 GPU 融合' }
      ],
      durationText: '审校 ~67 天'
    },
    {
      kind: 'vllm',
      genericLabel: '通用 · Sampler',
      sortMerged: '2026-12-03T09:04:11Z',
      commit: '9792639fe1',
      pr: 66792,
      topics: ['sampler'],
      stage: '通用优化',
      desc: '通用采样核优化（约 3× 加速）。',
      mechs: [
        { text: 'Triton top-k/top-p', cls: 'is-util' }
      ],
      durationText: '审校 23 天'
    },
    {
      kind: 'model',
      major: true,
      id: V4,
      date: '2026-12-04',
      sortMerged: '2026-12-04T00:00:00Z',
      sortCreated: '2026-12-04T00:00:00Z',
      badge: '模型发布',
      title: 'Qwen4-35B-A3B',
      meta: '开源 · Apache 2.0',
      desc: 'Qwen4 世代首个开源模型发布，复用 <code>qwen4_exp</code> 架构并定型 35B-A3B。',
      mechs: [
        { text: 'qwen4_exp 复用', reuse: true },
        { text: '40 层' },
        { text: '~20.5B N-gram 表' },
        { text: '1M 上下文' }
      ]
    },
    {
      kind: 'vllm',
      target: V4,
      sortMerged: '2026-12-04T02:14:00Z',
      commit: '67664d0bfc',
      pr: 71737,
      topics: ['service'],
      stage: '部署配置',
      desc: '新增 <strong>Qwen4-35B-A3B 部署 recipe</strong>。',
      mechs: [
        { text: '部署 recipe', cls: 'is-util' }
      ],
      durationText: '8 分钟合入'
    },
    {
      kind: 'vllm',
      major: true,
      target: V4,
      sortMerged: '2026-12-04T17:23:16Z',
      commit: '937ab3837e',
      pr: 71659,
      topics: ['service', 'qsa', 'gr', 'hybrid', 'mtp'],
      stage: '型号适配',
      desc: '正式接入 <strong>Qwen4 MoE</strong>（映射到 <code>qwen4_exp</code>）、Chat 解析与前端（95 文件）。',
      mechs: [
        { text: 'Qwen4 MoE', reuse: true },
        { text: 'GDN / GR / MTP 算子', reuse: true },
        { text: 'NVFP4 QSA 主 KV' },
        { text: 'Chat 前端', cls: 'is-util' }
      ],
      durationText: '~23 小时合入'
    },
    {
      kind: 'vllm',
      target: V4,
      sortMerged: '2026-12-15T21:47:38Z',
      commit: '243ad344ad',
      pr: 74707,
      topics: ['qsa'],
      stage: '缓存优化',
      desc: '稀疏与低精度 KV 组合支持。',
      mechs: [
        { text: 'HiSparse' },
        { text: 'NVFP4 QSA KV' }
      ],
      durationText: '审校 ~2.8 小时'
    }
  ];

  var models = {};
  ITEMS.forEach(function (item) {
    if (item.id) models[item.id] = item;
    if (!item.pr) return;
    item.first = Q.prHistory[item.pr];
    item.sortCreated = item.first.opened;
    item.dateCreated = item.sortCreated.slice(0, 10);
    item.dateMerged = item.sortMerged.slice(0, 10);
  });
  var prs = ITEMS.filter(function (item) { return item.pr; }).sort(function (a, b) {
    return a.sortCreated.localeCompare(b.sortCreated);
  });

  // Publication dates belong to specific documents, not to all later kernel optimizations.
  var releases = [
    {
      title: 'Qwen4 预览架构', topics: ['qsa', 'gr', 'ple', 'gate', 'share'],
      source: 'https://github.com/QwenLM/Qwen4/blob/a2d8b7b6ebc9500b13725877f2cefacae5e72e25/tech_report.pdf', label: 'Flash-Next 技术报告', date: '2026-08-26',
      users: [FLASH, V4]
    },
    {
      title: 'Gated DeltaNet', topics: ['hybrid'],
      source: 'https://arxiv.org/abs/2412.06464v1', label: 'GDN 论文 v1', date: '2024-12-09',
      users: [NEXT, V35, BASE, FLASH, V4]
    }
  ];

  function modelName(id) {
    return models[id].short || models[id].title;
  }

  function stamp(time) {
    return time.slice(0, 16).replace('T', ' ') + 'Z';
  }

  function prLink(item) {
    return '<a href="https://github.com/vllm-project/vllm/pull/' + item.pr +
      '" target="_blank" rel="noopener">#' + item.pr + '</a>';
  }

  function days(date, baseline) {
    return (Date.parse(date) - Date.parse(baseline)) / 86400000;
  }

  function offset(date, baseline) {
    var d = days(date, baseline);
    if (!d) return '同日';
    return (d < 0 ? '早 ' : '晚 ') + Math.abs(d) + ' 天';
  }

  function timing(date, baseline) {
    if (!baseline) return '<span>不比较</span>';
    var d = days(date, baseline);
    return '<b class="tl-when ' + (d < 0 ? 'before' : d > 0 ? 'after' : 'same') + '">' +
      offset(date, baseline) + '</b>';
  }

  function publication(item, topic) {
    return releases.find(function (release) {
      return release.topics.some(function (key) {
        return (topic === 'all' || key === topic) && item.topics.includes(key);
      });
    });
  }

  function adoption(item) {
    if (!item.target) return '<div class="tl-users">通用采样路径，不绑定型号</div>';
    var release = publication(item, 'all');
    var label = '专用配置 · ' + modelName(item.target);
    if (item.target === V4 && release) return '';
    if (item.reusedBy) {
      label = '后续复用 · ' + item.reusedBy.map(modelName).join('、');
    } else if (release) {
      label = '采用该架构 · ' + release.users.map(modelName).join('、');
    }
    return '<div class="tl-users">' + label + '</div>';
  }

  function comparisonRow(label, date, item, key) {
    return '<div class="tl-compare-row" data-qa-node="compare-' + item.pr + '-' + key + '"><strong>' + label + '</strong><time>' + date +
      '</time><span>提出 ' + timing(item.dateCreated, date) + '</span></div>';
  }

  function firstLink(item, label) {
    return '<a href="https://github.com/vllm-project/vllm/commit/' + item.first.sha +
      '" target="_blank" rel="noopener">' + label + '</a>';
  }

  function activity(label, time, date, detail) {
    return '<div><span>' + label + '</span> ' + timing(time.slice(0, 10), date) +
      '<time datetime="' + time + '">' + time.slice(0, 10) + ' ' + time.slice(11, 19) +
      '</time><small>' + detail + '</small></div>';
  }

  function commitRow(item, basis) {
    var c = item.first;
    var ref = basis === 'tech' ? publication(item, 'all') : models[item.target];
    var date = ref && ref.date;
    var label = !ref ? '无可比日期' : (ref.label || modelName(item.target)) + ' · ' + date;
    var review = '<a href="' + c.reviewURL + '" target="_blank" rel="noopener">' + c.reviewer + '</a>';
    var gap = Math.round((Date.parse(c.opened) - Date.parse(c.authored)) / 60000);
    var diff = Math.abs(gap);
    var span = (diff >= 1440 ? Math.floor(diff / 1440) + ' 天 ' : '') +
      (diff >= 60 ? Math.floor(diff / 60) % 24 + ' 小时 ' : '') + diff % 60 + ' 分钟';
    var note = c.authored > c.opened ? '作者时间晚于开 PR，原始历史不完整' :
      '作者时间比 PR 早 ' + (diff ? '约 ' + span : '不足 1 分钟');
    return '<div class="tl-commit" data-qa-node="commit-' + item.pr + '">' +
      '<div class="tl-commit-title">' + prLink(item) + '<strong>' +
      (item.target ? modelName(item.target) : '通用') + ' · ' +
      (item.stage === '架构接入' || item.stage === '型号适配' ? item.stage : item.mechs[0].text) +
      '</strong><span>对照　' + label + '</span></div>' +
      '<div class="tl-stamps">' +
      activity('作者时间', c.authored, date, firstLink(item, c.sha.slice(0, 10)) + ' · 首个提交') +
      activity('提交者时间', c.committed, date, c.force ? '分支有强推记录' : '未见强推记录') +
      activity('PR 创建', c.opened, date, '保留 ' + c.count + ' 个提交') +
      activity('他人评审', c.reviewed, date, review) +
      '</div><div class="tl-foot">首个提交改动 ' + c.files + ' 个文件，新增 ' +
      c.added.toLocaleString('en-US') + ' 行　·　' + note + '</div></div>';
  }

  function compareFirstCommits(flash, moe) {
    var report = '2026-08-26T12:29:38Z';
    var image = '2026-12-03T12:37:11.921Z';
    var reportGap = (Date.parse(flash.first.committed) - Date.parse(report)) / 60000;
    var imageGap = Math.round((Date.parse(moe.first.opened) - Date.parse(image)) / 60000);

    function event(time, text) {
      return '<li><time datetime="' + time + '">' + time.slice(11, 19) + '</time><span>' + text + '</span></li>';
    }

    function card(item, stage, title, milestone, features, evidence) {
      var first = item.first;
      return '<div class="tl-insight" data-qa-node="insight-' + item.pr + '">' +
        '<div class="tl-case-title">' + prLink(item) + ' · ' + modelName(item.target) + ' · ' + stage + '</div>' +
        '<strong>' + title + '</strong>' +
        '<div class="tl-users">' + first.opened.slice(0, 10) + ' · UTC</div>' +
        '<ol>' + milestone +
          event(first.authored, firstLink(item, '首个提交的作者时间')) +
          event(first.opened, '创建 PR ' + prLink(item)) +
        '</ol>' +
        '<div class="tl-case-stats">首个提交改动 <b>' + first.files + ' 个文件</b>，新增 <b>' +
          first.added.toLocaleString('en-US') + ' 行</b>，已覆盖 ' + features + '。</div>' +
        '<p>' + evidence + '</p></div>';
    }

    return '<div class="tl-insights">' +
      card(flash, '架构接入', 'vLLM 成员很可能在技术报告公开前就已参与适配',
        event(report, '<a href="https://github.com/QwenLM/Qwen4/commit/4f58f4ddd855bedaf7eadcd53bbbb1b3362cecff" target="_blank" rel="noopener">Flash-Next 技术报告入库</a>'),
        'QSA、PLE、GR 和 MTP',
        '报告入库与首个代码提交仅相隔 <b>' + reportGap + ' 分钟</b>。首个提交已有 <b>7 条共同作者署名</b>，包括' +
        '<a href="https://github.com/vllm-project/vllm/pull/34110#pullrequestreview-3770990967" target="_blank" rel="noopener">曾参与 vLLM 评审的 Isotr0py</a>。') +
      card(moe, '型号适配', '双方很可能在 12 月 4 日型号发布前就已合作适配',
        event(image, 'NVIDIA 首日镜像构建完成'),
        'Qwen4 MoE、NVFP4 QSA KV、GDN 和 MTP',
        '镜像构建比 PR 创建早约 <b>' + Math.floor(imageGap / 60) + ' 小时 ' + imageGap % 60 + ' 分钟</b>。6 条共同署名中有 5 位开发者和 1 个 AI。' +
        '<a href="https://vllm.ai/blog/2026-12-04-qwen4-35b-a3b#acknowledgements" target="_blank" rel="noopener">vLLM 首日公告</a>确认了与 Qwen 团队的合作。') +
      '</div>' +
      '<p class="tl-case-limit">两条 PR 都支持提前协作的判断。#71659 针对具体型号，无法据此推断新架构的适配起点。现有记录也无法确定合作提前了多久，或何时交付最终权重。</p>';
  }

  function commitView(basis) {
    var key = [53896, 71659, 24526, 34110];
    var main = key.map(function (n) { return prs.find(function (item) { return item.pr === n; }); });
    var other = prs.filter(function (item) { return !key.includes(item.pr); });
    function rows(items) {
      return items.map(function (item) { return commitRow(item, basis); }).join('');
    }
    return '<div class="tl-controls">' +
      selectControl('参照', 'commitBasis', {model: '对应型号发布日', tech: '技术文档日期'}, basis) +
      '<strong>' + prs.length + ' 条 PR · ' +
      prs.reduce(function (n, item) { return n + item.first.count; }, 0) + ' 个保留提交 · UTC</strong></div>' +
      compareFirstCommits(main[0], main[1]) +
      '<div class="tl-subhead">架构与型号接入</div>' + rows(main) +
      '<div class="tl-subhead">后续优化与部署</div>' + rows(other);
  }

  function overview() {
    var shared = prs.find(function (pr) { return pr.pr === 53896; });
    var specific = prs.find(function (pr) { return pr.pr === 71659; });
    var date = models[V4].date;
    return '<p class="tl-intro">本页收录 ' + prs.length + ' 条 vLLM PR。支持 QSA 等机制的 ' +
      prLink(shared) + ' <strong>与 Flash-Next 报告同日提出</strong>，比 Qwen4-35B-A3B 发布' +
      offset(shared.dateCreated, date) + '。该型号的接入 PR ' + prLink(specific) +
      ' 提出于发布前 ' + days(date, specific.dateCreated) + ' 天。</p>';
  }

  function techView() {
    return releases.map(function (release) {
      var item = prs.find(function (pr) {
        return release.topics.every(function (topic) { return pr.topics.includes(topic); });
      });
      var label = '<a href="' + release.source + '" target="_blank" rel="noopener">' + release.label + ' ↗</a>';
      return '<div class="tl-comparison">' +
        '<div class="tl-summary"><strong>' + release.title + '</strong><span>最早收录 ' + prLink(item) +
        '</span><span>' + firstLink(item, '首个提交 ' + item.first.authored.slice(0, 10)) + '　提出 ' + item.dateCreated + '</span></div>' +
        '<div class="tl-topics">' + release.topics.map(function (key) {
          return '<button type="button" data-topic="' + key + '">' + mechanisms[key] + ' ↗</button>';
        }).join('') + '</div>' +
        comparisonRow(label, release.date, item, 'source') +
        release.users.map(function (id) {
          return comparisonRow(modelName(id), models[id].date, item, id);
        }).join('') + '</div>';
    }).join('');
  }

  function prRows(items, reference, filters) {
    return '<div class="tl-records">' + items.map(function (item) {
      var baseline = reference || (item.target && models[item.target].date);
      var comparison = '';
      if (filters && filters.basis === 'tech') {
        var release = publication(item, filters.topic);
        baseline = release && release.date;
        comparison = release ? release.label + ' ' : '无独立公开日';
      }
      var name = item.target ? modelName(item.target) : '通用';
      return '<div class="tl-record" data-qa-node="pr-' + item.pr + '" data-pr="' + item.pr + '">' +
        '<div class="tl-ref">' + prLink(item) + '<small>' + item.stage + '</small></div>' +
        '<div class="tl-detail"><strong>' + name + '</strong>' +
        (!reference ? ' <span class="tl-users">' + comparison + '</span>' +
          (baseline ? '<time>' + baseline + '</time>' : '') : '') +
        '<div>' + item.mechs.map(function (m) { return m.text; }).join(' · ') + '</div>' +
        (reference ? '' : adoption(item)) +
        '<div class="tl-users">' + firstLink(item, '首个提交 · 作者时间 ' + stamp(item.first.authored)) + '</div></div>' +
        '<div class="tl-event" title="' + stamp(item.sortCreated) + '">提出 ' +
          timing(item.dateCreated, baseline) + '<time>' + item.dateCreated + '</time></div></div>';
    }).join('') + '</div>';
  }

  function selectControl(label, name, options, value) {
    return '<label>' + label + ' <select data-filter="' + name + '">' +
      Object.keys(options).map(function (key) {
        return '<option value="' + key + '"' + (key === value ? ' selected' : '') + '>' + options[key] + '</option>';
      }).join('') + '</select></label>';
  }

  function modelView(id) {
    var options = {};
    [V4, FLASH, V35, NEXT].forEach(function (key) { options[key] = modelName(key); });
    var date = models[id].date;
    var direct = prs.filter(function (pr) { return pr.target === id; });
    // Only include earlier paths documented for this model, not every optional kernel.
    var reused = prs.filter(function (pr) {
      return pr.reusedBy && pr.reusedBy.includes(id);
    });
    return '<div class="tl-controls">' + selectControl('对照型号', 'model', options, id) +
      '<strong>发布于 ' + date + '</strong></div>' +
      '<div class="tl-subhead">对应型号的 PR · ' + direct.length + ' 条</div>' +
      prRows(direct, date) + (reused.length ?
        '<div class="tl-subhead">沿用 Flash-Next 的实现 · ' + reused.length + ' 条</div>' +
        prRows(reused, date) : '');
  }

  function prView(filters) {
    var topic = filters.topic;
    var phase = filters.phase;
    var tech = filters.basis === 'tech';
    var filtered = prs.filter(function (pr) {
      if (topic !== 'all' && !pr.topics.includes(topic)) return false;
      if (phase === 'all') return true;
      var ref = tech ? publication(pr, topic) : models[pr.target];
      if (!ref) return phase === 'none';
      var delta = days(pr.dateCreated, ref.date);
      return phase === (delta < 0 ? 'before' : delta > 0 ? 'after' : 'same');
    });
    return '<div class="tl-controls">' +
      selectControl('技术', 'topic', Object.assign({all: '全部技术'}, mechanisms), topic) +
      selectControl('参照', 'basis', {model: '对应型号发布日', tech: '技术文档公开日'}, filters.basis) +
      selectControl('提出时间', 'phase', {all: '全部时间', before: '发布前', same: '发布同日', after: '发布后', none: '无可比日期'}, phase) +
      '<strong aria-live="polite">' + filtered.length + ' 条 PR</strong></div>' +
      (filtered.length ? prRows(filtered, null, filters) : '<p>该组合没有收录的 PR。</p>');
  }

  function bindViews(root) {
    var view = 'tech';
    var filters = { commitBasis: 'model', model: V4, basis: 'model', topic: 'all', phase: 'all' };
    var analysis = root.querySelector('.tl-analysis');
    var history = root.querySelector('.tl-history');
    function update() {
      root.querySelectorAll('[data-view]').forEach(function (button) {
        button.setAttribute('aria-pressed', String(button.dataset.view === view));
      });
      history.hidden = view !== 'history';
      analysis.hidden = !history.hidden;
      if (view === 'commits') analysis.innerHTML = commitView(filters.commitBasis);
      if (view === 'tech') analysis.innerHTML = techView();
      if (view === 'model') analysis.innerHTML = modelView(filters.model);
      if (view === 'pr') analysis.innerHTML = prView(filters);
    }
    root.addEventListener('click', function (event) {
      var button = event.target.closest('[data-view], [data-topic]');
      if (!button) return;
      view = button.dataset.view || 'pr';
      if (button.dataset.topic) {
        filters.topic = button.dataset.topic;
        filters.basis = 'tech';
        filters.phase = 'all';
      }
      update();
      if (button.dataset.topic) {
        root.querySelector('[data-view="pr"]').focus({preventScroll: true});
        root.querySelector('.tl-views').scrollIntoView({block: 'nearest'});
      }
    });
    root.addEventListener('change', function (event) {
      var key = event.target.dataset.filter;
      if (!key) return;
      filters[key] = event.target.value;
      update();
      analysis.querySelector('[data-filter="' + key + '"]').focus({preventScroll: true});
    });
    update();
  }

  function renderMechs(mechs) {
    if (!mechs || !mechs.length) return '';
    return '<div class="tl-mech-tags">' + mechs.map(function (m) {
      var cls = 'tl-mech' + (m.cls ? ' ' + m.cls : '') + (m.reuse ? ' is-reuse' : '');
      var mark = m.reuse
        ? '<i class="tl-reuse-mark" title="前代已有相似机制，在此基础上复用/演进">复用</i>'
        : '';
      return '<span class="' + cls + '">' + m.text + mark + '</span>';
    }).join('') + '</div>';
  }

  function renderItem(item, idx) {
    var classes = ['tl-item', 'is-' + item.kind];
    if (item.major) classes.push('is-major');

    var attrs = [
      'class="' + classes.join(' ') + '"',
      'data-order="' + idx + '"',
      'data-sort-created="' + item.sortCreated + '"'
    ];
    if (item.id) attrs.push('id="' + item.id + '"');
    if (item.target) attrs.push('data-target="' + item.target + '"');
    if (item.dateCreated) attrs.push('data-date-created="' + item.dateCreated + '"');

    if (item.kind === 'vllm') {
      var targetLabel = item.target && modelName(item.target);
      var targetControl = item.target
        ? '<button type="button" class="tl-target" data-target="' + item.target +
          '" data-label="' + targetLabel +
          '" title="定位到 ' + targetLabel + ' 发布">↑ ' + targetLabel + '</button>'
        : '<span class="tl-target is-generic">' + (item.genericLabel || '通用') + '</span>';

      var deltaHtml = item.target
        ? '<span class="tl-delta">相对该型号 · 提出' + offset(item.dateCreated, models[item.target].date) + '</span>' : '';
      var tagsHtml = '<div class="tl-tags">' +
        firstLink(item, '<span class="tl-tag">作者时间 ' + stamp(item.first.authored) + '</span>') +
        '<span class="tl-tag is-created">提出 ' + stamp(item.sortCreated) + '</span>' +
        '</div>';

      return '<li ' + attrs.join(' ') + '>' +
        '<div class="tl-side">' +
          '<div class="tl-date">' + item.dateCreated + '</div>' +
          targetControl +
        '</div>' +
        '<div class="tl-node" aria-hidden="true"></div>' +
        '<div class="tl-card">' +
          '<div class="tl-head">' +
            '<span class="tl-badge is-vllm">vLLM</span>' +
            '<code>' + item.commit + '</code>' +
            prLink(item) +
            deltaHtml +
          '</div>' +
          '<p>' + item.desc + '</p>' +
          renderMechs(item.mechs) +
          adoption(item) + tagsHtml +
        '</div>' +
      '</li>';
    }

    var badgeCls = item.kind === 'note' ? 'is-note' : 'is-model';
    var metaHtml = item.meta ? '<span class="tl-meta">' + item.meta + '</span>' : '';
    return '<li ' + attrs.join(' ') + '>' +
      '<div class="tl-date">' + item.date + '</div>' +
      '<div class="tl-node" aria-hidden="true"></div>' +
      '<div class="tl-card">' +
        '<div class="tl-head">' +
          '<span class="tl-badge ' + badgeCls + '">' + item.badge + '</span>' +
          '<strong>' + item.title + '</strong>' +
          metaHtml +
        '</div>' +
        '<p>' + item.desc + '</p>' +
        renderMechs(item.mechs) +
      '</div>' +
    '</li>';
  }

  function buildListWithGaps(items) {
    var ordered = items.slice().sort(function (a, b) {
      return (Date.parse(a.sortCreated) || 0) - (Date.parse(b.sortCreated) || 0);
    });
    var html = [];
    var prevTime = null;
    ordered.forEach(function (item, idx) {
      var t = Date.parse(item.sortCreated);
      if (prevTime !== null && !isNaN(t) && (t - prevTime) >= 35 * 86400000) {
        var days = Math.round((t - prevTime) / 86400000);
        var label = days >= 45 ? '约 ' + Math.round(days / 30) + ' 个月后' : '约 ' + days + ' 天后';
        html.push('<li class="tl-gap"><span>' + label + '</span></li>');
      }
      html.push(renderItem(item, idx));
      if (!isNaN(t)) prevTime = t;
    });
    return html.join('\n');
  }

  Q.initEvolutionTimeline = function () {
    var root = document.getElementById('p6-3-root');
    if (!root) return;

    root.innerHTML =
      overview() +
      '<div class="tl-views" role="group" aria-label="选择对照视图">' +
        [['tech', '技术首发'], ['commits', '首个提交'], ['model', '按模型看'], ['pr', 'PR 明细'], ['history', '时间线']].map(function (v) {
          return '<button type="button" data-view="' + v[0] + '">' + v[1] + '</button>';
        }).join('') +
      '</div>' +
      '<div class="tl-analysis"></div>' +
      '<div class="tl-history" hidden>' +
      '<div class="tl-legend" aria-label="时间线图例">' +
        '<span class="tl-legend-item"><i class="tl-dot is-model" aria-hidden="true"></i>模型发布</span>' +
        '<span class="tl-legend-item"><i class="tl-dot is-vllm" aria-hidden="true"></i>vLLM 支持 / 优化</span>' +
        '<span class="tl-legend-item"><i class="tl-dot is-note" aria-hidden="true"></i>参考对照 / 闭源</span>' +
        '<span class="tl-legend-item"><span class="tl-mech">Qwen4 新机制</span></span>' +
        '<span class="tl-legend-item"><span class="tl-mech is-reuse">复用/演进<i class="tl-reuse-mark">复用</i></span></span>' +
        '<span class="tl-legend-item"><span class="tl-mech is-base">前代沿用机制</span></span>' +
      '</div>' +
      '<div class="tl-wrap">' +
        '<svg class="tl-arrows" id="tlArrows" aria-hidden="true"></svg>' +
        '<ol class="tl-list" data-mode="created" aria-label="Qwen 与 vLLM 机制演进时间线（按提出时间）">' +
          buildListWithGaps(ITEMS) +
        '</ol>' +
      '</div>' +
      '</div>' +
      '<p class="src">资料来源　<a href="https://github.com/QwenLM/Qwen4#news">Qwen 发布记录</a> · <a href="https://github.com/QwenLM/Qwen4/blob/a2d8b7b6ebc9500b13725877f2cefacae5e72e25/tech_report.pdf" target="_blank" rel="noopener">架构报告</a> · <a href="https://vllm-project.github.io/2026/12/04/qwen4-35b-a3b.html">vLLM 首日说明</a></p>';
    bindViews(root);
  };
})(window.Qwen4Flow);
