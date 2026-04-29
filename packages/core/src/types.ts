export type StudentLevel = "foundation" | "mixed" | "advanced";

export interface ProjectProfile {
  name: string;
  slogan: string;
  major: string;
  courseUrl: string;
  courseActivityCount: number;
  githubRepoSuggestion: string;
  positioning: string;
  impactHighlights: string[];
}

export interface CourseModule {
  id: string;
  name: string;
  course: string;
  knowledgePoints: string[];
  skillPoints: string[];
  typicalTasks: string[];
  safetyNotes: string[];
  certificateMapping: string[];
  competitionMapping: string[];
}

export interface FaultCase {
  id: string;
  title: string;
  moduleId: string;
  vehiclePlatform: string;
  symptoms: string[];
  dtcs: string[];
  measuredData: Record<string, string | number>;
  possibleCauses: string[];
  recommendedChecks: string[];
  expectedConclusion: string;
  safetyWarning: string;
}

export interface StudentProfile {
  id: string;
  name: string;
  className: string;
  activityCount: number;
  quizScore: number;
  reportScore: number;
  operationScore: number;
  weakSkills: string[];
  strengths: string[];
}

export interface TeachingScenario {
  courseModuleId: string;
  topic: string;
  className: string;
  studentLevel: StudentLevel;
  lessonHours: number;
  targetTask: string;
  selectedFaultCaseId?: string;
}

export interface ReasoningStep {
  stage: string;
  evidence: string[];
  action: string;
  output: string;
  confidence: number;
}

export interface AgentResult<T> {
  agentId: string;
  agentName: string;
  role: string;
  summary: string;
  reasoningTrace: ReasoningStep[];
  output: T;
  metrics: Record<string, number | string | boolean>;
}

export interface SkillObjective {
  level: "knowledge" | "skill" | "application" | "innovation";
  description: string;
  evidence: string;
}

export interface CourseAnalysisOutput {
  module: CourseModule;
  corePainPoints: string[];
  objectiveChain: SkillObjective[];
  jobTaskMapping: Array<{ jobTask: string; requiredSkills: string[]; assessmentEvidence: string }>;
  resourceNeeds: string[];
}

export interface LessonPlanOutput {
  title: string;
  lessonHours: number;
  teachingGoals: string[];
  projectFlow: Array<{
    phase: string;
    durationMinutes: number;
    teacherAction: string;
    studentAction: string;
    aiSupport: string;
  }>;
  teachingResources: string[];
}

export interface TrainingTask {
  level: "基础任务" | "提升任务" | "挑战任务";
  title: string;
  description: string;
  deliverables: string[];
  safetyChecks: string[];
  estimatedMinutes: number;
}

export interface TrainingTasksOutput {
  differentiationLogic: string;
  tasks: TrainingTask[];
  teacherChecklist: string[];
}

export interface DiagnosisOutput {
  case: FaultCase;
  visibleReasoningChain: Array<{ step: number; focus: string; finding: string; nextAction: string }>;
  hypotheses: Array<{ cause: string; probability: number; evidence: string }>;
  conclusion: string;
  studentGuidanceQuestions: string[];
}

export interface AssessmentOutput {
  rubric: Array<{ dimension: string; score: number; criteria: string }>;
  feedbackTemplate: string;
  autoReviewSignals: string[];
}

export interface LearningAnalyticsOutput {
  className: string;
  sampleSize: number;
  averages: { activityCount: number; quizScore: number; reportScore: number; operationScore: number };
  weakSkillRanking: Array<{ skill: string; count: number }>;
  riskStudents: Array<{ name: string; reason: string; intervention: string }>;
  personalizedExercises: Array<{ targetSkill: string; exercise: string; expectedEvidence: string }>;
}

export interface QualityReviewOutput {
  passed: boolean;
  score: number;
  checks: Array<{ item: string; status: "通过" | "需完善"; comment: string }>;
  improvementSuggestions: string[];
}

export interface AgentGraph {
  nodes: Array<{ id: string; label: string; type: "input" | "agent" | "output" }>;
  edges: Array<{ from: string; to: string; label: string }>;
}

export interface FullWorkflowResult {
  project: ProjectProfile;
  scenario: TeachingScenario;
  generatedAt: string;
  agentGraph: AgentGraph;
  outputs: {
    courseAnalysis: AgentResult<CourseAnalysisOutput>;
    lessonPlan: AgentResult<LessonPlanOutput>;
    trainingTasks: AgentResult<TrainingTasksOutput>;
    diagnosis: AgentResult<DiagnosisOutput>;
    assessment: AgentResult<AssessmentOutput>;
    analytics: AgentResult<LearningAnalyticsOutput>;
    qualityReview: AgentResult<QualityReviewOutput>;
  };
  impactSummary: {
    courseActivityCount: number;
    estimatedTeacherTimeSavedMinutes: number;
    feedbackLatency: string;
    reusableAssets: number;
    applicationValue: string[];
  };
}
