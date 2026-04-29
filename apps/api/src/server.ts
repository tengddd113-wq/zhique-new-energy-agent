import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import morgan from "morgan";
import { courseModules, defaultScenario, faultCases, projectProfile, studentProfiles, WorkflowOrchestrator } from "@zhique/core";

dotenv.config();

const app = express();
const port = Number(process.env.PORT ?? 4201);
const orchestrator = new WorkflowOrchestrator();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "zhique-new-energy-agent-api", time: new Date().toISOString() });
});

app.get("/api/project", (_req, res) => {
  res.json(projectProfile);
});

app.get("/api/catalog", (_req, res) => {
  res.json({ project: projectProfile, defaultScenario, courseModules, faultCases, studentProfiles });
});

app.post("/api/workflows/full-pipeline", (req, res) => {
  res.json(orchestrator.runFullWorkflow(req.body ?? {}));
});

app.post("/api/workflows/fault-diagnosis", (req, res) => {
  res.json(orchestrator.runDiagnosis(req.body ?? {}));
});

app.post("/api/workflows/student-analytics", (req, res) => {
  res.json(orchestrator.runAnalytics(req.body ?? {}));
});

app.use((req, res) => {
  res.status(404).json({ error: "Not Found", message: `No route for ${req.method} ${req.path}` });
});

app.listen(port, () => {
  console.log(`智驱新能 API started: http://localhost:${port}`);
});
