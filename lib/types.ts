export interface AIService {
  id: string;
  name: string;
  provider: string;
  category: "llm" | "embedding" | "image" | "speech" | "search" | "agent";
  baseScore: number;
  metrics: {
    accuracy: number;
    latency: number;
    costConsistency: number;
    uptimeHistory: number;
  };
  avgLatencyMs: number;
  slaGuaranteedUptime: number;
  certifiedByVerdex: boolean;
  pricingModel: "per-token" | "per-request" | "subscription";
  tags: string[];
  statusPageUrl: string;
}

export interface ScoreResponse {
  serviceId: string;
  name: string;
  score: number;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  recommendation: "PROCEED" | "USE_BACKUP" | "ABORT";
  metrics: AIService["metrics"];
  avgLatencyMs: number;
  certifiedByVerdex: boolean;
  computedAt: string;
  verdictId: string;
}

export interface ServiceWithScore extends AIService {
  liveScore: number;
  riskLevel: ScoreResponse["riskLevel"];
}

export interface ServicesResponse {
  services: ServiceWithScore[];
  total: number;
  generatedAt: string;
}

export interface WaitlistEntry {
  id: string;
  email: string;
  joinedAt: string;
}

export interface BreachReport {
  id: string;
  serviceId: string;
  reportedBy: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  occurredAt: string;
  receivedAt: string;
  status: "received" | "investigating" | "confirmed" | "dismissed";
}

export interface TelemetryEvent {
  id: string;
  agentId: string;
  serviceId: string;
  eventType: "call_start" | "call_end" | "error" | "latency_spike" | "cost_anomaly";
  latencyMs?: number;
  errorCode?: string;
  metadata?: Record<string, unknown>;
  receivedAt: string;
}
