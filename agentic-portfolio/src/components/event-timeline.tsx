import type { ComponentType } from "react";
import { TimelineEvent } from "@/data/dashboard";
import { AlertTriangle, RadioTower, ShieldCheck } from "lucide-react";

type EventTimelineProps = {
  events: TimelineEvent[];
};

const impactColor: Record<TimelineEvent["impact"], string> = {
  Alto: "bg-rose-500/20 text-rose-200 border border-rose-500/40",
  Medio: "bg-amber-500/20 text-amber-200 border border-amber-500/40",
  Basso: "bg-emerald-500/20 text-emerald-200 border border-emerald-500/40",
};

const impactIcon: Record<TimelineEvent["impact"], ComponentType<{ className?: string }>> = {
  Alto: AlertTriangle,
  Medio: RadioTower,
  Basso: ShieldCheck,
};

export function EventTimeline({ events }: EventTimelineProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Feed Eventi Critici
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Ultimi aggiornamenti ad alto impatto su assett e supply chain
          </p>
        </div>
      </header>
      <ol className="mt-6 space-y-6">
        {events.map((event) => {
          const Icon = impactIcon[event.impact];
          return (
            <li key={event.id} className="relative flex gap-4">
              <div className="relative flex flex-col items-center">
                <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-300">
                  {event.date}
                </span>
                <span className="absolute left-1/2 top-10 h-full w-px -translate-x-1/2 bg-gradient-to-b from-slate-700/60 to-transparent" />
              </div>
              <div className="w-full rounded-2xl border border-white/5 bg-slate-950/40 p-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-base font-semibold text-white">{event.title}</h3>
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${impactColor[event.impact]}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {event.impact}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-300">{event.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {event.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-slate-800/80 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
