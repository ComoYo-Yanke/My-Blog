---
title: 经验主义用在今天的AI？
date: 2026-12-30
slug: empiricism-and-todays-ai
tags: [AI, Essay, Commentary]
excerpt: 警惕经验主义。过去的成功能够证明一个国家具有追赶的能力，却无法证明它在未来任何技术范式下都必然追赶成功。历史经验可以作为判断的依据，却不能代替对当前竞争机制的分析。
---

> 🌐 **English** · <a href="#zh" onclick="event.preventDefault(); document.getElementById('zh')?.scrollIntoView({behavior:'smooth'}); return false;">中文 ↓</a> · *This post is bilingual.*

Be wary of empiricism. Past success can prove that a country has the ability to catch up, but it cannot prove that it will inevitably succeed in catching up under any future technological paradigm. Historical experience can serve as a basis for judgment, but it cannot replace an analysis of the current competitive mechanism.

## 1. Chasing a fast-moving target

Suppose the leader's level of technology is 100 and the pursuer's is 50.

If the leader advances 5% a year and the pursuer advances 20% a year, the pursuer catches up in about five years. If the leader advances 30% a year and the pursuer advances 40% a year, it takes about ten years. If both grow at the same rate, the absolute gap even widens. And AI happens to be in a stage where technology, capital and talent are highly concentrated. The leader also has a very strong incentive to keep its advantage.

## 2. What is special about AI is that it may accelerate its own development

This is where I think the bigger worry lies. A stronger AI can help with: designing next-generation chips; optimizing compilers and computing frameworks; conducting algorithm research and experiments; generating and filtering training data; raising the productivity of researchers and engineers. If this positive feedback is strong enough, a technological lead may turn into a lead in R&D efficiency, further widening the gap in the next generation of technology.

Besides, semiconductors are an entire industrial system — lithography, materials, precision instruments, fabrication, yield, advanced packaging, algorithms, data, development tools, commercialization, computing libraries, high-speed interconnect, electric power… These links are interlocked and mutually dependent; any single bottleneck can greatly constrain all the others.

And consider the two countries' current investment in AI R&D: in model R&D, the US spends about 1.45% of GDP and China about 0.8%; in AI infrastructure, the US spends about 1.75% of GDP and China about 0.45%. Overall, US investment in AI is roughly 2.5 times China's (data from the [IMF](https://www.imf.org/external/datamapper/NGDPD%40WEO)).

So the US is investing heavily in this. If you're thinking about overtaking them, they're not fools — they won't wait for you the way they used to. Of course, the amount invested cannot directly measure technological progress; algorithmic innovation, engineering efficiency, energy prices and the spread of open-source technology could all change the competitive landscape.

But at least judging from the publicly available investment data, the belief that China can naturally catch up with the US simply by keeping its current pace and letting time pass lacks sufficient grounds. We must make more changes.

---

## Appendix · Data & math behind this post

**AI investment as a share of GDP**

| Item | United States | China | US ÷ China |
| --- | --- | --- | --- |
| Model R&D | 1.45% of GDP | 0.8% of GDP | ≈1.8× |
| AI infrastructure | 1.75% of GDP | 0.45% of GDP | ≈3.9× |
| Total | 3.2% of GDP | 1.25% of GDP | ≈2.6× |

Source: [IMF DataMapper — GDP (NGDPD)](https://www.imf.org/external/datamapper/NGDPD%40WEO).

**How the catch-up time is calculated**

With the leader at 100 and the pursuer at 50, catch-up happens when `50 × (1 + g_pursuer)^t = 100 × (1 + g_leader)^t`, so `t = ln 2 / ln((1 + g_pursuer) / (1 + g_leader))`:

- Scenario A (5% vs 20%): `t = ln 2 / ln(1.20 / 1.05) ≈ 5.2` years
- Scenario B (30% vs 40%): `t = ln 2 / ln(1.40 / 1.30) ≈ 9.4` years

![Catch-up ratio chart: scenario A reaches parity at about 5.2 years, scenario B at about 9.4 years, and same-rate growth stays flat](posts/assets/ai-catch-up-ratio-en.svg)

If both grow at the same rate (say 5%), the ratio stays at 0.5: the relative gap never closes, and the absolute gap keeps widening.

<a id="zh"></a>

> 🌐 <a href="#" onclick="event.preventDefault(); document.getElementById('post-body')?.scrollIntoView({behavior:'smooth'}); return false;">English ↑</a> · **中文** · *这篇文章是中英双语，点击上方跳回英文版。*

警惕经验主义。过去的成功能够证明一个国家具有追赶的能力，却无法证明它在未来任何技术范式下都必然追赶成功。历史经验可以作为判断的依据，却不能代替对当前竞争机制的分析。

## 1. 追赶一个高速移动的目标

假设一个领先者的技术水平是 100，追赶者是 50。

领先者每年进步 5%，追赶者每年进步 20%，大约五年就能追平。领先者每年进步 30%，追赶者每年进步 40%，则需要约十年。如果双方增长率相同，绝对差距甚至会越来越大。而 AI 恰恰处于技术、资本、人才高度集中的发展阶段。领先者同样有极强的动力维持优势。

## 2. AI 的特殊性在于，它可能加速自身的发展

这是我认为更让人担忧的地方。更强的 AI 可以辅助：设计下一代芯片。优化编译器和计算框架。进行算法研究与实验。生成和筛选训练数据。提高科研人员与工程师的生产效率。如果这种正反馈足够强，技术领先就可能转化为研发效率上的领先，进一步扩大下一代技术的差距。

另外半导体是一整套工业体系。包含了光刻、材料、精密仪器、制程、良率、先进封装、算法、数据、开发工具、商业化、计算库、高速互联、电力……这些环节环环相扣，相互依赖，任何一个瓶颈都会极大限制其他环节。

何况现在两国对AI研发的投入：模型研发方面美国占GDP总值1.45% 中国占GDP总值0.8%；AI基础设施建设方面美国占GDP总值1.75%，中国占GDP总值0.45%。整体看美国对AI的投入是中国的2.5倍左右（数据来自 [IMF](https://www.imf.org/external/datamapper/NGDPD%40WEO)）。

可见美国对此的投入是很高的，你在想超越他们，他们也不傻，不会像以前那样等着你。当然，投入金额无法直接衡量技术进步，算法创新、工程效率、能源价格以及开源技术扩散都有可能改变竞争格局。

但至少从目前公开的投入数据来看，认为中国只要保持现有发展速度，依靠时间就能自然追平美国，是缺乏充分依据的。我们必须做出更多改变。

---

## 附录 · 数据与计算

**AI 投入占 GDP 比例**

| 项目 | 美国 | 中国 | 美国 ÷ 中国 |
| --- | --- | --- | --- |
| 模型研发 | 占 GDP 1.45% | 占 GDP 0.8% | ≈1.8× |
| AI 基础设施 | 占 GDP 1.75% | 占 GDP 0.45% | ≈3.9× |
| 合计 | 占 GDP 3.2% | 占 GDP 1.25% | ≈2.6× |

数据来源：[IMF DataMapper — GDP (NGDPD)](https://www.imf.org/external/datamapper/NGDPD%40WEO)。

**追平时间怎么算的**

设领先者水平为 100、追赶者为 50，追平的条件是 `50 × (1 + g追赶)^t = 100 × (1 + g领先)^t`，即 `t = ln 2 / ln((1 + g追赶) / (1 + g领先))`：

- 情景 A（5% vs 20%）：`t = ln 2 / ln(1.20 / 1.05) ≈ 5.2` 年
- 情景 B（30% vs 40%）：`t = ln 2 / ln(1.40 / 1.30) ≈ 9.4` 年

![追赶比重图：情景 A 约 5.2 年追平，情景 B 约 9.4 年追平，同速增长时比重不变](posts/assets/ai-catch-up-ratio-zh.svg)

若双方增速相同（例如都是 5%），比值恒为 0.5：相对差距不会缩小，绝对差距反而越拉越大。
