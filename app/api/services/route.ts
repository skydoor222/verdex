import { NextRequest, NextResponse } from "next/server";
import { services } from "@/lib/data";
import { computeScore } from "@/lib/score";
import type { ServicesResponse } from "@/lib/types";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const minScore = parseInt(searchParams.get("minScore") ?? "0", 10);

  let filtered = services;

  if (category) {
    filtered = filtered.filter((s) => s.category === category);
  }

  const scored = filtered
    .map((s) => {
      const { score, riskLevel } = computeScore(s);
      return { ...s, liveScore: score, riskLevel };
    })
    .filter((s) => s.liveScore >= minScore)
    .sort((a, b) => b.liveScore - a.liveScore);

  const response: ServicesResponse = {
    services: scored,
    total: scored.length,
    generatedAt: new Date().toISOString(),
  };

  return NextResponse.json(response, { headers: { "Cache-Control": "no-store" } });
}
