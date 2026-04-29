import type { CatalogResponse, FullWorkflowResult, TeachingScenario } from "./types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, { headers: { "Content-Type": "application/json", ...(options?.headers ?? {}) }, ...options });
  if (!response.ok) throw new Error(`API ${response.status}: ${await response.text()}`);
  return response.json() as Promise<T>;
}

export function getCatalog() { return request<CatalogResponse>("/api/catalog"); }
export function runFullPipeline(scenario: Partial<TeachingScenario>) { return request<FullWorkflowResult>("/api/workflows/full-pipeline", { method: "POST", body: JSON.stringify(scenario) }); }
