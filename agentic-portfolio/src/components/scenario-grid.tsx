import { Scenario } from "@/data/dashboard";

type ScenarioGridProps = {
  scenarios: Scenario[];
};

export function ScenarioGrid({ scenarios }: ScenarioGridProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-xl shadow-slate-950/40 backdrop-blur">
      <header className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            Scenario Planning
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Probabilità soggettiva e leve di risposta operative
          </p>
        </div>
      </header>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {scenarios.map((scenario) => (
          <article
            key={scenario.id}
            className="group rounded-2xl border border-white/5 bg-slate-950/50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:bg-slate-900/70"
          >
            <header className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">{scenario.title}</h3>
              <div className="text-right text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                {Math.round(scenario.probability * 100)}%
                <span className="block text-[10px] text-slate-400">Prob.</span>
              </div>
            </header>
            <dl className="mt-4 space-y-3 text-sm text-slate-300">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Trigger
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-200">
                  {scenario.activation}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Risposta
                </dt>
                <dd className="mt-1 leading-relaxed text-slate-200">
                  {scenario.response}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </div>
  );
}
