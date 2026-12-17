# Homepage editing principles

## Stable research identity

- Homepage Research Statement 应该相对稳定。当前定位（2026-12-17 用户要求改写）：研究兴趣分成两部分，并列写，各用一两句简单描述，不要写复杂。
  - **第一部分**：reasoning and post-training for LLMs and VLMs。用户关心的是 reasoning trajectory 本身（轨迹和它的性质），以及 post-training 给这些轨迹带来了什么，尤其是在 open-ended question 上（2026-12-17 用户口述）。不要写成 "可验证的训练信号" 或 code generation，用户说那样不准确。
  - **第二部分**：multimodal representation learning。模型如何在 latent space 里表示图像和物理世界，包括 visual tokenizer 和 world model。
  - 不再使用 "reasoning beyond natural language" 以及 explicit / implicit side 的写法，用户明确要求去掉。
  - 这两段写的是用户对两个方向的思考和看法，不是论文介绍。不要在这两段里点名自己的论文，也不要写成一句空泛的方向描述。用户在 2026-12-17 先后否定了这两种写法。
  - 两个 topic 的名字（reasoning and post-training for LLMs and VLMs、multimodal representation learning）在正文里加粗，用户要求的。
  - 这一段的英文草稿由助手起草，用户可能再润色。之后只在用户要求时修改，不要顺手改写措辞。
  - Agent 是合作方向，目前不写进自我介绍，只在论文分组里体现。
- 视觉和表征方向的工作（tokenizer、latent representation、diffusion、JEPA world model）对应第二部分兴趣，不再只是背景。
- 核心动机仍是构建更智能的模型，回答模型如何获得可泛化推理和行动能力。不要因为短期对某种技术产生兴趣，就反复改写研究身份，也不押注某种架构最终胜出。
- 兴趣可以发散，但研究主线必须收敛。自己主导的一作工作应推进同一条清晰主线；合作工作可以探索其他有价值的方向。
- 每篇论文的具体研究问题可以随着实验发现不断演化。主线稳定不等于提前固定未来论文的题目、方法或结论。
- 身份陈述里的关键词必须有论文支撑。Agent 目前只有合作工作，等有一作工作后再提升表述。

## Selected Publications

- 主页不等于 Google Scholar。Selected Publications 只放能串起主线的工作，完整列表指向 Google Scholar。
- 按主题分组，目前三组，顺序固定：LLM/MLLM Reasoning and Post-Training、Multimodal Representation and Generation、Benchmarks and Evaluation。原来的 Agents with Grounded Feedback 在 2026-12-17 按用户要求并入 Benchmarks and Evaluation，ReDeck 和 EvalOpt 排在该组最后。第一组的名字要保持宽泛，不要缩窄成 code generation。新论文先判断属于哪一组，放不进去的默认不上主页。
- 论文区默认只列出用户选定的一作和共一论文（带 `pub-default` 的条目，平铺成一个列表，不显示分组标题，也不显示篇数统计）。这个列表的顺序由每个条目上的 `style="order: N"` 决定，是用户指定的：分成两部分，每部分内按时间从新到旧。第一部分是 AesCode、BMC；第二部分是 AP-JEPA、MacTok、GOOD、MVP（2026-12-11 用户指定，取代之前的相邻要求）。SafeRBench 是一作但用户决定不放进默认列表，只在 Benchmarks 分组里出现，仍带一作色条（`pub-lead`）。新增一作论文时先问用户是否进默认列表，进的话加 `pub-default` 和 order。顶部有三个分组卡片，显示每组篇数，点击后只显示该分组的全部论文，再点一次或点 "First-author papers" 回到默认视图。这由 `assets/js/pub-filter.js` 控制，论文在 `_pages/about.md` 里仍按三个分组写一份，一般不要复制条目；唯一的例外是 Loong，用户要求它同时出现在第一组和 Benchmarks 组（Benchmarks 组内顺序：MedQ-Bench、BizGenEval、Loong、SafeRBench、ReDeck、EvalOpt），修改它时两处一起改；没有脚本时退回为三组全部展开。增删分组或论文时同步更新卡片篇数。
- 每篇使用紧凑条目：左侧一张小缩略图，右侧是会议徽章、标题、作者、一句话贡献、链接。不放大图和标签。新论文的配图放在 images 下按日期和名称建的文件夹里，宽度控制在 1000px 以内。一作和共一用左侧色条标记，组内排在最前面；其余默认按本人的作者位次排序，位次越靠前越靠上。用户手动指定过的顺序优先，不要自动改回。
- 还没有公开链接的论文（例如 arXiv 尚未挂出）：标题用 `span.pub-title` 不加链接，链接行写 `<span class="pub-soon">arXiv coming next week</span>` 这类说明，不把 PDF 放进仓库。挂出后换成正常的标题链接和 Paper 链接。AP-JEPA（与 Carmen Wang 共一）在 2026-12-15 挂出 arXiv 2612.24874 后已换成正常链接，目前没有论文处于这种状态。
- 代表作（目前只有 AesCode）可以在条目下方加一排生成结果图作为 Featured 条目，全页最多一到两篇，其余保持紧凑。不放视频。
- 配色沿用主页的粉蓝渐变，这是个人风格。徽章、色条等强调元素用 $pastel-blue 到 $pastel-pink 的渐变，不引入其他主色。
- 新论文可以如实展示，不必强行把所有过去或合作工作包装成同一研究故事。

## Workflow for future homepage edits

- 每次修改主页时，简短提醒用户：**Research Statement 保持稳定；兴趣可以发散，主线必须收敛；具体问题随实验演化。**
- 若请求会显著改变研究主线，先指出变化并与用户确认；不要把新方法或短期兴趣自动提升为新的并列研究方向。
- 一般论文、链接和版式更新不应顺带重写 Research Statement。
- 论文标题、作者顺序、会议及 highlight 等信息应核对官方论文或项目资料；不虚构录用状态。
- 自我介绍下方不放关键词标签或方向卡片，它们和介绍文字重复。标题和分组名使用完整的 and / or，不使用 &。
- 每次改完版式都要自己逐屏看真实渲染效果（大屏约 2000px、笔记本约 1440px、手机），检查大块空白、左右和上下是否对齐、是否有多余的线条或重复内容，修完再交给用户看。Hero 左右两栏垂直居中对齐（自我介绍变短后改的），两栏上下留白应大致相等，导航文字的右边缘和内容列对齐。
- 文案使用自然、直接的句子，避免频繁使用破折号；优先用句号分句。
- News 保持简洁，论文和代码资源集中放在 Selected Publications；未确认录用的论文标为 Preprint；有公开 GitHub 仓库的论文都放 Code 链接；Stars 徽章只给 100 星以上的仓库，低于 100 的只留 Code 链接。
- 页面使用自己的单栏布局（`_layouts/default.html`、`_includes/masthead.html`、`_sass/_hero-layout.scss`），不再用主题的左侧栏。顶部是吸顶导航，首屏是 Hero（2026-12-17 按用户要求重做，去掉所有色块）：左栏是名字、自我介绍，下面一条细线，细线下是一行 Email、GitHub、Google Scholar 文字链接（灰色小图标加文字，悬停时出现粉蓝渐变下划线）；右栏只有一张 4:5 的照片，小圆角、细边、柔和阴影。照片后面不要放渐变色块，链接不要做成有底色的圆角条或按钮，用户觉得那样像 PPT、不高级。手机上照片缩成小方图放在名字右侧。Google Scholar 只在这里出现一次，自我介绍的文字里不再重复。Hero 的行距和段距要保持紧凑。名字写作 Xin Gao 加斜体的英文名 Stella，不放中文名。章节标题是衬线字体加一条向右延伸的粉蓝渐变线，不带 emoji。不要改回"左边头像加联系方式、右边正文"的标准模板结构。
- 页面尺寸全部用 rem。`_sass/_hero-layout.scss` 开头按屏幕宽度设置根字号（手机 15px，逐级放大到 1900px 以上的 20px），内容列最宽 58rem。想整体放大或缩小时改这几个断点的数值，不要逐个元素改字号。
- Learning Materials 的每份资料默认折叠，只显示编号和标题，点击展开。
- 每份资料的子页面用 `_layouts/material.html`：顶部是返回链接、类型和日期、标题、简介，下面用 `assets/js/material-viewer.js` 把 PDF 逐页竖排显示（滚动到附近才渲染）。新增资料时把 PDF 放进 `pdfs/`，在 `_pages/` 加一个只有 front matter（title、permalink、pdf、kind、date_label）和一段简介的文件，再在主页 Learning Materials 里加一个折叠条目，最新的排最前并重新编号。PPT 需要先导出成 PDF。
- 旧主题的 `main.min.js` 已不再加载（它依赖旧导航，会报错）。旧主题给 `#about-me` 加了偏移样式，所以 Hero 的锚点用 `#about`。
- 像素猫保持小巧的长毛白猫造型，用蓬松尾巴、脸颊毛和短胡须表现特征。不要猫爬架。宽屏时两只猫在内容列左右两侧的整块留白里自由活动（上下左右都可以走，不局限在底边），会走动、打盹、原地小跳；每隔一段随机时间会出现一对小黑洞，一只猫走进去从另一侧出来，另一只有时会跟着穿过去。留白不够宽时（窄屏和手机），猫只沿底边走动、打盹、小跳，不出现黑洞。修改时验证宽屏、窄屏和手机三种情况、键盘操作和 prefers-reduced-motion（此时不显示黑洞），避免装饰层阻挡正文操作。
- 本文件是维护准则，不作为访客可见的主页内容；在 Jekyll 配置中保持排除。
