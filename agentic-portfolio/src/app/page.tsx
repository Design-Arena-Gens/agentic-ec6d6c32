import {
  Activity,
  Globe2,
  Layers,
  ShieldAlert,
  Waypoints,
} from "lucide-react";
import { metrics, exposures, heatmap, sentimentTrajectory, timeline, watchlist, scenarios } from "@/data/dashboard";
import { MetricCard } from "@/components/metric-card";
import { RiskHeatmap } from "@/components/risk-heatmap";
import { SentimentChart } from "@/components/sentiment-chart";
import { ExposureTable } from "@/components/exposure-table";
import { EventTimeline } from "@/components/event-timeline";
import { WatchlistPanel } from "@/components/watchlist-panel";
import { ScenarioGrid } from "@/components/scenario-grid";

export default function Home() {
  const metricIcons = {
    "risk-score": Globe2,
    "value-at-risk": ShieldAlert,
    "supply-chain": Layers,
    alerts: Activity,
  } as const;

  return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.12),_transparent_45%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(236,72,153,0.08),_transparent_40%)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
      </div>
      <section className="mx-auto w-full max-w-7xl px-6 pb-24 pt-12 md:px-10 md:pt-20">
        <header className="mb-12 space-y-6">
          <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200 shadow shadow-cyan-500/20">
            <Waypoints className="h-4 w-4" />
            Portfolio Geopolitical Analyst
          </div>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-5xl">
            Controllo operativo su rischio geopolitico e asset critici in tempo reale
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-slate-300">
            Dashboard integrata per analisti geopolitici e risk manager: visione
            sintetica di esposizioni, alert intelligence, stress scenario planning e
            sentiment dei mercati globali. Dati pre-elaborati da fonti OSINT, field
            reports e informazioni proprietarie.
          </p>
        </header>

        <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => (
            <MetricCard
              key={metric.id}
              icon={metricIcons[metric.id as keyof typeof metricIcons] ?? Globe2}
              label={metric.label}
              value={metric.value}
              change={metric.change}
              changeLabel={metric.changeLabel}
            />
          ))}
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <RiskHeatmap dataset={heatmap} />
          <SentimentChart data={sentimentTrajectory} />
        </section>

        <section className="mt-10 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <ExposureTable data={exposures} />
          <EventTimeline events={timeline} />
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <WatchlistPanel items={watchlist} />
          <ScenarioGrid scenarios={scenarios} />
        </section>
      </section>
    </main>
  );
}
