import type { GenerationState } from "@/components/RegistryWorkspace";

const protocolSteps = [
  "Проверка обстоятельств",
  "Согласование формулировок",
  "Оценка правдоподобности",
  "Подготовка сообщения",
];

type GenerationProtocolProps = {
  activeStep: number;
  generationState: GenerationState;
};

export function GenerationProtocol({
  activeStep,
  generationState,
}: GenerationProtocolProps) {
  const statusLabel = {
    idle: "Ожидает запуска",
    loading: "В обработке",
    success: "Завершено",
    error: "Требует уточнения",
  }[generationState];

  return (
    <section
      aria-labelledby="protocol-title"
      className="border border-stone-300 bg-[#fbfaf6] p-5"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Журнал обработки
          </p>
          <h2
            id="protocol-title"
            className="mt-1 text-lg font-semibold text-slate-950"
          >
            Протокол генерации
          </h2>
        </div>
        <span className="border border-emerald-800 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-900">
          {statusLabel}
        </span>
      </div>

      <ol aria-live="polite" className="mt-5 grid gap-3">
        {protocolSteps.map((step, index) => {
          const isCompleted =
            generationState === "success" ||
            (generationState === "loading" && index < activeStep);
          const isActive =
            generationState === "loading" && index === activeStep;
          const isFailed = generationState === "error" && index === activeStep;

          return (
            <li className="flex gap-3 text-sm text-slate-700" key={step}>
              <span
                className={[
                  "flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-semibold",
                  isCompleted
                    ? "border-emerald-800 bg-emerald-50 text-emerald-900"
                    : isActive
                      ? "border-blue-900 bg-blue-50 text-blue-900"
                      : isFailed
                        ? "border-red-800 bg-red-50 text-red-900"
                        : "border-stone-300 bg-white text-slate-600",
                ].join(" ")}
              >
                {index + 1}
              </span>
              <div className="border-b border-dashed border-stone-300 pb-3">
                <p className="font-medium text-slate-900">{step}</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  {isCompleted
                    ? "Запись согласована и внесена в журнал."
                    : isActive
                      ? "Проводится служебная обработка обращения."
                      : isFailed
                        ? "Обработка остановлена до повторного направления."
                        : "Ожидает входящего заявления и первичной регистрации."}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
