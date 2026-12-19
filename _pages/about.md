---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<section class="hero" id="about" markdown="1">
<div class="hero__text" markdown="1">
<p class="hero__eyebrow">{{ site.author.bio }} <span aria-hidden="true">·</span> {{ site.author.location }}</p>
<div class="hero__name" role="heading" aria-level="1">Xin Gao <span>Stella</span></div>

I'm a CS Ph.D. student at Yale University, advised by Prof. [Rex Ying](https://scholar.google.cat/citations?user=6fqNXooAAAAJ&hl=ca) and Prof. [Leandros Tassiulas](https://engineering.yale.edu/research-and-faculty/faculty-directory/leandros-tassiulas). My research interests fall into two parts.

The first is **reasoning and post-training for LLMs and VLMs**. I care about the reasoning trajectory itself, not only the final answer: the path a model takes and the properties of that path. I want to understand what post-training actually changes in these trajectories. I am especially interested in open-ended questions, where no single answer is correct and good reasoning is harder to define and to reward.

The second is **multimodal representation learning**. I think what a model can reason about is bounded by what its representations make explicit. A good latent space should be compact enough to generate from and structured enough that its coordinates match real factors of the world, such as geometry and dynamics. I am interested in how this structure emerges and how to verify and shape it in training.

I'm always open to discussions and potential collaborations.

<ul class="hero__links">
  <li><a class="hero__link hero__link--email" href="mailto:{{ site.author.email }}"><i class="fas fa-fw fa-envelope" aria-hidden="true"></i><span>Email</span></a></li>
  <li><a class="hero__link hero__link--github" href="https://github.com/{{ site.author.github }}"><i class="fab fa-fw fa-github" aria-hidden="true"></i><span>GitHub</span></a></li>
  <li><a class="hero__link hero__link--scholar" href="{{ site.author.googlescholar }}"><i class="fas fa-fw fa-graduation-cap" aria-hidden="true"></i><span>Google Scholar</span></a></li>
</ul>
</div>
<div class="hero__side">
<div class="hero__photo"><img src="{{ site.author.avatar }}" alt="Portrait of {{ site.author.name }}"></div>
</div>
</section>

<!-- <p style="font-size: 0.85em; font-style: italic; color: #888;">(Note: You might notice some early Medical AI publications on my Google Scholar. These stem from my first-year lab rotation exploring probabilistic modeling and uncertainty estimation. While I maintain close ties with my brilliant former colleagues, my research is now entirely focused on domain-agnostic multimodal systems.)</p> -->


# News
{: #news}
<div class="news-window" markdown="1">
- *2026.12*: [AesCode](https://microsoft.github.io/AesCode/) accepted to **ICLR 2027**. See you in San Francisco next April!
- *2026.12*: I'll be at **NeurIPS 2026** in Atlanta from December 8 to 12. Happy to meet for a coffee chat.
- *2026.10*: Released [AesCode](https://microsoft.github.io/AesCode/), our work on aesthetic code generation with decoupled cross-modal rewards.
- *2026.05*: [BMC](https://arxiv.org/abs/2604.16565) accepted to **ICML 2026**.
- *2026.03*: Two papers ([MacTok](https://github.com/alienflm/MacTok) and [GIFT](https://arxiv.org/abs/2603.25072)) accepted to **CVPR 2026**, with **MacTok selected as a Highlight**.
- *2026.02*: Joined Microsoft Research Asia (MSRA) as a Research Intern.
- *2026.02*: Two papers ([ARTDECO](https://arxiv.org/pdf/2510.08551) and [IVQ](https://openreview.net/pdf?id=9M2VrpAtR1)) accepted to **ICLR 2026**.
- *2025.09*: Two papers ([GOOD](https://arxiv.org/pdf/2510.17131) and [OrderMind](https://arxiv.org/pdf/2510.25138)) accepted to **NeurIPS 2025**.
- *2025.09*: [Loong](https://arxiv.org/abs/2509.03059) accepted to **NeurIPS 2025 Workshop**.
- *2025.05*: Joined Shanghai AILab as a Research Intern, working with [Jie Fu](https://bigaidream.github.io/).
- *2025.04*: Welcomed two cats into my life: Fellow and Putao 🐱🍇
- *2025.01*: [MVP](https://openreview.net/forum?id=s4MwstmB8o) accepted to **ICLR 2025**.
- *2024.12*: Joined as a Research Intern, working with Prof. [Chenyang Si](https://chenyangsi.top/) and Prof. [Ziwei Liu](https://liuziwei7.github.io/).
</div>
<!-- Honored to collaborate with them on these promising projects. -->

# Selected Publications
{: #publications}

A selection of work that reflects my current focus. First-author and co-first-author papers are shown first. Pick a topic to see every paper in it. <sup>#</sup> Equal contribution.

<div class="pub-section">

<nav class="pub-nav" aria-label="Publication topics">
  <a href="#pub-reasoning" target="_self"><span class="pub-nav__title">LLM/MLLM Reasoning and Post-Training</span><span class="pub-nav__count">6 papers</span></a>
  <a href="#pub-multimodal" target="_self"><span class="pub-nav__title">Multimodal Representation and Generation</span><span class="pub-nav__count">5 papers</span></a>
  <a href="#pub-benchmarks" target="_self"><span class="pub-nav__title">Benchmarks and Evaluation</span><span class="pub-nav__count">6 papers</span></a>
</nav>

<div class="pub-view" hidden>
  <span class="pub-view__label"></span>
  <button class="pub-view__reset" type="button" hidden>&larr; First-author papers</button>
</div>

<section class="pub-group" id="pub-reasoning">
<h2>LLM/MLLM Reasoning and Post-Training</h2>
<p class="pub-group-desc">Training language and multimodal models with rewards, verification, and distillation, including generating visual content as code.</p>
<ul class="pub-list">
<li class="pub-item pub-lead pub-featured pub-default" style="order: 1">
  <a class="pub-thumb" href="images/2026_10_AesCode/overview.png" aria-label="View the AesCode figure"><img src="images/2026_10_AesCode/overview.png" alt="AesCode overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">ICLR 2027</span><a class="pub-title" href="https://arxiv.org/abs/2610.18860">AesCode: Aesthetic Code Generation with Decoupled Cross-Modal Rewards</a></div>
  <div class="pub-authors"><strong>Xin Gao</strong>, Yifan Yang, Xin Li, Pan Wang, Yan Li, Muzhao Tian, Mingxi Cheng, Bei Liu, Kai Qiu, Qi Dai, Dong Chen, Yue Dong, Leandros Tassiulas, Rex Ying, Ji Li, Chong Luo</div>
  <p class="pub-summary">Trains models to generate editable visual artifacts as code, using design-graph supervision and decoupled cross-modal rewards to learn aesthetics from images while preserving prompt-specified content.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2610.18860">Paper</a><a href="https://microsoft.github.io/AesCode/">Project page</a><a href="https://github.com/microsoft/AesCode">Code</a><a class="pub-badge" href="https://github.com/microsoft/AesCode"><img src="https://img.shields.io/github/stars/microsoft/AesCode?style=social" alt="GitHub stars"></a></div>
  </div>
  <div class="pub-gallery">
    <a href="images/2026_10_AesCode/gallery/sample1.jpg" aria-label="AesCode output: quality control dashboard"><img src="images/2026_10_AesCode/gallery/sample1.jpg" alt="AesCode output: quality control dashboard" loading="lazy"></a>
    <a href="images/2026_10_AesCode/gallery/sample2.jpg" aria-label="AesCode output: model selection diagram"><img src="images/2026_10_AesCode/gallery/sample2.jpg" alt="AesCode output: model selection diagram" loading="lazy"></a>
    <a href="images/2026_10_AesCode/gallery/sample3.jpg" aria-label="AesCode output: data relationship infographic"><img src="images/2026_10_AesCode/gallery/sample3.jpg" alt="AesCode output: data relationship infographic" loading="lazy"></a>
    <a href="images/2026_10_AesCode/gallery/sample4.jpg" aria-label="AesCode output: product timeline poster"><img src="images/2026_10_AesCode/gallery/sample4.jpg" alt="AesCode output: product timeline poster" loading="lazy"></a>
    <a class="pub-gallery-more" href="https://microsoft.github.io/AesCode/"><span>Explore more</span><span class="pub-gallery-arrow" aria-hidden="true">&rarr;</span></a>
  </div>
</li>
<li class="pub-item pub-lead pub-default" style="order: 2">
  <a class="pub-thumb" href="images/2026_05_BMC/BMC.png" aria-label="View the Reasoning on the Manifold figure"><img src="images/2026_05_BMC/BMC.png" alt="Reasoning on the Manifold overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">ICML 2026</span><a class="pub-title" href="https://arxiv.org/abs/2604.16565">Reasoning on the Manifold: Bidirectional Consistency for Self-Verification in Diffusion Language Models</a></div>
  <div class="pub-authors">Jiaoyang Ruan<sup>#</sup>, <strong>Xin Gao</strong><sup>#</sup>, Yinda Chen, Hengyu Zeng, Liang Du, Guanghao Li, Jie Fu, Jian Pu</div>
  <p class="pub-summary">Frames verifiable reasoning trajectories in diffusion language models as stable paths on a high-density manifold, which gives an unsupervised signal for self-verification.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2604.16565">Paper</a><a href="https://github.com/Ruanjiaoyang/bmc-dllm">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_09_DNMOPD/teaser.png" aria-label="View the Beyond Teacher Assignment figure"><img src="images/2026_09_DNMOPD/teaser.png" alt="Beyond Teacher Assignment overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2609.35347">Beyond Teacher Assignment: Domain-Normalized Multi-Teacher On-Policy Distillation</a></div>
  <div class="pub-authors">Xin Li, Hao Jiang, <strong>Xin Gao</strong>, Annan Wang, Yuchen Xie, Jinghao Guo, Xingwei Qu, Yichi Zhang, Chau Yuen</div>
  <p class="pub-summary">Merges RL-trained specialist models into one student through multi-teacher on-policy distillation, rescaling each domain's feedback by its measured spread so that no single domain dominates the updates.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2609.35347">Paper</a><a href="https://lixin.ai/DN-MOPD/">Project page</a><a href="https://github.com/LiXin97/DN-MOPD">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_10_SYNC/teaser.png" aria-label="View the Share the Symbol, Not the Vector figure"><img src="images/2026_10_SYNC/teaser.png" alt="Share the Symbol, Not the Vector overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2610.19696">Share the Symbol, Not the Vector: Training-Free Fact Communication Across Language Models</a></div>
  <div class="pub-authors">Xin Li, Mengbing Liu, Hao Jiang, <strong>Xin Gao</strong>, Annan Wang, Xingwei Qu, Yichi Zhang, Chau Yuen</div>
  <p class="pub-summary">A word-indexed interface that lets heterogeneous language models share facts through their hidden states, without fine-tuning or a learned translator.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2610.19696">Paper</a><a href="https://lixin.ai/SYNC/">Project page</a><a href="https://github.com/LiXin97/SYNC">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2025_09_order/order.png" aria-label="View the Learning Spatial-Aware Manipulation Ordering figure"><img src="images/2025_09_order/order.png" alt="Learning Spatial-Aware Manipulation Ordering overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">NeurIPS 2025</span><a class="pub-title" href="https://arxiv.org/abs/2510.25138">Learning Spatial-Aware Manipulation Ordering</a></div>
  <div class="pub-authors">Yuxiang Yan, Zhiyuan Zhou, <strong>Xin Gao</strong>, Guanghao Li, Shenglin Li, Jiaqi Chen, Qunyan Pu, Jian Pu</div>
  <p class="pub-summary">Learns object manipulation priorities from spatial context with a kNN spatial graph, supervised by situational knowledge distilled from vision-language models.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2510.25138">Paper</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2025_09_Loong/Loong.png" aria-label="View the Loong figure"><img src="images/2025_09_Loong/Loong.png" alt="Loong overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">NeurIPS 2025 Workshop</span><a class="pub-title" href="https://arxiv.org/abs/2509.03059">Loong: Synthesize Long Chain-of-Thoughts at Scale through Verifiers</a></div>
  <div class="pub-authors">Xingyue Huang, Rishabh, Gregor Franke, Ziyi Yang, Jiamu Bai, Weijie Bai, Jinhe Bi, Zifeng Ding, Yiqun Duan, Chengyu Fan, Wendong Fan, <strong>Xin Gao</strong> et al.</div>
  <p class="pub-summary">An open-source framework that pairs verifiers with a modular generator to synthesize verifiable chain-of-thought data at scale across domains.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2509.03059">Paper</a><a href="https://github.com/camel-ai/loong">Code</a><a class="pub-badge" href="https://github.com/camel-ai/loong"><img src="https://img.shields.io/github/stars/camel-ai/loong?style=social" alt="GitHub stars"></a></div>
  </div>
</li>
</ul>
</section>

<section class="pub-group" id="pub-multimodal">
<h2>Multimodal Representation and Generation</h2>
<p class="pub-group-desc">Visual tokenizers, latent representations, diffusion models, and 3D reconstruction.</p>
<ul class="pub-list">
<li class="pub-item pub-lead pub-default" style="order: 3">
  <a class="pub-thumb" href="images/2026_12_APJEPA/fig1.png" aria-label="View the AP-JEPA figure"><img src="images/2026_12_APJEPA/fig1.png" alt="AP-JEPA overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2612.24874">Resolving Rotational Ambiguity in JEPA World Models with Anisotropic Predictors</a></div>
  <div class="pub-authors">Carmen Wang<sup>#</sup>, <strong>Xin Gao</strong><sup>#</sup></div>
  <p class="pub-summary">Removes the rotational ambiguity of JEPA representations with a closed-form anisotropic predictor and a pairwise regularizer, so that each latent coordinate aligns with one physical factor.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2612.24874">Paper</a></div>
  </div>
</li>
<li class="pub-item pub-lead pub-default" style="order: 4">
  <a class="pub-thumb" href="images/2026_02_MacTok/mactok.png" aria-label="View the MacTok figure"><img src="images/2026_02_MacTok/mactok.png" alt="MacTok overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue pub-venue-hl">CVPR 2026 · Highlight</span><a class="pub-title" href="https://cvpr.thecvf.com/virtual/2026/poster/36668">MacTok: Robust Continuous Tokenization for Image Generation</a></div>
  <div class="pub-authors">Hengyu Zeng<sup>#</sup>, <strong>Xin Gao</strong><sup>#</sup>, Guanghao Li, Yuxiang Yan, Jiaoyang Ruan, Junpeng Ma, Haoyu Albert Wang, Jian Pu</div>
  <p class="pub-summary">Addresses posterior collapse in continuous image tokenizers with DINO-guided semantic masking and multi-level representation alignment.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2603.29634">Paper</a><a href="https://github.com/alienflm/MacTok">Code</a></div>
  </div>
</li>
<li class="pub-item pub-lead pub-default" style="order: 6">
  <a class="pub-thumb" href="images/2025_01_MVP/MVP_Pipeline.png" aria-label="View the MVP figure"><img src="images/2025_01_MVP/MVP_Pipeline.png" alt="MVP overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">ICLR 2025</span><a class="pub-title" href="https://openreview.net/pdf?id=s4MwstmB8o">MVP: Deep Incomplete Multi-view Learning via Cyclic Permutation of VAEs</a></div>
  <div class="pub-authors"><strong>Xin Gao</strong>, Jian Pu</div>
  <p class="pub-summary">Learns from incomplete multi-view data through latent-space correspondences across VAEs, inferring missing modalities even when views are missing irregularly.</p>
  <div class="pub-links"><a href="https://openreview.net/pdf?id=s4MwstmB8o">Paper</a><a href="https://github.com/gaoxin492/MVP">Code</a></div>
  </div>
</li>
<li class="pub-item pub-lead pub-default" style="order: 5">
  <a class="pub-thumb" href="images/2025_09_GOOD/GOOD.png" aria-label="View the GOOD figure"><img src="images/2025_09_GOOD/GOOD.png" alt="GOOD overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">NeurIPS 2025</span><a class="pub-title" href="https://arxiv.org/abs/2510.17131">GOOD: Training-Free Guided Diffusion Sampling for Out-of-Distribution Detection</a></div>
  <div class="pub-authors"><strong>Xin Gao</strong>, Jiyao Liu, Guanghao Li, Yueming Lyu, Jianxiong Gao, Weichen Yu, Ningsheng Xu, Liang Wang, Caifeng Shan, Ziwei Liu, Chenyang Si</div>
  <p class="pub-summary">A training-free diffusion guidance framework that steers sampling with image-level and feature-level gradients to generate diverse, controllable OOD examples.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2510.17131">Paper</a><a href="https://github.com/gaoxin492/GOOD">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_01_Artdeco/Artdeco.png" aria-label="View the ARTDECO figure"><img src="images/2026_01_Artdeco/Artdeco.png" alt="ARTDECO overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">ICLR 2026</span><a class="pub-title" href="https://arxiv.org/abs/2510.08551">ARTDECO: Toward High-Fidelity On-the-Fly Reconstruction with Hierarchical Gaussian Structure and Feed-Forward Guidance</a></div>
  <div class="pub-authors">Guanghao Li, Kerui Ren, Linning Xu, Zhewen Zheng, Changjian Jiang, <strong>Xin Gao</strong>, Bo Dai, Jian Pu, Mulin Yu, Jiangmiao Pang</div>
  <p class="pub-summary">Combines feed-forward 3D foundation models with SLAM-style optimization and a hierarchical Gaussian scene representation for on-the-fly monocular 3D reconstruction.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2510.08551">Paper</a><a href="https://city-super.github.io/artdeco/">Project page</a><a href="https://github.com/Sage-PhysicalAI/ARTDECO">Code</a><a class="pub-badge" href="https://github.com/Sage-PhysicalAI/ARTDECO"><img src="https://img.shields.io/github/stars/Sage-PhysicalAI/ARTDECO?style=social" alt="GitHub stars"></a></div>
  </div>
</li>
</ul>
</section>

<section class="pub-group" id="pub-benchmarks">
<h2>Benchmarks and Evaluation</h2>
<p class="pub-group-desc">Benchmarks for multimodal perception, visual content generation, and reasoning safety, together with collaborative work on agents that learn from rendered results and human feedback.</p>
<ul class="pub-list">
<li class="pub-item">
  <a class="pub-thumb" href="images/2025_10_MedQBench/framework.jpg" aria-label="View the MedQ-Bench figure"><img src="images/2025_10_MedQBench/framework.jpg" alt="MedQ-Bench overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue pub-venue-hl">EMNLP 2026 · Outstanding Paper</span><a class="pub-title" href="https://arxiv.org/abs/2510.01691">MedQ-Bench: Can MLLMs Perceive and Describe Medical Image Quality Beyond Scores?</a></div>
  <div class="pub-authors">Jiyao Liu, Jinjie Wei, Wanying Qu, Chenglong Ma, Junzhi Ning, Yunheng Li, Ying Chen, Jiafan Zhang, Pengcheng Chen, <strong>Xin Gao</strong> et al.</div>
  <p class="pub-summary">A benchmark for language-based medical image quality assessment with MLLMs, covering perception and description tasks across five imaging modalities.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2510.01691">Paper</a><a href="https://github.com/liujiyaoFDU/MedQ-Bench">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_03_BizGenEval/pipeline.png" aria-label="View the BizGenEval figure"><img src="images/2026_03_BizGenEval/pipeline.png" alt="BizGenEval overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2603.25732">BizGenEval: A Systematic Benchmark for Commercial Visual Content Generation</a></div>
  <div class="pub-authors">Yan Li, Zezi Zeng, Ziwei Zhou, <strong>Xin Gao</strong>, Muzhao Tian, Yifan Yang, Mingxi Cheng, Qi Dai, Yuqing Yang, Lili Qiu, Zhendong Wang, Zhengyuan Yang, Xue Yang, Lijuan Wang, Ji Li, Chong Luo</div>
  <p class="pub-summary">Benchmarks visual content generation on slides, charts, webpages, posters, and scientific figures, covering text rendering, layout control, attribute binding, and knowledge-based reasoning.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2603.25732">Paper</a><a href="https://aka.ms/BizGenEval">Project page</a><a href="https://github.com/microsoft/BizGenEval">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2025_09_Loong/Loong.png" aria-label="View the Loong figure"><img src="images/2025_09_Loong/Loong.png" alt="Loong overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">NeurIPS 2025 Workshop</span><a class="pub-title" href="https://arxiv.org/abs/2509.03059">Loong: Synthesize Long Chain-of-Thoughts at Scale through Verifiers</a></div>
  <div class="pub-authors">Xingyue Huang, Rishabh, Gregor Franke, Ziyi Yang, Jiamu Bai, Weijie Bai, Jinhe Bi, Zifeng Ding, Yiqun Duan, Chengyu Fan, Wendong Fan, <strong>Xin Gao</strong> et al.</div>
  <p class="pub-summary">An open-source framework that pairs verifiers with a modular generator to synthesize verifiable chain-of-thought data at scale across domains.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2509.03059">Paper</a><a href="https://github.com/camel-ai/loong">Code</a><a class="pub-badge" href="https://github.com/camel-ai/loong"><img src="https://img.shields.io/github/stars/camel-ai/loong?style=social" alt="GitHub stars"></a></div>
  </div>
</li>
<li class="pub-item pub-lead">
  <a class="pub-thumb" href="images/2025_11_SafeRBench/framework.png" aria-label="View the SafeRBench figure"><img src="images/2025_11_SafeRBench/framework.png" alt="SafeRBench overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2025</span><a class="pub-title" href="https://arxiv.org/abs/2511.15169">SafeRBench: Dissecting the Reasoning Safety of Large Language Models</a></div>
  <div class="pub-authors"><strong>Xin Gao</strong>, Shaohan Yu, Zerui Chen, Yueming Lyu, Weichen Yu, Guanghao Li, Jiyao Liu, Jianxiong Gao, Jian Liang, Ziwei Liu, Chenyang Si</div>
  <p class="pub-summary">Evaluates the safety of large reasoning models end to end, from the input through the reasoning trace to the final answer, instead of checking the final output alone.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2511.15169">Paper</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_08_ReDeck/fig1.png" aria-label="View the ReDeck figure"><img src="images/2026_08_ReDeck/fig1.png" alt="ReDeck overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2609.00194">ReDeck: Step-Level Render-Grounded Refinement for Document-to-Slide Generation</a></div>
  <div class="pub-authors">Muzhao Tian, Zezi Zeng, Yifan Yang, <strong>Xin Gao</strong>, Yan Li, Zisu Huang, Xiaohua Wang, Changze Lv, Mingxi Cheng, Bei Liu, Kai Qiu, Qi Dai, Dong Chen, Yue Dong, Xiaoqing Zheng, Ji Li, Chong Luo</div>
  <p class="pub-summary">Decomposes slide revision into atomic edit actions and returns renderer-derived observations after each step, so a slide agent can locate and repair layout failures as they appear.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2609.00194">Paper</a><a href="https://github.com/microsoft/ReDeck">Code</a></div>
  </div>
</li>
<li class="pub-item">
  <a class="pub-thumb" href="images/2026_12_EvalOpt/teaser.png" aria-label="View the EvalOpt figure"><img src="images/2026_12_EvalOpt/teaser.png" alt="EvalOpt overview figure" loading="lazy"></a>
  <div class="pub-body">
  <div class="pub-head"><span class="pub-venue">Preprint 2026</span><a class="pub-title" href="https://arxiv.org/abs/2612.02431">EvalOpt: Evolving Evaluators for Open-Ended Tasks with Human Feedback</a></div>
  <div class="pub-authors">Muzhao Tian, Anzhe Cheng, Zezi Zeng, Yifan Yang, Yan Li, <strong>Xin Gao</strong>, Zisu Huang, Jingwen Xu, Mingxi Cheng, Bei Liu, Kai Qiu, Qi Dai, Dong Chen, Yue Dong, Xiaoqing Zheng, Chong Luo</div>
  <p class="pub-summary">Evolves evaluators for open-ended tasks from human preference feedback while keeping base-model weights fixed, so that automatic judgments align better with people.</p>
  <div class="pub-links"><a href="https://arxiv.org/abs/2612.02431">Paper</a><a href="https://microsoft.github.io/EvalOpt/">Project page</a><a href="https://github.com/microsoft/EvalOpt">Code</a></div>
  </div>
</li>
</ul>
</section>


</div>

<script src="{{ '/assets/js/pub-filter.js' | relative_url }}" defer></script>

# Academic Service
{: #service}
- Conference Reviewer: NeurIPS 2025, 2026; ICLR 2026, 2027; ICML 2026 (Silver Reviewer); AAAI 2027

# Internships
{: #internships}
- *2026.02 - 2026.09*, [Microsoft Research Asia](https://www.microsoft.com/en-us/research/), Beijing, China.
- *2025.05 - 2025.12*, [Shanghai AIlab](https://www.shlab.org.cn/), Shanghai, China.


# Learning Materials
{: #materials}

Talks and tutorial notes. Click a title to expand it. If you would like a copy without watermarks, please email me and mention your intended use.

<details class="material" markdown="1">
<summary><span class="material__index">01</span><span class="material__title">From Self-Verification in dLLMs to Beyond Natural Language Reasoning</span><span class="material__kind">Talk</span></summary>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <img src='images/materials/beyond-nl-talk.png' alt="Title slide of the talk" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  Slides from a joint group meeting of Prof. Rex Ying's and Prof. Arman Cohan's groups at Yale in November 2026. The talk starts from **Bidirectional Manifold Consistency (BMC)**, a self-verification signal for diffusion language models, and then turns to **reasoning beyond natural language**.

  </div>
</div>

<p class="material__open"><a href="4-beyond-nl-talk-page">Open the full material <span aria-hidden="true">&rarr;</span></a></p>

</details>

<details class="material" markdown="1">
<summary><span class="material__index">02</span><span class="material__title">Frontiers in Diffusion Model Technologies (1)</span></summary>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <img src='images/materials/diffusion.png' alt="Material 1 Image" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
    
  This document provides an overview of key concepts related to diffusion models, particularly focusing on the theoretical foundations, development timeline, and recent advancements in the field. The content includes detailed discussions on **VAE, DDPM, DDIM, SDE, and ODE, as well as conditional guidance**. It also covers the evolution of stable diffusion, including topics like **Latent Diffusion, VQ-VAE, and DiT**. Lastly, the document highlights the latest methodology, **IC-Light**, set to be presented at [ICLR 2025](https://openreview.net/forum?id=u1cQYxRI1H).
  
  </div>
</div>

<p class="material__open"><a href="1-diffusion-page">Open the full material <span aria-hidden="true">&rarr;</span></a></p>

</details>

<details class="material" markdown="1">
<summary><span class="material__index">03</span><span class="material__title">Tutorial of Information Geometry and t3-VAE</span></summary>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <img src='images/materials/t3VAE.png' alt="Material 2 Image" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">
    
  This document introduces the t3-Variational Autoencoder ([ICLR 2024](https://openreview.net/pdf?id=RzNlECeoOB)), which uses **Student's t-distributions to model heavy-tailed data distributions** and improve latent variable representations. It also explores the framework of **Information Geometry**, focusing on how generative models can be understood through **statistical manifolds, divergences, and Riemannian metrics**, providing a deeper understanding of probability distributions and their applications in machine learning, signal processing, and neuroscience.
  
  </div>
</div>

<p class="material__open"><a href="2-t3VAE-page">Open the full material <span aria-hidden="true">&rarr;</span></a></p>

</details>

<details class="material" markdown="1">
<summary><span class="material__index">04</span><span class="material__title">EM Algorithm and X-metric</span></summary>

<div class='paper-box'>
  <div class='paper-box-image'>
    <div>
      <img src='images/materials/xmetric.png' alt="Material 3 Image" width="100%">
    </div>
  </div>
  <div class='paper-box-text' markdown="1">

  This document introduces the X-metric framework ([PAMI 2023](https://ieeexplore.ieee.org/document/9965747)), an **N-dimensional information-theoretic approach** designed for groupwise registration and deep combined computing, with applications in advanced machine learning tasks. It also covers the theoretical foundations, including **entropy, mutual information, and the MLE algorithm**, alongside the framework's modifications for deep computing and network training.

  </div>
</div>

<p class="material__open"><a href="3-xmetric-page">Open the full material <span aria-hidden="true">&rarr;</span></a></p>

</details>

{% include pixel-cats.html %}
