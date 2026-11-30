# Benchmark 精选周刊｜2026-W48｜第 16 期

每周精选新发布的 benchmark 和数据集  
Weekly picks of newly released benchmarks and datasets

**观察窗口：** 2026-11-23—2026-11-29（北京时间）。本期 9 项均为窗口内首次发布，无近 14 天补位；已与 W41—W47 去重。筛选优先级为任务真实性、规模透明度、评测可执行性、开放状态与方法可复用性。

## 本周 Top 9 总览

| 排名 | Benchmark/Dataset | 方向 | 简要介绍 | 发布时间 | 发布机构 | 超链接 | 关注度 |
|---:|---|---|---|---|---|---|---|
| 1 | OS-Omni | Agent/Computer Use | 跨六类平台的长程持久状态工作流 | 2026-11-25 | Touchstone AI 等 | [arXiv](https://arxiv.org/abs/2611.34232) · [GitHub](https://github.com/OS-Copilot/OS-Omni) | 高：HF 周榜前列，跨平台执行栈开放 |
| 2 | KernelShift | Coding Agent/基础设施 | 在四代 Arm 扩展上评测真实内核优化与新硬件适应 | 2026-11-23 | CMU、Arm | [arXiv](https://arxiv.org/abs/2611.29590) · [GitHub](https://github.com/cmu-l3/kernel-shift) · [HF](https://huggingface.co/datasets/l3lab/KernelShift) | 高：完整数据、环境与脚本开放 |
| 3 | WorldLeague | 3D/具身智能 | 用轨迹进度与物理成功率统一比较 VLM、VLA 与 WAM 的物理能动性 | 2026-11-24 | National University of Singapore | [arXiv](https://arxiv.org/abs/2611.30989) · [项目页](https://xyangzhou.github.io/WorldLeague) | 高：HF 周榜高关注，跨系统比较设计突出 |
| 4 | RUIBench | 3D/具身智能 | 固定机器人、控制器与评分器，只改变 13 种 Robot-Use Interface | 2026-11-24 | Show Lab、NTU | [arXiv](https://arxiv.org/abs/2611.31115) · [GitHub](https://github.com/showlab/RUIBench) | 高：v1.0.0 冻结且一键复现实验计划 |
| 5 | SpecEngineeringBench | Coding Agent | 评测 Agent 自主决定测什么、生成测试并通过执行发现未知缺陷 | 2026-11-25 | TokenWave AI | [arXiv](https://arxiv.org/abs/2611.32973) | 中高：真实仓库、私有缺陷与多层定位指标 |
| 6 | DRBench Pro | Agent/Deep Research | 用知识树构造查询与隐藏 rubric，分开测研究覆盖广度与深度 | 2026-11-26 | Zhejiang University、Tencent | [arXiv](https://arxiv.org/abs/2611.34852) · [GitHub](https://github.com/ZJU-REAL/DRBenchPro) | 中高：44,102 条 rubric；代码与数据开放 |
| 7 | Coding4Games | Coding Agent/游戏 | Agent 在开发期迭代程序，冻结后脱离 LLM 独立运行并接受测试 | 2026-11-24 | ARC Lab、Tencent | [arXiv](https://arxiv.org/abs/2611.31974) | 中高：15 款现代游戏，开发/测试严格分离 |
| 8 | HIVE-Bench | 3D/具身智能 | 统一策略评测 20 个视觉编码器在第一视角双臂操作中的真实迁移 | 2026-11-24 | HKUST(GZ) 等 | [arXiv](https://arxiv.org/abs/2611.30813) | 中高：20 编码器×24 任务的受控比较 |
| 9 | UUBench | 多模态/模型评测 | 从时间戳音视频证据评测系统能否理解并回应未说出口的交流需求 | 2026-11-23 | CUHK 等 | [arXiv](https://arxiv.org/abs/2611.30157) | 编辑精选：全双工多模态过程评分新颖 |

## Top 3

### 1. OS-Omni｜Agent / Computer Use

- **首次发布：** 2026-11-25。
- **第一作者及机构：** Hui Shen；Touchstone AI 等联合团队。
- **评什么：** 通用 Computer-Use Agent 能否完成跨桌面、移动端和 Web 的长程真实工作流，并持续维护账户、购物车、预算、日历、消息等状态。
- **规模：** v1 共 **300 个任务**：Windows、Ubuntu、macOS、iOS、Android、Web 各 48 个，另有 12 个“桌面+Android”跨平台工作流。官方计划按每波 300 项持续版本化发布；本期评测完整集为 v1 300 项。
- **评测方式：** 提供可复现初始化、平台 adapter、轨迹日志、服务支持型受控应用和可执行 final-state evaluator。人类平均需 67.54 步；最强 Agent 平均成功率 68.5%，人类参考为 77.3%（论文声称）。
- **开放状态：** 论文和 GitHub 已开放；运行全套任务需要相应操作系统/设备或官方运行栈，不能把“仓库可下载”误写成任意单机都能完整运行。
- **为什么值得关注：** 任务不止点击控件，而是跨平台保留持久状态；版本号强制随结果报告，有利于防止 live benchmark 漂移造成不可比。
- **可直接借鉴：** 每个平台共享目标语义但使用独立 adapter；初态与后端服务版本化；最终状态用外置 evaluator 验证；同时记录平台内任务和跨设备接力任务。
- **链接：** https://arxiv.org/abs/2611.34232 · https://github.com/OS-Copilot/OS-Omni

### 2. KernelShift｜Coding Agent / Benchmark Infrastructure

- **首次发布：** arXiv v1 为 2026-11-23（UTC 提交 11 月 22 日）。
- **第一作者及机构：** Shuaiwei Huang；Carnegie Mellon University、Arm。
- **评什么：** Coding Agent 能否在硬件 ISA 不断演进时，利用新的向量/矩阵扩展编写正确且更快的 CPU kernel，而非只记住旧架构优化套路。
- **规模：** 数据包含 **144 个 kernel definition**，其中 **99 个组成正式评测集**；来自 ncnn、llama.cpp、Arm SIMD Loops、KleidiAI，并包含真实模型执行导出的推理 workload。覆盖 Neon、SVE、SVE2、SME2 四代扩展。
- **评测方式：** 每项带 scalar reference（正确性检查和起点）、工作负载、expert baseline；Agent 在目标硬件反馈下迭代，先验正确性再比较性能。论文还在两个 LLM 的端到端 inference 中测 prefill 加速。
- **开放状态：** GitHub、HF 数据、评测脚本和环境均公开，Apache-2.0；完整跨代复现仍需 AWS Graviton3/4、Apple M4 等对应硬件。
- **为什么值得关注：** 这是“环境随硬件变化”的 benchmark，不仅测已有能力，还测面对陌生编程模型时的适应性。
- **可直接借鉴：** 将完整数据与正式 test subset 分开；每项保留可执行参考与专家 baseline；按硬件年代分层；保存 agent trace，区分语法失败、正确但慢和架构不适配。
- **链接：** https://arxiv.org/abs/2611.29590 · https://github.com/cmu-l3/kernel-shift · https://huggingface.co/datasets/l3lab/KernelShift

### 3. WorldLeague｜3D / 具身智能

- **首次发布：** 2026-11-24（arXiv v1 于 11 月 23 日 UTC）。
- **第一作者及机构：** Xinyang Zhou；National University of Singapore。
- **评什么：** AI 系统能否在物理世界中自主取得进展，而不只是回答“最后看到了什么”。60 个模拟机器人任务分为 WorldSeek（探索取证）、WorldShape（重排物体）和 WorldShift（环境变化适应）。
- **规模：** **60 个任务、6 个能力维度、13 个代表系统**。完整集即 60 项，摘要未披露更小的公开评测子集。
- **评测方式：** VLM 通过目标和运动接口行动，VLA/WAM 使用原生控制；从轨迹计算 0–100 Interactive Score，并单独报告 physical success rate，组合成 Physical Agency Profile。最强系统仅完成 13/60 个目标（论文声称）。
- **开放状态：** arXiv 与项目页公开；检索时未核实到完整可下载代码仓库，当前标为“论文/项目页可读，执行资源待核实”。
- **为什么值得关注：** 允许不同控制范式使用各自接口，却用同一物理目标与进度度量比较；能识别“回答正确但没有真正取得物理进展”。
- **可直接借鉴：** 为每项任务定义连续进度函数和最终成功谓词；原生控制接口不强行统一；按探索、操控、适应等维度输出 profile，而非只给总平均。
- **链接：** https://arxiv.org/abs/2611.30989 · https://xyangzhou.github.io/WorldLeague

## 4–9 详细解读

### 4. RUIBench｜3D / 具身智能

- **首次发布：** 2026-11-24；**第一作者：** Yanzhe Chen；Show Lab、NTU。
- **评什么与规模：** 30 个操作任务、5 个 suite；RUIKit 组合 6 种动作抽象和 2 种交互形式，形成 **13 种接口**。世界知识、上下文学习、发现、动态交互和接触操作均覆盖。
- **评测方式：** 固定 perception、robot、controller、clock 与 scorer，只改变 RUI；成功率是主指标，并分析 decision compression、程序内反馈与误报成功。前沿 Agent 仅换接口即可从 45% 变为 81%（论文声称）。
- **开放状态：** GitHub 已提供冻结的 v1.0.0、校验命令与 `ruikit run --plan paper` 复现实验计划。
- **可借鉴：** 做 harness/接口研究时必须单变量控制；对 Agent 自报成功增加任务级 verifier；版本冻结并校验任务文件哈希。
- **链接：** https://arxiv.org/abs/2611.31115 · https://github.com/showlab/RUIBench

### 5. SpecEngineeringBench｜Coding Agent

- **首次发布：** 2026-11-25；**第一作者：** Xingjian Wang；TokenWave AI。
- **评什么与规模：** **100 个实例、78 个开源 Python 仓库、16 类应用**，每项含多个已记录缺陷。两项独立任务分别测测试套件生成和基于执行分析的缺陷发现。
- **评测方式：** 联合 Head Pass Rate、Change-focused Coverage、Fail-to-Pass、文件/函数/hunk 定位 precision 与 recall。论文报告测试有效率 91.47%、覆盖 80.48%，但 F2P 仅 26.36%，显示“写了测试”不等于“暴露缺陷”。
- **开放状态：** 论文可读；检索时未核实到公开完整任务仓库，私有缺陷/测试范围未知，标为资源待核实。
- **可借鉴：** 不给指定测试入口和目标文件；测试生成与缺陷发现分开；覆盖率、缺陷暴露、定位精度必须并列，避免 coverage 虚高。
- **链接：** https://arxiv.org/abs/2611.32973

### 6. DRBench Pro｜Agent / Deep Research

- **首次发布：** 2026-11-26；**第一作者：** Han Huang；Zhejiang University、Tencent。
- **评什么与规模：** **24 个领域、144 个研究案例、44,102 条 rubric**，评 16 种 Deep Research Agent 配置。重点是报告覆盖了哪些研究方向以及沿知识链探索多深。
- **评测方式：** 从固定 Wikipedia 知识树采样子图，同时生成 query 和 evidence-grounded hidden rubrics；Breadth 与 Depth 的几何平均形成 Overall Coverage。最佳 Agent 为 57.04%（论文声称），并做人类一致性与指标稳定性检查。
- **开放状态：** 项目页、GitHub、数据与 framework 均开放；数据 CC BY-SA 4.0，网站代码 MIT。
- **可借鉴：** query 与 rubric 同源生成但对 Agent 隐藏 rubric；将覆盖广度和推理链深度分开；固定知识快照，避免开放 Web 漂移污染判分。
- **链接：** https://arxiv.org/abs/2611.34852 · https://github.com/ZJU-REAL/DRBenchPro · https://zjureal.com/DRBenchPro/

### 7. Coding4Games｜Coding Agent / 游戏

- **首次发布：** 2026-11-24；**第一作者：** Shifang Zhao；ARC Lab、Tencent。
- **评什么与规模：** 覆盖 **15 款现代游戏**，要求 Coding Agent 在开发期通过视觉观察与标准玩家输入迭代独立程序；论文未在摘要中披露每款游戏的 episode 数，标为未知。
- **评测方式：** 开发期允许 LLM、sandbox 和反馈；选定程序后冻结，在测试期不再调用 LLM，独立运行。既测游戏结果与可靠性，也分析 Agent 如何使用反馈、改程序和解决问题。
- **开放状态：** arXiv 与项目入口存在；完整游戏资产可能受商业授权限制，检索时未确认全套可下载环境。
- **可借鉴：** 严格区分 development/test；冻结最终程序与依赖；测试阶段禁用模型 API；预算分层，保存每次程序迭代和失败日志。
- **链接：** https://arxiv.org/abs/2611.31974

### 8. HIVE-Bench｜3D / 具身智能

- **首次发布：** 2026-11-24；**第一作者：** Qiwei Liang；HKUST(GZ) 等。
- **评什么与规模：** 同一 flow-matching policy 接入 **7 个家族、20 个视觉 encoder**，在 **24 个第一视角双臂任务**上比较 adaptation、任务共享、数据量、模型规模和层选择。
- **评测方式：** 主指标来自真实 rollout success；同时计算 token statistics、状态/物体 probe、已有视觉分数和 inverse-dynamics readout。论文强调任何静态 proxy 都不足以稳定替代 rollout。
- **开放状态：** arXiv 已公开；检索时未核实到稳定代码/数据仓库，实际运行状态待确认。
- **可借鉴：** 固定策略头和训练协议，仅替换 encoder；保留 patch token 与 pooled token 对照；proxy 指标必须用下游 rollout 校准。
- **链接：** https://arxiv.org/abs/2611.30813

### 9. UUBench｜多模态 / 模型评测

- **首次发布：** 2026-11-23；**第一作者：** Ye Pan；CUHK 等。
- **评什么与规模：** 测实时全双工系统能否从语调、表情、手势和上下文理解“未说出口”的交流需求，并生成合适的音视频回应。论文摘要未披露案例/片段总量及公开子集大小，明确标为未知。
- **评测方式：** Process-Oriented Scoring 按证据相关性聚合 primitive 维度；Outcome-Oriented Scoring 在音频、视觉、音视频三种条件下评自然度、适切性和拟人度；JEV 用结构化时间戳事实逐维判分。
- **开放状态：** arXiv 已公开；检索时未核实到可下载数据和运行脚本，当前仅能确认方法与论文。
- **可借鉴：** 将主观意图拆成可观察证据；每条维度分数绑定时间戳；过程满足度和最终回应质量分开；多模态缺失条件单独报告。
- **链接：** https://arxiv.org/abs/2611.30157

## 本周 Benchmark 变化趋势

1. **评测对象从单次动作扩展到持久工作流。** OS-Omni 跨平台维护应用状态，Coding4Games 把开发与冻结测试分开，任务完成需要长期一致性而非局部正确。
2. **接口和环境不再被视作中性管道。** RUIBench 证明仅更换动作接口就能造成 36 个百分点差异；KernelShift 把硬件年代作为显式变量。
3. **连续进度与过程证据补充二元成功。** WorldLeague 用轨迹进度，UUBench 用时间戳音视频证据，DRBench Pro 分解覆盖广度和深度。
4. **高覆盖率不代表高有效性。** SpecEngineeringBench 中 80.48% 的 change-focused coverage 只对应 26.36% F2P，评测开始主动拆解“看起来完成”和“真正发现问题”。
5. **静态 proxy 的边界被系统暴露。** HIVE-Bench 表明视觉 encoder 的识别、深度或 correspondence 分数不能稳定替代机器人 rollout。

## 编辑核验说明

- 日期以 arXiv v1 为主；HF Weekly 只用于发现候选和确认社区关注，不把上榜日期当首发日期。
- 完整集与正式评测子集已分别说明；UUBench 等未披露规模处不推测数字。
- “高/中高/编辑精选”为基于任务真实性、开放度、可执行性及 HF 周榜信号的编辑判断，未虚构 GitHub star 或下载量。
- 已检查当周主要机构和项目源，未发现需要替换上述项目、且同时具备更强真实性、规模透明度和可执行性的明显遗漏。
