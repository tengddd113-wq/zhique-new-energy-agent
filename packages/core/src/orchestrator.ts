import { projectProfile } from "./knowledge.js";
import type { AgentGraph, FullWorkflowResult, TeachingScenario } from "./types.js";
import { AssessmentAgent, CourseAnalysisAgent, FaultDiagnosisAgent, LearningAnalyticsAgent, QualityReviewAgent, TeachingDesignAgent, TrainingTaskAgent } from "./agents.js";

export const defaultScenario: TeachingScenario = {
  courseModuleId: "vehicle-diagnosis",
  topic: "车辆无法 Ready 故障诊断",
  className: "新能源汽车技术 2401 班",
  studentLevel: "mixed",
  lessonHours: 4,
  targetTask: "高压互锁回路异常排查",
  selectedFaultCaseId: "case-ready-fail-hvil"
};

export function createAgentGraph(): AgentGraph {
  return {
    nodes: [
      { id: "input", label: "课程标准/岗位任务/课程活动数据", type: "input" },
      { id: "course-analysis-agent", label: "课程解析 Agent", type: "agent" },
      { id: "teaching-design-agent", label: "教学设计 Agent", type: "agent" },
      { id: "training-task-agent", label: "实训任务 Agent", type: "agent" },
      { id: "fault-diagnosis-agent", label: "故障诊断 Agent", type: "agent" },
      { id: "assessment-agent", label: "批改评价 Agent", type: "agent" },
      { id: "learning-analytics-agent", label: "学情分析 Agent", type: "agent" },
      { id: "quality-review-agent", label: "质检审核 Agent", type: "agent" },
      { id: "output", label: "教案/任务/诊断/评价/补练闭环", type: "output" }
    ],
    edges: [
      { from: "input", to: "course-analysis-agent", label: "解析能力链" },
      { from: "course-analysis-agent", to: "teaching-design-agent", label: "目标链" },
      { from: "course-analysis-agent", to: "training-task-agent", label: "技能点" },
      { from: "training-task-agent", to: "fault-diagnosis-agent", label: "实训案例" },
      { from: "fault-diagnosis-agent", to: "assessment-agent", label: "证据链" },
      { from: "assessment-agent", to: "learning-analytics-agent", label: "评价数据" },
      { from: "learning-analytics-agent", to: "quality-review-agent", label: "学情反馈" },
      { from: "quality-review-agent", to: "output", label: "审核通过" },
      { from: "learning-analytics-agent", to: "teaching-design-agent", label: "补练建议回流" }
    ]
  };
}

export class WorkflowOrchestrator {
  private readonly courseAnalysisAgent = new CourseAnalysisAgent();
  private readonly teachingDesignAgent = new TeachingDesignAgent();
  private readonly trainingTaskAgent = new TrainingTaskAgent();
  private readonly faultDiagnosisAgent = new FaultDiagnosisAgent();
  private readonly assessmentAgent = new AssessmentAgent();
  private readonly learningAnalyticsAgent = new LearningAnalyticsAgent();
  private readonly qualityReviewAgent = new QualityReviewAgent();

  runFullWorkflow(input: Partial<TeachingScenario> = {}): FullWorkflowResult {
    const scenario: TeachingScenario = { ...defaultScenario, ...input };
    const courseAnalysis = this.courseAnalysisAgent.run(scenario);
    const lessonPlan = this.teachingDesignAgent.run(scenario, { courseAnalysis: courseAnalysis.output });
    const trainingTasks = this.trainingTaskAgent.run(scenario);
    const diagnosis = this.faultDiagnosisAgent.run(scenario);
    const assessment = this.assessmentAgent.run(scenario);
    const analytics = this.learningAnalyticsAgent.run(scenario);
    const qualityReview = this.qualityReviewAgent.run(scenario, { courseAnalysis: courseAnalysis.output, lessonPlan: lessonPlan.output, trainingTasks: trainingTasks.output, diagnosis: diagnosis.output, assessment: assessment.output, analytics: analytics.output });
    const reusableAssets = lessonPlan.output.projectFlow.length + trainingTasks.output.tasks.length + diagnosis.output.visibleReasoningChain.length + assessment.output.rubric.length + analytics.output.personalizedExercises.length;
    return {
      project: projectProfile,
      scenario,
      generatedAt: new Date().toISOString(),
      agentGraph: createAgentGraph(),
      outputs: { courseAnalysis, lessonPlan, trainingTasks, diagnosis, assessment, analytics, qualityReview },
      impactSummary: {
        courseActivityCount: projectProfile.courseActivityCount,
        estimatedTeacherTimeSavedMinutes: 90 + scenario.lessonHours * 25,
        feedbackLatency: "由传统课后数天缩短为课堂/当天形成结构化反馈",
        reusableAssets,
        applicationValue: ["支撑新能源汽车技术专业岗课赛证融通课程改革", "把教师已有在线课程影响力转化为可复用的 AI 教学项目", "提升学生故障诊断证据链、规范操作和实训报告质量", "可作为 GitHub 开源项目持续扩展课程、案例和接口"]
      }
    };
  }

  runDiagnosis(input: Partial<TeachingScenario> = {}) {
    return this.faultDiagnosisAgent.run({ ...defaultScenario, ...input });
  }

  runAnalytics(input: Partial<TeachingScenario> = {}) {
    return this.learningAnalyticsAgent.run({ ...defaultScenario, ...input });
  }
}


