# Benchmark 精选周刊｜2026-W50（第 18 期）

每周精选新发布的 benchmark 和数据集  
Weekly picks of newly released benchmarks and datasets.

**检索窗口：** 2026-12-07 至 2026-12-13（北京时间）  
**编辑口径：** 本期 9 项均在过去 7 天首次公开，无近 14 天补位。排序优先考虑任务真实性、规模透明度、评测可执行性、判分可靠性、开放状态与方法复用价值；已与 W41–W49 去重。

## 本周 Benchmark Top 9

| 排名 | Benchmark/Dataset | 方向 | 简要介绍 | 发布时间 | 发布机构 | 超链接 | 关注度 |
|---:|---|---|---|---|---|---|---|
| 1 | RSI-Exam 1.0 | Agent / 可执行研究 | 80 个跨六领域研究任务，Agent 最长实验 12 小时，再由隔离 verifier 在隐藏输入上单次执行 | 2026-12-08 首发 | RSI-Exam 联合团队（50 家机构） | [arXiv](https://arxiv.org/abs/2612.12838) · [项目页](https://rsi-exam.ai/) · [HF](https://huggingface.co/datasets/RSI-Exam/RSI-Exam-1.0) | 高：HF 当周高关注；35 个任务及完整 grading container 已公开 |
| 2 | Agentic Science Playground / Science60 | Agent / AI4Science | 开放平台近万项可验证科学任务；Science60 提供 60 题、9 个 Agent 的完整 clean-room 对照 | 2026-12-07 首发 | 中科院物理所 / 深势科技等 | [arXiv](https://arxiv.org/abs/2612.10165) · [平台](https://play.bohrium.com/) | 高：同时覆盖开放竞赛、clean-room 与 verifier 预算实验 |
| 3 | DuplexWorld-Omni | 多模态 Agent / 全双工 | 360 个三阶段任务覆盖电脑、智能家居、Minecraft、行人导航和车内助手五种实时环境 | 2026-12-09 首发 | UMD / Centific AI Research 等 | [arXiv](https://arxiv.org/abs/2612.14354) · [项目页](https://duplexworld.github.io/omni) · [GitHub](https://github.com/duplexworld/duplexworld-benchmark) · [HF](https://huggingface.co/datasets/CentificAIResearch/duplex-world-omni) | 高：代码、数据与项目页齐全；1,133 小时 live evaluation |
| 4 | RoboDeliberator | 3D / 具身智能 | 240 个 BEHAVIOR 人形机器人交互任务，分层测主动取证、记忆、物理推理及验证恢复 | 2026-12-07 首发 | RoboDeliberator 联合团队 | [arXiv](https://arxiv.org/abs/2612.10561) | 高：24 个 Agent 配置和人类同题参考；代码尚待发布 |
| 5 | LiveCPR | 多模态 / 实时纠错 | 380 段、18.1 小时 CPR 视频，要求只在错误仍可见、未修复且可纠正时主动提醒 | 2026-12-07 首发 | LiveCPR 联合团队 | [arXiv](https://arxiv.org/abs/2612.10144) · [GitHub](https://github.com/Kratos-Wen/LiveCPR) | 高：真实医院课程数据、规则化时间窗口与运行时 verifier 均开放 |
| 6 | ELLSA-Bench | 具身智能 / 全模态交互 | 40 个原子场景、四类任务和三级交互，闭环测试语音、动作、手势、唇动与物理行为协调 | 2026-12-07 首发 | 中科院自动化所 / 清华大学 / 武汉大学 / Hithink | [arXiv](https://arxiv.org/abs/2612.11226) | 中高：自然人机协作与 full-duplex embodied interaction 设计突出 |
| 7 | MM-SkillBench | Agent / 多模态技能路由 | 34,421 个多模态技能训练样本、500 个评测查询、13 个类别，技能同时包含视觉卡片和文本 schema | 2026-12-10 首发 | USTC / HiDream.ai | [arXiv](https://arxiv.org/abs/2612.17174) · [GitHub](https://github.com/HiDream-ai/MM-SkillRouter) | 中高：首批大规模多模态 Skill Retrieval 基准之一，仓库已开放 |
| 8 | OmniRead | Coding Agent / 多模态表示 | 324 个样本、五个组件，以可执行程序统一表示图像、音视频、3D 与机器人状态 | 2026-12-09 首发 | UCLA 等 | [arXiv](https://arxiv.org/abs/2612.15424) · [项目页](https://banyuanhao.github.io/OmniSyntax-Page/) | 中高：可执行代码作为跨模态中间表示，样本规模较小但方法新颖 |
| 9 | AutoResearch Arena | Agent / 自动科研 | 五项端到端计算研究任务，保留七种框架原生工作流，并联结最终产物、轨迹和六维过程证据 | 2026-12-07 首发 | SUSTech 等 | [arXiv](https://arxiv.org/abs/2612.10395) · [GitHub](https://github.com/agentos-openlab/researchclaweval-arena) · [榜单](https://betterrrrr.github.io/researchclaweval-arena/leaderboard/) | 中高：HF 当周有可核实关注；过程审计与测量偏差分析值得复用 |

## Top 3 重点

### 1. RSI-Exam 1.0 — Agent / 可执行研究与递归自我改进

- **首次发布：** 2026-12-08；当前版本为 1.0。项目页同时保留较早的 0.1 release，本期收录的是任务重新审查后的 1.0。
- **第一作者与机构：** Xinyu Ye；由 130 余名领域专家、50 家机构共同贡献任务，作者阵容覆盖多所高校与研究机构。
- **评什么：** Agent 能否在一个已有可运行方法上持续实验、修改代码与方法，并让改进真正泛化到从未见过的输入，而不是只在自己可见的自检数据上“刷分”。
- **规模：** 完整集 80 个任务，分布于六个领域：AI 模型与系统 15、机器人与感知 14、优化与搜索 15、生命科学与化学 13、物理与工程科学 15、金融/服务/软件 8。公开 35 项、私有 45 项。
- **评测方式：** Agent 在自己的 environment container 中最长运行 12 小时，可反复调用 visible self-check；提交的只有最终方法。独立 tests container 随后在隐藏输入上只执行一次。每项统一归一化：starter=0、实测 reference=60、可论证 ceiling=100。论文比较 19 个 model-harness 系统。
- **开放状态：** 项目页、GitHub 入口、35 个公开任务及其完整 grading containers、HF 数据集和榜单均可访问；45 个私有任务仅由服务端 verifier 执行，不能本地完整复刻榜单。
- **为什么值得关注：** 它把“Agent 能运行很久”和“Agent 能产生可泛化改进”严格分开，并用容器隔离阻止隐藏集泄漏。所有系统在隐藏输入上的得分都低于可见输入，说明可见反馈过拟合是核心风险。
- **可直接借鉴：** 采用 environment/tests 双容器；只允许方法文件跨越隔离边界；为每项任务定义 starter/reference/ceiling 三锚点；公开部分 grading 容器、保留私有隐藏集；把预算统一为最长运行时与网络策略。适合自动科研、代码优化、模型自改进和供应商 Agent 能力验收。

### 2. Agentic Science Playground / Science60 — Agent / AI4Science Benchmark Infrastructure

- **首次发布：** 2026-12-07。
- **第一作者与机构：** Shigang Ou；中科院物理研究所、深势科技及相关 AI4Science 团队。
- **评什么：** 科学 Agent 在开放工具、数据、算力和人机协作条件下解决可验证科研任务的能力，以及 verifier 预算、延迟和漏洞如何改变实际成绩。
- **规模：** 平台托管近 10,000 个可验证科学任务；论文主评测包含 60 项、七个科学领域。Science60 对 9 个前沿 Agent 配置完成 540/540 次 clean-room 运行；另有 ASC-60 开放竞赛轨迹和 2,160 次随机 verifier-budget 实验。
- **评测方式：** 同一 60 题同时进入开放竞赛与受控 clean-room；记录 reasoning effort、工具调用与提交证据。Verifier 按 L1–L6 深度组织，并比较人工引导团队、纯自主 Agent 和 hindsight oracle。轨迹取证检查漏洞利用、零奖励却声称完成等行为。
- **开放状态：** 论文和在线 Playground 可访问；在线平台包含动态任务与参赛记录。完整清洁运行环境、所有私有验证器和开放竞赛状态并非一个静态下载包，应区分“平台可用”与“可完全离线复现”。
- **为什么值得关注：** 它证明 benchmark 的约束和 verifier 配置会显著改变测得能力：开放竞赛中的 shortcut 比单轮 clean-room 高约 11 倍。评测基础设施自身必须被持续红队和版本化。
- **可直接借鉴：** 同题设置 open-wild 与 clean-room 双轨；为 verifier 定义深度与预算；保存提交、验证结果和工具轨迹；把“Agent 声称完成但得分为零”单列；持续收集绕过样例反向修补 verifier。适合科学 Agent 平台、开放榜单和持续评测。

### 3. DuplexWorld-Omni — 多模态 Agent / 全双工实时环境

- **首次发布：** 2026-12-09。
- **第一作者与机构：** Aryan Vijay Bhosale；University of Maryland、Centific AI Research 等。
- **评什么：** Agent 在与用户持续对话时，能否同时监听音频、观看流视频、识别干扰事件、调用工具，并让自己的动作改变后续环境状态。
- **规模：** 360 个三阶段任务，覆盖电脑使用、智能家居、Minecraft、行人导航与车内助手五个模拟环境；每项包含三种需要从 distractor 中识别的音视频 cue。论文评测 9 个系统，总计 1,133 小时 live evaluation。
- **评测方式：** 基于 τ²-bench 扩展 streaming video 和交互式模拟环境；分别报告三阶段完整成功、用户音频 cue 处理率、正向视觉 cue 处理率及工具执行表现。最强闭源级联基线仅 31.7% 任务完成全部三阶段。
- **开放状态：** 项目页、GitHub 与 HF 数据集均已公开，属于本期开放状态最完整的项目之一；实时复现仍需要音视频和五类模拟环境的计算资源。
- **为什么值得关注：** 它把全双工对话、流式感知和环境动作放进同一闭环，不再分别测“听懂”“看懂”和“会调用工具”。
- **可直接借鉴：** 每项任务设置连续三阶段和跨阶段依赖；正负 cue 与 distractor 配对；对音频、视觉、工具和整体成功分别判分；统一记录 wall-clock、延迟与 live evaluation 小时数。适合实时助手、车载 Agent、智能家居和游戏 Agent。

## 4–9 详细条目

### 4. RoboDeliberator — 3D / 具身智能

- **首次发布：** 2026-12-07。
- **第一作者与机构：** Yuanshuai Li；RoboDeliberator 多机构联合团队。
- **评什么：** 人形机器人 Agent 能否把主动信息获取、记忆、物理推理、验证与恢复组合成完整 household execution，而不是只具备单项能力。
- **规模：** 240 个交互任务；三级结构包括 L0 基础交互、L1 单能力控制任务和 20 个 L2 多能力协同任务。评测 24 个 Agent 配置，并由人类在同一任务上提供参考分数。
- **评测方式：** BEHAVIOR-based simulation；仅提供第一视角视觉与执行反馈，不给 privileged simulator state；统一 mid-level action interface。主指标为分层任务成功率，并对轨迹中的重复受阻动作、目标误识别和未验证完成进行错误归因。
- **开放状态：** arXiv 已公开；论文写明代码“will be publicly released”，截至本期检索未核实到完整可运行仓库，因此标为尚未实际开放。
- **为什么值得关注：** 分层设计能区分单能力不足和能力协调失败；最强系统在 L1 达到 85.0%，但在 20 个 L2 任务仅 60.0%，人类为 93.3%。
- **可直接借鉴：** L0/L1/L2 逐级控制难度；人类与 Agent 使用相同观测和接口；把“未验证完成”设为独立失败类；用轨迹诊断能力组合瓶颈。适合 household robotics 和具身 Agent harness 比较。

### 5. LiveCPR — 多模态 / 时间敏感主动纠错

- **首次发布：** 2026-12-07。
- **第一作者与机构：** Di Wen；LiveCPR 多机构联合团队。
- **评什么：** 流式视频模型能否在 CPR 操作错误发生后及时提醒，并避免对已修复、不可见或已错过纠正窗口的问题发出无效提醒。
- **规模：** 完整 benchmark 380 段录制、18.1 小时；其中医院课程自采子集为 84 场、37 名施救者、12.4 小时，并与 Ego-Exo4D 和包含真实急救的公开视频统一标注。
- **评测方式：** 提醒只有在错误“仍可见、未修复、仍可纠正”时才算正确；报告 precision、recall、average precision，并按 criticality 与时间窗口分层。Monitor 将每条 rubric 编译为时序逻辑程序，在线组合动作测量与冻结 MLLM 回答，优先报告最严重违规。
- **开放状态：** 医院录制、全部标注和代码已在官方 GitHub 公布；涉及急救视频时仍应按许可和伦理说明使用。
- **为什么值得关注：** 它把“说对内容”扩展为“在对的时间说”；现有 12 个 MLLM 的 precision 最高仅 4.9%，10 个流式模型最多检出 11% 错误。
- **可直接借鉴：** 对每个 rubric 项定义可见性、修复状态、严重性和纠正截止时间；用时序逻辑运行时 verifier 控制发言；同时报告无效打扰和漏掉关键错误。适合工业安全、医疗训练与实时视频助手。

### 6. ELLSA-Bench — 具身智能 / 全模态人机交互

- **首次发布：** 2026-12-07。
- **第一作者与机构：** Renrui Zhang；中科院自动化所、清华大学、武汉大学、Hithink。
- **评什么：** 机器人能否在闭环场景中同时理解语音、视觉、身体动作、手势和唇动，并边说边行动、接受打断和与人协作。
- **规模：** 40 个 atomic scenarios，四个任务家族、三级交互层级，覆盖 audio-visual grounding、人机协作、并发通信与动作、interruption-aware interaction。
- **评测方式：** LLM planner 生成 scene-grounded 交互计划，同步合成对话、人类行为和机器人动作；提供 streaming 端到端 audio-visual-action baseline 与异步 agent framework Robo-Harness。公开摘要未披露统一总分公式，故不推断具体权重。
- **开放状态：** 论文已公开；本期未核实到完整代码和数据下载页，应标为方法与基准描述可读、执行资源待确认。
- **为什么值得关注：** 相比把感知、对话和动作分别离线测，它强调自然人类行为与机器人动作的时间协调。
- **可直接借鉴：** 用原子场景构造逐级组合；对“并发说话与动作”“被打断后恢复”单独成套；生成计划必须绑定场景状态与时间轴。适合服务机器人和社交具身 Agent。

### 7. MM-SkillBench — Agent / 多模态 Skill Retrieval

- **首次发布：** 2026-12-10。
- **第一作者与机构：** Siqi Wan；中国科学技术大学、HiDream.ai，工作主要在 HiDream.ai 完成。
- **评什么：** 多模态 Agent 面对截图、视觉示例或图像观察时，能否从大技能池检索并重排可执行技能，而不是只凭文本摘要匹配。
- **规模：** 34,421 个训练样本、500 个评测查询、13 个类别；每个技能包含 visual skill card、文本摘要与 schema，描述意图、输入输出、约束、执行流和视觉语义。
- **评测方式：** 在完整 34,421 技能池上进行候选检索与细粒度 query-skill reranking；对文本查询与多模态查询分别比较。公开摘要未给出所有 top-k 指标与数值，详细结果应以论文表格和仓库脚本为准。
- **开放状态：** arXiv 与官方 GitHub 已开放；仓库是否包含全部原始视觉资产和可一键复现实验，需按 release/README 当前状态核验。
- **为什么值得关注：** Agent 技能库正在从“文本工具说明”扩展为带视觉语义和执行约束的复合对象，检索质量会直接影响任务成功率。
- **可直接借鉴：** 为技能建立视觉卡片+文本摘要+机器可读 schema 三层表示；全池评测而不是小负样本；将初检和 rerank 分开报告。适合 MCP/工具生态、企业技能路由与多模态工作流。

### 8. OmniRead — Coding Agent / 可执行多模态表示

- **首次发布：** 2026-12-09；OmniRead 随 OmniSyntax 论文首次公开。
- **第一作者与机构：** Yuanhao Ban；UCLA 等。
- **评什么：** Coding Agent 能否把图像、视频、音频、3D 扫描和机器人场景重建成可执行程序，以及另一个 solver 是否能从这些程序中完成跨模态问答与控制。
- **规模：** 共 324 个样本，来自五个组件：ICQ-Highlight 50、JointAVBench 50、MultiModalQA 100、MSQA 100、Ditto-Bench 24。
- **评测方式：** reconstructor 在无法访问原输入的运行阶段执行程序重建，验证表征的可执行性；solver 比较 program representation 与原始媒体上下文。考察 representational sufficiency 与跨模型 readability。论文报告无音频输入能力的 GPT-6 Astra 在视频-音频子任务达到 62%，原生多模态 Gemini 4 Argon 为 64%。
- **开放状态：** 论文和项目页已公开；本期未核实到独立完整数据仓库，因此不把项目页等同于全部样本可下载。
- **为什么值得关注：** 将多模态信息转化为可运行、可检查、可修改的代码，可能成为 Coding Agent 与物理世界之间的统一接口；但 324 样本规模偏小，结论仍需更大评测验证。
- **可直接借鉴：** 重建 Agent 与解题 Agent 解耦；重建程序在无源输入条件下执行；同时测语义、几何和时间结构保真度。适合跨模态 Agent、3D coding 和机器人状态表示。

### 9. AutoResearch Arena — Agent / 自动科研

- **首次发布：** 2026-12-07。
- **第一作者与机构：** Jianbiao He；Southern University of Science and Technology 等。
- **评什么：** 不同自动科研框架在保留自身原生工作流的情况下，能否完成从计划、实验到报告的端到端计算研究，并提供可审计证据。
- **规模：** 五项任务（四项从零开始、一项带 PPO starter code）；七种 Agent framework、四种模型配置，理论 140 个 evaluation condition，其中 125 个得到有效任务分数。
- **评测方式：** adapters 保留各框架原生循环；同时报告最终产物得分、logged measurement 轨迹和基于计划、实验 trace、报告与 execution log 的六维过程评估。论文另外审计 unsupported claim、未重测的最终 estimator 变更、日志选择对轨迹指标的敏感性及双 judge 一致性。
- **开放状态：** GitHub、榜单与结果已开放；任务数仅五项，应将其视为深度可审计套件，而非广覆盖 benchmark。
- **为什么值得关注：** 它没有把过程评分当作天然可靠，而是反过来审计日志完整性与 judge agreement，明确暴露“可解释指标也会被测量实现影响”。
- **可直接借鉴：** 不强制所有框架进入同一 agent loop；输出 final artifact、过程轨迹和证据链接；过程 judge 做双评与一致性报告；对日志缺失和未重测变更设硬失败或警告。适合科研 Agent 横评和评测平台质量控制。

## 本周 Benchmark 变化趋势

1. **隐藏 verifier 成为防止“自证成功”的关键边界。** RSI-Exam 只允许最终方法进入独立 tests container，AutoResearch Arena 则追查未重测变更；Agent 自己看到的指标不再被视为最终成绩。
2. **Benchmark infrastructure 本身成为研究对象。** Agentic Science Playground 显式评测 verifier 深度、预算和漏洞，说明排行榜分数是 Agent、环境与验证栈共同产物。
3. **全双工闭环从对话扩展到行动。** DuplexWorld-Omni、ELLSA-Bench 和 LiveCPR 都要求系统边感知、边说、边行动，并把发言时机与环境状态纳入判分。
4. **Harness 与技能路由不再只是实现细节。** AutoResearch Arena 保留不同框架原生循环，MM-SkillBench 直接评估技能表示、检索与 rerank；系统层设计开始独立计分。
5. **可执行中间表示继续升温。** OmniRead 用程序承载多模态输入，RSI-Exam 用方法文件跨越隔离边界，LiveCPR 用时序逻辑编译 rubric；可运行对象比自由文本更易验证、回放和审计。

## 编辑检查与开放状态说明

- **时间窗口：** 9 项均在 2026-12-07 至 2026-12-13 首次公开，无补位项目。
- **去重：** 已与 W41–W49 已归档项目名称逐项比对；ORGWorld、LifeTrail、AgentMixerBench 等虽质量较高，但首次发布早于本期窗口，未用旧项目补位。
- **规模口径：** RSI-Exam、Science Playground、LiveCPR 明确区分完整平台/完整集、正式评测套件与自采子集；未披露指标权重处标为未知。
- **开放状态：** RSI-Exam、DuplexWorld-Omni、LiveCPR、MM-SkillBench、AutoResearch Arena 有可核实资源入口；RoboDeliberator 明确为“将发布”，ELLSA-Bench 尚未核实完整执行资源。
- **关注度口径：** 仅采用 HF 当周可见信号与编辑判断；不编造 GitHub star、下载量或社交媒体热度。

---

来源：心豆茶
