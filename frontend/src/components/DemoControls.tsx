"use client";

// DEMO CONTROLS COMPONENT — remove this file + its usage in app/page.tsx to drop the demo feature.

import { useEffect, useState } from "react";
import { Database, Play, RefreshCw, Trash2, Terminal } from "lucide-react";

interface DemoStatus {
  enabled: boolean;
  seeded: boolean;
  counts: { reviews?: number; findings?: number };
}

type Phase = "loading" | "ready" | "unavailable";

async function call<T>(path: string, method: string): Promise<T> {
  const res = await fetch(path, { method });
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json() as Promise<T>;
}

export default function DemoControls() {
  const [status, setStatus] = useState<DemoStatus | null>(null);
  const [phase, setPhase] = useState<Phase>("loading");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function refresh() {
    try {
      const s = await call<DemoStatus>("/api/v1/demo/status", "GET");
      setStatus(s);
      setPhase(s.enabled ? "ready" : "unavailable");
    } catch {
      setStatus(null);
      setPhase("unavailable");
    }
  }

  useEffect(() => {
    void refresh();
  }, []);

  async function handleSeed() {
    setBusy(true);
    setError(null);
    try {
      const s = await call<DemoStatus>("/api/v1/demo/seed", "POST");
      setStatus(s);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Seed failed");
    } finally {
      setBusy(false);
    }
  }

  async function handleReset() {
    setBusy(true);
    setError(null);
    try {
      await call("/api/v1/demo/reset", "DELETE");
      await refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Reset failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="border-y border-[#1E3A5F]/15 bg-[#1E3A5F]/[0.04]">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <div className="inline-flex items-center gap-1 rounded-full bg-[#1E3A5F]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#1E3A5F]">
              <Database className="h-3 w-3" /> Try the demo
            </div>
            <h2 className="mt-3 text-3xl font-bold text-gray-900">
              Load sample contract reviews in one click.
            </h2>
            <p className="mt-3 max-w-2xl text-gray-600">
              The demo seeds a handful of realistic contract reviews — a SaaS
              subscription agreement, a mutual NDA, and a contractor services
              agreement — each with clause-level findings spanning low to
              critical risk. Every record is prefixed{" "}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono text-xs text-[#1E3A5F]">
                DEMO -
              </code>{" "}
              so Clear removes only what was seeded.
            </p>

            {phase === "ready" && status?.seeded && (
              <p className="mt-3 text-sm text-gray-700">
                <strong>Seeded:</strong> {status.counts.reviews ?? 0} reviews ·{" "}
                {status.counts.findings ?? 0} clause findings
              </p>
            )}

            {phase === "unavailable" && (
              <div className="mt-5 rounded-xl border border-gray-200 bg-white p-4">
                <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-800">
                  <Terminal className="h-4 w-4 text-[#1E3A5F]" />
                  Demo not available
                </div>
                <p className="text-sm text-gray-600">
                  The demo backend isn&rsquo;t reachable or demo mode is off. Set{" "}
                  <code className="rounded bg-gray-100 px-1 py-0.5 font-mono">
                    ENABLE_DEMO_MODE=true
                  </code>{" "}
                  on the backend to activate this section.
                </p>
              </div>
            )}

            {error && (
              <div className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                {error}
              </div>
            )}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:flex-col">
            {phase === "loading" && (
              <div className="text-xs text-gray-400">Checking demo backend…</div>
            )}

            {phase === "ready" && !status?.seeded && (
              <button
                type="button"
                onClick={handleSeed}
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E3A5F] px-5 py-3 text-sm font-semibold text-white shadow hover:bg-[#152a45] disabled:opacity-50"
              >
                <Play className="h-4 w-4" />
                {busy ? "Seeding…" : "Seed demo data"}
              </button>
            )}

            {phase === "ready" && status?.seeded && (
              <>
                <a
                  href="/dashboard"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E3A5F] px-5 py-3 text-sm font-semibold text-white shadow hover:bg-[#152a45]"
                >
                  Open the dashboard →
                </a>
                <button
                  type="button"
                  onClick={handleSeed}
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                >
                  <RefreshCw className="h-4 w-4" />
                  {busy ? "Re-seeding…" : "Re-seed"}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-5 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                >
                  <Trash2 className="h-4 w-4" />
                  Clear demo data
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
