(function (Q) {
  'use strict';
  Object.assign(Q.nodes, {
    ple_lookup: {
      short: 'N-gram 查表',
      zone: '组件 · N-gram 查表机制',
      color: 'z-violet',
      title: 'N-gram Embedding：每个 token 查 16 行',
      desc: `N-gram Embedding（官方模型卡与技术报告的叫法）不是注意力，而是一块<strong>按局部上下文寻址的只读记忆</strong>：用「以当前 token 结尾的短 n-gram」当钥匙，去 16 张子表里各查 1 行，把拼成的 <strong>N-gram 记忆向量</strong> <code>[T, 2048]</code> 注入 Layer 1（第 2 层）的 4 路残差。全模型只执行一次，其余 39 层跳过。`,
      kv: [
        ['表规模', '16 张子表 × ~1000 万行 × 128 维'],
        ['参数量', '20.5B（BF16 41 GB / FP8 20.5 GB）'],
        ['每 token 读', '16 行（8 bigram + 8 trigram）'],
        ['执行位置', '仅 Layer 1（配置第 2 层）'],
        ['存放', '主机内存 · Layer 0（第 1 层）计算期间提前搬运'],
      ],
      points: [
        `<strong>官方名称：</strong>模型卡与技术报告都叫它 <strong>N-gram Embedding</strong>（报告 §2.3；模型卡写作「N-gram Embedding: 10,000,000（bigrams/trigrams at layer 2）」）。`,
        `<strong>① 取键：</strong>对每个位置，取以当前 token 结尾的 2-gram <code>(t₋₁, t)</code> 与 3-gram <code>(t₋₂, t₋₁, t)</code>。`,
        `<strong>② 算哈希：</strong>每个键算一个哈希值——各位置乘不同乘子再异或，所以 <code>AB</code> 与 <code>BA</code> 算出的值不同，细节见 <button type="button" class="k-link" data-concept="ngram_hash">确定性哈希</button>。`,
        `<strong>③ 定位行号：</strong>一个哈希值分别对 8 个不同的素数取模，得到 8 个互不相关的行号；bigram 落在子表 0–7，trigram 落在子表 8–15。`,
        `<strong>④ 查表：</strong>16 个行号各取一行，每行 128 维，首尾拼成 N-gram 记忆向量 <code>[T, 2048]</code>。`,
        `<strong>⑤ 门控注入：</strong>把 <strong>N-gram 记忆向量</strong> <code>[T, 2048]</code> 投影成 key / value，用当前 4 路残差状态当 query 与 key 逐路匹配，得到每路一个 0–1 的标量门控（记忆与上下文矛盾时接近 0），输出门控 × value，再过一个抽头落在 t / t-3 / t-6 / t-9 的短卷积，一起加回 4 路残差。`,
        `<strong>⑥ 边界：</strong>前文不足（序列开头）或跨句边界时，前文用 EOS 填充。`,
        `<strong>为什么放第 2 层：</strong>让主机内存的提前搬运与第 1 层计算重叠，见 <button type="button" class="k-link" data-concept="ple_why_layer2">层位消融</button>。`,
        `<strong>它不做什么：</strong>不产生跨 token 交互（除短卷积）、不改变残差形状、不占显存——总参 35B → 57B，每 token 激活仍是 3B。`,
      ],
      concepts: [
        'ngram_hash',
        'ple_kv_proj',
        'ple_gate',
        'ple_grouped_norm',
        'ple_short_conv',
        'host_prefetch',
        'ple_why_layer2',
      ],
    },
  });
})(window.Qwen4Flow);
