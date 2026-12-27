# Benchmark 精选周刊 · 2026-W52

第 20 期｜2026-12-21—2026-12-27（ISO W52）

每周精选新发布的 benchmark 和数据集

Weekly picks of newly released benchmarks and datasets

## 本周 Benchmark Top 9

| 排名 | Benchmark/Dataset | 方向 | 简要介绍 | 发布时间 | 发布机构 | 超链接 | 关注度 |
|---:|---|---|---|---|---|---|---|
| 1 | ProgramBench Pro | Coding Agent / 软件工程 | **37 个成熟应用 · 5 类软件**；从交互式黑盒重建完整软件；联合检验前端行为、后端状态和端到端工作流。 | 2026-12-21（首次发布） | Einsia.AI、清华大学等 | [arXiv](https://arxiv.org/abs/2612.33947) · [项目页](https://lab.einsia.ai/programbench-pro/) · [GitHub](https://github.com/Einsia/ProgramBench-Pro) | ★★★★★ |
| 2 | BeyondDRC | Agent / 模拟芯片版图 | **30 个模拟电路 · 5 类物理压力测试**；将版图规则合规与可靠性分层评分，对照人类专家验证真实物理约束。 | 2026-12-21（首次发布） | 清华大学、ETH Zurich | [arXiv](https://arxiv.org/abs/2612.35410) · [GitHub](https://github.com/LiixTT/BeyondDRC) · [Hugging Face](https://huggingface.co/datasets/LiixT/BeyondDRC) | ★★★★★ |
| 3 | LiveGeneBench | 科研 Agent / 遗传学 | **71 项发现任务 · 40 GB 研究环境**；锁定历史组学数据和文献，结合盲化遗传统计、目标排序与机制证据评估科研发现。 | 2026-12-21（首次发布） | 北京智源研究院、中国人民大学等 | [arXiv](https://arxiv.org/abs/2612.34691) · [项目页](https://shuqilu.github.io/LiveGeneBench/) · [GitHub](https://github.com/ShuqiLu/LiveGeneBench) · [Hugging Face](https://huggingface.co/datasets/shuqi/LiveGeneBench) | ★★★★★ |
| 4 | See2Work | 多模态 Agent / 职业工作 | **120 项任务 · 9 个职业领域**；从真实图片与视频产出可用专业交付物，以证据锚定的评分规则验收文件和功能。 | 2026-12-23（首次发布） | See2Work 团队（机构未列明） | [arXiv](https://arxiv.org/abs/2612.39200) · [Hugging Face](https://huggingface.co/datasets/CostaliyA/See2Work) | ★★★★☆ |
| 5 | RUA-Arena | 具身 Agent / 自我改进 | **539 个任务实例 · 458 个留出实例**；练习、冻结技能再跨场景和机器人本体迁移，评估持久自我改进而非测试时适配。 | 2026-12-22（首次发布） | 香港理工大学、南洋理工大学等 | [arXiv](https://arxiv.org/abs/2612.37516) · [项目页](https://xwzhang221.github.io/RUA-Arena/) · [GitHub](https://github.com/xwzhang221/RUA-Arena) · [Hugging Face](https://huggingface.co/datasets/XingwuZhang/RUA-Arena-Assets) | ★★★★☆ |
| 6 | StudyBench v1.0 | Agent / 学习效率 | **7 个代码仓库 · 217 道题**；先学习原始代码语料、再参加开卷考试，用准确率与推理成本曲线衡量领域专长。 | 2026-12-22（实质更新） | MIT CSAIL、Broadcom | [官方论文](https://jacobxli.com/assets/pdf/machine-studying.pdf) · [作者博客](https://jacobxli.com/blog/2026/machine-studying/) · [GitHub](https://github.com/SeuperHakkerJa/machine-studying) · [HF 元数据](https://huggingface.co/datasets/cfahlgren1/hub-stats/embed/viewer/datasets/train) | ★★★★☆ |
| 7 | Code2Object-Bench | 3D / Coding Agent | **368 个艺术家资产 · 1,104 项配对任务**；从单视图、多视图或灰模生成可编辑 3D 代码，拆分几何、网格及执行质量。 | 2026-12-23（首次发布） | 香港理工大学、腾讯混元等 | [arXiv](https://arxiv.org/abs/2612.39734) · [项目页](https://larryshaw0079.github.io/code2object/) · [GitHub](https://github.com/larryshaw0079/code2object) | ★★★★☆ |
| 8 | Spatial Coding First Exam | 3D / 空间智能 | **120 个真实场景 · 600 张 RGB 图像**；由单张未标定照片生成具有度量尺度的可执行 Blender 场景，检验几何、语义与外观。 | 2026-12-23（首次发布） | 上海人工智能实验室 | [arXiv](https://arxiv.org/abs/2612.39846) · [项目页](https://ganwanshui.github.io/Spatial-Coding-First-Exam/) · [GitHub](https://github.com/GANWANSHUI/Spatial-Coding-First-Exam) | ★★★★☆ |
| 9 | Raster-200k | 多模态 / 数据集 | **206,889 条语料 · 67,028 道正式评测题**；将文本题渲染为中英文图像页面，控制题目与真值不变，量化视觉阅读和版式带来的性能损失。 | 2026-12-23（首次发布） | 南开大学、香港大学等 | [arXiv](https://arxiv.org/abs/2612.38821) · [Hugging Face](https://huggingface.co/datasets/CNhow/Raster-200k) · [GitHub](https://github.com/HonokaLLY/Raster-200k) | ★★★★☆ |

**选刊口径。** 以本周首次公布或有可证实的实质更新为准，本期 8 项首发、1 项实质更新，无需近 14 天补位。日期采用来源标明的发布日期（arXiv 首次提交日期，或正式数据集创建日期），同周版本修订另注明。通过实时 Web 检索 arXiv cs.AI/cs.CL/cs.CV/cs.LG/cs.SE/cs.RO、官方研究与项目页、GitHub、Hugging Face，检查代表性国际研究机构及大模型团队公开发布，按真实任务、可执行性、分母透明度、评测范式和借鉴价值排序，不强制方向均衡。未发现与可读取的往期榜单重名；部分早期远程记录无法读取，不能保证逐期穷尽去重。星级为编辑判断（五星优先研究；四星重点追踪），不是下载数、Star 或引用量。

**开放口径。** “论文报告”是作者实验；“资源可定位”表示已核实页面或资源清单；“可运行”需要独立安装与实跑，本期未实际执行九个完整 Benchmark。无法确认下载、权利或机构的字段均注明。检索索引可能遗漏未收录或当周末刚发布的条目。

## 九项详细解读

### 01. ProgramBench Pro · 本周重点

- **方向：** Coding Agent / 软件工程
- **第一作者：** Deyao Hong
- **发布机构：** Einsia.AI、清华大学等
- **发布时间：** 2026-12-21（首次发布）
- **关注度：** ★★★★★（编辑判断）

**评什么：** 从交互式黑盒重建完整软件；联合检验前端行为、后端状态和端到端工作流。

**规模：** 37 个成熟应用 · 5 类软件。37 个成熟开源应用：全栈 Web 7 个、浏览器前端 7 个、桌面文档 8 个、桌面媒体 7 个、终端 TUI 8 个。论文评测 11 个模型的 21 种模型—推理强度组合，共 777 次应用重建（37×21），不是 777 个独立任务。

**评测方式：** 每个任务只给应用名、约束和运行中的参考程序，无源码、功能清单或隐藏测试。Agent 在隔离开发环境探索和实现，最多 8 小时；Harbor 将构建与独立隐藏评测分离。以完整用户使用场景为 episode：前端由固定 Agent 验收器操作和检查，后端由确定性脚本检验；全部检查点通过才记为 episode 成功，先求各应用 episode 通过率，再按 37 个应用宏平均。论文最佳配置 Claude Sonnet 5.5 max 为 69.1（百分制），非 69.1% 的应用完整复刻。

**为什么值得关注：** 把需求发现、系统架构、实现和跨功能验收放在同一个真实长时程任务中；同上周 SciProgramBench 的领域语义检验互补，但本周独立项目考察的是 GUI 和完整软件行为。

**可直接借鉴的方法：** 选择成熟开源软件并冻结参考构建；人类设计并演示种子场景，再由 Agent 扩写覆盖长尾状态；人工复审规格与不可满足条件，并以参考软件做 oracle 试跑。不开放源码或测试给被测 Agent，分离 reference、build、verifier 容器；为关键数据状态写脚本，界面功能用动作序列及可验证断言。报告 episode 通过率、类别、成本和实际耗时，适用于从零开发、产品复刻、桌面与 Web 自动化。

**开放程度及运行状态：** 官方 GitHub 已列 Harbor 任务结构、运行命令、版本锁定和校验信息；论文报告了全量评测。未在本周独立下载镜像或执行全部任务，不能承诺榜单复跑成功。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.33947) · [项目页](https://lab.einsia.ai/programbench-pro/) · [GitHub](https://github.com/Einsia/ProgramBench-Pro)

### 02. BeyondDRC · 本周重点

- **方向：** Agent / 模拟芯片版图
- **第一作者：** Xintian Li
- **发布机构：** 清华大学、ETH Zurich
- **发布时间：** 2026-12-21（首次发布）
- **关注度：** ★★★★★（编辑判断）

**评什么：** 将版图规则合规与可靠性分层评分，对照人类专家验证真实物理约束。

**规模：** 30 个模拟电路 · 5 类物理压力测试。30 个 SKY130A 模拟电路，6–431 个器件，人工专家使用同一验证器、约 248 小时完成参考版图。9 种 Agent 共 270 次运行；146 次通过第一阶段，属于结果子集。5 类压力测试不是额外 150 个独立设计任务。

**评测方式：** 输入电路网表和规格，输出 GDS。阶段一为 180 分钟的离线布局，验证 DRC、LVS、天线规则、寄生提取及 PVT SPICE 等；阶段二在留出的物理测试中检查过孔冗余、电迁移、阻性衬底耦合、梯度和阱邻近效应。分别报告基础 Pass@1、面积比、相对专家的严格 Pareto Stress-Win%；阶段一通过的 146 份中 138 份（94.5%）至少一项压力测试落后专家，只有 3 份严格 Pareto 获胜。该评测使用一阶物理模型，不能替代晶圆厂最终 sign-off。

**为什么值得关注：** 成功率较高的 Agent 仍可能留下真实制造和可靠性风险；比单纯 DRC/LVS 更接近模拟 IC 布局工程的目标。

**可直接借鉴的方法：** 用同一固定 PDK、网表、工具链与人类专家基线构建任务；先设硬门槛，再用随机扰动、可靠性及边缘参数留出测试做诊断；必须分开报告每类压力测试、通过样本和严格 Pareto 比较，避免面积或单个最佳指标掩盖风险。适合 AI4Chip 的模拟版图、EDA Agent 与工程安全回归，不能直接套成数字 RTL 测试。

**开放程度及运行状态：** GitHub 列固定 SHA 的 Agent/Verifier Docker 镜像、Harbor 运行和 standalone Stage-2 CLI；HF 声明镜像 30 套任务；GitHub release 列 146 份通过阶段一的 GDS 及 SHA-256 清单，轨迹暂未发布。数据使用 CC BY-NC 4.0，商业使用需另核授权。未进行本地实际运行。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.35410) · [GitHub](https://github.com/LiixTT/BeyondDRC) · [Hugging Face](https://huggingface.co/datasets/LiixT/BeyondDRC)

### 03. LiveGeneBench · 本周重点

- **方向：** 科研 Agent / 遗传学
- **第一作者：** Shuqi Lu
- **发布机构：** 北京智源研究院、中国人民大学等
- **发布时间：** 2026-12-21（首次发布）
- **关注度：** ★★★★★（编辑判断）

**评什么：** 锁定历史组学数据和文献，结合盲化遗传统计、目标排序与机制证据评估科研发现。

**规模：** 71 项发现任务 · 40 GB 研究环境。71 项来自 2022–2026 年实验或临床发现的任务；27 项 Open-Discovery、44 项 Perturbation-V2F；其中 65 项同时评目标与机制（27+38），61 项有正例机制探针。约 40 GB 的可复用研究环境。16 个 Agent 系统的论文评测。

**评测方式：** 代码在统一沙箱执行，参考多组学数据和文献检索限制为 2022 年前；给 Agent 去标识的 GWAS 汇总统计。在全基因组因果基因发现和功能变异排序两个轨道中，排名采用可确定计算的目标指标，机制依据 Agent 分析所得证据及可采纳文献，由冻结、经校准的规则砖块/判分器评估。联合得分为带门槛的几何均值，任一排名或机制为零不给联合信用，严格 PassRate 另报。论文 v2 最佳 GPT-6.3-Astra 的 65 项严格通过率为 53.8%；不是全部 71 项的通过率。

**为什么值得关注：** 检验 Agent 能否从历史数据重新发现后来的科学结论，同时揭示仅凭记忆命中目标、却无法证明机制的失败。对生物科研 Agent 的时间污染问题尤其重要。

**可直接借鉴的方法：** 锁定数据快照和文献时间线，去标识标签；从后续实验结论反向构建任务，设独立目标级与研究级隔离、闭卷控制和经典算法对照；机制探针提供方向性正例、歧义例与中性对照，保留分析脚本、统计输出和引用证据；高风险医疗/科研结果不作真实临床决策。适合 AI4Science、时间前向评估及多工具研究工作流。

**开放程度及运行状态：** arXiv 首发 12 月 21 日，v2 为 12 月 23 日（同周修订，未核实逐条变更）。项目页、代码和 HF 数据可定位；HF 卡标注 v2.3、71 prompts 与完整第三方条款。资源公开不等于全部许可证一致，本周未下载 40 GB 或复跑。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.34691) · [项目页](https://shuqilu.github.io/LiveGeneBench/) · [GitHub](https://github.com/ShuqiLu/LiveGeneBench) · [Hugging Face](https://huggingface.co/datasets/shuqi/LiveGeneBench)

### 04. See2Work

- **方向：** 多模态 Agent / 职业工作
- **第一作者：** See2Work Team
- **发布机构：** See2Work 团队（机构未列明）
- **发布时间：** 2026-12-23（首次发布）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 从真实图片与视频产出可用专业交付物，以证据锚定的评分规则验收文件和功能。

**规模：** 120 项任务 · 9 个职业领域。120 项任务，9 个职业领域、24 类工作场景；共 9 种模型—Harness 配置。不同文件、rubric 条目或视频帧不能当作独立任务数。

**评测方式：** 从职业需求与真实视觉材料构建模拟委托，例如读取操作视频并提交可编辑教学图或专业工作产品。使用带原生附件和输入素材的隔离 workspace、输出文件解析/渲染等确定性有效性检查，再对内容和功能进行证据锚定的 rubric 判分；双 Agent 验证功能，不一致由更强模型独立裁决。RPR 为 rubric 通过率，All-pass 为每项要求均满足的任务比例。最高 RPR 68.9%，All-pass 仅 11.7%（14/120）。

**为什么值得关注：** 视觉理解只是输入，最终交付物必须专业、可修改且可使用；部分得分与真正完成工作之间的落差很大。

**可直接借鉴的方法：** 从 O*NET 职业任务及真实资料抽取委托；每个要求链接到具体输入证据，保留格式与原始文件；写正反例、证据帧和机械检查脚本，校验成品能打开并具备实际功能；分开统计 rubric 与整条任务全通过，适合 Office、设计、视频理解、专业多模态 Agent。

**开放程度及运行状态：** 论文署名为 See2Work Team，仅给 USTC 联系邮箱，未确认作者个人或正式机构，故不推断。HF 可见 Harbor 1.4 的 task.toml、Dockerfile、输入和测试证据文件列表；项目页在论文中列出但本轮未能直接打开，因此未附。未独立拉取运行环境或核验每个文件许可。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.39200) · [Hugging Face](https://huggingface.co/datasets/CostaliyA/See2Work)

### 05. RUA-Arena

- **方向：** 具身 Agent / 自我改进
- **第一作者：** Xingwu Zhang
- **发布机构：** 香港理工大学、南洋理工大学等
- **发布时间：** 2026-12-22（首次发布）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 练习、冻结技能再跨场景和机器人本体迁移，评估持久自我改进而非测试时适配。

**规模：** 539 个任务实例 · 458 个留出实例。30 个接触丰富的操作任务族，539 个 oracle 验证的 OpenUSD 实例，其中 81 个开发实例、458 个留出实例；4 种机器人本体、8 个室内场景。7 种 Harness（含零样本）×3 个底模，论文记录 4,410 个正式评测回合和 546 个控制消融回合，回合与实例不是同一分母。

**评测方式：** Isaac Sim JSON-RPC，固定基础模型、RGB 观测与 6-DoF 动作接口。先给统一练习预算；再对可复用代码、技能、记忆等做 SHA-256 封存、只读冻结和 OS 级隔离；最后在场景、物体、规则、指令、本体五个单因素与综合分布改变上离线检验状态及轨迹合规性。报告 OOD Macro SR、Retent­ion、改进差值及包含推理延迟的实际时间指标。最佳自适应 Harness 的留出成功率为 68.9%。

**为什么值得关注：** 把递归自我改进从训练/测试混杂的展示转为可审计的迁移能力测试，且不同底模上收益差异明显。

**可直接借鉴的方法：** 以技能族为单位建开发集和挑战集，固定试次、时限和工具；只允许从训练回合学习，封存所有产物再测试。为场景和机器人变化做单因素配对，并单独计算复合 OOD，记录失败轨迹和耗时。适用于机器人 Agent、技能记忆及跨任务复用。

**开放程度及运行状态：** 官方 GitHub 12 月 22 日发布代码、文档及 HF OpenUSD 资产；有模拟器、适配器、离线评分及表格复现 CLI；arXiv 同周有修订记录（未核实变更细目）。全跑需要 Isaac Sim、兼容 GPU 和模型服务，本周未实跑。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.37516) · [项目页](https://xwzhang221.github.io/RUA-Arena/) · [GitHub](https://github.com/xwzhang221/RUA-Arena) · [Hugging Face](https://huggingface.co/datasets/XingwuZhang/RUA-Arena-Assets)

### 06. StudyBench v1.0

- **方向：** Agent / 学习效率
- **第一作者：** Jacob Xiaochen Li
- **发布机构：** MIT CSAIL、Broadcom
- **发布时间：** 2026-12-22（实质更新）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 先学习原始代码语料、再参加开卷考试，用准确率与推理成本曲线衡量领域专长。

**规模：** 7 个代码仓库 · 217 道题。7 个开源代码仓库 217 道已验证开卷题；开发 DSPy 50、OpenClaw 50；留出 nanobot 28、graphify 22；社区附加 hermes-webui 29、mjlab 22、alchemy 16。主方法比较使用前四个仓库共 150 道题，不是全量 217 道。

**评测方式：** Agent 学习期只接触原始仓库源代码及测试，不可见下游考试；之后开卷作答。构造题目借助信息、结构和计算不对称，自动出题、检索证据、迭代改写并验证，定义金答案、加权 rubric 和支持片段；不同质量答案重复评分，核心 claims 一致且三次分数的跨度不超过 20 分。将 1k–64k priced tokens 的对数横轴下准确率曲线面积归一化为 expertise，避免只比较最高正确率。主实验显示练习优于单纯阅读，且许多增益能跨仓库迁移。

**为什么值得关注：** 将 Agent 的持久学习效果与临时搜索/推理扩展拆开，关注同样准确率所需成本，更适合实际企业私有知识库。

**可直接借鉴的方法：** 冻结一个原始代码快照，出题与被测 Agent 独立；设计需要跨文件推理的功能/故障题，参考答案必须附源码证据；用多种答题预算画 cost–accuracy 曲线，留整仓库验证跨域迁移；单独检验记忆、练习、索引和工具脚手架。适合企业代码库入职、知识 Agent 及长期学习效率。

**开放程度及运行状态：** 2026 年 6 月作者已发布 Machine Studying 初步博客，本周 HF Hub 元数据记载 v1.0 数据 12 月 22 日建立，作者 12 月 23 日公布新版论文，正式扩展到 7 仓库、217 题并提供开发/留出/附加分层；因此按实质更新列入，而非旧博客首发。官方 PDF 有数据链接，HF 元数据可查，但数据集页面本轮无法直接打开；GitHub README 明示 codebase coming soon。尚不能确认可直接运行完整评测。

**原始来源：** [官方论文](https://jacobxli.com/assets/pdf/machine-studying.pdf) · [作者博客](https://jacobxli.com/blog/2026/machine-studying/) · [GitHub](https://github.com/SeuperHakkerJa/machine-studying) · [HF 元数据](https://huggingface.co/datasets/cfahlgren1/hub-stats/embed/viewer/datasets/train)

### 07. Code2Object-Bench

- **方向：** 3D / Coding Agent
- **第一作者：** Qinfeng Xiao
- **发布机构：** 香港理工大学、腾讯混元等
- **发布时间：** 2026-12-23（首次发布）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 从单视图、多视图或灰模生成可编辑 3D 代码，拆分几何、网格及执行质量。

**规模：** 368 个艺术家资产 · 1,104 项配对任务。368 个由艺术家制作的 3D 资产，11 个大类、40 个子类、6 种建模风格；每个资产对应多视图、单视图和 clay 灰模三种输入，共 1,104 个配对真值任务，非 1,104 个唯一资产。论文称 17 个质量指标及 3 个效率指标。

**评测方式：** 以 Blender 程序重建资产，比较参考网格与输出的几何一致性、网格拓扑及法线等质量，再以执行操作验证语义编辑效果和代码质量；另计运行和 token 等效率。论文评估前沿多模态模型原生 Agent 与其 Code2Object-Harness，显示几何精度不能保证网格质量或编辑能力。总体指标含执行检查与效率；论文比较表的 16 项是不同口径。

**为什么值得关注：** 真实资产相比狭窄的合成场景更复杂，代码的编辑性和结构完整性对生产管线很关键。

**可直接借鉴的方法：** 对同一真实 3D 真值构造多种观测条件，固定渲染与尺度；在输出端检查拓扑、法线、自交或非流形问题，以及实际执行编辑操作后的局部变化；保存原生代码与操作后资产、失败日志，按风格/类别与成本分组。适合 Blender 代码生成、CAD/游戏资产和 3D 工具调用回归。

**开放程度及运行状态：** 官方 GitHub 可见静态项目站及 release checklist，数据发布按钮须在公开后填写，当前未核实全量下载和可执行评测器。论文声明的 1,104 项不能当作当前可跑任务包，列入研究关注而非即用套件。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.39734) · [项目页](https://larryshaw0079.github.io/code2object/) · [GitHub](https://github.com/larryshaw0079/code2object)

### 08. Spatial Coding First Exam

- **方向：** 3D / 空间智能
- **第一作者：** Wanshui Gan
- **发布机构：** 上海人工智能实验室
- **发布时间：** 2026-12-23（首次发布）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 由单张未标定照片生成具有度量尺度的可执行 Blender 场景，检验几何、语义与外观。

**规模：** 120 个真实场景 · 600 张 RGB 图像。120 个真实场景，来自 6 个数据集各 20 个（道路、室内、桌面各 40），每个场景有 1 张目标图及 4 张辅助视图共 600 张 RGB；主榜单比较 12 种 VLM 配置及 5 个专用深度模型。额外视图是辅助输入条件，不能视为 600 个独立场景。

**评测方式：** 主任务从单张未标定照片写出能实际运行的 Blender 场景程序与相机参数，隔离环境中不使用外部感知模型或预制资产；另比较标定和多视角条件。评分几何（δ1 和 1/(1+AbsRel)）50%、语义 mIoU 25%、外观 SSIM 与 1−LPIPS 25%，先按数据集算分、再六集宏平均。论文 GPT-6.3 Astra Max 为 79.51/100；仿真与实机操作仅是额外应用验证。

**为什么值得关注：** 评价的不只是视觉近似，而是机器人等系统能否利用有尺度的可执行空间表示。

**可直接借鉴的方法：** 保留物理尺度、标定、语义与深度真值，构造同场景单视角/标定/多视角配对；固定 Blender 版本，输出深度、语义、RGB 和原生程序，再以几何为主的指标组合分数，同时报告独立各项指标。适合空间智能、Real2Sim 和机器人规划前置场景建模。

**开放程度及运行状态：** 项目页榜单标注 12 月 22 日更新，arXiv 首发为 12 月 23 日；论文首页标上海人工智能实验室。官方 GitHub 提供 Blender 4.5.3 LTS CPU 离线 replay/score 示例及重跑全量说明；项目页列 Google Drive 数据/预测归档及各来源数据条款。未独立下载全量或执行。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.39846) · [项目页](https://ganwanshui.github.io/Spatial-Coding-First-Exam/) · [GitHub](https://github.com/GANWANSHUI/Spatial-Coding-First-Exam)

### 09. Raster-200k

- **方向：** 多模态 / 数据集
- **第一作者：** Linyi Li
- **发布机构：** 南开大学、香港大学等
- **发布时间：** 2026-12-23（首次发布）
- **关注度：** ★★★★☆（编辑判断）

**评什么：** 将文本题渲染为中英文图像页面，控制题目与真值不变，量化视觉阅读和版式带来的性能损失。

**规模：** 206,889 条语料 · 67,028 道正式评测题。206,889 条中英文源问题记录、13 个公开来源、6 类能力；含训练、开发和评测分割。正式固定队列原有 67,297 条，剔除 269 条无效/歧义后 67,028 道可评分，12 个模型覆盖全量；Qwen3.8-Max 仅覆盖 49,255 道。另有 3,070 道适配题和 10,993 道方法测试题；版式对照用 44,369 道配对问题。

**评测方式：** 同一问题、选项、公式、图片与金答案被渲染成单题/多题页面，控制文本可见与仅像素输入等条件。选择题等采用源特定规范化和答案解析，SimpleQA 中英文开放题采用语义判分；空响应算错。论文总体准确率 28.05%–87.46%；代表性 Qwen3-VL/InternVL 在多题版式上明显下降，补充原始问题文本则显著提升。

**为什么值得关注：** 用同题配对把视觉阅读与知识推理损失分开，避免以 OCR 或单页 VQA 代替真实文档能力。

**可直接借鉴的方法：** 使用已授权的原始题目与标注，保留 source/split/id、渲染参数、源文本及金答案；各输入条件保持任务 ID 相同，记录是否跨页/多题、原图分辨率等变量；按源与能力明确分母，过滤无效真值并做语义判分审计。适合企业文档、多语种视觉 QA、版式压力测试。

**开放程度及运行状态：** HF 可见记录及数据卡，GitHub README 链接 dataset/evaluation guide，提供 raster-eval 示例；源数据版权及再分发条款因上游而异，不能用论文许可替代全部源许可。未实际下载全部渲染资源或运行 67,028 题。

**原始来源：** [arXiv](https://arxiv.org/abs/2612.38821) · [Hugging Face](https://huggingface.co/datasets/CNhow/Raster-200k) · [GitHub](https://github.com/HonokaLLY/Raster-200k)

## 本周 Benchmark 变化趋势

1. **完整交付**：从局部单元测试转向真实工作流；可运行的软件、可用的职业文件和可编辑的 3D 资产需要同时满足多个验收条件。
2. **物理与机制真值**：规则合规、预测正确并不等于可靠；版图应通过物理压力测试，科研发现应有独立分析与机制证据。
3. **先学习再迁移**：将练习阶段与隐藏考试隔离、冻结可复用产物，分别测量领域知识、通用工具技能和跨环境迁移。
4. **规模分母与可复现**：区分完整资产、派生任务、正式评分子集和开源资源；公开样例或论文声明不代表全量评测已可执行。
5. **配对干预**：固定真值、改变输入版式、视角或环境分布，通过成对比较定位感知、推理、执行与泛化中的具体瓶颈。

## 选用建议

- **立刻设计试跑：** ProgramBench Pro、BeyondDRC、RUA-Arena、Spatial Coding First Exam、Raster-200k（已看到实际运行说明；仍需本地验证依赖）。
- **科研与多模态职业扩展：** LiveGeneBench、See2Work（数据、执行环境及许可证需逐一核查）。
- **跟踪正式开源：** StudyBench v1.0 与 Code2Object-Bench（公开论文已读，完整可运行代码或数据尚未核实）。

来源：心豆茶
