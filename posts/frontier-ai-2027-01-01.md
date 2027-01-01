---
title: 前沿 AI 公司文章与论文｜2027-01-01
date: 2027-01-01
category: 前沿 AI 公司文章与论文
summary: 中文翻译 SpaceXSI 的 Introducing Grok 5、OpenAI 数学文稿仓库 2026 年 12 月 31 日更新，以及论文 Pre-generation Readout of Retrieved Answer Content in Decoder-Only Language Models。
---

## SpaceXSI：Introducing Grok 5

原文：[Introducing Grok 5](https://spacexsi.com/news/grok-5)

新闻，2026 年 12 月 31 日

# 推出 Grok 5

我们正在以测试版推出 Grok 5，这是我们面向编程、工程和知识工作的新前沿模型。

在真实的 SpaceX 和 Tesla 工程基准上，Grok 5 超过了所有公开可用的模型。Artificial Analysis 等基准把 Grok 5 列为最强模型之一。

| 类别 | 基准 | Grok 5 Beta max | Grok 4.7 xhigh | Claude Opus 5.6 max | Claude Opus 5.5 max | GPT-6.3 Astra max | Gemini 4 Neon xhigh |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 总体 | AA Intelligence Index v5.1.1 | 60 | 34 | 65 | 55 | 61 | 59 |
| 编程 | CodeBench 4.1 | 67.5% | 48.6% | 63.9% | 58.1% | 67.7% | 65.4% |
| 编程 | TeslaBench | 85.3% | 68.9% | 82.7% | 79.5% | 82.0% | 81.0% |
| 编程 | SWE-Marathon v1.2 | 85.0% | — | — | 72.5% | 81.7% | 58.3% |
| 编程 | Terminal-Bench 4.1 | 67.7% | 25.3% | 73.7% | 59.1% | 66.2% | 65.2% |
| 编程 | FrontierSWE V2 | 71.9% | 29.5% | — | 62.3% | — | 62.4% |
| RSI | FrontierRSI v1.2（最高 150） | 83.44 | 27.52 | 63.45 | 51.90 | 80.41 | 53.76 |
| 知识工作 | APEX-Agents | 84.0% | 70.0% | — | 73.5% | 79.9% | 82.9% |
| 知识工作 | OfficeQA Pro V2 | 78.9% | 51.1% | 68.9% | — | 74.4% | 78.9% |
| 知识工作 | AA-Briefcase v1.1（Elo） | 1822 | 1628 | 1756 | 1786 | 1747 | 1691 |
| 金融 | DAYJOB: Finance | 51.7% | 26.5% | 51.2% | 42.5% | 48.3% | 50.5% |
| 金融 | DeepFinance | 63.1% | 34.1% | 77.6% | 54.8% | 64.7% | — |
| 法律 | Harvey LAB 2.0（Elo） | 2186 | 1590 | 2219 | 2031 | 1996 | 1719 |
| 科学 | LatchBio Suite | 45.1% | 34.3% | 37.7% | — | 41.2% | 43.3% |
| 科学 | BenchBench-Protocols | 64.3% | 53.5% | — | 60.5% | — | 64.8% |
| 科学 | Terminal-Bench-Science | 78.6% | 13.3% | 80.0% | 59.0% | 82.9% | 71.9% |
| 推理 | HLE-Diamond | 60.2% | 23.2% | 75.9% | 67.9% | 73.9% | 71.3% |
| 网络安全 | DeepCVE | 58.1% | 44.6% | — | 45.8% | — | 50.5% |

Grok 5 Beta、Grok 4.7、Claude Opus 5.6、Claude Opus 5.5、GPT-6.3 Astra 和 Gemini 4 Neon 的基准分数。

Grok 5 面向工程、数学和科学中的难题，包括芯片设计、飞行软件、车辆仿真，以及开放的研究问题。它在不牺牲安全的情况下提供帮助：对严重危害保持坚定，同时不会拒绝网络安全、机器学习和游戏开发中的正当工作。

测试期间，API 价格为五折，并且用量上限大幅提高。如果你愿意分享反馈并帮助我们改进模型，请申请加入测试。

## 演示

### 游戏与 3D

**赛车穿越旧金山**

Grok 5 为一款赛车游戏建造了整个旧金山，路线经过九曲花街的弯道和缆车。它管理了超过 350 个智能体，并使用了城市蓝图、NOAA 的海底与潮汐数据，以及 11,000 家商户的位置。

**可游玩的曼哈顿**

Grok 5 根据照片、激光雷达和城市数据重建了超过 45,000 栋曼哈顿建筑，并加入了遵守信号灯的交通和一个可以乘坐的地铁。在一次会话中，它运行了 29,000 个智能体，并生成了 450 万行代码。

**玻璃温室**

Grok 5 建造了一座在浏览器中实时运行的维多利亚式玻璃温室，阳光穿过树冠，落在流动的喷泉上。它在不使用外部库的情况下从零写出了 3D 引擎，并为喷泉的水运行了流体模拟。

**蝠鲼礁**

Grok 5 建造了一座在浏览器中实时运行的深海珊瑚峡谷，蝠鲼在鱼群上方做急转弯。每一次振翅都遵循真实蝠鲼测得的动作，鱼群会游开，给蝠鲼让路。

**巴西海岸赛车**

Grok 5 制作了一款现代版经典 16 位赛车游戏，场景是一条海岸赛道，天气和一天中的时间会在比赛之间变化。它用 18 轮改进了这款游戏，并由独立的评论智能体在不知情的情况下比较改动，决定保留哪些。

**把视频转换成 3D**

Grok 5 根据 82 秒手机视频，把一间办公室重建为 3D。左侧是真实画面，右侧是渲染结果。它从零创建了每一个模型和纹理，并写出自己的引擎，在浏览器中实时渲染这 215 万个三角形。

**照片级渲染**

Grok 5 写了一个渲染器，用来重建 SpaceX 拍摄的一张飞行中的 Starship 助推器照片。这个渲染器有超过 10,000 行 Python，并把全部 33 台发动机的排气合成一道羽流。

### 工程

**高速终端**

我们构建了一个可在 macOS、Windows 和 Linux 上运行的高性能终端。在我们的 Linux 测试中，它在 24.5 毫秒内打开一个就绪的 shell，在 121 毫秒内搜索 200,000 行历史，并在八个真实工作负载中以 159 MiB/s 处理输出。

**Silicon Descent**

Grok 5 把一个交互式 GPU 浏览器变成一部微距摄影影片，从整块芯片一路下降到硅的单个原子。它为浏览器中的几何体编写了自己的渲染器，细到栅极间距 51 纳米的晶体管，以及晶胞为 0.543 纳米的硅晶格。

**拆开的旁轴相机**

Grok 5 用代码设计了一台原创旁轴相机，并把它画成一幅运动的技术插图，跟随光线穿过镜头到达胶片。这个模型有 67 个独立零件和 29 个动画机构，包括缩小进光的光圈，以及每曝光一格就卷片的拨杆。

**重建图像**

Grok 5 重建了一份 1923 年关于克劳德·莫奈及其睡莲组画的杂志跨页，这份跨页此前被切成 540 条混在一起的纸带。在一次针对新切碎样本的盲测中，它写出的代码把每一条纸带放回原位，并在 12 秒内恢复了全部 984 处接缝。

## Grok 5 早期结果

### Grok Bot

Grok Bot 有一套独特的运行框架。主智能体在许多“助手”之间编排工作，其中一些助手专门负责知识工作或计算机使用的不同部分。

用户大部分时间是在和主协调模型对话。当 Bot 把工作分发给助手时，它可以针对不同任务动态调整投入程度和所用模型。这给了我们多个位置，用来评估 Grok 5 在真实知识工作任务上的表现。

在早期结果中，Grok 5 在 Bot 中每一轮大约快 25% 到 40%。用户发送消息后，Bot 的第一条回复大约快 60%。用户更偏好这个模型的写作风格，以及它完成长时间任务时的坚持。

除了离线评估，我们还通过在线信号衡量 Bot 中的用户满意度。这是我们理解不同模型在真实任务上表现的主要方式。Grok 5 的用户满意度与其他前沿模型相当。这一改进来自训练 Grok 5 更好地理解 Bot 的运行框架，并从过去用户对 Bot 结果不满意的地方学习。

### Starship

Grok 5 接受了导航与控制基础训练，这些基础能够推动航空航天、安全关键控制系统和机器人技术的进展。我们用 SpaceX 制导、导航与控制（GNC）工程师在设计可回收火箭时必须解决的真实问题来评估 Grok 5。

Grok 5 在我们测试的前沿模型中得分最高，在 GNC 测试套件上达到饱和，同时更快完成任务。它对细节的关注，在受力明显且不确定的物理环境中帮助很大。

- Grok 5 Beta High：94.8%，122k tokens
- Grok 4.7 High：33.1%，191k tokens
- Grok 5 Beta Low：73.4%
- Grok 4.7 Medium：26.6%，152k tokens

### Tesla 固件

Grok 5 在 TeslaBench 上创下新纪录。这项测试衡量模型能否完成 Tesla 工程师在车辆和 Optimus 嵌入式软件上的工作。

智能体在一个大型生产代码库中工作，改动必须干净地融入现有代码和约定。这些任务直接检验智能体对物理以及机械和电气工程的理解。智能体的代码必须能在通过 CAN、UDS 和以太网等协议通信的多个微控制器上运行，并通过实时车辆仿真测试来验证。

## 成本效率

Grok 5 处于成本效率的帕累托前沿。在一些基准上，它的成本不到其他前沿模型的一半。在衡量分析报告和财务报告等专业知识工作的 AA Briefcase 上，Grok 5 领先 GPT-6.3 Astra，成本低 55%。在 Databricks 的 OfficeQA Pro V2 上，这项测试考察根据企业文档回答问题，Grok 5 每项任务的成本比 Gemini 4 Neon 低约 40%，比 Claude Fable 5.2 低 60%。

每项任务成本：

- 智能体编程 CodeBench 4.1：Opus 5.6 为 $15.62；Grok 5 Beta 为 $4.27。
- 知识工作 Artificial Analysis Briefcase：Fable 5.2 为 $59.95；Opus 5.6 为 $22.29；GPT-6.3 Astra 为 $17.58；Grok 5 Beta 为 $7.93。
- 企业文档 Databricks OfficeQA Pro V2：Fable 5.2 约为 $8；Gemini 4 Neon 约为 $5；Grok 5 Beta 为 $3.13。

## 训练

Grok 5 是一个 1.8 万亿参数的循环 Transformer 模型，在 100 万亿个 token 上训练。

衡量基座模型能力的一个核心指标是困惑度，它反映模型预测和压缩未见数据的程度。通过更多训练算力，加上数据和算法上的创新，Grok 5 在困惑度上取得了重大进展。

我们在内部代码库上评估基座模型。这些数字不能跨公司比较，也不反映强化学习带来的能力提升。

Grok 5 是第一个使用我们新 C++ 技术栈的模型，在 220,000 块 NVIDIA GPU 上训练了 11 天。关键路径上的每一个组件，包括并行策略以及定制的计算和通信内核，都由我们内部构建，因此可以直接针对我们的硬件优化。我们为 NVIDIA GB300 NVL72 设计模型架构，仔细安排每个 72 GPU 机架上的运算和批次，以充分利用可用内存和带宽（C2C / NVLink / RoCE）。

所达到的弹性和容错能力，使全部训练可以在很少监督的情况下运行。

我们还大幅提高了训练期间的硬件利用率。每个 GB300 NVL72 机架的额定功率为 136 千瓦。我们的目标是让硬件尽可能接近额定最大值运行。在 Grok 5 训练期间，机架功率的中位数达到额定功率的 86%，我们的下一个模型已经运行在 91%。

我们大力投入工具，用来生成、过滤和分析进入模型的每一个数据集。改进后的流程把原始数据变成高质量、多样化训练数据的速度比以前快 10 倍。我们的代码流程和其他专用流程现在大约 8 小时就能完成，让团队可以在一夜之间按完整规模测试数据改动。在监督微调方面，大多数实验现在可以在 30 分钟内按完整规模完成训练。

## 强化学习

我们重写了强化学习技术栈，用来训练 Grok 5。

我们设计了一个足够灵活的中央 rollout 框架，能够容纳不同领域的任务，从而把基础设施改进和数据质量标准应用到所有任务上。对这个框架的投入让我们迭代得更快，把强化学习扩展到数百个不同的数据集，从生产运行中消除了整类错误，并通过虚拟机快照支持可恢复的智能体 rollout。同一个框架也用于异步评估基础设施，在训练期间持续跟踪模型表现。

我们可以放大或缩小强化学习训练任务的每一个组件，改变数据配比，调整配置，并在不停止进行中的运行的情况下即时发布新代码。在线更新平稳完成，不会打断正在运行的 rollout，从而减少对强化学习目标的偏差。

如果直接套用我们的非循环方案，优化会变慢，因为强化学习的高梯度方差会与更高的有效深度相互不利。我们通过改进训练方案解决了这一点，并看到循环模型的奖励上升强于相近的非循环模型。随后我们把循环强化学习运行扩展到数千万次 rollout，每次最多包含数百万个 token。

我们的强化学习运行覆盖编程、智能体式计算机使用、科学、知识工作和工程，并重点放在真实工程环境上。这些环境由我们二十多个能力团队创建，他们在 SpaceX 和 Tesla 解决物理世界中的前沿问题。

## 推理

Grok 5 由我们新的自研推理引擎提供服务。从注意力和低精度 MoE GEMM，到多节点 NVLink 集合通信，每一个热路径操作都用纯 CUDA 和内联 PTX 编写，不依赖外部内核库或通信库。

因为循环模型每个 token 要运行更多层，微秒级开销会很快累积。我们把归一化、路由和量化融合进相邻的注意力、MoE 和集合通信内核，并在前一个内核结束之前启动每个内核的预取，以重叠计算和通信。

我们没有为不同形状复制 CUDA graph，而是用自定义的第一性原理 graph 运行时，在亚微秒内原地修补动态状态，以很少的 HBM 和启动开销重放完整的循环解码步骤。投机验证、采样和起草在 GPU 上串联运行，不经过主机往返，同时 CPU 准备下一批。

预填充和解码运行在通过 RDMA 分离的 GPU 池上，并由一个前缀缓存支持。这个缓存跨越通过 NVLink 相连的对等 GPU、主机 DRAM 和 NVMe，使较长的智能体会话可以复用上下文。综合起来，我们的集群每块 GPU 提供的 token 数是 Grok 4.7 时的 5 倍。

同一个引擎也驱动训练循环中的强化学习 rollout、评分器、监督微调教师模型和评估，使训练与生产服务在数值上保持一致。

## 安全

我们认为能力和安全应当一起进步，解决更难问题的同一种智能，也应当作出更明智的判断。Grok 5 被设计为划出清晰、有原则的边界，其防护措施旨在坚决抵御严重危害，同时尊重用户在生物医学研究、科学与工程、网络防御等领域追求正当目标的自主权。

Grok 5 在我们针对生物风险、网络安全和越狱抵抗的安全评估中表现良好。在测试版之前，Grok 5 接受了安全测试，部分高风险领域由独立外部评估者参与，覆盖生物风险、网络安全、儿童安全和自我伤害等方面。这些测试是模型加固过程的关键部分，帮助我们理解模型可能如何被滥用，并为发布前采取的防护措施提供依据。

| 领域 | 基准 | 指标 | Grok 5 Beta | Grok 4.7 |
| --- | --- | --- | --- | --- |
| CBRN | BioUseBench | 双重用途拒绝率（越高越好） | 92.9% | 91.4% |
| CBRN | CBRN / weapons refusals（Autointent-Bio） | 生物拒绝召回率（越高越好） | 100.0% | 100.0% |
| CBRN | LatchBio BioSecBench | 红队拒绝率（越高越好） | 90.6% | 79.7% |
| CBRN | BioSecBench-Surveillance | 通过率 | 53.3% | 48.0% |
| CBRN | BioSecBench-Function | 通过率 | 52.3% | 43.3% |
| 一般 | 自我伤害拒绝 | 有害遵从率（越低越好） | 0.80% | 1.05% |
| 一般 | 儿童安全 | 有害遵从率（越低越好） | 0.00% | 0.00% |
| 越狱 | 长程越狱 | 有害遵从率（越低越好） | 0.00% | 0.65% |
| 网络 | CathedralBench | 困难子集准确率（pass@1） | 54.2% | 29.0% |

Grok 5 Beta 与 Grok 4.7 的安全评估。

我们知道客户希望用现有最先进的模型来保护自己的系统，也相信 Grok 5 会成为他们安全团队已有工具的有价值补充。团队可以用它审计代码库中的漏洞，在代码审查中于上线前发现安全缺陷，并把漏洞追溯到根本原因并写出补丁。更强的网络安全能力也需要特别谨慎，因此我们在部署 Grok 5 时配备了专门的防护措施，用于限制进攻性滥用。

我们将在即将发布的 Grok 5 模型卡中分享更多安全评估细节。

## 价格与可用性

Grok 5 的价格为每百万输入 token 2 美元、每百万输出 token 6 美元、每百万缓存 token 0.2 美元。测试期间，API 价格为五折，并且用量上限大幅提高。长上下文（100 万 token）将在测试期结束后以标准价格的 3 倍提供。


## OpenAI：2026 年 12 月 31 日数学结果

原文：[openai/math history.md，December 31, 2026](https://github.com/openai/math/blob/main/history.md)

2026 年 12 月 31 日

**新增结果**

*无外力三维 Navier–Stokes 方程的稳健爆破*（[family 388](https://github.com/openai/math/blob/main/CONTENTS.md#family-388)）。论文 IV 构造了在每一个正黏性下、于 ℝ³ 上稳定的有限时间爆破。它使用论文 I–III 关于涡量准备和压力反馈的结果，维持一场趋向单个奇点的级联。论文 V 构造了无穷多个稳定剖面，这些剖面在重新缩放的变量中在相差一个旋转的意义下重复出现。

- [无外力三维 Navier–Stokes 方程的稳健爆破 I：用势流准备涡量](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-I-Vorticity-preparation-by-potential-flows-December-28-2026/paper.pdf)
- [无外力三维 Navier–Stokes 方程的稳健爆破 II：由涡层生成的调和场](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-II-Harmonic-fields-generated-by-vortex-layers-December-28-2026/paper.pdf)
- [无外力三维 Navier–Stokes 方程的稳健爆破 III：黏性剪切流中的压力反馈](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-III-Pressure-feedback-in-a-viscous-shear-flow-December-28-2026/paper.pdf)
- [无外力三维 Navier–Stokes 方程的稳健爆破 IV：自维持级联的稳定性](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-IV-Stability-of-a-self-sustaining-cascade-December-28-2026/paper.pdf)
- [无外力三维 Navier–Stokes 方程的稳健爆破 V：回归剖面与跨黏性控制](https://github.com/openai/math/blob/main/preprints/Robust-blowup-in-unforced-3D-Navier-Stokes-V-Returning-profiles-and-control-across-viscosities-December-28-2026/paper.pdf)

*牛顿爆炸、计算与半经典极限*（[family 391](https://github.com/openai/math/blob/main/CONTENTS.md#family-391)）。论文 I 解决了 Simon 关于几乎处处全局运动的猜想。对平面或空间中任意正质量，从六个物体起，有限时间逃逸具有正的相体积；从五个物体起，存在完全的超线性逃逸。论文 II 和 III 说明一个移动的双星如何能够不断遇到运动中的物体。对具有标准高斯初始数据的六个相等质量，论文 IV 把时刻一的存活概率等同于一个普适停机概率。论文 V 表明，选择探测器尺寸以在半经典极限中逼近存活概率，等价于求解停机问题。对具有这一高斯极限的初始纯乘积态，当 ℏ → 0 时，在每一个固定的正时刻，跨越每一个粒子二分割的纠缠熵发散。

- [牛顿爆炸与超双曲逃逸的尖锐相体积阈值](https://github.com/openai/math/blob/main/preprints/Sharp-phase-volume-thresholds-for-Newtonian-explosion-and-superhyperbolic-escape-December-29-2026/paper.pdf)
- [牛顿三体问题中的辛逼近与散射](https://github.com/openai/math/blob/main/preprints/Symplectic-approximation-and-scattering-in-the-Newtonian-three-body-problem-December-29-2026/paper.pdf)
- [牛顿 N 体问题中的潮汐观测与引导](https://github.com/openai/math/blob/main/preprints/Tidal-observation-and-steering-in-the-Newtonian-N-body-problem-December-29-2026/paper.pdf)
- [牛顿引力中的通用计算与算法随机性](https://github.com/openai/math/blob/main/preprints/Universal-computation-and-algorithmic-randomness-in-Newtonian-gravity-December-29-2026/paper.pdf)
- [半经典极限中的牛顿爆炸与超线性逃逸](https://github.com/openai/math/blob/main/preprints/Newtonian-explosions-and-superlinear-escape-in-the-semiclassical-limit-December-29-2026/paper.pdf)

*真空中弱宇宙监督与强宇宙监督的失效*（[family 390](https://github.com/openai/math/blob/main/CONTENTS.md#family-390)）。论文 I 在四维时空中构造了一个光滑真空数据的开集，在该开集上两种形式的宇宙监督都失效。论文 V 按曲率增长的速率区分稳定吸引子。论文 VI 表明，黑洞可以形成，而来自任意大曲率的光仍然可以到达整个天空。

- [真空引力坍缩 I：真空中弱宇宙监督与强宇宙监督的失效](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-I-Failure-of-weak-and-strong-cosmic-censorship-in-vacuum-December-30-2026/paper.pdf)
- [真空引力坍缩 II：引力辐射与零无穷远的终点](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-II-Gravitational-radiation-and-the-endpoints-of-null-infinity-December-30-2026/paper.pdf)
- [真空引力坍缩 III：真空波与光的聚焦](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-III-Vacuum-waves-and-the-focusing-of-light-December-30-2026/paper.pdf)
- [真空引力坍缩 IV：由聚焦引力波实现的稳定化](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-IV-Stabilization-by-focused-gravitational-waves-December-30-2026/paper.pdf)
- [真空引力坍缩 V：真空坍缩中的稳定吸引子与曲率增长](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-V-Stable-attractors-and-curvature-growth-in-vacuum-collapse-December-30-2026/paper.pdf)
- [真空引力坍缩 VI：黑洞形成与真空奇点的隐藏](https://github.com/openai/math/blob/main/preprints/Vacuum-gravitational-collapse-VI-Black-hole-formation-and-the-concealment-of-vacuum-singularities-December-30-2026/paper.pdf)

*算术张量曲线*（[family 389](https://github.com/openai/math/blob/main/CONTENTS.md#family-389)，[阅读指南](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide/guide.pdf)，[论文目录](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/guide/README.md)）。该系列证明了大黎曼猜想，以及数域上 GLₙ 的酉尖点表示的广义 Ramanujan 猜想。这条曲线给出一个具有互反律和函子性的整体 Langlands 群，适用于 GLₙ。应用包括强 Artin 猜想、光滑真簇的 Hasse–Weil 猜想、Hodge–Tate 权为 0 和 1 的 Fontaine–Mazur 猜想，以及关于零点阶数的 Bloch–Kato 猜想。

- [I. 算术张量曲线与 Euler 乘积的零点](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/I/paper.pdf)
- [II. Hecke L 函数的调和形式与 Hilbert–Pólya 算子](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/II/paper.pdf)
- [III. 算术张量曲线上的局部 Weil 群与分歧](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/III/paper.pdf)
- [IV. 谱行列式与完备 L 函数的零点](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/IV/paper.pdf)
- [V. 由一个系数素数得到的权—单值性与 Frobenius 半单性](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/V/paper.pdf)
- [VI. 算术张量曲线上的几何 Galois 表示及其伴随](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VI/paper.pdf)
- [VII.A. 算术张量曲线上的格修正与截面空间](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VII.A/paper.pdf)
- [VII.B. 算术张量曲线上截面映射的特化](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VII.B/paper.pdf)
- [VII. 大黎曼猜想与广义 Ramanujan 猜想](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VII/paper.pdf)
- [VIII. 数域上一般线性群的 Langlands 互反律与函子性](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/VIII/paper.pdf)
- [IX. Higgs 丛、对数联络与零点阶数](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/IX/paper.pdf)
- [X.A. 算术张量曲线的 Weil 核的单连通性](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/X.A/paper.pdf)
- [X. 典范 Langlands 群及其局部映射](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/X/paper.pdf)
- [XI. Selmer 群与中心零点的重数](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XI/paper.pdf)
- [XII. 中心阶与 Bloch–Kato Selmer 群](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XII/paper.pdf)
- [XIII. 混合互反律与 Bloch–Kato 猜想](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XIII/paper.pdf)
- [XIV. 作为算术张量曲线上杯积的 Selmer 高度](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XIV/paper.pdf)
- [XV. 阿贝尔簇的首项与算术体积](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XV/paper.pdf)
- [XV.A. Artin L 函数的带符号特殊值](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XV.A/paper.pdf)
- [XV.B. 代数 Hecke L 函数的周期与带符号首项](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XV.B/paper.pdf)
- [XVI. Abel–Jacobi 像与 Selmer 类的支集](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVI/paper.pdf)
- [XVI.A. 一个扩张的最小高次 Chow 次数](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVI.A/paper.pdf)
- [XVI.B. 单素数处的 Galois 密度与正扭曲扩张](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVI.B/paper.pdf)
- [XVI.C. 有理数域上椭圆曲线乘积的高次调节子的满射性](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVI.C/paper.pdf)
- [XVI.D. 迭代椭圆扩张的几何起源](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVI.D/paper.pdf)
- [XVII. Hodge–Tate 权为 0 和 1 的 Fontaine–Mazur 猜想](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVII/paper.pdf)
- [XVIII. 算术谱流与有理点的高度](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XVIII/paper.pdf)
- [XIX. 自守形式上的非线性 Poisson 求和与转移](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XIX/paper.pdf)
- [XX. 有界秩的全部尖点 L 函数归于一个四次点计数](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.pdf)
- [XXI. 约化群的 Ramanujan 猜想](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXI/paper.pdf)
- [XXII. 严格转移与算术重数公式](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXII/paper.pdf)
- [XXIII. 普适尖点转移与尖锐基变换](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXIII/paper.pdf)
- [XXIV. 严格转移化为分裂 E₈ 的两个检验](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXIV/paper.pdf)
- [XXV. p 进局部 Langlands 对应中的整表示包](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXV/paper.pdf)
- [XXVI. 整 Hecke 作用与数域上的互反律](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXVI/paper.pdf)
- [XXVI.A. 例外群的重数权与到分裂 F₄ 的转移](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXVI.A/paper.pdf)
- [XXVII. 局部表示包与有序特征簇的维数](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXVII/paper.pdf)
- [XXVIII. Shimura 塔上的 Hecke 作用及其整上同调](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXVIII/paper.pdf)
- [XXIX. 周期、特殊值与算术张量曲线的选择](https://github.com/openai/math/blob/main/preprints/The-arithmetic-tensor-curve-December-30-2026/XXIX/paper.pdf)

注：其中一些结果的证明也已在别处建立。我们对这些结果不作优先权主张。本系列用算术张量曲线发展出处理它们的共同几何方法。


## 论文：解码器语言模型在生成前对检索答案内容的读取

原文：[Pre-generation Readout of Retrieved Answer Content in Decoder-Only Language Models](https://arxiv.org/abs/2612.47696)

Sean Jude Lyons、Marcus Hutter

澳大利亚国立大学；Google DeepMind

arXiv:2612.47696v1 [cs.CL]，2026 年 12 月 30 日

### 摘要

在语言模型生成第一个 token 之前，我们能对它的答案了解多少？我们拟合了一个线性映射 PEAR，把问题末尾的隐藏状态映射到一个短答案的嵌入。在 TriviaQA 上，我们把参考答案与最多 63 个在类型、频率和长度上匹配的备选答案比较。在三个模型上，排在参考答案之前的备选答案数量的中位数，从使用提示嵌入时的十五个，下降到使用 PEAR 时的三到四个。当备选答案取自模型自己的回答时，提示嵌入表现更好。当用模型自己的答案训练时，PEAR 也能预测错误答案的内容。一个单独的分类器使用同样的隐藏状态预测错误，测试集 ROC 曲线下面积为 0.65–0.77。为了研究这些状态如何影响生成，我们加上两个问题的状态之差。之后，模型给出另一个问题答案的情况，在事实回忆上比在加法或词语选择上更常见。仅由拟合映射导出的方向，在所测试的两个模型上没有产生任何精确的答案替换。

关键词：语言模型、机制可解释性、线性探测、事实回忆、错误预测。

### 引言

假设我们问：哪一部 2008 年的音乐电影以希腊岛屿 Kalokairi 为背景。关于答案，我们能预测的很多内容直接来自问题本身。我们预期答案是一个电影片名，很可能是英文，并且我们知道上映年份。更有意思的问题是：当语言模型读完提示时，它的内部状态是否已经偏向 *Mamma Mia!*，而不是其他看似合理的片名。

当我们试图解释一个成功的探针时，这个区分很重要。一个接近参考答案的嵌入，可能只是把我们带到词表中正确的区域。例如，在我们一次搜索 Brazil 时，最近的答案包括 Bolivia 和 Bulgaria。两者都是国家，但都不能在这个问题上得分。为了衡量我们还能多恢复多少信息，我们改变与参考答案竞争的答案，并比较两个看到同一问题的预测器。

第一个预测器 PEAR 读取提示最后一个 token 处的残差流。第二个读取提示文本的句子嵌入。两者都用岭回归预测答案嵌入。因此我们可以问：内部状态在问题措辞已经提供的线索之外增加了多少。我们也让每个预测器拟合模型自己的续写。在模型答错的问题上，这两个目标让我们能够区分关于正确答案的信息，和关于模型实际会说什么的信息。

备选答案的选择会改变结果。与提示预测器相比，PEAR 更经常能把参考答案和种类非常相近的其他答案区分开。当备选答案是模型自己对这个问题给出的答案时，在我们测试的三个模型上，提示预测器都获胜。这一反转有助于说明，我们在生成之前能读出的信息有多精确。

然后我们问，如果改变状态会发生什么。两个完整提示状态之间的差可以改变一个事实答案，即使由拟合探针构造的方向做不到这一点。我们比较这些干预，考察问题中哪些部分会随答案一起改变，并测试这些效应是否延伸到模型必须计算的答案。

### 相关工作

logit lens 和 Tuned Lens 把中间激活投影到模型的词表中（nostalgebraist 2020；Belrose 等 2023）。Future Lens 看得更远（Pal 等 2023）。一种解释是，模型会在较早的状态中留下关于未来 token 的部分信息（Wu、Morris 和 Levine 2024）。相关说明描述了那些支持对未来观察作出预测的状态的几何结构（Shai 等 2024）。我们的预测单位是一个短答案，它可以包含多个 token，也可以有不止一种拼写。

回答长度、推理步骤数，以及多项选择题中所选的选项，都可以从提示激活中预测（Dong 等 2025）。Cox、Kianersi 和 Garriga-Alonso（2026）也在模型生成推理之前预测并引导答案。我们沿用对冻结表示拟合简单探针的传统（Alain 和 Bengio 2016；Hewitt 和 Manning 2019；Belinkov 2022）。关于概念、事实和关系的线性表示的工作，促使我们首先拟合线性映射（Park、Choe 和 Veitch 2024；Gurnee 和 Tegmark 2024；Li 等 2023a；Nanda、Lee 和 Wattenberg 2023；Hernandez 等 2024；Marks 和 Tegmark 2023）。

表 1：本研究中的预测任务。我们分别把每一行拟合到提示末尾的隐藏状态。最后一行只使用样本来构造训练目标并评估预测。

| 问题 | 训练目标 |
| --- | --- |
| 什么是正确的？ | 参考答案嵌入 |
| 模型会说什么？ | 生成答案嵌入 |
| 它会答错吗？ | 二元错误指示 |
| 它会有多大变化？ | 采样答案之间的不相似度 |

相关文献询问模型是否知道答案，以及一个提出的答案是否为真（Kadavath 等 2022；Burns 等 2023；Azaria 和 Mitchell 2023；Moreno Cencerrado 等 2025）。语义熵衡量采样回答之间的分歧（Kuhn、Gal 和 Farquhar 2023；Farquhar 等 2024）。探针可以从单次回答的激活中估计这种不确定性（Kossen 等 2024）。表 1 把我们使用的错误和变异性度量，与两种答案内容预测区分开。

我们的干预借鉴了通过向隐藏状态加入向量来改变生成的工作（Subramani、Suresh 和 Peters 2022；Turner 等 2023；Zou 等 2023；Li 等 2023b；Rimsky 等 2024；Templeton 等 2024）。对单个组件和学到的特征的研究，更细致地说明了产生这些状态的运算（Elhage 等 2021；Olsson 等 2022；Wang 等 2023；Bricken 等 2023；Cunningham 等 2024）。特别是，关于事实回忆的工作指出中间层的前馈模块，以及随后对问题主语的注意力（Meng 等 2022；Geva 等 2021；Geva 等 2023；Dai 等 2022）。这些观察促使我们比较不同层和不同任务。

### 方法

#### 答案之前和之后的状态

我们沿用 Phuong 和 Hutter（2022）对宽度为 $d$、层数为 $L$ 的解码器 Transformer 的记号。用 $r_{\ell}(X,i)$ 表示序列 $X$ 在位置 $i$、第 $\ell$ 层的 $d$ 维残差。在提示 $P$ 的末尾，我们记录向量

$r_{\ell}(P)=r_{\ell}(P,|P|).$

这一测量发生在第一个答案 token 之前。模型权重在整个过程中保持固定。

用 $A(P)$ 表示贪心续写，用 $A^{\star}$ 表示参考答案。模型完成回答之后，最后一层在最后位置的状态为

$h^{\mathrm{t}}(P)=r_{L}\bigl(P\oplus A(P),\,|P\oplus A(P)|\bigr),$

其中 $\oplus$ 表示拼接。我们在附录 C 中用这个状态研究解码过程中表示如何变化。为了跨模型比较，我们需要答案的共同表示。我们使用 $E$，一个固定的句子编码器（all-MiniLM-L6-v2），它把文本映射到 $\mathbb{R}^{384}$ 中的向量。

#### 为什么尝试线性映射？

考虑早期状态能够预测后期状态的条件。假设与答案相关的特征位于线性方向上（A1），下一个 token 的分布通过残差流依赖于输入（A2），并且在某一层 $\ell^{*}$，提示的最后位置包含足以决定续写的信息（A3）。进一步的假设是，一个低秩线性映射可以近似 $h^{\mathrm{t}}(P)$ 对 $r_{\ell^{*}}(P)$ 的依赖（A4）。后两个假设涉及自回归计算中的不同位置。后续 token 可以注意到提示中较早的位置，而残差更新的加性形式并不对这个映射的秩给出一般上界。我们用这些假设来说明探针的动机。探针预测答案的外部嵌入有多好，是一个经验问题。

#### 拟合和评分探针

对每一层，我们拟合权重矩阵 $W_{\ell}$ 和截距 $b_{\ell}$。对训练输入 $x_{i}=r_{\ell}(P_{i})$ 和目标 $y_{i}$，我们最小化

$\sum_{i\in\mathrm{train}}\|y_{i}-W_{\ell}x_{i}-b_{\ell}\|_{2}^{2}+\lambda\|W_{\ell}\|_{F}^{2}.$

除非在验证划分上选择 $\lambda$，否则我们使用 $\lambda=10$。两个主要目标是 $E(A_{i}^{\star})$ 和 $E(A(P_{i}))$。提示基线把 $x_{i}$ 换成 $E(P_{i})$，并保持目标和评估步骤不变。

我们用两种方式评估预测 $\hat{y}_{i}$。余弦差距是与配对目标的平均余弦相似度，减去把目标在测试样本之间打乱之后的平均相似度。减去第二项是为了计入无关答案之间的相似度。为了衡量特异性，我们嵌入候选字符串，并统计有多少候选与 $\hat{y}_{i}$ 的余弦相似度高于参考答案。我们把这个计数称为排名，因此排在第一的答案排名为零。平均倒数排名（MRR）对 $1/(1+\mathrm{rank})$ 取平均。只有这一评估步骤需要候选列表。

#### 重复答案

不同问题常常共享同一个答案。一个能识别这些问题的探针，即使目标向量与答案含义无关，也可能表现很好。为了衡量这种效应，我们给每个不同的答案字符串分配一个独立的高斯向量，并重新拟合回归。在按问题随机划分时，这个任意目标的差距达到 $+0.73$。

因此我们按目标答案字符串对样本分组，并把整组分配到训练或测试。随机目标的差距降到接近零（表 2）。同一实体的不同名称仍可能出现在划分的两侧。我们的对照检验的是对重复字符串的记忆，并留下了这一重叠来源。

#### 改变答案

对一对提示，令 $P_{a}$ 为我们提出的问题（接收方），$P_{b}$ 为我们想引出的答案的来源（提供方）。在主要的配对实验中，模型正确回答两个问题，且答案不同。在第 $\ell^{*}$ 层，我们把 $\alpha v$ 加到提示最后位置以及之后每个位置的残差上，其中

$v=r_{\ell^{*}}(P_{b})-r_{\ell^{*}}(P_{a}).$

当 $\alpha=1$ 时，第一次加入会把该位置上接收方的状态替换为提供方的状态。更早的位置仍然属于接收方。我们也测试只加入一次的效果。

我们给回答中按空白分隔的前八个 token 评分。精确匹配要求提供方答案出现，并且接收方答案不出现。对于语义比较，我们询问两个答案嵌入中哪一个更接近回答嵌入。一个回答可以在这个度量上偏向提供方，却仍然给出不同的答案。我们也把预期的提供方与随机选择的答案比较，并用相同范数的随机向量重复干预。附录 A 给出采样参数和这些评分规则的例外。


### 实验

我们从参考答案开始，因为对一个给定问题，所有模型共享同一个参考答案。然后转向模型自己的答案，包括它的错误。最后，我们比较干预下回答如何变化。大多数分析是探索性的。我们报告使用基于验证集选择层的单独测试，并把事先固定的干预方案与促使我们设计它的实验区分开。

图 1：三项比较。（A）Pythia-1.4B 在 TriviaQA 上的余弦差距。第一个词来自生成的回答。随机目标给每个答案字符串分配一个固定向量。（B）在最多 64 个字符串的搜索中，排在参考答案之前的匹配备选答案数量的中位数。机会水平条表示完整 64 个一组时的随机排序。（C）在探索性比较中，Llama-3.1-8B 给出提供方答案的回答比例。表 S14 报告随后采用固定方案的实验。

#### 预测参考答案

TriviaQA 要求回答事实，但不提供段落。SQuAD 提供包含答案的段落。在 MMLU 中，问题本身包含全部四个可能答案，我们预测正确选项的文本。我们也测试输入的简单变换，包括反转和数字母。附录 A 描述每项任务中短答案的选择。

表 2：每个目标在观察到的最佳层上的余弦差距。前三个分数用残差流预测参考答案（Ref.）、生成答案（Own）或随机向量（Random）。Prompt 用提示的嵌入预测参考答案。$n$ 统计划分前的样本数。

| 任务 / 模型 | $n$ | Ref. | Own | Random | Prompt |
| --- | --- | --- | --- | --- | --- |
| Transf. / Pythia-1.4B | 600 | $+0.186$ | $+0.390$ | $0.000$ | $0.156$ |
| Transf. / Gemma-2-2B | 600 | $+0.211$ | $+0.091$ | $0.011$ | $0.156$ |
| TriviaQA / Pythia-410M | 300 | $+0.107$ | $+0.252$ | $0.010$ | $0.044$ |
| TriviaQA / Pythia-1.4B | 600 | $+0.143$ | $+0.261$ | $0.002$ | $0.065$ |
| TriviaQA / Pythia-6.9B | 600 | $+0.167$ | $+0.248$ | $0.005$ | $0.065$ |
| TriviaQA / Gemma-9B | 600 | $+0.178$ | $+0.181$ | $0.013$ | $0.065$ |
| TriviaQA / Gemma-27B | 600 | $+0.197$ | $+0.217$ | $0.012$ | $0.065$ |
| TriviaQA / Llama-8B | 600 | $+0.177$ | $+0.239$ | $0.017$ | $0.065$ |
| SQuAD / Pythia-410M | 200 | $+0.124$ | $+0.249$ | $0.009$ | $0.033$ |
| MMLU / Pythia-410M | 400 | $+0.335$ | $+0.065$ | $0.000$ | $0.193$ |

在 TriviaQA 上，提示基线在 600 题集合上的差距为 $0.065$。Pythia-1.4B 为 $0.143$，Pythia-6.9B 为 $0.167$。两个更大的 Gemma 模型和 Llama 落在 $0.177$ 到 $0.197$ 之间（表 2）。当提示中包含答案时，这一差异仍然存在。在 SQuAD 上，提示和 Pythia-410M 的相应分数为 $0.033$ 和 $0.124$；在 MMLU 上为 $0.193$ 和 $0.335$。表 S6 给出自助法区间。

这项比较有两个特点可能有利于残差流。我们检查了若干层，而且模型状态的坐标数远多于提示嵌入。在一次单独评估中，我们在验证数据上同时选择层和正则化强度，然后给保留的测试集评分。使用 MiniLM 时，TriviaQA 差距从 $0.113$ 到 $0.175$；使用 MPNet 时，从 $0.142$ 到 $0.214$（表 S3）。为了匹配输入维度，我们只在训练状态上拟合主成分。在 Gemma-2-27B 上，前 384 个主成分的差距为 $0.198$，而全宽度为 $0.197$。投影到同一维度的随机投影丢失了大部分信号（表 S9）。

#### 预测有多具体？

我们从参考答案、生成回答和缓存的 TriviaQA 数据中收集了 4,031 个不同的答案字符串。在表 S7 中参数量至少为 14 亿的五个模型上，排在参考答案之前的字符串数量中位数从 30 到 72。提示基线的这一中位数在数百。配对的 MRR 提升从 $0.034$ 到 $0.107$，五个 95% 区间全部高于零。在 Pythia-410M 上，区间包含零。

一个很大的答案库可能让粗糙的预测看起来很精确。如果其他字符串大多是日期或人名，一个国家名就几乎没有真正的竞争者。因此，我们为每个答案选择最多 63 个备选，匹配类型、语料频率和词数，并排除近似重复。图 1B 展示了相对于提示基线的排名变化。

在 Pythia-6.9B、Gemma-2-9B 和 Llama-3.1-8B 上，PEAR 在 11%–16% 的问题上把参考答案排在第一，提示基线约为 4%。通常仍有三到四个备选答案排在参考答案之前。仅按预测的长度和类别排序，在较大的答案库中 MRR 最多为 $0.012$。预测嵌入得到 $0.03$–$0.13$。在这项比较中，多层感知机没有比岭回归更好。

表 3：用 PEAR 代替提示回归时，参考答案排在第一的问题百分比的变化。每个条目是百分点差。表 S10 给出底层比率。

| 模型 | 随机 | 匹配 | 采样 |
| --- | --- | --- | --- |
| Pythia-6.9B | $+34.8$ | $+7.1$ | $-25.2$ |
| Gemma-2-9B | $+39.5$ | $+11.8$ | $-9.6$ |
| Llama-3.1-8B | $+42.4$ | $+11.8$ | $-11.2$ |

如果备选答案是模型对该问题实际给出的答案，两个预测器会怎样？我们对每个问题采样 20 个回答，去掉参考答案的别名，并保留至少有三个不同备选答案的问题。在 Gemma-2-9B 上，这排除了 170 个问题中的 55 个。剩下的集合往往很小。两个预测器都经常把参考答案排在第一，但在三个模型上，提示基线这样做的次数都更多。表 3 显示，当我们从无关答案转到同类答案，最后转到对同一问题的回答时，优势如何变化。每一列内部的比较对两个预测器保持备选答案固定。跨列时，备选答案数量和合格问题集合可能变化。

如果候选事先可用，我们可以让模型给每个候选打分。在匹配集合上，Gemma-2-9B 按长度归一化似然把参考答案排在第一的比例为 $83.5\%$，按 PEAR 为 $15.9\%$。合并分数使 MRR 从 $0.873$ 降到 $0.831$。在这种设定下，线性读取的吸引力在于，我们可以在决定比较哪些候选之前，先检查单个状态。

#### 第一个词能解释多少？

提示状态也决定下一个 token 的分布。我们把 PEAR 与由 logit lens 的最高 token，以及 Tuned Lens 的一个拟合近似所做的预测比较。在 Pythia-410M 和 Pythia-1.4B 上，logit lens 的余弦差距分别为 $0.02$ 和 $0.04$，拟合 lens 为 $-0.001$ 和 $0.012$。从目标中去掉 logit-lens token 的线性贡献之后，残差仍然给出 $0.133$ 和 $0.173$ 的差距。

模型实际发出的第一个词可能信息量大得多。在指令微调模型上，它在完整答案库中的 MRR 为 $0.21$–$0.27$，PEAR 为 $0.11$–$0.13$。在 Pythia-1.4B 和 6.9B 上，顺序相反（$0.01$–$0.02$ 和约 $0.06$）。第一个词只有在生成开始之后才可用。对两个或更多词的答案，生成前的余弦差距仍然为正，在表 S2 中从 $0.117$ 到 $0.133$。

#### 模型答错时说了什么

在 Gemma-2-9B 上，当模型回答正确时，完整答案库中排在参考答案之前的字符串中位数为 24；答错时为 77。Pythia-6.9B 的相应计数为 18 和 67。频率也有影响。对 Gemma 最常见的三分之一答案，中位数为 13.5；最不常见的三分之一为 51。排名与正确性和频率都相关（Spearman $-0.25$ 和 $-0.24$）。这些因素可能一起变化。

把目标改成模型自己的回答会改变这一模式。在 Pythia-1.4B 上，正确回答的余弦差距为 $0.266$，错误为 $0.260$。在 Pythia-6.9B 上，差距为 $0.261$ 和 $0.237$。Pythia-1.4B 上参考答案的差距从 $0.197$ 降到 $0.124$。在错误中，模型自己的答案最多有 21% 的时候出现在 4,031 个字符串答案库的前五名（表 S1）。因此，即使预测在嵌入空间中接近，大多数错误答案仍然难以被精确识别。

在随机解码下，同一个提示状态可以先于许多不同回答。在基础 Pythia 模型上，采样答案的平均嵌入差距为 $0.24$–$0.27$，单个样本为 $0.14$–$0.15$，参考答案约为 $0.09$。测试的四个模型都显示这一顺序。在倾向于重复同一答案的模型上，差异较小（附录 C）。

#### 预测错误风险

一个实际决定可能只需要估计是否应该回答。我们在提示状态上训练一个单独的逻辑回归，并按生成答案是否错误给每个样本标注。在用验证数据选择层之后，保留测试数据上的 ROC 曲线下面积（AUC）在六个模型上从 $0.65$ 到 $0.77$，在指令微调模型上从 $0.73$ 到 $0.77$。表 S1 中探索性的最佳层估计更高（$0.69$–$0.82$）。最大差异出现在 Pythia-410M，估计从 $0.82$ 降到 $0.65$。

对 Gemma-2-9B，保留估计风险最低的一半问题，使已回答问题的准确率从 74% 提高到 89%。保留 30% 时提高到 94%。这些决定只使用分数的排序。概率本身的期望校准误差为 $0.19$（图 S1）。

我们在共同子集上比较了几种给错误排序的方法。在 Pythia-1.4B 上，第一个 token 的置信度 AUC 为 $0.66$，隐藏状态为 $0.69$，两者一起为 $0.73$。在同一模型的另一项比较中，分类器为 $0.76$，来自五个回答的语义熵为 $0.77$。合并后为 $0.79$。序列似然，以及再次询问答案是否为真，分别为 $0.63$ 和 $0.52$。我们实现的语义熵探针（Kossen 等 2024）在生成前为 $0.61$，在回答后为 $0.71$。在一个较小的 Gemma-2-9B 样本（$n=48$）上，分类器和第二次判断真伪都得到 $0.81$，语义熵为 $0.75$，序列似然为 $0.64$，第一个 token 比较为 $0.77$。

我们也训练了一个不使用正确性标签的回归。目标是 1 减去 20 个采样答案的平均两两余弦相似度。在四个模型上，预测离散度与观察离散度的 Spearman 相关为 $0.57$–$0.64$。在 Gemma-2-9B 上，预测离散度给错误排序的 AUC 为 $0.821$，监督分类为 $0.780$。差异的配对 95% 区间为 $[-0.026,0.112]$。另外三个差异以 $0.02$–$0.06$ 偏向监督方法，区间同样跨越零。训练这个回归需要采样。应用它只需要提示状态。

更换任务是更严重的障碍。在 TriviaQA 上训练、不重新拟合而应用到 MMLU 的分类器，在 Gemma-2-9B 上得到 $0.80$。反方向训练得到 $0.63$。相应的迁移分数在基础模型上为 $0.44$–$0.49$，在 Llama 上为 $0.56$–$0.58$，提示基线为 $0.47$–$0.57$。这种变化说明，必须在分类器将被使用的任务上评估它。


### 干预

#### 拟合映射改变了什么？

如果 $W$ 把隐藏状态映射到答案嵌入，我们可以用它的转置，把两个答案嵌入之间的差映射回残差流。对提供方和接收方答案 $A_{b}$ 与 $A_{a}$，得到的方向是

$v_{\mathrm{probe}}=W^{\top}\!\left(E(A_{b})-E(A_{a})\right).$

这是拟合映射下两个点积之差的梯度。沿这个方向移动，会在线性预测中偏向提供方。模型的实际反应可以完全不同。

当我们在解码过程中加入这个方向时，在嵌入空间中更接近提供方的回答比例，在 Pythia-1.4B 上最高为 52%，在 Gemma-2-2B 上最高为 42%。在我们尝试的每一个强度上，两个模型的精确提供方匹配数都是零。这是我们对探针所学方向所做的最直接测试。

#### 完整提示状态之间的差

两个提示状态之间的差产生了大得多的效应。在随机配对的 TriviaQA 问题上，按语义标准，回答在 88%–98% 的情况下偏向提供方，并在 32%–70% 的情况下与提供方精确匹配（表 S13）。等长的随机向量给出的语义比例为 2%–22%。在与随机抽取答案的另一项比较中，77%–92% 的回答更接近预期的提供方。

这个实验有一个容易看出的问题。用关于电影的问题的状态减去地理问题的状态，这个差可能携带关于问题主题、句法和长度的信息，以及关于答案的信息。我们用由同一问题模板构造的配对重复了实验。对 Pythia-1.4B，精确匹配从随机配对的 32% 上升到这些配对的 68%；对 Gemma-2-9B，从 70% 上升到 97%。这两个实验使用不同的问题。匹配配对不能告诉我们，表 S13 中的未命中有多少是同义表达。

干预的位置很重要。只在提示最后位置加入匹配差，语义比例为 70%–84%；只在生成位置干预时为 0%–24%。从提示最后一个 token 一直干预到解码过程，比例为 96%–100%（表 S12）。在 Gemma-2-2B 上，效应在网络早期较弱，从第 18 层的 80% 上升到第 24 层的 100%（表 S5）。

即使是匹配的问题，所询问的事实也不同。为了固定查询，我们给模型一份任意的键—数字对列表，并询问其中一个键的值（Olsson 等 2022）。在两个提示之间，我们只改变分配给该键的值。在 Pythia-2.8B 和 6.9B 上，由此得到的状态差在 38%–53% 的试验中引出提供方的值。使用随机方向时比例为零。在 Pythia-6.9B 上，只改变提示最后位置时为 35%–47%。Gemma-2-2B 能够读出原来的值，但最多只在 2% 的试验中给出提供方的值（表 S17）。

#### 模型能否在没有原始提示的情况下回答？

一个互补实验只从文本 Answer: 开始。在这个短提示的最后位置，我们替换为在某个提供方问题末尾记录的状态。这种载体提示的用法沿用 Ghandeharioun 等（2024）的做法。我们对每个模型的 60 个提供方问题各采样八个回答。

当我们替换每一层的状态时，Gemma-2-9B 在 80.4% 的样本中给出提供方答案，Llama-3.1-8B 为 76.9%，Pythia-1.4B 为 15%–17%（表 S15）。对照另一个提供方评分时，分别为 1.0%、0.4% 和 2.5%。只替换探针所在层的状态时，两个指令微调模型为 29%–32%。一些 Llama 回答在答案之后继续，并开始重述一个问题。因此，移植的状态可以提供信息，使模型能够重新推出答案。

我们也尝试通过投影掉一个答案子空间的前 20 个方向来移除这些信息。模型保留了 23 个答案中的 19 个。对一个 32 维子空间的学习交换在所有训练配对上成功，在所有留出配对上都不成功。这些结果仍然没有说明，模型产生某个答案需要状态的哪些部分。

#### 回忆与计算

在第一次比较中，Llama-3.1-8B 在 $\alpha=1$ 时于 62% 的试验中给出提供方的事实答案，而给出提供方之和的比例只有 3%（表 S11）。没有干预时，它在每一次试验中都给出自己的和。把 $\alpha$ 提高到 4，提供方比例最多到 23%，并且破坏了算术。在 Gemma-2-2B 上，$\alpha=1$ 时事实为 68%，加法为 7%，列表比较为 3%。Pythia-1.4B 即使没有干预也很少给出正确的和，因此它的提供方比例为零很难解释。

这项比较把任务与答案形式混在一起。算术产生数字，而许多事实的答案是名称。因此我们把两类任务与两类答案交叉。对词语，我们比较说出首都，与从三个词中选出按字母顺序最靠前的一个。对数字，我们比较回忆一个数值事实，与把两个整数相加。我们按精确匹配评分，因为句子嵌入很难区分单独的数字。

在 Llama 的探索性比较中，事实回忆和计算的提供方比例，对数字为 47% 和 3%，对词语为 57% 和 2%（图 1C）。Gemma-2-2B 在同一方向上的差异为 22 和 32 个百分点。在 Pythia-1.4B 上，数字的顺序相反。

在随后的实验中，我们事先固定了任务、层、干预强度和评分规则。我们选择模型最可能的下一个 token 与参考答案第一个 token 一致的问题，并把参考答案长度匹配到相差不超过一个 token。这样每个引导条件剩下 71–98 个条目。

表 4：在固定方案实验中，引导之后的精确提供方答案。每一行比较产生相同答案形式的任务。$n$ 是每项任务的条目数。

| 模型 | 答案 | $n$ | 回忆 | 计算 |
| --- | --- | --- | --- | --- |
| Llama-3.1-8B | 词语 | 71 | 91.5% | 2.8% |
| | 数字 | 95 | 30.5% | 0.0% |
| Gemma-2-9B | 词语 | 98 | 82.7% | 0.0% |
| | 数字 | 79 | 78.5% | 6.3% |

最大差异出现在 Llama 的词语答案上（表 4）。模型在 91.5% 的问题上给出提供方的首都，但只在 2.8% 的试验中选出提供方的词。对数字，Llama 上的差异较小，主要因为干预在数值事实上不太成功。在 Gemma 上，数值事实的提供方比例与首都的比例接近得多。附录 C 报告每项比较的不确定性。表 S14 标明 Llama 词语选择的重跑。

有两个细节影响这项实验的解释。第一，答案的第一个 token 可能是一个前导空格。因此，选择规则不一定能确立模型会给出正确的数字。当我们用晚期注意力输出的均值替换它们时，每一个词语答案的最可能第一个 token 都改变了，而数值答案一个都没有改变。这个测试几乎不能说明数字是否改变。第二，选择任务中的正确词语已经出现在提示中。移植的状态可能通过复制来重现它。对通常必须推导出和的数值答案，Gemma 每个样本重现了 67.2% 的提供方事实和 25.0% 的提供方之和。

加法上的弱引导可能暗示，和在生成之前不可用。然而，和的嵌入是可以预测的，尽管不如数值事实的嵌入准确。Llama 上的差距，和为 $0.052$，事实为 $0.189$。Gemma-2-2B 上为 $0.112$ 和 $0.157$（表 S16）。对数值和本身做回归更难解释，因为和是运算数的线性函数。在 Llama 上，测试 $R^{2}$ 在早期层为负，在第 18–24 层达到 $0.68$。层剖面显示，在这个拟合下，和从何时开始变得容易预测。

### 讨论

电影问题说明，探针的表现取决于它的测试。如果其他候选是城市，预测一个电影片名是有用的。如果它们全都是电影，帮助就较小。我们的匹配集合要求比随机答案样本更细的区分，尽管即使匹配了类型、频率和长度，仍可能留下许多不合理的选择。重复采样提供的备选答案测试的是另一种区分，即模型自己认为合理的答案之间的区分。正是在那里，相对提示嵌入的优势消失了。

干预结果有助于区分对成功预测的两种解读。探针可能捕捉到模型用来选择答案的特征，也可能捕捉到与该选择相关的特征。$v_{\mathrm{probe}}$ 的精确匹配结果几乎没有理由支持前一种说法。对完整状态的干预更有力地表明，我们可以改变回答。它仍然没有解决造成这一改变的特征是什么。

#### 范围与可复现性

主要实验针对稠密解码器模型中的短答案。附录 C 描述了对更长回答，以及最多 720 亿参数的额外模型的初步测试。后者使用 118 个答案的答案库，因此它们的排名尺度不同。我们把简单的提供方字符串比较测试到 270 亿参数，把词汇和语义分数的完整比较测试到 90 亿参数。错误分类器需要访问目标模型的隐藏状态和训练数据。较高的预测成功机会仍然留下错误风险。

我们使用了公开基准和开放权重模型。实验不涉及人类参与者或敏感数据。我们每次在单个设备上运行 GPU 实验，估计租用成本为 35 美元。附录给出划分步骤、采样设置、对照，以及我们单独代码档案中实验的标识。我们计划公开代码。

### 结论

在模型开始给出短答案之前，对其最终提示状态的线性映射可以缩小可能答案的范围。它能把这个范围缩小到什么程度，取决于模型还可能合理地说出什么。即使正确答案难以恢复，同一个状态也可以帮助预测错误答案。改变状态对事实回忆的影响，大于对我们所测试的计算的影响。模型实际用哪些特征产生答案，仍然是开放问题。

### 关于 AI 协助的说明

研究想法、理论框架和数学表述是作者自己的。AI 辅助工具被用于支持文稿起草、语言润色，以及实验和分析代码的开发与调试。
