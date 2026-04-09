import type { WaitlistEntry, BreachReport, TelemetryEvent } from "./types";

// In-memory singleton. Survives HMR in dev via globalThis.
// Note: on Vercel serverless, state resets between cold starts.
// Replace with Redis/Postgres for persistent storage in production.

interface VerdexStore {
  waitlist: WaitlistEntry[];
  breaches: BreachReport[];
  telemetry: TelemetryEvent[];
}

declare global {
  // eslint-disable-next-line no-var
  var __verdexStore: VerdexStore | undefined;
}

export function getStore(): VerdexStore {
  if (!globalThis.__verdexStore) {
    globalThis.__verdexStore = { waitlist: [], breaches: [], telemetry: [] };
  }
  return globalThis.__verdexStore;
}
