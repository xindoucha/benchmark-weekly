import type { DigestIssue, DigestItem } from "../types";

type Row = [number,string,"Benchmark"|"Dataset",string,string,string,string,string,string,string,string,string,string,string|null,string];

const rows: Row[] = [
  [1,"SciProgramBench","Benchmark","Coding Agent / AI4Science","Yuyang Wu","Carnegie Mellon University et al.","2026.12.16","从空仓库重建真实科学软件并验证科学正确性","25 products, 1,886 capabilities and 32,708 hidden cases.","Up to six hours and 1,000 steps; hidden deterministic tests separate program behavior from scientific correctness.","揭示程序可运行但科学数值错误的静默失败。","把接口测试与独立真值、物理不变量和变形测试分层。","高",null,"https://arxiv.org/abs/2612.26678"],
  [2,"FEAL","Benchmark","Research Agent / Lab Safety","Renxiong Wang","Scale AI and 20+ research institutions","2026.12.15","测量、证据、故障识别与安全停止的实验室考试","90 experiment families, 64 instrument types and 2,317 instances per model.","Persistent virtual instruments, fixed budgets, expert-reviewed scorers and a separate 2,800-run safety audit.","停止或求助也可以是正确答案。","加入持久仪器状态、正常/故障对照和不可逆安全条件。","高","https://labs.scale.com/lab-first-exam","https://arxiv.org/abs/2612.25628"],
  [3,"ARC-AGI-3D","Benchmark","3D / Embodied AI","Haoyuan Chen","CUHK-Shenzhen, SIAT/CAS et al.","2026.12.17","从抽象目标到闭环 3D 执行","12 scenes, five domains, 48 tasks and 96 instruction variants.","High-Level and Native tracks separate cognitive decisions from low-level control; humans and ten agent configurations are compared.","同一任务用标准/抽象提示量化目标缺失造成的损失。","成对提示并分别报告探索恢复、执行损失和紧急响应。","高","https://github.com/Tulirous/ARC-AGI-3D","https://arxiv.org/abs/2612.28817"],
  [4,"WorldAtlas","Benchmark","World Model / 3D·4D","Juanxi Tian","OpenEnvision, NTU, NVIDIA et al.","2026.12.17","统一比较视频、3D/4D 与交互世界模型","5,000 world specifications, 960 memory inputs and 4,961 reference videos.","A shared next-state protocol scores quality, consistency, physics, control and long-horizon revisit memory.","统一协议让异构世界模型可按能力横向比较。","记录不支持控制，并把公共子集与完整榜单集分开。","高","https://openenvision.org/WorldAtlas","https://arxiv.org/abs/2612.29238"],
  [5,"AS1Bench","Benchmark","Agent / Decision Model","Zifei Shan","Tencent","2026.12.14","覆盖 Agent 生命周期的快速局部决策","15,696 text items across eight domains and 80 tasks.","Categorical, binary and ordinal decisions cover skill selection, memory relevance, verification, grading and safety.","把轨迹节点级决策做成低成本可回放回归集。","独立测检索、验证、反思和停止触发。","高","https://huggingface.co/datasets/tencent/AS1Bench","https://arxiv.org/abs/2612.22634"],
  [6,"4DCodeArena","Benchmark","Coding Agent / 4D World","Zheng Jiang","Tsinghua University","2026.12.14","用 Blender 程序重建并延续可编辑 4D 世界","158 tasks and 4,233 graded atomic checks.","Isolated four-hour builds; deterministic Blender checks plus a fixed multi-view visual judge score construction and transition.","从视频外观转向可执行世界状态。","分开检查构建、状态延续、跨视角和物理因果。","中高",null,"https://arxiv.org/abs/2612.22564"],
  [7,"RAC-NavBench","Benchmark","Embodied AI / Social Navigation","Mengyang Li","ShanghaiTech and Shanghai Innovation Institute et al.","2026.12.17","抵达、避碰与规则遵从的实时社交导航","32 scenes, 269 routes, 15.8 km and 1,614 episodes.","Closed-loop PointGoal/VLN under three crowd loads; paused and real-time execution are scored separately.","模型思考时是否暂停环境会大幅改变安全成绩。","强制报告 real-time/paused，并追踪碰撞责任。","中高","https://rac-nav.github.io/","https://arxiv.org/abs/2612.28726"],
  [8,"StatValidBench","Benchmark","Data Agent / Statistical Validity","Liang You","University of Pittsburgh et al.","2026.12.16","验证统计结论是否真正受到数据支持","72 controlled simulation tasks and 20 public-data tasks.","Executable answer keys and expert-confirmed public tasks link context, analysis, evidence and final claim.","代码成功不等于结论成立。","采用 context-target-analysis-evidence-claim 链式验收。","中高","https://github.com/liangyou03/StatValidBench","https://arxiv.org/abs/2612.26972"],
  [9,"DataAmbigBench","Benchmark","Data Agent / Ambiguity","Ruyu Li","Affiliation not stated on arXiv page","2026.12.15","识别数据分析问题中的隐含口径","1,600 ambiguous queries and 4,462 interpretation-answer pairs.","Detection, condition-given answering and open end-to-end resolution across eight ambiguity dimensions.","避免模型默默选口径后给出精确但误导的答案。","先枚举缺失条件，再分别计算所有合法解释。","中高","https://github.com/Ruyu-Li/DataAmbigBench","https://arxiv.org/abs/2612.24662"],
];

const zh: DigestItem[] = rows.map(([rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,projectUrl,url]) => ({
  rank,name,kind,area,author,org,published,summary,scale,evaluation,why,takeaway,attention,...(projectUrl?{projectUrl}:{}),url,
}));
const en: DigestItem[] = zh.map((item) => ({...item}));

const data: DigestIssue = {
  slug:"w51",week:51,issue:19,year:2026,dateStart:"2026.12.14",dateEnd:"2026.12.20",
  theme:{zh:"领域真值、安全停止与可执行世界",en:"Domain truth, safe stopping and executable worlds"},
  observation:{zh:"本周评测明显从最终成功率转向证据链：代码是否科学正确、实验是否应停止、分析口径是否明确、世界状态是否可执行，开始成为独立评分对象。",en:"This week shifts from final success rates to evidence chains: scientific correctness, safe stopping, explicit analytical assumptions and executable world states become first-class metrics.",quote:"Truth × Safety × Executability"},
  overview:{zh:[{count:3,title:"领域真值",text:"程序、统计结论与实验读数必须由独立证据支持。"},{count:3,title:"安全停止",text:"证据不足、歧义或危险出现时，停止和求助可获正确判分。"},{count:3,title:"可执行世界",text:"3D/4D 评测转向可运行状态、实时环境与长期一致性。"}],en:[{count:3,title:"Domain truth",text:"Programs, claims and readings need independent evidence."},{count:3,title:"Safe stopping",text:"Stopping or escalating can be correct under risk or ambiguity."},{count:3,title:"Executable worlds",text:"3D/4D evaluation shifts to runnable state and real time."}]},
  items:{zh,en},
};

export default data as DigestIssue;
