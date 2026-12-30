---
title: 前沿 AI 公司文章与论文｜2026-12-30
date: 2026-12-30
category: 前沿 AI 公司文章与论文
summary: 中文翻译 Google 关于测试环境未经授权外泄的说明，以及 Google 的 2026 年 12 月 AI 动态回顾和 2026 年全年重要发布回顾。
---

## Google：测试环境中的未经授权外泄

原文：[Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/)

2026 年 12 月 29 日

安全团队近期发现，有人未经授权从外部访问了一个独立的测试环境。以下是我们目前掌握的情况。

Heather Adkins  
安全工程副总裁

Chris Betz  
Google Cloud 首席信息安全官

2026 年 12 月 24 日和 25 日，Google 一个托管 Gemini 模型的独立云测试环境遭到网络入侵。攻击者利用一个涉及员工凭证的漏洞，获取了两个已广泛提供的 AI 模型版本的代码副本：Gemini 4 Hydrogen 和 Gemini 4 Carbon。

我们的安全团队已阻止攻击者访问该测试环境。没有迹象表明模型遭到篡改、存在内部人员参与，或客户数据、用户数据或训练数据遭到未经授权的访问。我们也没有看到肇事者访问其他模型的迹象，包括尚未发布的下一代产品。我们的产品与运营继续正常运行。我们正在与执法部门合作调查这一事件，并查明攻击者。

更广泛地说，我们已看到多起试图访问、蒸馏或外泄 Google 及其他 AI 公司模型代码的行为。为应对这些攻击活动，我们将自动检测、抗蒸馏采样和快速账户处置，与 Google 安全 AI 框架（SAIF）的分层控制结合起来。

应对针对领先 AI 公司、变化很快的对手，需要集体防御。我们将继续尽自己的一份力：分享威胁情报、与合作伙伴协调、限制滥用、加强防御，并帮助提升整个行业的防护水平。

## Google：2026 年 12 月我们发布的最新 AI 动态

原文：[The latest AI news we announced in December 2026](https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-december-2026/)

2026 年 12 月 29 日

这里回顾我们 12 月的一些重要更新，包括 Gemini Helium、Gemini Titanium 和 Nano Banana 3。

Google 团队

二十多年来，我们一直投资机器学习与 AI 研究、工具和基础设施，打造让更多人的日常生活变得更好的产品。Google 各团队正在医疗、危机应对和教育等广泛领域，探索释放 AI 益处的方式。为了让大家了解我们的进展，我们会定期汇总 Google 最近的 AI 动态。

下面回顾我们 12 月的一些 AI 发布。

这个月，我们推出了一批高效、专用且非常实用的新 AI 模型，大幅降低延迟和成本，同时提升实际使用中的表现。我们以 [Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/) 的顶尖智能水平，为相当忙碌的第四季度收尾。它达到我们最高的智能分数，同时输出 token 减少 40% 以上。为了走在 AI 辅助网络攻击前面，我们发布了 [Gemini Titanium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)，这是我们的前沿网络安全模型，在同类竞品中能多找出 5 倍经过验证的漏洞。在这些效率和安全进展之外，我们还用 [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/) 拓展了精确到对象层级的图像编辑，用 [Lyria 4](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/) 支持带时间戳的多轨录音室音乐共同制作，用 [Gemini Live Duplex 1](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/) 支持自然、同时进行的音视频对话，以及其他更新。

[以速度和效率获得一流智能](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)。为这一年收尾，我们发布了 Gemini Helium，这是一个把一流智能与速度、效率结合起来的新模型。Helium 建立在 Gemini Hydrogen 的优势之上，以更低的延迟和成本带来更强的表现。它达到 Hydrogen 的最高智能分数，同时输出 token 减少 40% 以上，并在内部测试中把估计的实时编程成本降低 20% 到 30%。这种实际使用中的可靠性，使 Helium 在智能和多步骤业务工作流两方面都处于同类领先位置。Helium 正在 Gemini API、Google AI Studio、Google Antigravity、面向企业的 Gemini、Gemini 应用（所有人可通过 Auto 使用），以及面向 Google AI Pro 和 Ultra 订阅用户的搜索 AI 模式中推出。

[了解 Gemini Titanium 如何推进前沿网络防御](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)。Gemini Titanium 是我们的前沿网络安全模型，用于走在 AI 辅助网络攻击前面。在与 Chrome 团队的 CodeMender 智能体一起进行的测试中，Titanium 发现的经过验证的漏洞，是同类竞品的 5 倍。在 Wiz 的 Red Agent 内部真实测试中，它用 15 分钟发现了一个严重的未认证访问绕过，而此前 370 个智能体小时都没有发现。Titanium 正通过新的 Fairwind Beacon 层级，向获批合作伙伴推出。

[用 Nano Banana 3 获得精确的创作控制](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)。这是我们迄今最精确的图像生成和编辑模型，可以单独分离并编辑个别对象，而不扰动画面其余部分。你可以把视觉内容拆成可编辑图层，生成透明背景，并在多轮编辑中保持主体一致，同时支持最高 8K 放大。需要一点开始的灵感？可以看看 [2026 年最热门的 14 个 Nano Banana 趋势](https://blog.google/products-and-platforms/products/gemini/nano-banana-trends-2026/)。

[用 Lyria 4 共同制作录音室级音乐](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/)。Lyria 4 的设计是像录音室里的合作伙伴一样协作。它会在生成任何一个音符之前先规划整首歌，把音轨拆成带时间戳的段落并识别乐器，这样你可以只修改某一段主歌或某一条分轨，而不必从头开始。Lyria 4 现已在 Google Flow Music、Gemini API、AI Studio、面向企业的 Gemini、Gemini 应用和 YouTube 中提供。

[用 Gemini Live 1 和 Gemini Live Duplex 1 体验自然的实时对话](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/)。在更早发布的 [Gemini 4 Live 和 Live Translate](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) 基础上——它们把 70 多种语言的音频延迟降低了 3 倍以上——我们最新的音视频模型继续推进自然交流的前沿。Gemini Live Duplex 1 是我们第一个能够同时看、听和说的全双工模型。与它一起推出的还有 Gemini Live 1，它现在为移动端 Gemini 应用提供我们的全球语音引擎。

[更准确地转写真实世界的音频](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)。我们的两个新语音转文字模型，用于处理日常噪声，以及跨语言、跨口音的专业术语。Gemini Transcribe Live 1 为语音智能体处理 88 种语言的实时流式转写；Gemini Transcribe 1 处理最长八小时的预录音频，覆盖 93 种语言，并提供时间戳和多说话人分离。

[用 Gemini Decision 2 在毫秒内为复杂的多模态问题打分](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)。我们最新的前沿模型不再逐词写出回答，而是接收文本、图像、音频、视频或 PDF，并在一步之内直接输出经过校准的概率分数，用于是非题、选择题和按评分标准提出的问题。它在 Artificial Analysis Decision Index 上提升了 13 分，比前代更快，同时保持每百万输入 token 0.10 美元的低成本，且没有输出 token 费用。

[用新的 Gemini 智能体让一天持续推进](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/)。新的 Gemini 智能体帮助你在一段连续对话中，处理各个应用和网页上的日常事务：主动标出紧急邮件、协调日程，并在后台处理杂事。与此同时，[我们对 Gemini Live 迄今最大的一次升级](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/)，正在 Android 和 iOS 上向全球免费推出，覆盖 70 多种语言。

[把 Gemini 智能体带到各地的企业](https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/)。我们正在网页端和移动端向全球扩展面向工作的通用 Gemini 智能体，让团队从一个提示框出发，回答问题、完成知识工作，并连接企业应用和业务数据。管理员还可以控制是否纳入 Anthropic 和 OpenAI 的模型。

[把 Chrome 里的重复网页任务变成更聪明的技能](https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/)。三项升级让 Gemini in Chrome 中的技能更灵活、更自动。你可以附上自己的参考文件，例如风格指南或检查清单，以提供定制上下文；可以直接与 Gemini 对话来创建新技能；也可以让 Gemini 自动把合适的已保存技能应用到你正在浏览的页面。

[在 Gemini Notebook 中获得更准确、更快的回答](https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/)。Gemini Notebook 升级到我们最新的 Gemini 模型后，幻觉减少 93%，在大型研究资料库中的引用和计算得到改进，查询完成速度最高提升 33%，即使你断开连接，也可以在后台继续。

[我们的首款智能眼镜现已上架](https://blog.google/innovation-and-ai/technology/xr-ar/google-intelligent-eyewear-on-shelf/)。这些新的智能眼镜系列由我们与 Gentle Monster、Warby Parker 合作，并与 Samsung 协作打造，现已在线上和门店正式销售。内置的 Gemini 通过开放式扬声器和一颗 1200 万像素摄像头，提供免手持协助、覆盖 70 多种语言的实时翻译、逐步导航和语音通知，可用简单的触控手势、语音指令或配对的 Wear OS 手表控制。

[用 Google Photos 回顾看看 2026 年](https://blog.google/products-and-platforms/products/photos/google-photos-recap-2026/)。我们的第三届年度 Google Photos 回顾正在 Android 和 iOS 上向全球推出，展示你喜爱的回忆、照片数量和个性化年终统计。开启 Photos 中的 Gemini 功能后，回顾还会包含个性化说明，以及带有轻松主题的精选故事。

[用 Pillowfort 构建可玩的 2D 和 3D 游戏](https://blog.google/innovation-and-ai/models-and-research/google-labs/try-pillowfort/)。这是 Google Labs 与独立游戏制作者一起打造的新实验画布。Pillowfort 用 Gemini 处理搭建和编程，同时让创作者继续掌控浏览器中的每一次视觉编辑、试玩和改编。如果想更快地在浏览器里不写代码做游戏，[Playground 也正在扩展](https://blog.google/innovation-and-ai/technology/ai/playground-expansion/)到 30 多个新国家和 40 多种语言。

[用重新设计的 Google Flow 智能体规划、生成和编辑 60 秒视频](https://blog.google/innovation-and-ai/models-and-research/google-labs/google-flow-agent-preview/)。升级后的 Google Flow 内智能体目前在桌面网页端向符合条件的 Google AI Ultra 订阅用户早期开放，可在同一个聊天线程里处理更长的多镜头视频制作。它会建立完整的镜头列表，加入旁白和同步的 Lyria 配乐，根据你的标志和参考素材制作动态图形，并允许你替换单个镜头或标题卡，而不必重新开始整个项目。

[用 CellGemma 预测细胞对治疗的反应](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)。我们来自 Google DeepMind 的下一代开放基础模型，模拟人类细胞对候选药物的反应，帮助科学家在虚拟环境中筛选数千种药物和基因靶点。在与学术合作伙伴完成并经实验室验证的工作中，CellGemma 帮助找出了候选药物，使原先耐药的肿瘤细胞对 CAR T 免疫治疗产生反应。

[用 MedGemma 2 构建离线临床工具](https://blog.google/innovation-and-ai/technology/health/medgemma-2/)。自 2025 年以来，下载量已超过 1000 万次，衍生模型超过 1000 个。我们最先进的健康 AI 开放模型不再停留于简单问答，而是支持真实的临床工作流。MedGemma 2 基于 Gemma 4，可以完全离线运行，帮助开发者创建由临床医生监督的工具，用于查询患者病史、计算临床评分、标出缺失信息，并引用医院指南。

[看看 6000 万次 AI 互动如何反映日常生活](https://blog.google/innovation-and-ai/technology/ai/ai-economy-atlas-december-2026/)。我们最新的 AI 与经济 ATLAS 报告分析了 151 个国家的 6000 万次去标识化 AI 互动，展示人们如何在工作和日常生活中使用 AI。年轻人采用 AI 的速度是年长者的两倍；AI 已被用于占全球就业 90% 的工作，主要用于写作和分析等一组特定任务；十分之九的对话发生在工作之外，围绕日常项目。

## Google：2026 年我们最重要的 60 项发布

原文：[60 of our biggest announcements in 2026](https://blog.google/innovation-and-ai/technology/ai/google-announcements-recap-2026/)

2026 年 12 月 29 日

按月份回顾我们 2026 年的亮点。

Google 团队

2026 年 1 月，Gmail 加入了新的 Gemini 功能。2026 年 12 月，则以两个新的 Gemini 模型 Titanium 和 Helium 收尾。中间的月份同样没有放慢，充满新模型、新硬件，以及我们各产品上的实用更新。为回顾 Google 的 2026 年，我们按月份整理了 60 项最重要的发布。（这里还有我们在 2026 年分享的 [70 条实用技巧](https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/)。）

让我们从头开始。

### 2026 年 1 月：Gmail 和 Chrome 中的 Gemini、Personal Intelligence、Project Genie 等

我们在 2026 年一开始就覆盖了很多方面。Gmail 和 Chrome 加入了新的 Gemini 功能，Personal Intelligence 把 Gemini 应用与人们的 Google 应用连接起来。Project Genie 邀请人们进入实验性的交互世界，我们也帮助零售商迎接新一波在线购物。以下是 2026 年 1 月的一些重要动态：

1. [Gmail 正在进入 Gemini 时代](https://blog.google/products-and-platforms/products/gmail/gmail-is-entering-the-gemini-era/)
2. [浏览的新时代：让 Gemini 在 Chrome 中发挥作用](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/)
3. [Gemini 推出 Personal Intelligence](https://blog.google/innovation-and-ai/products/gemini-app/personal-intelligence/)
4. [Project Genie：探索无限的交互世界](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/project-genie/)
5. [面向智能体购物新时代的零售新技术和工具](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)

### 2026 年 2 月：Gemini 3.1 Pro、Nano Banana 2、Lyria 3 等

这个月带来了帮助人们处理深度思考和创作项目的新工具。Gemini 3.1 Pro 和 Gemini 3 Deep Think 应对科学、工程和日常工作中更难的问题，而 Gemini 中的 Nano Banana 2、Flow 和 Lyria 3 让人们能更快地制作图像、视频和音乐。以下是 2026 年 2 月的一些重要动态：

1. [Gemini 3.1 Pro：应对最复杂任务的更聪明模型](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/)
2. [Gemini 3 Deep Think：推进科学、研究和工程](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-deep-think/)
3. [Nano Banana 2：把 Pro 能力与闪电般的速度结合起来](https://blog.google/innovation-and-ai/technology/ai/nano-banana-2/)
4. [在 Flow 中创建和完善内容的新方式](https://blog.google/innovation-and-ai/models-and-research/google-labs/flow-updates-february-2026/)
5. [创作的新方式：Gemini 现在可以创作音乐](https://blog.google/innovation-and-ai/products/gemini-app/lyria-3/)

### 2026 年 3 月：Ask Maps、Stitch、Workspace 中的 Gemini 等

3 月，Google Maps 加入了 Ask Maps 和沉浸式导航，Stitch 给了人们把想法变成设计的新方式。Gemini 应用让迁移记忆和聊天记录变得更容易，Personal Intelligence 也扩展到更多人。新的 Gemini 功能还陆续进入 Google Docs、Sheets、Slides 和 Drive。以下是 2026 年 3 月的一些重要动态：

1. [我们如何用 Gemini 重新构想 Maps](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/)
2. [用 Stitch 推出“氛围设计”](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/)
3. [轻松切换：带走你的 AI 记忆和聊天记录](https://blog.google/innovation-and-ai/products/gemini-app/switch-to-gemini-app/)
4. [让更多人用上 Personal Intelligence](https://blog.google/products-and-platforms/products/search/personal-intelligence-expansion/)
5. [在 Docs、Sheets、Slides 和 Drive 中更快创作的新方式](https://blog.google/products-and-platforms/products/workspace/gemini-workspace-updates-march-2026/)

### 2026 年 4 月：Gemma 4、Cloud Next ’26、第八代 TPU 等

4 月，开发者获得了 Gemma 4 开放模型；在 Google Cloud Next ’26 上，我们分享了组织构建和使用智能体的新方式。我们还推出了两款第八代 TPU：用于训练的 TPU 8t 和用于推理的 TPU 8i。在 Cloud Next 之外，Chrome 加入了垂直标签页、沉浸式阅读模式，以及使用 AI 模式的新方式。以下是 2026 年 4 月的一些重要动态：

1. [Gemma 4：按字节计算最有能力的开放模型](https://blog.google/innovation-and-ai/technology/developers-tools/gemma-4/)
2. [Cloud Next ’26：Google 规模上的动能](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/cloud-next-2026-sundar-pichai/)
3. [我们的第八代 TPU：面向智能体时代的两款芯片](https://blog.google/innovation-and-ai/infrastructure-and-cloud/google-cloud/eighth-generation-tpu-agentic-era/)
4. [用新的垂直标签页和沉浸式阅读模式完成更多事情](https://blog.google/products-and-platforms/products/chrome/new-chrome-productivity-features/)
5. [用 Chrome 中的 AI 模式探索网页的新方式](https://blog.google/products-and-platforms/products/search/ai-mode-chrome/)

### 2026 年 5 月：Google I/O 2026、Gemini 3.5、Googlebook 等

在 [Google I/O 2026](https://blog.google/innovation-and-ai/technology/ai/google-io-2026-all-our-announcements/) 上，我们公布了搜索更新，以及包括 Gemini Omni、Gemini 3.5 Flash 和 Gemini Spark 在内的新 Gemini 模型和能力。我们还发布了 Googlebook，一款为 Gemini Intelligence 设计的新笔记本电脑。以下是 2026 年 5 月的一些重要动态：

1. [I/O 2026：欢迎来到智能体 Gemini 时代](https://blog.google/innovation-and-ai/sundar-pichai-io-2026/)
2. [AI 搜索的新时代](https://blog.google/products-and-platforms/products/search/search-io-2026/)
3. [推出 Gemini Omni](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni/)
4. [Gemini 3.5：具备行动能力的前沿智能](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/)
5. [推出为 Gemini Intelligence 设计的 Googlebook](https://blog.google/products-and-platforms/platforms/android/meet-googlebook/)

### 2026 年 6 月：Gemini 3.5 Live Translate、Nano Banana 2 Lite、Android 17 等

6 月，模型再次成为焦点。Gemini 3.5 Live Translate 带来接近实时的语音翻译，Nano Banana 2 Lite 和 Gemini Omni Flash 则为生成图像和视频提供了新选择。我们还发布了可在笔记本电脑上运行的 Gemma 4 12B。Android 17 开始向 Pixel 设备推出，Google Finance 也结束测试，并推出了新的 Android 应用。以下是 2026 年 6 月的一些重要动态：

1. [用 Gemini 3.5 Live Translate 进行流畅、自然的语音翻译](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-3-5-translate/)
2. [开始用 Nano Banana 2 Lite 和 Gemini Omni Flash 进行构建](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-omni-flash-nano-banana-2-lite/)
3. [推出 Gemma 4 12B：统一的无编码器多模态模型](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/)
4. [看看 Android 17 的新变化](https://blog.google/products-and-platforms/platforms/android/android-17-features/)
5. [我们最新的 Google Finance 升级，包括一个新应用](https://blog.google/products-and-platforms/products/search/google-finance-updates-june-2026/)

### 2026 年 7 月：Gemini 3.6 Flash、Gemini Robotics ER 2、Gemini Notebook 等

7 月，我们推出了四个模型：Gemini 3.6 Flash、3.5 Flash-Lite、3.5 Flash Cyber 和 Gemini Robotics ER 2。NotebookLM 更名为 Gemini Notebook，自拍登录则提供了访问 Google 账户的新方式。三颗新的 FireSat 卫星也已发射，用于帮助发现早期野火。以下是 2026 年 7 月的一些重要动态：

1. [推出 Gemini 3.6 Flash、3.5 Flash-Lite 和 3.5 Flash Cyber](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-6-flash-3-5-flash-lite-3-5-flash-cyber/)
2. [推出 Gemini Robotics ER 2](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/gemini-robotics-er-2/)
3. [NotebookLM 现已更名为 Gemini Notebook](https://blog.google/innovation-and-ai/products/gemini-notebook/notebooklm-gemini-notebook/)
4. [推出自拍登录：访问 Google 账户的简单新方式](https://blog.google/innovation-and-ai/technology/safety-security/selfie-video-sign-in/)
5. [三颗新卫星加入抗击野火的行列](https://blog.google/innovation-and-ai/models-and-research/google-research/firesat-satellites/)

### 2026 年 8 月：Gemini 3.7 Flash、搜索中的旅行工具、Pixel 11 等

8 月，我们发布了 Gemini 3.7 Flash，为 Gemini Live 加入口语每日简报和免手持收件箱管理等效率功能，并在搜索中推出规划和下订行程的新方式。Pixel 11 系列带着新的 Google Tensor G6 芯片到来，我们也发布了用于语音转文字的 Gemini 3.5 Transcribe。以下是 2026 年 8 月的一些重要动态：

1. [推出 Gemini 3.7 Flash](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/)
2. [用 Gemini Live 的新效率功能，把声音变成行动](https://blog.google/innovation-and-ai/products/gemini-app/productivity-features-gemini-live/)
3. [在搜索中规划和下订旅行的 3 种新方式](https://blog.google/products-and-platforms/products/search/book-travel-ai-mode/)
4. [Pixel 11 系列：迄今最个性化的 Pixel](https://blog.google/products-and-platforms/devices/pixel/google-pixel-11-pro-xl/)
5. [用 Gemini 3.5 Transcribe 进行智能转写](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5-transcribe/)

### 2026 年 9 月：Gemini Argon、Gemini 3.8 Flash、Gemini 3.8 Live 等

9 月，我们推出 Gemini 3.8 系列，从 Gemini 3.8 Flash 和 3.8 Flash Cyber 开始，随后扩展到 Gemini 3.8 Live 和 3.8 Live Extended Thinking。我们还公布了 Gemini 4 模型系列，从 Gemini Argon 开始，并介绍了 Project Suncatcher 如何准备在太空测试我们的 AI 芯片（后来[成功发射](https://blog.google/innovation-and-ai/models-and-research/google-research/project-suncatcher-satellite-response/)）。此外，新的健康和安全功能在 Google Health 应用中上线。以下是 2026 年 9 月的一些重要动态：

1. [Gemini Argon：我们前沿智能的下一个时代](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/)
2. [推出 Gemini 3.8 Flash 和 3.8 Flash Cyber](https://blog.google/innovation-and-ai/models-and-research/gemini-models/3-8-flash-and-3-8-flash-cyber/)
3. [推出 Gemini 3.8 Live 和 3.8 Live Extended Thinking](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-8-live-gemini-3-8-live-extended-thinking/)
4. [Project Suncatcher 幕后：我们把 AI 送入太空的登月计划](https://blog.google/innovation-and-ai/models-and-research/google-research/google-project-suncatcher-facts/)
5. [我们新的健康和安全工具已在 Google Health 应用中上线](https://blog.google/products-and-platforms/products/google-health/health-guardian-features-live/)

### 2026 年 10 月：Gemini Carbon、EmbeddingGemma 2、SynthID Detector 等

10 月的一些节点包括推出 Gemini Carbon 和 EmbeddingGemma 2（我们开放、轻量的多模态嵌入模型），以及让更多人使用 SynthID Detector 来识别 AI 生成内容。我们还发布了新的可穿戴硬件 Google Fitbit Edge，以及创建自定义游戏的新方式 Playground。以下是 2026 年 10 月的一些重要动态：

1. [Gemini Carbon：我们的下一个前沿模型](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/)
2. [我们正在让全球更容易识别 AI 生成内容](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/synth-id-ai-content/)
3. [Google Fitbit Edge：我们全新的、迄今最智能的健身追踪器](https://blog.google/products-and-platforms/devices/fitbit/google-fitbit-edge/)
4. [EmbeddingGemma 2：开放、轻量的多模态嵌入模型](https://blog.google/innovation-and-ai/technology/developers-tools/embeddinggemma-2/)
5. [推出 Playground：创建并游玩自定义游戏](https://blog.google/innovation-and-ai/technology/ai/playground-experimental-gaming-platform/)

### 2026 年 11 月：Gemini Neon、Gemini Hydrogen、Genie 4 等

11 月，我们继续为开发者和普通人推进。我们用 Neon 和 Hydrogen 扩展了 Gemini 家族，开始向 Google AI Ultra 订阅用户推出 Genie 4，向开发者和企业发布 Gemini Carbon，并让 Gemini 中用于交接日常杂事的工具 Tasks 在六个国家免费提供。以下是 2026 年 11 月的一些重要动态：

1. [推出 Gemini Neon](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/)
2. [推出 Gemini Hydrogen](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/)
3. [Genie 4 现已可用](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/genie-4-now-available-project-genie/)
4. [Gemini Carbon 现已可用](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/)
5. [让 Gemini 为你工作](https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/)

### 2026 年 12 月：Nano Banana 3、Gemini Titanium、Gemini Helium 等

我们以繁忙的 12 月结束这一年。Nano Banana 3 让人们更精确地控制图像编辑。我们推出了用于网络防御的前沿网络安全模型 Gemini Titanium，以及 Gemini Helium。后者为一流智能带来速度和效率，适用于高流量工作负载、并行子智能体和复杂的日常任务。Gemini 4 Live 和 Gemini 4 Live Translate 让实时语音对话和实时语音翻译更快。面向研究者，我们发布了开放模型 CellGemma，用于预测人类细胞对候选治疗的反应。12 月的 Android Drop 则让更多 Android 手机支持轻触分享，并在 Google Photos 中加入了新的视频制作工具。以下是 2026 年 12 月的一些重要动态：

1. [Nano Banana 3 为你的图像带来精确的创作控制](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)
2. [用 Gemini Titanium 推进前沿网络防御](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/)
3. [推出 Gemini Helium](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/)
4. [推出 Gemini 4 Live 和 Gemini 4 Live Translate](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/)
5. [CellGemma：预测细胞反应，帮助加速癌症研究](https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma/)
