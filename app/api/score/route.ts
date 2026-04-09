import { NextRequest, NextResponse } from "next/server";
import { getServiceById } from "@/lib/data";
import { computeScore } from "@/lib/score";

export async function GET(request: NextRequest) {
  const serviceId = request.nextUrl.searchParams.get("service");

  if (!serviceId) {
    return NextResponse.json({ error: "missing_service_param" }, { status: 400 });
  }

  const service = getServiceById(serviceId);
  if (!service) {
    return NextResponse.json({ error: "service_not_found", serviceId }, { status: 404 });
  }

  const result = computeScore(service);
  return NextResponse.json(result, { headers: { "Cache-Control": "no-store" } });
}
