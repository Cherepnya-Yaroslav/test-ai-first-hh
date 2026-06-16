import type { GenerationState } from "@/components/RegistryWorkspace";
import type { GenerateResponse } from "@/lib/types";

type DocumentPreviewProps = {
  copied: boolean;
  generationState: GenerationState;
  onCopy: () => void;
  result: GenerateResponse | null;
};

export function DocumentPreview({
  copied,
  generationState,
  onCopy,
  result,
}: DocumentPreviewProps) {
  const hasResult = Boolean(result);
  const isLoading = generationState === "loading";
  const documentStatus = hasResult
    ? "Подготовлен"
    : isLoading
      ? "В обработке"
      : "Черновик";

  return (
    <section
      aria-labelledby="document-title"
      className="border border-stone-300 bg-[#d8d0c1] p-3 shadow-[0_18px_45px_rgba(57,45,30,0.12)] sm:p-5"
    >
      <article className="min-h-[620px] bg-[#fffefa] px-5 py-6 shadow-[0_18px_40px_rgba(43,35,24,0.18)] sm:px-8">
        <div className="flex flex-col gap-3 border-b border-slate-300 pb-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Единый Реестр Объяснительных
            </p>
            <h2
              id="document-title"
              className="mt-2 text-2xl font-semibold text-slate-950"
            >
              Предварительное заключение
            </h2>
          </div>
          <div className="border border-blue-900 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-blue-900">
            {documentStatus}
          </div>
        </div>

        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
              Номер документа
            </dt>
            <dd className="mt-1 font-medium text-slate-900">
              ЕРО-2026-06-16-0042
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
              Индекс правдоподобности
            </dt>
            <dd className="mt-1 font-medium text-slate-900">
              {result ? `${result.plausibilityScore} из 100` : "не рассчитан"}
            </dd>
          </div>
        </dl>

        <div className="mt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            {hasResult
              ? "Комиссия рассмотрела обращение"
              : "Комиссия ожидает обращение"}
          </p>

          {result ? (
            <div className="mt-4 border-l-2 border-blue-900 pl-4 text-base leading-8 text-slate-900">
              {result.message}
            </div>
          ) : (
            <div className="mt-4 border border-dashed border-stone-300 bg-stone-50 px-4 py-8 text-center">
              <p className="text-base font-medium text-slate-900">
                {isLoading
                  ? "Формулировка проходит служебную обработку"
                  : "Сообщение пока не сформировано"}
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-600">
                {isLoading
                  ? "Система сверяет обстоятельства, тон и допустимый уровень правдоподобности."
                  : "После регистрации заявления здесь появится готовая формулировка для руководителя и служебное заключение комиссии."}
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-4 border-t border-slate-300 pt-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Заключение комиссии
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-800">
              {result
                ? result.verdict
                : "Материалы заявления ожидают передачи на рассмотрение."}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Статус документа
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-800">
              {result
                ? "Документ подготовлен к отправке."
                : "Черновик бланка открыт. Итоговый текст отсутствует."}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-slate-300 pt-5 text-xs text-slate-500 sm:flex-row sm:items-end sm:justify-between">
          <p>Исполнитель: автоматизированный секретариат ЕРО</p>
          <p>Печать не требуется</p>
        </div>

        <div className="mt-6">
          <button
            className="min-h-11 w-full border border-slate-900 bg-slate-900 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:border-slate-400 disabled:bg-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 focus:ring-offset-[#fffefa]"
            disabled={!result || isLoading}
            onClick={onCopy}
            type="button"
          >
            {copied
              ? "Сообщение скопировано"
              : "Скопировать сообщение для руководителя"}
          </button>
        </div>
      </article>
    </section>
  );
}
