import { HeatmapCell } from "@/data/dashboard";

type RiskHeatmapProps = {
  dataset: Record<string, HeatmapCell[]>;
};

function computeTint(value: number) {
  const hue = Math.max(0, 10 + (80 - value) * 1.2);
  const lightness = Math.min(65, 35 + value * 0.2);
  return `hsl(${hue} 70% ${lightness}%)`;
}

export function RiskHeatmap({ dataset }: RiskHeatmapProps) {
  const metrics = dataset[Object.keys(dataset)[0]]?.map((cell) => cell.metric) ?? [];

  return (
    <div className="h-full rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Heatmap Vulnerabilità
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Intensità rischio su dimensioni chiave per regione strategica
          </p>
        </div>
      </header>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[560px] border-separate border-spacing-y-2 text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-[0.25em] text-slate-500">
              <th className="px-3 py-2 font-medium text-slate-400">Regione</th>
              {metrics.map((metric) => (
                <th key={metric} className="px-3 py-2 font-medium text-slate-400">
                  {metric}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Object.entries(dataset).map(([region, values]) => (
              <tr key={region} className="align-top text-sm text-slate-100">
                <td className="rounded-l-xl bg-slate-950/30 px-3 py-3 font-semibold">
                  {region}
                </td>
                {values.map((item) => (
                  <td key={`${region}-${item.metric}`} className="px-3 py-3">
                    <div className="relative overflow-hidden rounded-xl border border-white/5 bg-slate-900/70">
                      <div
                        className="h-20 w-full"
                        style={{ background: computeTint(item.value) }}
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-lg font-semibold drop-shadow">
                          {item.value}
                        </span>
                        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-200">
                          /100
                        </span>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <footer className="mt-6 flex items-center gap-4 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-8 rounded-sm bg-[hsl(10_70%_55%)]" /> Elevato
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-8 rounded-sm bg-[hsl(46_70%_55%)]" /> Medio
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-3 w-8 rounded-sm bg-[hsl(130_70%_55%)]" /> Basso
        </span>
      </footer>
    </div>
  );
}
