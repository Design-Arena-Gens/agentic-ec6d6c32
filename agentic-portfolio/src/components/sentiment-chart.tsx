"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type SentimentDatum = {
  month: string;
  sentiment: number;
  volatility: number;
};

type SentimentChartProps = {
  data: SentimentDatum[];
};

export function SentimentChart({ data }: SentimentChartProps) {
  return (
    <div className="h-full rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Sentiment Geopolitico
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Media ponderata fonti OSINT, intelligence istituzionale e social monitoring
          </p>
        </div>
        <span className="rounded-full bg-slate-800/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300">
          Ultimi 8 mesi
        </span>
      </header>
      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
          >
            <defs>
              <linearGradient id="sentiment" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0.05} />
              </linearGradient>
              <linearGradient id="volatility" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ef4444" stopOpacity={0.65} />
                <stop offset="100%" stopColor="#ef4444" stopOpacity={0.05} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="rgba(148, 163, 184, 0.2)" strokeDasharray="3 3" />
            <XAxis
              dataKey="month"
              stroke="#94a3b8"
              tickLine={false}
              tick={{ fontSize: 12 }}
            />
            <YAxis
              stroke="#94a3b8"
              tickLine={false}
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => `${Math.round(value * 100)}%`}
            />
            <ReferenceLine
              y={0.5}
              stroke="#38bdf8"
              strokeDasharray="6 2"
              strokeOpacity={0.4}
            />
            <Tooltip
              contentStyle={{
                background: "rgba(15, 23, 42, 0.9)",
                borderRadius: "0.75rem",
                border: "1px solid rgba(148, 163, 184, 0.2)",
                padding: "8px 12px",
              }}
              cursor={{ stroke: "rgba(148, 163, 184, 0.2)" }}
              formatter={(value: number, key) => {
                const label = key === "sentiment" ? "Sentiment" : "Volatilità";
                return [`${Math.round(value * 1000) / 10}%`, label];
              }}
            />
            <Area
              type="monotone"
              dataKey="sentiment"
              stroke="#38bdf8"
              strokeWidth={2.5}
              fill="url(#sentiment)"
              activeDot={{ r: 5, strokeWidth: 0 }}
            />
            <Area
              type="monotone"
              dataKey="volatility"
              stroke="#ef4444"
              strokeWidth={1.5}
              fill="url(#volatility)"
              fillOpacity={0.2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
