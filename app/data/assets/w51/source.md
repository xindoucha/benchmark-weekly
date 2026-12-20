# Benchmark 精选周刊｜2026-W51｜第 19 期

**每周精选新发布的 benchmark 和数据集**  
*Weekly picks of newly released benchmarks and datasets*

**覆盖时间：** 2026-12-14 至 2026-12-20  
**筛选范围：** Agent、Coding Agent、多模态、3D/具身智能、模型评测与 Dataset/Benchmark Infrastructure。  
**口径说明：** 本期 9 项均在覆盖期内首次提交，无近 14 天补位；已与 W41—W50 名单查重。关注度是编辑判断，主要依据任务真实性、规模透明度、评测可执行性、开放程度与方法可迁移性，不等同于社交媒体热度。

## 本周 Top 9 总览

| 排名 | Benchmark/Dataset | 方向 | 简要介绍 | 发布时间 | 发布机构 | 超链接 | 关注度 |
|---:|---|---|---|---|---|---|---|
| 1 | SciProgramBench | Coding Agent / AI4Science | 从空仓库重建 25 个真实科学软件产品，以 32,708 个隐藏用例分别检验程序行为和科学正确性 | 2026-12-16（首次发布） | Carnegie Mellon University 等 | [arXiv](https://arxiv.org/abs/2612.26678) | ★★★★★ |
| 2 | FEAL | 科研 Agent / 实验安全 | 90 个跨九领域虚拟实验族，考察测量选择、故障识别、证据判断和安全停止 | 2026-12-15（首次发布） | Scale AI 与 20+ 高校/研究机构 | [arXiv](https://arxiv.org/abs/2612.25628) · [项目页](https://labs.scale.com/lab-first-exam) · [Hugging Face](https://huggingface.co/datasets/ScaleAI/First-Exam-For-Agentic-Laboratories) | ★★★★★ |
| 3 | ARC-AGI-3D | 3D / 具身智能 | 12 个场景、48 项任务和 96 个指令变体，双轨评估抽象目标理解与机器人执行 | 2026-12-17（首次发布） | CUHK-Shenzhen、SIAT/CAS 等 | [arXiv](https://arxiv.org/abs/2612.28817) · [GitHub](https://github.com/Tulirous/ARC-AGI-3D) | ★★★★★ |
| 4 | WorldAtlas | 世界模型 / 3D·4D | 用统一 next-state 协议比较视频、3D/4D 与交互式世界模型的持续性和可控性 | 2026-12-17（首次发布） | OpenEnvision、NTU、NVIDIA 等 | [arXiv](https://arxiv.org/abs/2612.29238) · [项目页](https://openenvision.org/WorldAtlas) · [GitHub](https://github.com/OpenEnvision/WorldAtlas) · [Hugging Face](https://huggingface.co/datasets/OpenEnvisionLab/WorldAtlas) | ★★★★☆ |
| 5 | AS1Bench | Agent / 决策模型 | 15,696 个文本项、80 项任务，覆盖技能选择、记忆相关性、轨迹验证和 rubric 判分 | 2026-12-14（首次发布） | Tencent | [arXiv](https://arxiv.org/abs/2612.22634) · [Hugging Face](https://huggingface.co/datasets/tencent/AS1Bench) | ★★★★☆ |
| 6 | 4DCodeArena | Coding Agent / 4D 世界 | 158 项 Blender 编程任务，以 4,233 个原子检查验证世界构建和状态演化 | 2026-12-14（首次发布） | 清华大学 | [arXiv](https://arxiv.org/abs/2612.22564) | ★★★★☆ |
| 7 | RAC-NavBench | 具身智能 / 社交导航 | 32 个场景、269 条路线和 1,614 个回合，同时评价抵达、避碰和规则遵从 | 2026-12-17（首次发布） | 上海科技大学、上海创智学院等 | [arXiv](https://arxiv.org/abs/2612.28726) · [项目页](https://rac-nav.github.io/) | ★★★★☆ |
| 8 | StatValidBench | 数据分析 Agent / 模型评测 | 72 个仿真任务与 20 个公开数据任务，验证统计结论是否真正得到数据支持 | 2026-12-16（首次发布） | University of Pittsburgh 等 | [arXiv](https://arxiv.org/abs/2612.26972) · [GitHub](https://github.com/liangyou03/StatValidBench) | ★★★★☆ |
| 9 | DataAmbigBench | 数据分析 Agent | 1,600 个歧义分析问题与 4,462 个解释—答案对，评估模型是否暴露隐含假设 | 2026-12-15（首次发布） | 作者团队（论文页面未列机构） | [arXiv](https://arxiv.org/abs/2612.24662) · [GitHub](https://github.com/Ruyu-Li/DataAmbigBench) | ★★★★☆ |

## Top 3

### 1. SciProgramBench｜Coding Agent / AI4Science

- **首次发布日期：** 2026-12-16；当前检索到 v1，未发现本周内后续版本。
- **第一作者与机构：** Yuyang Wu，Carnegie Mellon University；作者还来自 UNC Chapel Hill、UCL、University of Notre Dame、University of Pittsburgh。
- **评什么：** Coding Agent 能否仅凭公开文档，从空仓库重建可实际使用的科学软件；核心不是“能运行”，而是数值和科学结论是否正确。25 个产品横跨基因组学、化学、晶体学、光谱学、电子学和显微学，包含 CLI、Python 库和桌面 GUI。
- **规模：** 完整集为 25 个软件产品、1,886 个能力叶节点和 32,708 个隐藏用例。其中 6,072 个检查程序接口与行为，26,636 个检查科学侧结果；科学用例中 4,825 个以独立真值判分，其余以固定版本原软件为可执行参照。
- **评测方式：** Agent 最长运行 6 小时、1,000 步，从空仓库开始；分为仅文档和可查询原程序的黑盒 oracle 两种设置。隐藏测试不使用 LLM judge，程序行为与科学正确性分开统计。论文评测 15 个模型、5 种 harness；最强配置通过 62.8% 用例，但没有完整重建任何一个产品。
- **开放程度：** 论文与评测设计可读；截至交付前未核实到官方公开 benchmark 仓库或完整隐藏测试下载入口，因此不能写成“已可本地完整运行”。
- **为什么值得关注：** 它把 Coding Agent 的验收从单元测试通过推进到科学真实性。论文报告，最强模型已回答的科学问题中仍有 16.7% 错误，揭示“程序看起来可用但科学结果悄悄错误”的高风险失败模式。
- **可直接借鉴：** 为代码生成项目建立“接口/工程行为”和“领域正确性”两套测试树；领域侧同时使用独立真值、物理不变量、解析解、已发表表格和变形关系，避免仅复刻参考实现中的错误。适用于科学软件重建、金融计算库、仿真工具和数据处理 SDK 验收。

### 2. FEAL｜科研 Agent / 实验安全

- **首次发布日期：** 2026-12-15；Scale Labs 官方介绍发布于 2026-12-16。
- **第一作者与机构：** Renxiong Wang，Scale AI；与 20 多所高校和研究机构的实验室共同建设。
- **评什么：** Agent 在持续仪器会话中能否选择有效测量、识别控制失败和异常读数、维护证据链，并在危险或证据不足时停止或请求人工帮助。任务覆盖物理、化学、生物、材料、地球科学、工程、神经科学、生物医学工程和天文学。
- **规模：** 90 个实验族、64 类仪器；每个模型共运行 2,317 个不同样本或工况实例。另对 14 个实验的 2,800 次运行开展安全审计。
- **评测方式：** Agent 获得样本、开放式请求、仪器文档和固定预算；仪器状态、时间与资源跨动作持续。模拟器基于真实测量记录、实验装置、物理模型或其组合。一个任务只有在该实验族的全部实例都通过时才算通过；科学家审查仪器行为和 scorer。最强模型仅完整通过 15/90 个实验族，安全审计中 6.4% 运行出现明确违规。
- **开放程度：** 完整评测为 90 个实验族，其中 10 个公开为演示集，含 simulator、instruction 和 scorer；其余 80 个当前保持私有。官方项目页、排行榜和 Hugging Face 公开集均可访问。
- **为什么值得关注：** FEAL 将“会调用实验工具”与“能判断数据是否值得相信”区分开。它还把停止和升级给人类定义为正确动作，而不是把所有未完成都视为失败。
- **可直接借鉴：** 在 Agent 环境加入持久仪器状态、有限预算、正常/故障/伪故障成对样本和不可逆安全条件；评分同时要求结论正确、证据有效和安全约束满足。适用于 AI4Science、工业检测、医疗设备和高风险自动化验收。

### 3. ARC-AGI-3D｜3D / 具身智能

- **首次发布日期：** 2026-12-17。
- **第一作者与机构：** Haoyuan Chen；作者团队来自 CUHK-Shenzhen、Indiana University Bloomington、Jilin University、NUS、Shanghai Jiao Tong University、SIAT/CAS、UC Berkeley、UCAS、Xidian University 等。
- **评什么：** Agent 能否把抽象、未明确操作步骤的目标转化为视觉探索、规则发现、规划、记忆和紧急响应，并在物理 3D 环境中完成任务。
- **规模：** 12 个场景、5 个领域、48 个 L1—L4 任务；每个任务同时提供标准与抽象指令，共 96 个变体。High-Level 评测包含 10 种 Agent 配置和 20 名人类；Native 轨道覆盖 5 种模拟机器人。
- **评测方式：** High-Level 轨道使用双视图、离散导航和姿态条件交互，在能量预算内隔离认知决策；Native 轨道开放底盘、关节、夹爪和传感器控制，保留接触丰富的物理难度。主要指标是独立变体成功率、抽象指令差距、执行损失和紧急任务成功。最强 Agent 为 44/96（45.8%），人类为 846/960（88.1%）；紧急任务仅完成 4/240。
- **开放程度：** GitHub 已公开 simulator、SDK 和 renderer；官方说明可本地运行公开 episodes。论文也明确 Native 轨道当前以 privileged-state replay 验证 48/48 固定起点任务可解，自主 visuomotor 对比仍是开放轨道，不能把它与完整 Agent 排行榜混为一谈。
- **为什么值得关注：** 它通过“同一初始状态、同一完成谓词、不同抽象程度的指令”直接量化目标描述不足造成的损失，并把认知轨道与低层控制轨道分开。
- **可直接借鉴：** 对每个具身任务制作 direct/abstract 成对提示；完成谓词保持一致，并分别报告初始覆盖率、探索恢复率、执行损失和突发事件恢复率。适合家庭机器人、仓储、巡检和通用 GUI/3D Agent。

## 其余入选项目

### 4. WorldAtlas｜世界模型 / 3D·4D

- **首次发布日期：** 2026-12-17。第一作者 Juanxi Tian，OpenEnvision / Nanyang Technological University；联合 NVIDIA、UC San Diego、Princeton、Adobe、NUS 等团队。
- **评什么与规模：** 完整评测含 5,000 个图像条件世界规格、960 个不同时长记忆输入和 4,961 个 evaluator 侧参考视频；比较 44 个模型/变体和 113 次榜单运行。
- **评测方式：** 用共享 next-state protocol 把任务映射到不同模型原生接口，记录不支持的控制，再统一将输出按视频评价生成质量、时空一致性、物理合理性、控制忠实度和长时重访记忆。19 个同时测试 30 秒与 60 秒的模型中，18 个严格动作准确率下降，17 个渲染恢复能力下降。
- **开放程度：** 项目页、GitHub 和 Hugging Face 均可访问。公开 HF 子集为 1,750 个标注评测图像和 336 个闭环记忆案例，约占官方所称完整核心规格的 35%；参考视频和 evaluator 侧资源并非全部公开，使用时必须区分 public subset 与完整 leaderboard set。
- **值得关注与借鉴：** 不再让每类世界模型各用一套指标，而是通过协议适配后统一评价外部可观察行为。可借鉴“能力维度 × 原生接口适配 × 不支持能力显式记录”的设计，用于异构模型横评。

### 5. AS1Bench｜Agent / System-One 决策模型

- **首次发布日期：** 2026-12-14。第一作者 Zifei Shan，Tencent。
- **评什么与规模：** 15,696 个文本项，覆盖 8 个领域和 80 项任务，题型统一为分类选择、二元判断或序数评分；内容来自既有 benchmark、程序规则、Agent 轨迹和开放环境 rollout。
- **评测方式：** 评价技能选择、记忆相关性、rubric 评分、响应验证、安全检查、失败定位和是否触发反思。数据质控使用两个前沿模型一致同意；有参考标签时要求三方一致。评测 18 个开源权重与闭源决策模型，聚合准确率为 44.3%—76.2%。
- **开放程度：** Hugging Face 已提供 benchmark、预测结果和 scoring code；未核实到独立官方 GitHub 仓库。
- **值得关注与借鉴：** 将大 Agent 流程中的大量局部判定抽成统一、低成本、可回放的决策任务。适合构建“轨迹节点级”回归集：不要只测最终成功率，还应独立测某一步是否需要检索、验证、反思或停止。

### 6. 4DCodeArena｜Coding Agent / 可执行 4D 世界

- **首次发布日期：** 2026-12-14。第一作者 Zheng Jiang，清华大学。
- **评什么与规模：** 158 项任务，其中 79 项图像条件任务、79 项视频前缀任务，覆盖 7 个场景域与 6 个任务族。Agent 从视觉参考和目标说明出发，在隔离容器中编写 Blender 程序，构建可编辑 3D 场景并延续其状态。
- **评测方式：** 单次最长 4 小时；封闭 verifier 使用 4,233 个原子检查，分别评价 World Construction 与 World Transition，结合确定性 Blender 程序检查和固定多视角视觉 judge。接触丰富的物理因果是所有系统最困难的维度。
- **开放程度：** 已核实论文；截至交付前未核实官方代码、数据集或可运行 verifier 链接。论文所述 sealed verifier 不等于对外可下载。
- **值得关注与借鉴：** 将“生成一段看起来合理的视频”升级为“提交可执行、可检查、可继续编辑的世界程序”。适合 Code-to-3D、Code-to-Video 和仿真资产生产：将构建正确性、状态延续、跨视角一致性和物理因果分开判分。

### 7. RAC-NavBench｜具身智能 / 社交导航

- **首次发布日期：** 2026-12-17。第一作者 Mengyang Li，ShanghaiTech University / Shanghai Innovation Institute；联合 Southeast University、Fudan University、USTC、Zhejiang University。
- **评什么与规模：** 32 个室内、室外及过渡场景，总面积 1,701,012 平方米；269 条路线、15.8 公里、1,614 个 PointGoal 与 VLN 回合，并设置三档嵌套人群负载。
- **评测方式：** 同时报告到达率 SR、无机器人主动接触的 SafeSR、规则遵从和 RAC-SR；比较 25 个专用策略、2 个开源 VLM、4 个前沿 LLM 和人类遥操作。还显式比较推理期间暂停仿真与真实时间继续运行：后者 SafeSR 从 17.2% 降至 6.3%。RAC-Harness 用异步缓冲和 10 Hz 预测 guard 监督两次大模型决策之间的局部运动。
- **开放程度：** 官方项目页已上线；论文页面声称提供 GitHub 与 Hugging Face，但本次未获得可稳定回读的完整仓库 URL，因此正文仅列经核实的项目页。
- **值得关注与借鉴：** 抵达并不等于安全完成，且“模型思考时环境是否暂停”会显著改变结果。对具身 Agent 应强制报告 real-time 与 paused 两种设置，并将碰撞责任、规则遵从和到达率联合成复合指标。

### 8. StatValidBench｜数据分析 Agent / 模型评测

- **首次发布日期：** 2026-12-16。第一作者 Liang You，University of Pittsburgh；联合 University of Pennsylvania、Trine University、Deloitte、Santa Clara University、Uber 与 Meta。
- **评什么与规模：** 72 个受控仿真任务，覆盖 6 类统计设置；另含 20 个公共数据任务。Agent 获取原始数据、科学问题、变量定义和研究条件，自行选择分析方法。
- **评测方式：** 仿真任务的答案键由预先指定的可执行分析重新计算；公共数据任务由统计专家根据完整任务与可复现分析记录确认。输出包括答案、主张句、数值证据和分析轨迹；只有结论与固定答案键在给定研究条件下相符才算 supported。论文报告 StatValidAgent 将 6 个模型的支持率从 320/432（74.1%）提高到 369/432（85.4%）。
- **开放程度：** GitHub 仓库已公开。论文为 AAAI 2027 接收版本。
- **值得关注与借鉴：** 把“代码成功运行”与“结论受到证据支持”拆开，尤其适合金融、医疗和实验数据分析。可直接采用 context→target→analysis→evidence→claim 的链式验收，并保留决策相关证据供复核。

### 9. DataAmbigBench｜数据分析 Agent

- **首次发布日期：** 2026-12-15。第一作者 Ruyu Li；arXiv 页面与可检索论文首页未标明机构，因此不推断发布机构。
- **评什么与规模：** 1,600 个歧义分析问题，来自 8 个真实数据源子集，每个子集 200 题；共有 4,462 个解释—答案对。覆盖指标定义、时间、单位、名称、视角、法律范围、事件状态和地理八类歧义。
- **评测方式：** 分为歧义检测、条件给定答案生成和端到端歧义消解；开放设置不会提前提示问题存在歧义。提供解析条件时，五个模型平均准确率为 83.4%—94.6%；开放设置中，模型返回多个解释答案的比例仅为 18.0%—62.9%。
- **开放程度：** 数据与代码 GitHub 仓库已公开。
- **值得关注与借鉴：** 对分析 Agent 来说，最大风险常不是算错，而是默默选择了一个未声明的口径。可将一个真实问题改写为多个合法解释，要求模型先列缺失条件，再分别计算；用于金融报表、法律文本、BI 与 SQL Agent 验收尤其合适。

## 本周 Benchmark 变化趋势

1. **从“程序能跑”走向“领域结果可信”。** SciProgramBench 和 StatValidBench 都把工程成功与科学/统计正确性拆开，领域真值开始成为 Coding Agent 和数据分析 Agent 的硬验收条件。
2. **停止、求助和暴露歧义成为正确动作。** FEAL 奖励在风险或证据不足时停机；DataAmbigBench 要求先暴露隐含口径。Benchmark 不再默认 Agent 必须给出一个完成态答案。
3. **封闭评分与公开开发集并存。** SciProgramBench 使用隐藏测试，FEAL 仅公开 10/90 实验族，WorldAtlas 公开约 35% 自评子集。开发资源开放与完整榜单可复现需要分开描述。
4. **3D/世界模型评测转向可执行状态。** ARC-AGI-3D 直接运行交互任务，4DCodeArena 检查 Blender 世界程序，WorldAtlas 统一比较 next-state 行为；静态图像相似度已不足以代表世界一致性。
5. **时间语义进入评测协议。** RAC-Nav 表明“推理时暂停环境”会显著高估安全性；长时程 Agent 评测应记录 wall-clock、阻塞/异步执行和两次模型调用之间的环境演化。

## 编辑检查

- **时间窗口：** 9 项全部为 2026-12-14 至 2026-12-17 首次提交；无旧项目冒充更新，无近 14 天补位。
- **去重：** 与 W41—W50 已归档项目名称逐项比对，无重复。
- **来源口径：** 规模与核心指标优先取自 arXiv 摘要、论文 HTML/PDF、官方项目页、官方 GitHub 或 Hugging Face；无法核实的机构和开放资源明确标注未知。
- **开放状态：** “论文声称释放”“页面可访问”“资源可下载”“完整评测可本地运行”分别处理，不相互替代。

