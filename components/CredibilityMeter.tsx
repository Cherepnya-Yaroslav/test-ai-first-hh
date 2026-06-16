import type { GenerationState } from "@/components/RegistryWorkspace";

type CredibilityMeterProps = {
  generationState: GenerationState;
  score: number;
};

export function CredibilityMeter({
  generationState,
  score,
}: CredibilityMeterProps) {
  const isLoading = generationState === "loading";
  const visibleScore = generationState === "success" ? score : 0;
  const readiness =
    generationState === "success"
      ? "готово к отправке"
      : isLoading
        ? "рассчитывается"
        : "ожидает заявления";

  return (
    <section
      aria-labelledby="credibility-title"
      className="border border-stone-300 bg-[#fbfaf6] p-5"
    >
      <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Индекс правдоподобности
          </p>
          <h2
            id="credibility-title"
            className="mt-3 text-5xl font-semibold text-slate-950"
          >
            {isLoading ? "..." : `${visibleScore}%`}
          </h2>
        </div>

        <div className="space-y-4">
          <div
            aria-label={`Индекс правдоподобности ${visibleScore} процентов`}
            className="h-3 border border-stone-300 bg-white"
            role="img"
          >
            <div
              className="h-full bg-blue-900 transition-[width] duration-500"
              style={{ width: `${visibleScore}%` }}
            />
          </div>

          <div className="grid gap-3 text-sm text-slate-700 sm:grid-cols-3">
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Сдержанность
              </p>
              <p>
              Сдержанность:{" "}
              {generationState === "success" ? "высокая" : "не оценена"}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Риск драматизации
              </p>
              <p>низкий</p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                Готовность
              </p>
              <p>{readiness}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
