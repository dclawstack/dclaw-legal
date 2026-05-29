import Link from "next/link";
import {
  Scale,
  FileSearch,
  ShieldAlert,
  ListChecks,
  History,
  Gauge,
  ArrowRight,
  Github,
} from "lucide-react";
import DemoControls from "@/components/DemoControls";

const features = [
  {
    icon: FileSearch,
    title: "AI Contract Review",
    body: "Paste any contract and get an automated analysis in seconds. The engine reads the full text and surfaces what matters most.",
  },
  {
    icon: ListChecks,
    title: "Clause-Level Findings",
    body: "Each review breaks the document into key clauses — termination, liability, IP, indemnification and more — with plain-language explanations.",
  },
  {
    icon: ShieldAlert,
    title: "Risk Flags",
    body: "Every clause is tagged low, medium, high or critical so you can spot the deal-breakers before they become problems.",
  },
  {
    icon: Gauge,
    title: "Overall Risk Score",
    body: "A single 0–100 score summarizes the contract's exposure, color-coded for an at-a-glance read on how risky an agreement is.",
  },
  {
    icon: ListChecks,
    title: "Recommendations",
    body: "Findings come with actionable redline suggestions — what to renegotiate, cap, or carve out — drawn straight from the analysis.",
  },
  {
    icon: History,
    title: "Review History",
    body: "Every review is saved and searchable. Jump back to any past contract, compare risk scores, and delete what you no longer need.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Nav */}
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-[#1E3A5F]" />
          <span className="text-lg font-bold text-[#1E3A5F]">DClaw Legal</span>
        </div>
        <nav className="flex items-center gap-6 text-sm font-medium text-gray-600">
          <a href="#features" className="hidden hover:text-[#1E3A5F] sm:inline">
            Features
          </a>
          <Link
            href="/dashboard"
            className="rounded-md bg-[#1E3A5F] px-4 py-2 text-white hover:bg-[#152a45] transition-colors"
          >
            Open App
          </Link>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-16 text-center">
        <div className="mx-auto inline-flex items-center gap-2 rounded-full bg-[#1E3A5F]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#1E3A5F]">
          <Scale className="h-3.5 w-3.5" /> AI-powered contract review
        </div>
        <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold leading-tight text-gray-900 sm:text-5xl">
          Review contracts in seconds, not hours.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-600">
          DClaw Legal reads your agreements, flags risky clauses, scores overall
          exposure, and tells you exactly what to renegotiate — so you sign with
          confidence.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1E3A5F] px-7 py-3 text-base font-semibold text-white shadow hover:bg-[#152a45] transition-colors"
          >
            Open App <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="#features"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-gray-300 px-7 py-3 text-base font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
          >
            See features
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-gray-100 bg-gray-50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">
              Everything you need to vet an agreement
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-gray-600">
              From first read to redline, DClaw Legal turns dense legal text into
              clear, actionable insight.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#1E3A5F]/10 text-[#1E3A5F]">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {f.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {f.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEMO CONTROLS — remove this block + the import to drop the demo feature */}
      <DemoControls />
      {/* END DEMO CONTROLS */}

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-900">
          Ready to review your first contract?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-600">
          Open the app, paste a contract, and get a full risk breakdown right
          away.
        </p>
        <Link
          href="/dashboard"
          className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-[#1E3A5F] px-7 py-3 text-base font-semibold text-white shadow hover:bg-[#152a45] transition-colors"
        >
          Open App <ArrowRight className="h-4 w-4" />
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-gray-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-[#1E3A5F]" />
            <span>DClaw Legal — AI contract review</span>
          </div>
          <a
            href="https://github.com/dclawstack"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#1E3A5F]"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
        </div>
      </footer>
    </main>
  );
}
