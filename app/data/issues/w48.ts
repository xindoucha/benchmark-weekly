import type { DigestIssue, DigestItem } from "../types";

type Row = [number, string, "Benchmark" | "Dataset", string, string, string, string, string, string, string, string, string, string, string | null, string];

const rows: Row[] = [
[1,"OS-Omni","Benchmark","Agent / Computer Use","Hui Shen","Touchstone AI 等","2026.11.25","跨六类平台的长程持久状态工作流","v1 共300任务：六平台各48项及12项跨平台工作流。","可复现初始化、轨迹日志与可执行最终状态 evaluator。","把跨设备持久状态纳入统一评测。","平台 adapter 与外置 final-state verifier 分离。","高","https://github.com/OS-Copilot/OS-Omni","https://arxiv.org/abs/2611.34232"],
[2,"KernelShift","Benchmark","Coding Agent / 基础设施","Shuaiwei Huang","CMU、Arm","2026.11.23","四代 Arm 扩展上的真实内核优化与新硬件适应","144 definitions，99项正式评测，覆盖Neon/SVE/SVE2/SME2。","scalar reference校验正确性，目标硬件计时并比较专家baseline。","同时测已有优化能力与新硬件适应。","完整集与test subset分开，按硬件代际分层。","高","https://github.com/cmu-l3/kernel-shift","https://arxiv.org/abs/2611.29590"],
[3,"WorldLeague","Benchmark","3D / 具身智能","Xinyang Zhou","National University of Singapore","2026.11.24","用轨迹进度与物理成功率统一比较VLM、VLA与WAM","60任务、6能力维度、13系统。","Interactive Score与physical success形成Physical Agency Profile。","识别回答正确但没有物理进展。","连续进度函数和最终成功谓词并列。","高","https://xyangzhou.github.io/WorldLeague","https://arxiv.org/abs/2611.30989"],
[4,"RUIBench","Benchmark","3D / 具身智能","Yanzhe Chen","Show Lab、NTU","2026.11.24","固定机器人与评分器，只改变13种Robot-Use Interface","30任务、5 suites、13接口。","固定感知与控制，仅改变接口并以任务成功率判分。","证明接口不是中性管道。","单变量控制、版本冻结和任务级verifier。","高","https://github.com/showlab/RUIBench","https://arxiv.org/abs/2611.31115"],
[5,"SpecEngineeringBench","Benchmark","Coding Agent","Xingjian Wang","TokenWave AI","2026.11.25","自主决定测什么、生成测试并执行发现未知缺陷","100实例、78个Python仓库、16应用类。","测试有效性、覆盖、F2P与多层定位precision/recall。","拆开覆盖率与真实缺陷暴露。","测试生成和缺陷发现分任务评分。","中高",null,"https://arxiv.org/abs/2611.32973"],
[6,"DRBench Pro","Benchmark","Agent / Deep Research","Han Huang","浙江大学、腾讯","2026.11.26","以知识树隐藏rubric分开测研究覆盖广度与深度","24领域、144案例、44,102 rubrics。","Breadth与Depth几何平均为Overall Coverage。","将报告知识覆盖结构化。","query与rubric同源，固定知识快照。","中高","https://github.com/ZJU-REAL/DRBenchPro","https://arxiv.org/abs/2611.34852"],
[7,"Coding4Games","Benchmark","Coding Agent / 游戏","Shifang Zhao","ARC Lab、腾讯","2026.11.24","开发期迭代程序，冻结后脱离LLM独立运行测试","15款现代游戏；每款episode数未披露。","开发/测试分离，结果与开发过程并评。","测Agent能否产出可独立运行程序。","冻结程序和依赖，测试期禁用模型API。","中高",null,"https://arxiv.org/abs/2611.31974"],
[8,"HIVE-Bench","Benchmark","3D / 具身智能","Qiwei Liang","HKUST(GZ) 等","2026.11.24","统一策略比较20个视觉编码器的第一视角双臂迁移","7家族、20编码器、24任务。","真实rollout success并对照多种静态proxy。","揭示视觉proxy不能稳定替代执行。","固定策略头，仅替换encoder并用rollout校准。","中高",null,"https://arxiv.org/abs/2611.30813"],
[9,"UUBench","Benchmark","多模态 / 模型评测","Ye Pan","CUHK 等","2026.11.23","从时间戳音视频证据评测未说出口的交流需求","案例总量和公开子集未披露。","过程维度、结果质量与事实落地JEV三层评分。","将主观意图绑定可观察证据。","过程满足和最终回应质量分开。","编辑精选",null,"https://arxiv.org/abs/2611.30157"]];

const zh: DigestItem[] = rows.map(([rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,projectUrl,url]) => ({
  rank, name, kind, area, author, org, published, summary, scale, evaluation, why, takeaway, attention,
  ...(projectUrl ? { projectUrl } : {}),
  url,
}));

const enCopy: Record<string, Pick<DigestItem, "area" | "author" | "org" | "published" | "summary" | "scale" | "evaluation" | "why" | "takeaway" | "attention">> = {
  "OS-Omni": {
    area: "Agent / Computer Use", author: "Hui Shen", org: "Touchstone AI et al.", published: "2026.11.25",
    summary: "Long-horizon, persistent-state workflows spanning six desktop, mobile and web platforms.",
    scale: "Version 1 contains 300 tasks: 48 on each of six platforms plus 12 cross-platform workflows.",
    evaluation: "Reproducible initialization, trajectory logs and executable final-state evaluators verify task completion.",
    why: "It brings persistent state across devices into a single benchmark.",
    takeaway: "Separate platform adapters from external final-state verifiers.", attention: "High",
  },
  KernelShift: {
    area: "Coding Agent / Infrastructure", author: "Shuaiwei Huang", org: "CMU and Arm", published: "2026.11.23",
    summary: "Real-world kernel optimization and adaptation across four generations of Arm extensions.",
    scale: "144 kernel definitions, including a 99-task official evaluation set across Neon, SVE, SVE2 and SME2.",
    evaluation: "Scalar references verify correctness before timing on target hardware and comparison with expert baselines.",
    why: "It measures both established optimization skill and adaptation to unfamiliar hardware.",
    takeaway: "Separate the full collection from the test subset and stratify results by hardware generation.", attention: "High",
  },
  WorldLeague: {
    area: "3D / Embodied AI", author: "Xinyang Zhou", org: "National University of Singapore", published: "2026.11.24",
    summary: "A unified comparison of VLMs, VLAs and WAMs through trajectory progress and physical success.",
    scale: "60 tasks, six capability dimensions and 13 representative systems.",
    evaluation: "Interactive Score and physical success are combined into a Physical Agency Profile.",
    why: "It distinguishes correct answers from genuine physical progress.",
    takeaway: "Report continuous progress functions alongside final success predicates.", attention: "High",
  },
  RUIBench: {
    area: "3D / Embodied AI", author: "Yanzhe Chen", org: "Show Lab and NTU", published: "2026.11.24",
    summary: "Controls the robot and scorer while varying 13 Robot-Use Interfaces.",
    scale: "30 tasks, five suites and 13 interfaces.",
    evaluation: "Perception and control stay fixed; only the interface changes, with task success as the primary score.",
    why: "It shows that the action interface is not a neutral pipeline.",
    takeaway: "Use single-variable controls, frozen versions and task-level verifiers.", attention: "High",
  },
  SpecEngineeringBench: {
    area: "Coding Agent", author: "Xingjian Wang", org: "TokenWave AI", published: "2026.11.25",
    summary: "Agents decide what to test, generate tests and execute them to expose unknown defects.",
    scale: "100 instances from 78 open-source Python repositories across 16 application categories.",
    evaluation: "Scores test validity, coverage, fail-to-pass behavior and localization precision and recall at several levels.",
    why: "It separates high coverage from actual defect exposure.",
    takeaway: "Score test generation and defect discovery as distinct tasks.", attention: "Medium-high",
  },
  "DRBench Pro": {
    area: "Agent / Deep Research", author: "Han Huang", org: "Zhejiang University and Tencent", published: "2026.11.26",
    summary: "Hidden rubrics derived from knowledge trees measure research breadth and depth separately.",
    scale: "24 domains, 144 cases and 44,102 rubrics.",
    evaluation: "The geometric mean of Breadth and Depth produces Overall Coverage.",
    why: "It turns report coverage into a structured, inspectable measurement.",
    takeaway: "Generate queries and hidden rubrics from the same source while freezing the knowledge snapshot.", attention: "Medium-high",
  },
  Coding4Games: {
    area: "Coding Agent / Games", author: "Shifang Zhao", org: "ARC Lab and Tencent", published: "2026.11.24",
    summary: "Agents iteratively develop programs that are then frozen and tested without an LLM.",
    scale: "15 modern games; the number of episodes per game is not disclosed.",
    evaluation: "Development and testing are separated, with both final outcomes and the development process assessed.",
    why: "It tests whether an agent can deliver a program that runs independently.",
    takeaway: "Freeze the program and dependencies, and disable model APIs during testing.", attention: "Medium-high",
  },
  "HIVE-Bench": {
    area: "3D / Embodied AI", author: "Qiwei Liang", org: "HKUST(GZ) et al.", published: "2026.11.24",
    summary: "A controlled comparison of 20 visual encoders for first-person bimanual transfer.",
    scale: "Seven encoder families, 20 encoders and 24 tasks.",
    evaluation: "Real rollout success is compared with several static proxy measures.",
    why: "It shows that visual proxies cannot reliably replace execution.",
    takeaway: "Hold the policy head fixed, vary only the encoder and calibrate proxies against rollouts.", attention: "Medium-high",
  },
  UUBench: {
    area: "Multimodal / Model Evaluation", author: "Ye Pan", org: "CUHK et al.", published: "2026.11.23",
    summary: "Timestamped audiovisual evidence tests whether systems understand and respond to unspoken communication needs.",
    scale: "The total number of cases and the size of the public subset are not disclosed.",
    evaluation: "Three layers score process dimensions, response quality and evidence grounding through JEV.",
    why: "It connects subjective intent to observable evidence.",
    takeaway: "Score process satisfaction separately from final response quality.", attention: "Editor's pick",
  },
};

const en: DigestItem[] = zh.map((item) => ({ ...item, ...enCopy[item.name] }));

const data: DigestIssue = {
  slug:"w48", week:48, issue:16, year:2026, dateStart:"2026.11.23", dateEnd:"2026.11.29",
  theme:{zh:"从静态任务走向持久工作流与环境敏感评测",en:"From static tasks to persistent workflows and environment-sensitive evaluation"},
  observation:{zh:"本周评测把跨平台状态、动作接口、硬件代际和冻结后独立执行纳入核心变量，连续进度与过程证据正在补充二元成功率。",en:"This week brings cross-platform state, action interfaces, hardware generations and frozen standalone execution into evaluation, with continuous progress and process evidence complementing binary success.",quote:"Persistent × Executable × Environment-aware"},
  overview:{zh:[{count:3,title:"持久工作流",text:"跨平台状态、程序开发与研究覆盖要求长期一致性。"},{count:3,title:"环境敏感",text:"动作接口、硬件代际和视觉表征直接改变能力。"},{count:3,title:"过程证据",text:"轨迹进度、时间戳事实与多层定位解释失败。"}],en:[{count:3,title:"Persistent workflows",text:"Cross-platform state, program development and research coverage require consistency."},{count:3,title:"Environment-sensitive",text:"Interfaces, hardware generations and representations change capability."},{count:3,title:"Process evidence",text:"Trajectories, timestamped facts and localization explain failures."}]},
  items:{zh,en},
};
export default data as DigestIssue;
