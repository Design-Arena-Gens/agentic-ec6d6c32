import type { ComponentType } from "react";
import { WatchItem } from "@/data/dashboard";
import { AlertTriangle, SatelliteDish, Telescope } from "lucide-react";

type WatchlistPanelProps = {
  items: WatchItem[];
};

const statusStyle: Record<WatchItem["status"], string> = {
  Monitorare: "border-cyan-500/30 bg-cyan-500/10 text-cyan-200",
  Attenzione: "border-amber-500/30 bg-amber-500/10 text-amber-200",
  Escalation: "border-rose-500/30 bg-rose-500/10 text-rose-200",
};

const statusIcon: Record<WatchItem["status"], ComponentType<{ className?: string }>> = {
  Monitorare: Telescope,
  Attenzione: SatelliteDish,
  Escalation: AlertTriangle,
};

export function WatchlistPanel({ items }: WatchlistPanelProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Watchlist Geopolitica
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Paesi e corridoi da monitorare nelle prossime settimane
          </p>
        </div>
      </header>
      <ul className="mt-5 space-y-4">
        {items.map((item) => {
          const Icon = statusIcon[item.status];
          return (
            <li
              key={item.country}
              className="rounded-2xl border border-white/5 bg-slate-950/50 p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-semibold text-white">
                    {item.country}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{item.signal}</p>
                </div>
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${statusStyle[item.status]}`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.status}
                </span>
              </div>
              <div className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Orizzonte: {item.horizon}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
