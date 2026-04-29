import { useEffect, useMemo, useState } from "react";
import { Activity, BatteryCharging, BrainCircuit, CheckCircle2, ClipboardCheck, Gauge, GitBranch, GraduationCap, Loader2, Network, ShieldCheck, Sparkles, Wrench } from "lucide-react";
import { getCatalog, runFullPipeline } from "./api";
import type { CatalogResponse, FullWorkflowResult, TeachingScenario } from "./types";

const levelOptions = [
  { value: "foundation", label: "基础薄弱型" },
  { value: "mixed", label: "差异混合型" },
  { value: "advanced", label: "能力提升型" }
] as const;

function numberFormat(value: number) { return new Intl.NumberFormat("zh-CN").format(value); }

function Card(props: { title?: string; icon?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={`card ${props.className ?? ""}`}>{(props.title || props.icon) && <div className="card-title">{props.icon}{props.title && <h2>{props.title}</h2>}</div>}{props.children}</section>;
}

function Metric(props: { label: string; value: string; note?: string; icon: React.ReactNode }) {
  return <div className="metric"><div className="metric-icon">{props.icon}</div><div><strong>{props.value}</strong><span>{props.label}</span>{props.note && <em>{props.note}</em>}</div></div>;
}

function PillList({ items }: { items: string[] }) {
  return <div className="pill-list">{items.map((item) => <span className="pill" key={item}>{item}</span>)}</div>;
}

function AgentTrace({ result }: { result: FullWorkflowResult }) {
  return <div className="agent-grid">{Object.values(result.outputs).map((agent, index) => <div className="agent-card" key={agent.agentId}><div className="agent-step">{String(index + 1).padStart(2, "0")}</div><h3>{agent.agentName}</h3><p>{agent.summary}</p><div className="trace-mini">{agent.reasoningTrace.slice(0, 2).map((step) => <div key={`${agent.agentId}-${step.stage}`}><strong>{step.stage}</strong><span>{step.output}</span></div>)}</div></div>)}</div>;
}

function ResultView({ result }: { result: FullWorkflowResult }) {
  const { outputs } = result;
  return <div className="results">
    <Card title="项目影响力与闭环成果" icon={<Sparkles size={20} />}>
      <div className="metrics-grid">
        <Metric label="在线课程活动量" value={`${numberFormat(result.impactSummary.courseActivityCount)} 次`} note="来自现有课程基础" icon={<Activity size={22} />} />
        <Metric label="预估节省教师时间" value={`${result.impactSummary.estimatedTeacherTimeSavedMinutes} 分钟/轮`} note="备课+批改+学情分析" icon={<Gauge size={22} />} />
        <Metric label="可复用资源" value={`${result.impactSummary.reusableAssets} 项`} note="教案、任务、量规、补练" icon={<GitBranch size={22} />} />
        <Metric label="反馈周期" value="当天反馈" note={result.impactSummary.feedbackLatency} icon={<ClipboardCheck size={22} />} />
      </div>
      <PillList items={result.impactSummary.applicationValue} />
    </Card>

    <Card title="多 Agent 协作链路" icon={<Network size={20} />}><AgentTrace result={result} /></Card>

    <div className="two-col">
      <Card title="核心痛点与目标链" icon={<BrainCircuit size={20} />}>
        <ul className="clean-list">{outputs.courseAnalysis.output.corePainPoints.map((item) => <li key={item}>{item}</li>)}</ul>
        <div className="objective-chain">{outputs.courseAnalysis.output.objectiveChain.map((item) => <div key={item.level}><strong>{item.level}</strong><span>{item.description}</span><em>{item.evidence}</em></div>)}</div>
      </Card>
      <Card title="项目化教学流程" icon={<GraduationCap size={20} />}>
        <h3 className="sub-heading">{outputs.lessonPlan.output.title}</h3>
        <div className="timeline">{outputs.lessonPlan.output.projectFlow.map((phase) => <div className="timeline-item" key={phase.phase}><strong>{phase.phase}</strong><span>{phase.durationMinutes} 分钟</span><p>{phase.aiSupport}</p></div>)}</div>
      </Card>
    </div>

    <div className="two-col">
      <Card title="分层实训任务" icon={<Wrench size={20} />}>
        {outputs.trainingTasks.output.tasks.map((task) => <div className="task" key={task.level}><strong>{task.level}</strong><h3>{task.title}</h3><p>{task.description}</p><PillList items={task.deliverables} /></div>)}
      </Card>
      <Card title="长链诊断推理" icon={<BatteryCharging size={20} />}>
        <div className="case-title"><strong>{outputs.diagnosis.output.case.title}</strong><span>{outputs.diagnosis.output.case.dtcs.join(" / ")}</span></div>
        <div className="diagnosis-chain">{outputs.diagnosis.output.visibleReasoningChain.map((step) => <div key={step.step}><b>{step.step}</b><div><strong>{step.focus}</strong><p>{step.finding}</p><em>{step.nextAction}</em></div></div>)}</div>
        <div className="warning"><ShieldCheck size={18} />{outputs.diagnosis.output.case.safetyWarning}</div>
      </Card>
    </div>

    <div className="two-col">
      <Card title="评价量规" icon={<ClipboardCheck size={20} />}>
        <div className="rubric">{outputs.assessment.output.rubric.map((item) => <div key={item.dimension}><strong>{item.dimension}</strong><span>{item.score} 分</span><p>{item.criteria}</p></div>)}</div>
      </Card>
      <Card title="学情画像与个性化补练" icon={<Activity size={20} />}>
        <div className="analytics-row"><Metric label="样本人数" value={`${outputs.analytics.output.sampleSize} 人`} icon={<GraduationCap size={20} />} /><Metric label="平均测验" value={`${outputs.analytics.output.averages.quizScore} 分`} icon={<CheckCircle2 size={20} />} /></div>
        <h3 className="sub-heading">高频薄弱技能</h3><PillList items={outputs.analytics.output.weakSkillRanking.map((item) => `${item.skill} ×${item.count}`)} />
        <h3 className="sub-heading">风险学生干预</h3><ul className="clean-list">{outputs.analytics.output.riskStudents.map((item) => <li key={item.name}><strong>{item.name}：</strong>{item.intervention}</li>)}</ul>
      </Card>
    </div>

    <Card title="质检审核" icon={<CheckCircle2 size={20} />}>
      <div className="quality-score">{outputs.qualityReview.output.score}<span>/100</span></div>
      <div className="quality-grid">{outputs.qualityReview.output.checks.map((check) => <div className="quality-item" key={check.item}><strong>{check.item}</strong><span className={check.status === "通过" ? "ok" : "todo"}>{check.status}</span><p>{check.comment}</p></div>)}</div>
    </Card>
  </div>;
}

export function App() {
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [scenario, setScenario] = useState<TeachingScenario | null>(null);
  const [result, setResult] = useState<FullWorkflowResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getCatalog().then((data) => { setCatalog(data); setScenario(data.defaultScenario); return runFullPipeline(data.defaultScenario); }).then(setResult).catch((err: unknown) => setError(err instanceof Error ? err.message : String(err)));
  }, []);

  const filteredCases = useMemo(() => {
    if (!catalog || !scenario) return [];
    return catalog.faultCases.filter((item) => item.moduleId === scenario.courseModuleId);
  }, [catalog, scenario]);

  async function handleRun() {
    if (!scenario) return;
    setLoading(true); setError(null);
    try { setResult(await runFullPipeline(scenario)); } catch (err) { setError(err instanceof Error ? err.message : String(err)); } finally { setLoading(false); }
  }

  if (!catalog || !scenario) return <div className="boot"><Loader2 className="spin" /> 正在加载智驱新能项目...</div>;

  return <main>
    <header className="hero">
      <div className="hero-content">
        <div className="hero-kicker"><Sparkles size={18} /> AI + 新能源汽车技术专业</div>
        <h1>{catalog.project.name}</h1><p>{catalog.project.slogan}</p>
        <div className="hero-actions"><a href={catalog.project.courseUrl} target="_blank" rel="noreferrer">查看现有课程</a><button onClick={handleRun} disabled={loading}>{loading ? <Loader2 className="spin" size={18} /> : <BrainCircuit size={18} />}运行多 Agent 闭环</button></div>
      </div>
      <div className="hero-panel">
        <Metric label="课程活动量" value={`${numberFormat(catalog.project.courseActivityCount)} 次`} icon={<Activity size={22} />} />
        <Metric label="专业方向" value={catalog.project.major} icon={<GraduationCap size={22} />} />
        <Metric label="项目仓库建议" value={catalog.project.githubRepoSuggestion} icon={<GitBranch size={22} />} />
      </div>
    </header>

    <section className="config-panel">
      <label>课程模块<select value={scenario.courseModuleId} onChange={(event) => { const moduleId = event.target.value; const firstCase = catalog.faultCases.find((item) => item.moduleId === moduleId); setScenario({ ...scenario, courseModuleId: moduleId, selectedFaultCaseId: firstCase?.id }); }}>{catalog.courseModules.map((module) => <option value={module.id} key={module.id}>{module.name}</option>)}</select></label>
      <label>教学主题<input value={scenario.topic} onChange={(event) => setScenario({ ...scenario, topic: event.target.value })} /></label>
      <label>目标任务<input value={scenario.targetTask} onChange={(event) => setScenario({ ...scenario, targetTask: event.target.value })} /></label>
      <label>班级<input value={scenario.className} onChange={(event) => setScenario({ ...scenario, className: event.target.value })} /></label>
      <label>学生层次<select value={scenario.studentLevel} onChange={(event) => setScenario({ ...scenario, studentLevel: event.target.value as TeachingScenario["studentLevel"] })}>{levelOptions.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}</select></label>
      <label>故障案例<select value={scenario.selectedFaultCaseId ?? ""} onChange={(event) => setScenario({ ...scenario, selectedFaultCaseId: event.target.value })}>{filteredCases.map((item) => <option value={item.id} key={item.id}>{item.title}</option>)}</select></label>
    </section>

    {error && <div className="error">{error}</div>}
    {result && <ResultView result={result} />}
  </main>;
}
