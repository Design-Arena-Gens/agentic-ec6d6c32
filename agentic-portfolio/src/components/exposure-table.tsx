import { Exposure } from "@/data/dashboard";
import { cn } from "@/lib/utils";

type ExposureTableProps = {
  data: Exposure[];
};

export function ExposureTable({ data }: ExposureTableProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Esposizione Regionale</h2>
          <p className="mt-1 text-sm text-slate-400">
            Ponderazione portafoglio e trend di rischio operativo
          </p>
        </div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
          Agg. 4h fa
        </span>
      </header>
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-[0.3em] text-slate-500">
              <th className="pb-3 pr-6 font-medium">Regione</th>
              <th className="pb-3 pr-6 font-medium">Peso %</th>
              <th className="pb-3 pr-6 font-medium">Δ 30gg</th>
              <th className="pb-3 pr-6 font-medium">Profilo Rischio</th>
              <th className="pb-3 font-medium">Focus Strategico</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.map((exposure) => (
              <tr key={exposure.region} className="text-sm text-slate-100">
                <td className="py-3 pr-6 font-semibold">{exposure.region}</td>
                <td className="py-3 pr-6 font-mono text-base">
                  {exposure.weight.toFixed(0)}%
                </td>
                <td
                  className={cn(
                    "py-3 pr-6 font-mono",
                    exposure.change >= 0 ? "text-emerald-300" : "text-rose-300",
                  )}
                >
                  {exposure.change >= 0 ? "+" : ""}
                  {exposure.change.toFixed(1)}%
                </td>
                <td className="py-3 pr-6">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]",
                      exposure.risk === "Alto" && "bg-rose-500/20 text-rose-200",
                      exposure.risk === "Medio" && "bg-amber-500/20 text-amber-200",
                      exposure.risk === "Basso" && "bg-emerald-500/20 text-emerald-200",
                    )}
                  >
                    <span className="h-2 w-2 rounded-full bg-current" />
                    {exposure.risk}
                  </span>
                </td>
                <td className="py-3 text-slate-300">{exposure.focus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
