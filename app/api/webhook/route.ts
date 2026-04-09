import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/store";

const EVENT_TYPES = ["call_start", "call_end", "error", "latency_spike", "cost_anomaly"] as const;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const { agentId, serviceId, eventType, latencyMs, errorCode, metadata } = body;

  if (!agentId || typeof agentId !== "string") {
    return NextResponse.json({ error: "missing_agentId" }, { status: 400 });
  }
  if (!serviceId || typeof serviceId !== "string") {
    return NextResponse.json({ error: "missing_serviceId" }, { status: 400 });
  }
  if (!EVENT_TYPES.includes(eventType as typeof EVENT_TYPES[number])) {
    return NextResponse.json(
      { error: "invalid_eventType", valid: EVENT_TYPES },
      { status: 400 }
    );
  }

  const event: {
    id: string;
    agentId: string;
    serviceId: string;
    eventType: typeof EVENT_TYPES[number];
    latencyMs?: number;
    errorCode?: string;
    metadata?: Record<string, unknown>;
    receivedAt: string;
  } = {
    id: "tel_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    agentId: agentId as string,
    serviceId: serviceId as string,
    eventType: eventType as typeof EVENT_TYPES[number],
    receivedAt: new Date().toISOString(),
  };
  if (typeof latencyMs === "number") event.latencyMs = latencyMs;
  if (typeof errorCode === "string") event.errorCode = errorCode;
  if (metadata && typeof metadata === "object") event.metadata = metadata as Record<string, unknown>;

  getStore().telemetry.push(event);

  return NextResponse.json({ id: event.id, received: true }, { status: 202 });
}
