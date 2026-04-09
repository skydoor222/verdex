import { NextRequest, NextResponse } from "next/server";
import { getStore } from "@/lib/store";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = (body as Record<string, unknown>)?.email;
  if (typeof email !== "string" || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "invalid_email" }, { status: 400 });
  }

  const store = getStore();
  const existing = store.waitlist.find((e) => e.email === email);
  if (existing) {
    return NextResponse.json({ error: "already_registered" }, { status: 409 });
  }

  const entry = {
    id: "wl_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    email,
    joinedAt: new Date().toISOString(),
  };
  store.waitlist.push(entry);

  return NextResponse.json(
    { ...entry, position: store.waitlist.length },
    { status: 201 }
  );
}

export async function GET() {
  const store = getStore();
  return NextResponse.json({ count: store.waitlist.length });
}
