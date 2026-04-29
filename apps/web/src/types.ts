export type StudentLevel = "foundation" | "mixed" | "advanced";

export interface CourseModule { id: string; name: string; course: string; knowledgePoints: string[]; skillPoints: string[]; typicalTasks: string[]; safetyNotes: string[]; certificateMapping: string[]; competitionMapping: string[]; }
export interface FaultCase { id: string; title: string; moduleId: string; symptoms: string[]; dtcs: string[]; expectedConclusion: string; }
export interface ProjectProfile { name: string; slogan: string; major: string; courseUrl: string; courseActivityCount: number; githubRepoSuggestion: string; positioning: string; impactHighlights: string[]; }
export interface TeachingScenario { courseModuleId: string; topic: string; className: string; studentLevel: StudentLevel; lessonHours: number; targetTask: string; selectedFaultCaseId?: string; }
export interface AgentResult<T> { agentId: string; agentName: string; role: string; summary: string; reasoningTrace: Array<{ stage: string; evidence: string[]; action: string; output: string; confidence: number }>; output: T; metrics: Record<string, number | string | boolean>; }

export interface FullWorkflowResult {
  project: ProjectProfile;
  scenario: TeachingScenario;
  generatedAt: string;
  agentGraph: { nodes: Array<{ id: string; label: string; type: string }>; edges: Array<{ from: string; to: string; label: string }> };
  outputs: {
    courseAnalysis: AgentResult<{ corePainPoints: string[]; objectiveChain: Array<{ level: string; description: string; evidence: string }>; module: CourseModule }>;
    lessonPlan: AgentResult<{ title: string; lessonHours: number; teachingGoals: string[]; projectFlow: Array<{ phase: string; durationMinutes: number; teacherAction: string; studentAction: string; aiSupport: string }>; teachingResources: string[] }>;
    trainingTasks: AgentResult<{ differentiationLogic: string; tasks: Array<{ level: string; title: string; description: string; deliverables: string[]; safetyChecks: string[]; estimatedMinutes: number }>; teacherChecklist: string[] }>;
    diagnosis: AgentResult<{ case: { title: string; symptoms: string[]; dtcs: string[]; safetyWarning: string }; visibleReasoningChain: Array<{ step: number; focus: string; finding: string; nextAction: string }>; hypotheses: Array<{ cause: string; probability: number; evidence: string }>; conclusion: string; studentGuidanceQuestions: string[] }>;
    assessment: AgentResult<{ rubric: Array<{ dimension: string; score: number; criteria: string }>; feedbackTemplate: string; autoReviewSignals: string[] }>;
    analytics: AgentResult<{ className: string; sampleSize: number; averages: { activityCount: number; quizScore: number; reportScore: number; operationScore: number }; weakSkillRanking: Array<{ skill: string; count: number }>; riskStudents: Array<{ name: string; reason: string; intervention: string }>; personalizedExercises: Array<{ targetSkill: string; exercise: string; expectedEvidence: string }> }>;
    qualityReview: AgentResult<{ passed: boolean; score: number; checks: Array<{ item: string; status: string; comment: string }>; improvementSuggestions: string[] }>;
  };
  impactSummary: { courseActivityCount: number; estimatedTeacherTimeSavedMinutes: number; feedbackLatency: string; reusableAssets: number; applicationValue: string[] };
}

export interface CatalogResponse { project: ProjectProfile; defaultScenario: TeachingScenario; courseModules: CourseModule[]; faultCases: FaultCase[]; }
