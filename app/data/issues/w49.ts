import type { DigestIssue, DigestItem } from "../types";

type Row = [number,string,"Benchmark"|"Dataset",string,string,string,string,string,string,string,string,string,string,string|null,string];

const rows: Row[] = [
  [1,"EnterpriseSim","Benchmark","Agent / Transactional Reliability","Dolly Sah","EnterpriseSim author team","2026.12.01","并发、超时与共享状态下的企业写操作可靠性","83 tasks across six departments: 30 single-incident and 53 multi-hazard.","PostgreSQL gym, four live workers, SQL invariants and deterministic replay; no LLM judge.","把生产事务风险变成可复现实验。","业务意图、全局不变量与提交门分开判分。","高",null,"https://arxiv.org/abs/2612.01881"],
  [2,"WBench-Long","Benchmark","World Models / Long Interaction","Kaining Ying","Meituan LongCat","2026.12.03","从一分钟到一小时测试交互世界模型的一致性","840 sessions across 120 environments, from one minute to one hour.","Inverse-action scripts, motion estimates, gated revisit tests and human validation.","把长生成与长记忆分开测量。","按时长切片并设置远近重访。","高","https://meituan-longcat.github.io/WBench/long/","https://arxiv.org/abs/2612.05396"],
  [3,"EmbodiVerse","Benchmark","Embodied AI / Open World","Chengyang Li","EmbodiVerse consortium / NVIDIA GEAR et al.","2026.12.02","未知机器人形态与部署故障下的通用物理智能","1,000 tasks across 143 embodiments; nested 100/500 subsets.","Real-to-sim tasks with missing configuration, sensor faults and actuator faults.","把陌生形态和故障纳入核心任务。","使用 nominal/fault 配对并区分安全失败。","高","https://embodiverse.github.io","https://arxiv.org/abs/2612.04362"],
  [4,"GameStation","Benchmark","Multimodal Agent / Games","Xiaoran Shang","GameStation consortium","2026.12.03","现代游戏中的长时多模态 Agent","130 tasks across nine games.","GameStationHarness supports hundreds or thousands of rounds with fine-grained scores and cost logs.","同时评模型与 harness。","保存中间里程碑、每轮成本与环境状态。","高",null,"https://arxiv.org/abs/2612.05164"],
  [5,"WorldOlympiad 2.0","Benchmark","Embodied AI / Continuous Action","Chengzhi Wang","Zhejiang University, Alibaba and Monash et al.","2026.12.01","从 RGB 视频评估连续机器人动作","1,100 cases; main study runs five models on 500 cases each.","CAE scores path fidelity and time-aligned velocity in a self-evolving harness.","跨采样率评估连续动作。","路径与速度分项评分并保留轨迹回放。","高","https://alibaba-damo-academy.github.io/WorldOlympiad/","https://arxiv.org/abs/2611.41757"],
  [6,"SniffQA","Benchmark","Vision-Olfaction-Language","Like Liu","NTU EmPACT Lab","2026.12.01","真实电子鼻信号驱动的多模态问答","30K questions, 16 tasks, 4,596 images and 111 odor mixtures.","Accuracy on standard, held-out-mixture and visual-corruption sets; questions are human reviewed.","扩展多模态评测到嗅觉。","先固定传感器证据再写题，控制跨模态必要性。","中高","https://empactlab.github.io/SniffQA/","https://arxiv.org/abs/2612.02438"],
  [7,"PrevisWorld","Benchmark","Coding Agent / 3D Video","Chenxing Jiang","Alibaba Tongyi Lab et al.","2026.12.01","通过三级 3D 预演评估 Agentic 视频创作","205 tasks with text, image and video inputs across three proxy levels.","Evidence-grounded scoring traces proxy correctness, conditioning fidelity, realism and final fulfillment.","沿 3D 构建到视频生成逐级归因。","同一目标设置多级可执行中间表示。","高","https://github.com/PrevisWorld/PrevisWorld","https://arxiv.org/abs/2612.02018"],
  [8,"RePin","Benchmark","Multimodal / Instance Persistence","Wenqi Jia","UIUC","2026.12.01","场景变化后的实例识别、位置跟踪与方向估计","5,669 questions and 20,653 question-reference combinations.","Matched-instance, post-move state and joint correctness; human-reviewed questions.","把实例持续性从类别识别中拆出。","同类硬负例、移动前后配对与联合正确率。","中高","https://vjwq.github.io/RePin/","https://arxiv.org/abs/2612.01173"],
  [9,"LiveCraft","Benchmark","Agent / Real-time Open World","Chengxing Xie","Tsinghua CoAI and Ant Group","2026.11.30","环境持续运行时的 Minecraft 长程视觉 Agent","Eight survival stages, one continuous mainline and 70 community maps.","Screen-RT keyboard/mouse interaction with an independent world-state verifier.","将推理延迟变成可测的实时成本。","环境时钟与 Agent 解耦，使用外置状态验证器。","中高","https://livecraft-benchmark.github.io/","https://arxiv.org/abs/2611.40397"],
];

const zh: DigestItem[] = rows.map(([rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,projectUrl,url]) => ({
  rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,...(projectUrl?{projectUrl}:{}),url,
}));

const enCopy: Array<[string, string, string, string]> = [
  ["Tests the reliability of enterprise write operations under concurrency, timeouts, and shared state.","Turns production transaction risks into reproducible experiments.","Score business intent, global invariants, and pre-commit checks separately.","High"],
  ["Tests interactive world-model consistency from one minute to one hour.","Measures long-duration generation and long-term memory separately.","Group results by duration and compare revisits after short and long intervals.","High"],
  ["Tests general physical intelligence across unfamiliar robot embodiments and deployment faults.","Makes unfamiliar embodiments and faults part of the core evaluation.","Pair normal and fault conditions, and report safety failures separately.","High"],
  ["Tests long-horizon multimodal agents in modern games.","Evaluates the model and its harness together.","Record intermediate milestones, per-turn cost, and environment state.","High"],
  ["Evaluates continuous robot actions from RGB video.","Makes it possible to score continuous actions across sampling rates.","Score path and velocity separately, and retain trajectory replays.","High"],
  ["Uses electronic-nose signals for multimodal question answering.","Extends multimodal evaluation to olfaction.","Fix the sensor evidence before writing questions, and check whether each modality is necessary.","Medium–high"],
  ["Uses three levels of 3D previsualization to evaluate agentic video creation.","Helps trace failures from 3D construction to video generation.","Give each goal several levels of executable intermediate representations.","High"],
  ["Tests instance recognition, location tracking, and orientation after scene changes.","Measures instance persistence separately from category recognition.","Use hard negatives from the same class, pair states before and after movement, and measure joint correctness.","Medium–high"],
  ["Tests long-horizon visual agents in Minecraft while the world keeps running.","Makes inference latency measurable as a real-time cost.","Keep the environment clock independent of the agent, and score progress with an external state verifier.","Medium–high"],
];

const en: DigestItem[] = zh.map((item, index) => {
  const [summary, why, takeaway, attention] = enCopy[index];
  return { ...item, summary, why, takeaway, attention };
});

const data: DigestIssue = {
  slug:"w49",week:49,issue:17,year:2026,dateStart:"2026.11.30",dateEnd:"2026.12.06",
  theme:{zh:"从最终成功率走向可执行、可回放、可诊断的长时评测",en:"From final success to executable, replayable and diagnosable long-horizon evaluation"},
  observation:{zh:"本周高质量基准把并发、实时流逝、硬件故障与未见传感器组合直接纳入任务定义；SQL 不变量、连续轨迹和可执行中间态使失败定位更可靠。",en:"This week brings concurrency, real-time progression, hardware faults and unseen sensor mixtures into the task definition, while invariants, trajectories and executable intermediate states improve diagnosis.",quote:"Executable × Long-horizon × Diagnosable"},
  overview:{zh:[{count:3,title:"过程判分",text:"不变量、里程碑和证据链替代单一成功率。"},{count:3,title:"长时一致性",text:"评测跨度扩到一小时与数千交互轮。"},{count:3,title:"主动扰动",text:"并发、故障和分布外传感器进入任务定义。"}],en:[{count:3,title:"Process scoring",text:"Invariants, milestones and evidence chains complement final success."},{count:3,title:"Long-horizon",text:"Evaluation extends to one hour and thousands of rounds."},{count:3,title:"Active perturbations",text:"Concurrency, faults and out-of-distribution sensing become core tasks."}]},
  items:{zh,en},
};

export default data as DigestIssue;
