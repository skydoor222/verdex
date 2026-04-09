import type { AIService, ScoreResponse } from "./types";

// Score drifts ±5 points once per minute — stable within a minute, feels live across requests.
function liveJitter(): number {
  return (Math.floor(Date.now() / 60_000) % 11) - 5;
}

function verdictId(): string {
  return "vrd_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export function computeScore(service: AIService): ScoreResponse {
  const raw = service.baseScore + liveJitter();
  const score = Math.min(100, Math.max(0, raw));

  const riskLevel =
    score >= 80 ? "LOW"
    : score >= 60 ? "MEDIUM"
    : score >= 40 ? "HIGH"
    : "CRITICAL";

  const recommendation =
    riskLevel === "LOW" ? "PROCEED"
    : riskLevel === "MEDIUM" ? "USE_BACKUP"
    : "ABORT";

  return {
    serviceId: service.id,
    name: service.name,
    score,
    riskLevel,
    recommendation,
    metrics: service.metrics,
    avgLatencyMs: service.avgLatencyMs,
    certifiedByVerdex: service.certifiedByVerdex,
    computedAt: new Date().toISOString(),
    verdictId: verdictId(),
  };
}
