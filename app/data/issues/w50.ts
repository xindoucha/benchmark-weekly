import type { DigestIssue, DigestItem } from "../types";

type Row = [number,string,"Benchmark"|"Dataset",string,string,string,string,string,string,string,string,string,string,string|null,string];

const rows: Row[] = [
  [1,"RSI-Exam 1.0","Benchmark","Agent / Executable Research","Xinyu Ye","50-institution consortium","2026.12.08","隔离隐藏集验证可执行研究改进","80 tasks across six domains: 35 public and 45 private.","Agents experiment up to 12 hours; a separate verifier executes the submitted method once on hidden inputs.","把长时间运行与可泛化改进严格分开。","采用 environment/tests 双容器与 starter/reference/ceiling 锚点。","高","https://rsi-exam.ai/","https://arxiv.org/abs/2612.12838"],
  [2,"Agentic Science Playground","Benchmark","Agent / AI4Science","Shigang Ou","IOP CAS, DP Technology et al.","2026.12.07","开放竞赛与 clean-room 科学 Agent 双轨评测","Nearly 10,000 platform tasks; a 60-task suite across seven fields.","ASC-60, Science60, 540 clean-room runs and 2,160 verifier-budget experiments with trajectory forensics.","验证栈的预算、延迟和漏洞本身会改变成绩。","同题设置 open-wild/clean-room 双轨并持续红队 verifier。","高","https://play.bohrium.com/","https://arxiv.org/abs/2612.10165"],
  [3,"DuplexWorld-Omni","Benchmark","Multimodal Agent / Full Duplex","Aryan Vijay Bhosale","UMD and Centific AI Research et al.","2026.12.09","实时音视频对话、工具调用与环境行动统一闭环","360 three-stage tasks across five simulated environments.","Streaming audio/video cues, distractors and tool execution; nine systems and 1,133 live-evaluation hours.","把听、看、说和行动放进同一实时任务。","按模态 cue、工具阶段、总成功和延迟分别判分。","高","https://duplexworld.github.io/omni","https://arxiv.org/abs/2612.14354"],
  [4,"RoboDeliberator","Benchmark","3D / Embodied AI","Yuanshuai Li","RoboDeliberator consortium","2026.12.07","分层测具身认知能力及其协调","240 interactive tasks; L0 basic, L1 controlled and 20 L2 coordinated tasks.","BEHAVIOR simulation, egocentric vision, shared mid-level actions, human references and trajectory failure labels.","区分单能力不足与多能力协调失败。","L0/L1/L2 分层，并将未验证完成单列为失败。","高",null,"https://arxiv.org/abs/2612.10561"],
  [5,"LiveCPR","Benchmark","Multimodal / Timely Correction","Di Wen","LiveCPR consortium","2026.12.07","只在 CPR 错误仍可见且可纠正时主动提醒","380 recordings and 18.1 hours; hospital subset has 84 sessions, 37 rescuers and 12.4 hours.","Time-windowed precision, recall and AP; temporal-logic Monitor verifies each rubric item online.","把提醒内容与提醒时机同时判分。","为 rubric 定义可见性、修复状态、严重性和截止时间。","高","https://github.com/Kratos-Wen/LiveCPR","https://arxiv.org/abs/2612.10144"],
  [6,"ELLSA-Bench","Benchmark","Embodied AI / Omnimodal Interaction","Renrui Zhang","CASIA, Tsinghua, Wuhan University and Hithink","2026.12.07","闭环人-场景-机器人全模态互动","40 atomic scenarios across four families and three interaction levels.","Scene-grounded plans synchronize dialogue, human behavior and robot actions; streaming and asynchronous baselines.","把并发说话、行动与打断恢复纳入具身评测。","用原子场景逐级组合，并将时间协调作为任务条件。","中高",null,"https://arxiv.org/abs/2612.11226"],
  [7,"MM-SkillBench","Benchmark","Agent / Multimodal Skill Routing","Siqi Wan","USTC and HiDream.ai","2026.12.10","从完整技能池检索视觉语义与执行约束","34,421 training samples, 500 evaluation queries and 13 categories.","Full-pool multimodal retrieval followed by fine-grained query-skill reranking.","技能库从文本说明扩展为视觉卡片与 schema。","视觉卡片、文本摘要和机器可读 schema 三层表示。","中高","https://github.com/HiDream-ai/MM-SkillRouter","https://arxiv.org/abs/2612.17174"],
  [8,"OmniRead","Benchmark","Coding Agent / Multimodal Representation","Yuanhao Ban","UCLA et al.","2026.12.09","以可执行程序统一表示多种模态","324 samples across five components: 50/50/100/100/24.","A reconstructor writes programs; a separate solver tests semantic, geometric and temporal sufficiency.","程序成为可运行、可检查的跨模态中间层。","重建 Agent 与解题 Agent 解耦，并在无源输入下执行重建。","中高","https://banyuanhao.github.io/OmniSyntax-Page/","https://arxiv.org/abs/2612.15424"],
  [9,"AutoResearch Arena","Benchmark","Agent / Auto-research","Jianbiao He","SUSTech et al.","2026.12.07","以证据链审计端到端计算研究","Five tasks, seven frameworks and four model configurations; 125/140 conditions produced valid scores.","Final artifacts, logged trajectories and six-dimensional process evidence with judge-agreement audits.","过程指标也需审计日志与测量偏差。","保留原生框架循环，联结产物、轨迹、报告和执行日志。","中高","https://github.com/agentos-openlab/researchclaweval-arena","https://arxiv.org/abs/2612.10395"],
];

const zh: DigestItem[] = rows.map(([rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,projectUrl,url]) => ({
  rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,...(projectUrl?{projectUrl}:{}),url,
}));
const en: DigestItem[] = zh.map((item) => ({...item}));

const data: DigestIssue = {
  slug:"w50",week:50,issue:18,year:2026,dateStart:"2026.12.07",dateEnd:"2026.12.13",
  theme:{zh:"隐藏验证、全双工闭环与可执行中间态",en:"Hidden verification, full-duplex loops and executable intermediate states"},
  observation:{zh:"本周高质量基准将隐藏 verifier、验证栈预算、实时发言时机和原生 harness 纳入核心变量；排行榜越来越像 Agent、环境与测量基础设施的联合结果。",en:"This week brings hidden verifiers, verification budgets, real-time intervention timing and native harnesses into the task definition, making leaderboard scores a joint product of agents, environments and measurement infrastructure.",quote:"Hidden × Live × Executable"},
  overview:{zh:[{count:3,title:"隐藏验证",text:"隔离输入与独立 verifier 防止可见反馈过拟合。"},{count:3,title:"全双工闭环",text:"边看、边听、边说、边行动，时机也计分。"},{count:3,title:"基础设施审计",text:"Harness、技能路由、日志和 verifier 成为评测对象。"}],en:[{count:3,title:"Hidden verification",text:"Isolated inputs and independent verifiers test generalization."},{count:3,title:"Full-duplex loops",text:"Perception, speech and action run concurrently with timing scores."},{count:3,title:"Infrastructure audits",text:"Harnesses, routing, logs and verifiers become evaluation targets."}]},
  items:{zh,en},
};

export default data as DigestIssue;
