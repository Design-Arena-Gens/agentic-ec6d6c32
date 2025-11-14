import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  icon: LucideIcon;
  label: string;
  value: string;
  change: number;
  changeLabel: string;
};

export function MetricCard({
  icon: Icon,
  label,
  value,
  change,
  changeLabel,
}: MetricCardProps) {
  const isPositive = change <= 0;
  const formattedChange = `${isPositive ? "▼" : "▲"} ${(Math.abs(change) * 100).toFixed(0)}%`;

  return (
    <article className="relative rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/40 backdrop-blur md:p-7">
      <div className="mb-8 flex items-center justify-between">
        <span className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
          {label}
        </span>
        <span
          className={cn(
            "flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold",
            isPositive
              ? "bg-emerald-500/10 text-emerald-300"
              : "bg-rose-500/10 text-rose-300",
          )}
        >
          {formattedChange}
          <span className="text-[11px] uppercase tracking-wide text-slate-400">
            {changeLabel}
          </span>
        </span>
      </div>
      <div className="flex items-baseline gap-3">
        <Icon className="h-12 w-12 text-slate-400" strokeWidth={1.5} />
        <span className="text-4xl font-semibold text-white md:text-5xl">{value}</span>
      </div>
    </article>
  );
}
