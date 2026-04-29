import { courseModules, faultCases } from "./knowledge.js";
import type { CourseModule, FaultCase, ReasoningStep, StudentLevel } from "./types.js";

export function findModule(moduleId: string): CourseModule {
  const module = courseModules.find((item) => item.id === moduleId);
  return module ?? courseModules[0]!;
}

export function findFaultCase(caseId: string | undefined, moduleId: string): FaultCase {
  if (caseId) {
    const byId = faultCases.find((item) => item.id === caseId);
    if (byId) return byId;
  }
  return faultCases.find((item) => item.moduleId === moduleId) ?? faultCases[0]!;
}

export function levelLabel(level: StudentLevel): string {
  return { foundation: "基础薄弱型", mixed: "差异混合型", advanced: "能力提升型" }[level];
}

export function minutesByLevel(level: StudentLevel, base: number): number {
  if (level === "foundation") return Math.round(base * 1.15);
  if (level === "advanced") return Math.round(base * 0.9);
  return base;
}

export function makeTrace(stage: string, evidence: string[], action: string, output: string, confidence = 0.86): ReasoningStep {
  return { stage, evidence, action, output, confidence };
}

export function average(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  return Math.round((numbers.reduce((sum, item) => sum + item, 0) / numbers.length) * 10) / 10;
}

export function countBy<T extends string>(items: T[]): Array<{ skill: T; count: number }> {
  const map = new Map<T, number>();
  for (const item of items) map.set(item, (map.get(item) ?? 0) + 1);
  return [...map.entries()]
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count || a.skill.localeCompare(b.skill, "zh-Hans-CN"));
}
