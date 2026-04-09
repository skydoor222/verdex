import { NextRequest, NextResponse } from "next/server";
import { getServiceById } from "@/lib/data";
import { getStore } from "@/lib/store";

const SEVERITIES = ["low", "medium", "high", "critical"] as const;

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const { serviceId, reportedBy, description, severity, occurredAt } = body;

  if (!serviceId || typeof serviceId !== "string") {
    return NextResponse.json({ error: "missing_serviceId" }, { status: 400 });
  }
  if (!getServiceById(serviceId)) {
    return NextResponse.json({ error: "service_not_found", serviceId }, { status: 404 });
  }
  if (!SEVERITIES.includes(severity as typeof SEVERITIES[number])) {
    return NextResponse.json(
      { error: "invalid_severity", valid: SEVERITIES },
      { status: 400 }
    );
  }

  const report = {
    id: "br_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    serviceId: serviceId as string,
    reportedBy: typeof reportedBy === "string" ? reportedBy : "anonymous",
    description: typeof description === "string" ? description : "",
    severity: severity as typeof SEVERITIES[number],
    occurredAt: typeof occurredAt === "string" ? occurredAt : new Date().toISOString(),
    receivedAt: new Date().toISOString(),
    status: "received" as const,
  };

  getStore().breaches.push(report);

  return NextResponse.json(
    { id: report.id, serviceId: report.serviceId, status: report.status, receivedAt: report.receivedAt },
    { status: 201 }
  );
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ breaches: store.breaches, total: store.breaches.length });
}
