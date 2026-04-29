import test from "node:test";
import assert from "node:assert/strict";
import { WorkflowOrchestrator } from "../orchestrator.js";

test("full workflow returns a complete multi-agent teaching loop", () => {
  const orchestrator = new WorkflowOrchestrator();
  const result = orchestrator.runFullWorkflow();
  assert.equal(result.project.courseActivityCount, 23650);
  assert.ok(result.outputs.courseAnalysis.output.corePainPoints.length >= 4);
  assert.ok(result.outputs.diagnosis.output.visibleReasoningChain.length >= 5);
  assert.equal(result.outputs.assessment.output.rubric.reduce((sum, item) => sum + item.score, 0), 100);
  assert.ok(result.outputs.qualityReview.output.score >= 80);
  assert.ok(result.agentGraph.nodes.some((node) => node.id === "fault-diagnosis-agent"));
});
