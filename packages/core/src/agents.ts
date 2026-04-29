import { projectProfile, studentProfiles } from "./knowledge.js";
import type { AgentResult, AssessmentOutput, CourseAnalysisOutput, DiagnosisOutput, LearningAnalyticsOutput, LessonPlanOutput, QualityReviewOutput, TeachingScenario, TrainingTasksOutput } from "./types.js";
import { average, countBy, findFaultCase, findModule, levelLabel, makeTrace, minutesByLevel } from "./utils.js";

abstract class BaseAgent<T> {
  abstract readonly agentId: string;
  abstract readonly agentName: string;
  abstract readonly role: string;
  abstract run(scenario: TeachingScenario, context?: Record<string, unknown>): AgentResult<T>;
  protected result(summary: string, output: T, reasoningTrace: AgentResult<T>["reasoningTrace"], metrics: AgentResult<T>["metrics"] = {}): AgentResult<T> {
    return { agentId: this.agentId, agentName: this.agentName, role: this.role, summary, reasoningTrace, output, metrics };
  }
}

export class CourseAnalysisAgent extends BaseAgent<CourseAnalysisOutput> {
  readonly agentId = "course-analysis-agent";
  readonly agentName = "课程解析 Agent";
  readonly role = "解析课程标准、岗位任务、1+X 证书与竞赛要求，形成可教学、可实训、可评价的能力链。";
  run(scenario: TeachingScenario): AgentResult<CourseAnalysisOutput> {
    const module = findModule(scenario.courseModuleId);
    const output: CourseAnalysisOutput = {
      module,
      corePainPoints: [
        `${module.name} 涉及高压安全、结构原理、数据判读和维修流程，知识点分散且技术更新快。`,
        "学生基础差异明显，统一任务容易导致基础学生跟不上、能力强学生吃不饱。",
        "故障诊断需要从现象、DTC、数据流、检测步骤到结论形成连续推理，传统讲授难以训练完整排故链。",
        "实训报告批改与过程评价耗时长，教师难以及时发现班级共性短板并安排补练。"
      ],
      objectiveChain: [
        { level: "knowledge", description: `说清 ${module.knowledgePoints.slice(0, 3).join("、")} 的结构原理与信号逻辑。`, evidence: "课堂测验、概念图、关键术语解释" },
        { level: "skill", description: `能完成 ${module.skillPoints.slice(0, 3).join("、")} 等规范操作。`, evidence: "实训过程记录、工具使用照片、检测数据表" },
        { level: "application", description: `能围绕“${scenario.targetTask}”建立故障树并选择合理检测路径。`, evidence: "故障诊断报告、排故流程图、复测结论" },
        { level: "innovation", description: "能对典型案例进行迁移分析，提出安全、规范、可复核的优化建议。", evidence: "小组复盘、案例改编、同伴互评" }
      ],
      jobTaskMapping: module.typicalTasks.map((task, index) => ({ jobTask: task, requiredSkills: module.skillPoints.slice(index % 2, index % 2 + 3), assessmentEvidence: `提交 ${task} 的检测记录、故障判断依据和安全复核清单。` })),
      resourceNeeds: ["课程标准与人才培养方案结构化知识库", "企业典型维修工单与实训台故障案例", "高压安全操作清单与评分量规", "学生学习行为、作业和实训报告数据"]
    };
    return this.result(`已将 ${module.name} 转换为“知识—技能—应用—创新”的教学目标链。`, output, [
      makeTrace("定位课程模块", [scenario.courseModuleId, scenario.topic], "匹配课程模块与典型工作任务", `命中 ${module.name}`),
      makeTrace("分析教学痛点", module.typicalTasks, "对照高职理实一体化教学场景", "识别出资源更新、分层实训、诊断推理、评价反馈四类核心痛点"),
      makeTrace("构建能力链", module.skillPoints, "按岗课赛证要求拆解目标", "形成四级目标链和岗位任务映射")
    ], { knowledgePoints: module.knowledgePoints.length, skillPoints: module.skillPoints.length, jobTasks: module.typicalTasks.length });
  }
}

export class TeachingDesignAgent extends BaseAgent<LessonPlanOutput> {
  readonly agentId = "teaching-design-agent";
  readonly agentName = "教学设计 Agent";
  readonly role = "生成项目化教案、课堂流程、教学资源与 AI 支撑点。";
  run(scenario: TeachingScenario, context?: Record<string, unknown>): AgentResult<LessonPlanOutput> {
    const courseAnalysis = context?.courseAnalysis as CourseAnalysisOutput | undefined;
    const module = courseAnalysis?.module ?? findModule(scenario.courseModuleId);
    const totalMinutes = scenario.lessonHours * 45;
    const output: LessonPlanOutput = {
      title: `${scenario.topic}：${scenario.targetTask} 项目化教学设计`, lessonHours: scenario.lessonHours,
      teachingGoals: (courseAnalysis?.objectiveChain ?? []).map((objective) => objective.description),
      projectFlow: [
        { phase: "任务导入与岗位情境", durationMinutes: Math.max(10, Math.round(totalMinutes * 0.12)), teacherAction: "展示企业维修工单、车辆现象和安全风险，明确本次任务成果。", studentAction: "识别故障现象，提出初步假设，完成安全风险预判。", aiSupport: "生成岗位情境、任务书、预习问题和安全提醒。" },
        { phase: "知识建构与流程推演", durationMinutes: Math.max(20, Math.round(totalMinutes * 0.22)), teacherAction: "讲解关键结构、信号逻辑和诊断流程，示范故障树构建方法。", studentAction: "完成原理图标注、DTC 解释和检测路径排序。", aiSupport: "根据学生答案追问薄弱点，输出可视化诊断流程。" },
        { phase: "分组实训与数据采集", durationMinutes: Math.max(40, Math.round(totalMinutes * 0.38)), teacherAction: "巡回指导，重点纠正高压安全、仪表量程和记录规范。", studentAction: "按任务单完成检测，记录数据、照片和异常现象。", aiSupport: "实时核对操作清单，提示缺失数据和可能的下一步检测。" },
        { phase: "诊断复盘与报告生成", durationMinutes: Math.max(25, Math.round(totalMinutes * 0.2)), teacherAction: "组织小组汇报，对关键证据和结论进行追问。", studentAction: "提交诊断报告，说明证据链、结论与安全复核。", aiSupport: "按评分量规生成结构化反馈和个性化补练建议。" },
        { phase: "拓展迁移与课后补练", durationMinutes: Math.max(10, totalMinutes - Math.round(totalMinutes * 0.92)), teacherAction: "布置变式案例与线上讨论，沉淀优秀报告样例。", studentAction: "完成错因订正和拓展案例分析。", aiSupport: "按学生薄弱点推送不同难度的训练任务。" }
      ],
      teachingResources: [`${module.course} 课程标准与在线课程资源`, `${projectProfile.courseUrl}（课程活动量 ${projectProfile.courseActivityCount} 次）`, "实训台、诊断仪、万用表、绝缘防护工具", "企业维修手册、DTC 说明、评分量规和报告模板"]
    };
    return this.result(`已生成 ${scenario.lessonHours} 学时的项目化教学流程，突出“做中学、诊中学、评中改”。`, output, [
      makeTrace("承接目标链", courseAnalysis?.objectiveChain.map((item) => item.description) ?? [module.name], "将目标映射到课堂阶段", "形成五阶段教学流"),
      makeTrace("匹配学生层次", [levelLabel(scenario.studentLevel)], "调整讲解、实训和复盘时间占比", "兼顾基础补强和能力提升"),
      makeTrace("嵌入 AI 支撑点", ["任务书", "追问", "报告反馈", "补练"], "把 Agent 能力放入教学闭环", "形成可演示的 AI 教学流程")
    ], { lessonHours: scenario.lessonHours, phases: output.projectFlow.length, resources: output.teachingResources.length });
  }
}

export class TrainingTaskAgent extends BaseAgent<TrainingTasksOutput> {
  readonly agentId = "training-task-agent";
  readonly agentName = "实训任务 Agent";
  readonly role = "根据学生层次生成分层任务、交付物、安全清单与教师巡检要点。";
  run(scenario: TeachingScenario): AgentResult<TrainingTasksOutput> {
    const module = findModule(scenario.courseModuleId);
    const output: TrainingTasksOutput = {
      differentiationLogic: `面向${levelLabel(scenario.studentLevel)}班级，采用“基础保底、提升达标、挑战拔高”的分层策略，所有层级均先通过高压安全门槛。`,
      tasks: [
        { level: "基础任务", title: `${module.name} 安全检查与关键数据读取`, description: `完成 ${module.skillPoints.slice(0, 2).join("、")}，能解释检测数据是否正常。`, deliverables: ["安全检查表", "原始检测数据表", "关键部件标注图"], safetyChecks: module.safetyNotes.slice(0, 3), estimatedMinutes: minutesByLevel(scenario.studentLevel, 35) },
        { level: "提升任务", title: `${scenario.targetTask} 标准排故流程`, description: "根据故障现象、DTC 和数据流，建立至少三层故障树并完成分段检测。", deliverables: ["故障树", "检测流程记录", "阶段性结论"], safetyChecks: module.safetyNotes, estimatedMinutes: minutesByLevel(scenario.studentLevel, 55) },
        { level: "挑战任务", title: `${scenario.targetTask} 变式案例复盘与优化`, description: "对比相似故障，说明不同证据对诊断路径的影响，并提出流程优化建议。", deliverables: ["变式案例分析", "优化后的排故路径", "小组答辩 PPT 提纲"], safetyChecks: [...module.safetyNotes, "复测结论需由组长与教师双确认"], estimatedMinutes: minutesByLevel(scenario.studentLevel, 45) }
      ],
      teacherChecklist: ["是否完成断电、验电、放电等待和个人防护", "检测仪表量程、表笔位置和测量对象是否正确", "学生是否能说明每一步检测的目的，而不是机械操作", "诊断结论是否由至少两类证据支撑", "报告是否包含原始数据、判断依据、复测结果和安全复核"]
    };
    return this.result("已生成三层分层实训任务，突出安全门槛、过程证据和能力递进。", output, [
      makeTrace("识别任务边界", [scenario.targetTask, module.name], "拆成安全、检测、诊断、复盘四类子任务", "形成基础/提升/挑战三级任务"),
      makeTrace("嵌入安全规范", module.safetyNotes, "将安全项放入每个任务的准入条件", "确保新能源汽车高压实训可控"),
      makeTrace("定义交付证据", ["数据表", "故障树", "报告", "答辩"], "让每个任务都可评价、可追溯", "支持后续自动批改与学情分析")
    ], { taskLevels: output.tasks.length, safetyChecks: module.safetyNotes.length, estimatedTotalMinutes: output.tasks.reduce((sum, task) => sum + task.estimatedMinutes, 0) });
  }
}

export class FaultDiagnosisAgent extends BaseAgent<DiagnosisOutput> {
  readonly agentId = "fault-diagnosis-agent";
  readonly agentName = "故障诊断 Agent";
  readonly role = "把故障现象、DTC、数据流和检测步骤串联成可教学的显性诊断推理链。";
  run(scenario: TeachingScenario): AgentResult<DiagnosisOutput> {
    const faultCase = findFaultCase(scenario.selectedFaultCaseId, scenario.courseModuleId);
    const hypotheses = faultCase.possibleCauses.map((cause, index) => ({ cause, probability: Math.max(0.18, Math.round((0.46 - index * 0.08) * 100) / 100), evidence: index === 0 ? "与主要症状和首要异常数据最匹配" : `需要通过 ${faultCase.recommendedChecks[index] ?? "补充检测"} 进一步排除` }));
    const output: DiagnosisOutput = {
      case: faultCase,
      visibleReasoningChain: [
        { step: 1, focus: "确认故障是否真实存在", finding: `症状包括：${faultCase.symptoms.join("；")}。`, nextAction: "记录仪表提示与诊断仪连接状态，避免只凭单一现象判断。" },
        { step: 2, focus: "读取 DTC 与冻结帧", finding: `当前 DTC：${faultCase.dtcs.join("；")}。`, nextAction: "把 DTC 映射到系统边界，确定先查低压/通信/互锁/高压哪一段。" },
        { step: 3, focus: "对照关键数据流", finding: Object.entries(faultCase.measuredData).map(([key, value]) => `${key}=${value}`).join("；"), nextAction: "找出与正常值偏离最大的信号，作为优先检测点。" },
        { step: 4, focus: "分段检测并排除假设", finding: `建议检测：${faultCase.recommendedChecks.join("；")}。`, nextAction: "每排除一个假设都要写明证据，避免跳步换件。" },
        { step: 5, focus: "复测与结论闭环", finding: faultCase.expectedConclusion, nextAction: "清除故障码并复测，确认故障不再出现后提交报告。" }
      ],
      hypotheses,
      conclusion: faultCase.expectedConclusion,
      studentGuidanceQuestions: ["哪个数据最能证明故障系统边界？为什么？", "如果第一假设被排除，下一步应检测哪里？", "本案例中哪些操作属于高压安全红线？", "你的诊断结论是否经过复测验证？"]
    };
    return this.result(`已生成“现象—DTC—数据—检测—复测”的长链诊断推理示例：${faultCase.title}。`, output, [
      makeTrace("收集证据", [...faultCase.symptoms, ...faultCase.dtcs], "合并故障现象和诊断码", "确定优先诊断系统边界"),
      makeTrace("构建假设", faultCase.possibleCauses, "按证据匹配度排序可能原因", "输出可排除的故障假设列表"),
      makeTrace("规划检测", faultCase.recommendedChecks, "从低风险、低成本、高证据价值步骤开始", "形成分段检测路径"),
      makeTrace("闭环验证", [faultCase.expectedConclusion], "要求清码、复测和报告证据链", "避免只换件不诊断")
    ], { dtcCount: faultCase.dtcs.length, hypothesisCount: hypotheses.length, reasoningSteps: output.visibleReasoningChain.length });
  }
}

export class AssessmentAgent extends BaseAgent<AssessmentOutput> {
  readonly agentId = "assessment-agent";
  readonly agentName = "批改评价 Agent";
  readonly role = "生成可量化评分量规，并对实训报告、检测流程和结论证据给出结构化反馈。";
  run(scenario: TeachingScenario): AgentResult<AssessmentOutput> {
    const module = findModule(scenario.courseModuleId);
    const output: AssessmentOutput = {
      rubric: [
        { dimension: "高压安全与规范操作", score: 20, criteria: "完整执行防护、断电、验电、放电等待、警示标识与双人复核。" },
        { dimension: "检测流程与工具使用", score: 20, criteria: "检测顺序合理，仪表量程正确，能说明每一步检测目的。" },
        { dimension: "数据记录与证据链", score: 20, criteria: "原始数据完整，能将 DTC、数据流、实测值与判断依据对应。" },
        { dimension: "故障诊断结论", score: 25, criteria: "结论由多项证据支撑，排除过程清晰，完成清码与复测。" },
        { dimension: "报告表达与复盘改进", score: 15, criteria: "报告结构规范，能总结错因、风险点和改进措施。" }
      ],
      feedbackTemplate: `你在“${scenario.targetTask}”任务中的优势是：{strengths}。需要改进的是：{weaknesses}。下一次请重点补充 {missingEvidence}，并严格按照 ${module.safetyNotes[0]} 要求完成安全复核。`,
      autoReviewSignals: ["是否出现未佩戴防护、跳过验电、带电插拔等安全红线描述", "是否缺少 DTC、数据流或实测值任一关键证据", "是否存在直接给出结论但没有排除过程", "是否完成清码复测与维修后确认", "报告中是否能把岗位任务、证书要求和实训结果关联起来"]
    };
    return this.result("已生成 100 分制评价量规和自动反馈信号，可用于报告批改与过程评价。", output, [
      makeTrace("确定评价维度", module.skillPoints, "覆盖安全、流程、数据、结论、复盘", "形成五维评分量规"),
      makeTrace("绑定岗位证据", module.certificateMapping, "把证书技能要求转为可观察证据", "评分结果可服务岗课赛证融通"),
      makeTrace("设计自动反馈", output.autoReviewSignals, "识别报告常见缺项和安全红线", "支持当天反馈和个性化订正")
    ], { totalScore: output.rubric.reduce((sum, item) => sum + item.score, 0), dimensions: output.rubric.length, autoSignals: output.autoReviewSignals.length });
  }
}

export class LearningAnalyticsAgent extends BaseAgent<LearningAnalyticsOutput> {
  readonly agentId = "learning-analytics-agent";
  readonly agentName = "学情分析 Agent";
  readonly role = "汇总学习行为、测试、实训和报告数据，识别薄弱技能并生成补练方案。";
  run(scenario: TeachingScenario): AgentResult<LearningAnalyticsOutput> {
    const classStudents = studentProfiles.filter((student) => student.className === scenario.className);
    const sample = classStudents.length > 0 ? classStudents : studentProfiles;
    const weakSkillRanking = countBy(sample.flatMap((student) => student.weakSkills)).slice(0, 6);
    const output: LearningAnalyticsOutput = {
      className: classStudents.length > 0 ? scenario.className : "示例混合班级",
      sampleSize: sample.length,
      averages: { activityCount: average(sample.map((student) => student.activityCount)), quizScore: average(sample.map((student) => student.quizScore)), reportScore: average(sample.map((student) => student.reportScore)), operationScore: average(sample.map((student) => student.operationScore)) },
      weakSkillRanking,
      riskStudents: sample.filter((student) => student.quizScore < 75 || student.operationScore < 70 || student.activityCount < 70).map((student) => ({ name: student.name, reason: `活动 ${student.activityCount} 次，测验 ${student.quizScore} 分，操作 ${student.operationScore} 分；薄弱点：${student.weakSkills.join("、")}。`, intervention: `安排“${student.weakSkills[0]}”微任务补练，并由小组长复核一次实操记录。` })),
      personalizedExercises: weakSkillRanking.map(({ skill }) => ({ targetSkill: skill, exercise: `围绕“${skill}”完成 1 个 10 分钟微课学习、1 张操作检查表和 1 个变式案例判断。`, expectedEvidence: "提交截图/数据表/错因订正，教师抽查复测。" }))
    };
    return this.result(`已完成 ${output.className} 学情画像，识别出 ${weakSkillRanking.length} 类高频薄弱技能。`, output, [
      makeTrace("汇总学习数据", [`课程活动量 ${projectProfile.courseActivityCount} 次`, `样本 ${sample.length} 人`], "整合活动、测验、报告和操作成绩", "形成班级学习画像"),
      makeTrace("识别薄弱技能", weakSkillRanking.map((item) => `${item.skill}:${item.count}`), "按出现频次和成绩风险排序", "得到补练优先级"),
      makeTrace("生成干预方案", output.riskStudents.map((item) => item.name), "对低活动、低测验、低操作学生给出针对性任务", "形成课后个性化闭环")
    ], { sampleSize: output.sampleSize, riskStudents: output.riskStudents.length, courseActivityCount: projectProfile.courseActivityCount });
  }
}

export class QualityReviewAgent extends BaseAgent<QualityReviewOutput> {
  readonly agentId = "quality-review-agent";
  readonly agentName = "质检审核 Agent";
  readonly role = "审核教学内容准确性、安全规范、专业适配性和申报材料表达质量。";
  run(scenario: TeachingScenario, context?: Record<string, unknown>): AgentResult<QualityReviewOutput> {
    const module = findModule(scenario.courseModuleId);
    const hasDiagnosis = Boolean(context?.diagnosis);
    const hasAssessment = Boolean(context?.assessment);
    const checks: QualityReviewOutput["checks"] = [
      { item: "专业适配", status: module.skillPoints.length >= 4 ? "通过" : "需完善", comment: `已围绕 ${module.name} 的知识点、技能点和典型任务设计。` },
      { item: "高压安全", status: module.safetyNotes.length >= 3 ? "通过" : "需完善", comment: "已将断电、验电、防护、复核等安全要求嵌入任务和评价。" },
      { item: "长链推理", status: hasDiagnosis ? "通过" : "需完善", comment: hasDiagnosis ? "已形成现象—DTC—数据—检测—复测的显性推理链。" : "建议补充故障诊断案例。" },
      { item: "多 Agent 协作", status: "通过", comment: "课程解析、教学设计、实训任务、故障诊断、批改评价、学情分析与质检 Agent 已串联。" },
      { item: "评价闭环", status: hasAssessment ? "通过" : "需完善", comment: hasAssessment ? "已提供评分量规、自动反馈信号和补练建议。" : "建议补充评分量规。" }
    ];
    const passedCount = checks.filter((item) => item.status === "通过").length;
    const output: QualityReviewOutput = { passed: passedCount === checks.length, score: Math.round((passedCount / checks.length) * 100), checks, improvementSuggestions: ["后续接入真实在线课程活动数据接口，自动更新班级画像。", "补充更多企业真实维修工单，扩展故障案例库。", "将评分量规与学校教学平台作业接口对接，实现报告自动回传。"] };
    return this.result(`质检得分 ${output.score} 分，${output.passed ? "已满足演示闭环" : "仍有可完善项"}。`, output, [
      makeTrace("审核专业性", [module.name, ...module.skillPoints], "检查内容是否贴合新能源汽车技术专业", "专业适配通过"),
      makeTrace("审核安全性", module.safetyNotes, "检查高压安全是否进入任务、诊断和评价", "安全规范通过"),
      makeTrace("审核项目完整性", ["长链推理", "多 Agent", "评价闭环", "影响力"], "对照申报材料关键要求", `项目完整度 ${output.score} 分`)
    ], { score: output.score, passed: output.passed, checkCount: checks.length });
  }
}
