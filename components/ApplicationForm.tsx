import type { Dispatch, SetStateAction } from "react";

import type { ApplicationFormState } from "@/lib/types";

const situations = [
  "Нарушение графика прибытия",
  "Пропуск коммуникационного мероприятия",
  "Несвоевременное предоставление результата",
  "Несданная домашняя работа",
  "Забытый день рождения",
  "Срыв установленного срока",
  "Неответ на входящее сообщение",
  "Отсутствие на плановом совещании",
  "Иное основание",
];

const tones = [
  "максимально правдоподобно",
  "официально",
  "виновато",
  "спокойно",
  "с легким юмором",
];

type ApplicationFormProps = {
  errorMessage: string;
  form: ApplicationFormState;
  isSubmitting: boolean;
  onChange: Dispatch<SetStateAction<ApplicationFormState>>;
  onSubmit: () => void;
  validationError: string;
};

export function ApplicationForm({
  errorMessage,
  form,
  isSubmitting,
  onChange,
  onSubmit,
  validationError,
}: ApplicationFormProps) {
  const isCustomSituation = form.situation === "Иное основание";

  function updateField<Field extends keyof ApplicationFormState>(
    field: Field,
    value: ApplicationFormState[Field],
  ) {
    onChange((currentForm) => ({
      ...currentForm,
      [field]: value,
    }));
  }

  return (
    <section
      aria-labelledby="application-title"
      className="border border-stone-300 bg-[#fffdf8] shadow-[0_18px_45px_rgba(57,45,30,0.08)]"
    >
      <div className="border-b border-stone-300 bg-[#f7f3ea] px-5 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
          Форма ЕРО-1
        </p>
        <h2
          id="application-title"
          className="mt-1 text-xl font-semibold text-slate-950"
        >
          Заявление на формирование объяснительного сообщения
        </h2>
      </div>

      <form
        className="grid gap-5 p-5"
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-800">
            Ответственное лицо
          </span>
          <input
            aria-invalid={!form.bossName.trim()}
            className="min-h-11 border border-stone-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
            name="bossName"
            onChange={(event) => updateField("bossName", event.target.value)}
            type="text"
            value={form.bossName}
          />
          <span className="text-xs text-slate-500">
            ФИО или обращение к руководителю в рабочем чате.
          </span>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-800">
            Основание обращения
          </span>
          <select
            className="min-h-11 border border-stone-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
            name="situation"
            onChange={(event) => updateField("situation", event.target.value)}
            value={form.situation}
          >
            {situations.map((situation) => (
              <option key={situation}>{situation}</option>
            ))}
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-800">
            Своё основание
          </span>
          <input
            aria-invalid={isCustomSituation && !form.customSituation.trim()}
            className="min-h-11 border border-stone-300 bg-white px-3 text-sm text-slate-900 outline-none transition disabled:bg-stone-100 disabled:text-slate-400 focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
            disabled={!isCustomSituation}
            name="customSituation"
            onChange={(event) =>
              updateField("customSituation", event.target.value)
            }
            placeholder="Например: перенос согласованной задачи из-за внезапного созвона"
            type="text"
            value={form.customSituation}
          />
          <span className="text-xs text-slate-500">
            Заполняется, если в классификаторе выбрано “Иное основание”.
          </span>
        </label>

        <fieldset className="grid gap-3">
          <legend className="text-sm font-medium text-slate-800">
            Тон сообщения
          </legend>
          <div className="grid gap-2 sm:grid-cols-2">
            {tones.map((tone) => (
              <label
                className="flex min-h-11 items-center gap-2 border border-stone-300 bg-white px-3 text-sm text-slate-700"
                key={tone}
              >
                <input
                  checked={form.tone === tone}
                  className="h-4 w-4 accent-blue-800"
                  name="tone"
                  onChange={() => updateField("tone", tone)}
                  type="radio"
                />
                {tone}
              </label>
            ))}
          </div>
        </fieldset>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-800">
            Уровень правдоподобности
          </span>
          <select
            className="min-h-11 border border-stone-300 bg-white px-3 text-sm text-slate-900 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
            name="plausibilityLevel"
            onChange={(event) =>
              updateField("plausibilityLevel", event.target.value)
            }
            value={form.plausibilityLevel}
          >
            <option>Базовый</option>
            <option>Повышенный</option>
            <option>Строго реалистичный</option>
          </select>
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-800">
            Дополнительные обстоятельства
          </span>
          <textarea
            className="min-h-28 resize-y border border-stone-300 bg-white px-3 py-3 text-sm leading-6 text-slate-900 outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
            name="context"
            onChange={(event) => updateField("context", event.target.value)}
            value={form.context ?? ""}
          />
        </label>

        <button
          className="min-h-12 border border-blue-900 bg-blue-900 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-950 disabled:cursor-not-allowed disabled:border-slate-400 disabled:bg-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-800 focus:ring-offset-2 focus:ring-offset-[#fffdf8]"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting
            ? "Заявление находится на рассмотрении"
            : "Направить на рассмотрение комиссии"}
        </button>

        <div aria-live="polite" className="min-h-5 text-sm">
          {errorMessage ? (
            <p className="text-red-800">{errorMessage}</p>
          ) : validationError ? (
            <p className="text-slate-500">{validationError}</p>
          ) : (
            <p className="text-emerald-800">Форма готова к регистрации.</p>
          )}
        </div>
      </form>
    </section>
  );
}
