"use client";

import { useEffect, useState } from "react";

import { ApplicationForm } from "@/components/ApplicationForm";
import { CredibilityMeter } from "@/components/CredibilityMeter";
import { DocumentPreview } from "@/components/DocumentPreview";
import { GenerationProtocol } from "@/components/GenerationProtocol";
import type {
  ApplicationFormState,
  GenerateRequest,
  GenerateResponse,
} from "@/lib/types";

const initialFormState: ApplicationFormState = {
  bossName: "Ирина Сергеевна",
  situation: "Нарушение графика прибытия",
  customSituation: "",
  tone: "максимально правдоподобно",
  plausibilityLevel: "Повышенный",
  context:
    "Нужно написать коротко, без драматизации, чтобы сообщение можно было отправить в мессенджере.",
};

export type GenerationState = "idle" | "loading" | "success" | "error";

export function RegistryWorkspace() {
  const [form, setForm] = useState<ApplicationFormState>(initialFormState);
  const [result, setResult] = useState<GenerateResponse | null>(null);
  const [generationState, setGenerationState] =
    useState<GenerationState>("idle");
  const [activeStep, setActiveStep] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const resolvedSituation =
    form.situation !== "Иное основание"
      ? form.situation
      : form.customSituation.trim();

  const submittedPayload = {
    bossName: form.bossName.trim(),
    situation: resolvedSituation,
    tone: form.tone,
    plausibilityLevel: form.plausibilityLevel,
    context: form.context?.trim() || "Не указаны",
  };

  const validationError = !form.bossName.trim()
    ? "Укажите ответственное лицо."
    : !resolvedSituation
      ? "Выберите основание обращения или впишите своё."
      : "";

  useEffect(() => {
    if (generationState !== "loading") {
      return;
    }

    const intervalId = window.setInterval(() => {
      setActiveStep((step) => Math.min(step + 1, 3));
    }, 650);

    return () => window.clearInterval(intervalId);
  }, [generationState]);

  async function handleSubmit() {
    if (validationError) {
      setErrorMessage(validationError);
      setGenerationState("error");
      return;
    }

    setCopied(false);
    setErrorMessage("");
    setActiveStep(0);
    setResult(null);
    setGenerationState("loading");

    const payload: GenerateRequest = {
      bossName: submittedPayload.bossName,
      situation: submittedPayload.situation,
      tone: submittedPayload.tone,
      plausibilityLevel: submittedPayload.plausibilityLevel,
      context: form.context?.trim() || undefined,
    };

    try {
      const [response] = await Promise.all([
        fetch("/api/generate", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }),
        new Promise((resolve) => window.setTimeout(resolve, 2200)),
      ]);

      if (!response.ok) {
        throw new Error("Generation request failed");
      }

      const data = (await response.json()) as GenerateResponse;
      setResult(data);
      setActiveStep(3);
      setGenerationState("success");
    } catch {
      setErrorMessage(
        "Комиссия не смогла завершить обработку. Повторите направление заявления.",
      );
      setGenerationState("error");
    }
  }

  async function handleCopy() {
    if (!result?.message) {
      return;
    }

    await navigator.clipboard.writeText(result.message);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  }

  function resetWorkflow() {
    setGenerationState("idle");
    setErrorMessage("");
    setActiveStep(0);
    setResult(null);
    setCopied(false);
  }

  if (generationState === "loading") {
    return (
      <section className="py-8">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
          <aside className="border border-stone-300 bg-[#fbfaf6] p-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Досье обращения
            </p>
            <h2 className="font-ledger mt-2 text-2xl font-semibold text-slate-950">
              Заявление принято
            </h2>
            <dl className="mt-5 grid gap-4 text-sm leading-6 text-slate-700">
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Ответственное лицо
                </dt>
                <dd>{submittedPayload.bossName}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Основание
                </dt>
                <dd>{submittedPayload.situation}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Тон
                </dt>
                <dd>{submittedPayload.tone}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  Правдоподобность
                </dt>
                <dd>{submittedPayload.plausibilityLevel}</dd>
              </div>
            </dl>
          </aside>

          <section className="border border-stone-300 bg-[#fffdf8] p-6 shadow-[0_24px_60px_rgba(57,45,30,0.1)] sm:p-8">
            <div className="flex flex-col items-start gap-6">
              <div className="stamp-pulse flex h-24 w-24 items-center justify-center rounded-full border-2 border-blue-900/70 bg-blue-50 px-2 text-center text-[10px] leading-4 font-semibold uppercase tracking-[0.1em] text-blue-900">
                Комиссия
                <br />
                обрабатывает
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Служебный цикл обработки
                </p>
                <h2 className="font-ledger mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">
                  Обрабатываем ваше заявление
                </h2>
                <p className="mt-3 max-w-2xl text-base leading-7 text-slate-700">
                  Система проверяет тон обращения, сводит обстоятельства и
                  готовит формулировку в служебном формате.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {[0, 1, 2, 3].map((step) => (
                <div
                  className={[
                    "loading-ribbon flex items-center justify-between border px-4 py-4 transition",
                    step <= activeStep
                      ? "border-blue-900/25 bg-blue-50"
                      : "border-stone-300 bg-stone-50",
                  ].join(" ")}
                  key={step}
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {
                        [
                          "Проверка обстоятельств",
                          "Согласование формулировок",
                          "Оценка правдоподобности",
                          "Подготовка сообщения",
                        ][step]
                      }
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {step < activeStep
                        ? "Этап завершён и внесён в журнал."
                        : step === activeStep
                          ? "Этап активен. Идёт подготовка служебной записи."
                          : "Ожидает очереди в обработке."}
                    </p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                    {step < activeStep
                      ? "Готово"
                      : step === activeStep
                        ? "В работе"
                        : "Ожидание"}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    );
  }

  if (generationState === "success" && result) {
    return (
      <section className="py-8">
        <div className="mb-6 flex flex-col gap-4 border-b border-stone-300 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Решение комиссии
            </p>
            <h2 className="font-ledger mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">
              Предварительное заключение подготовлено
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-700">
              Формулировка сформирована и готова для отправки руководителю.
              Слева сохранены параметры обращения, справа размещён итоговый
              документ.
            </p>
          </div>
          <button
            className="min-h-11 border border-stone-400 bg-[#fbfaf6] px-4 text-sm font-semibold text-slate-900 transition hover:border-slate-700 hover:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2 focus:ring-offset-background"
            onClick={resetWorkflow}
            type="button"
          >
            Подать новое заявление
          </button>
        </div>

        <div className="grid gap-6 xl:grid-cols-[340px_minmax(0,1fr)]">
          <div className="space-y-6">
            <section className="border border-stone-300 bg-[#fffdf8] p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Параметры обращения
              </p>
              <dl className="mt-5 grid gap-4 text-sm leading-6 text-slate-700">
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                    Ответственное лицо
                  </dt>
                  <dd>{submittedPayload.bossName}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                    Основание
                  </dt>
                  <dd>{submittedPayload.situation}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                    Тон
                  </dt>
                  <dd>{submittedPayload.tone}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-[0.14em] text-slate-500">
                    Дополнительные обстоятельства
                  </dt>
                  <dd>{submittedPayload.context}</dd>
                </div>
              </dl>
            </section>
            <GenerationProtocol
              activeStep={activeStep}
              generationState={generationState}
            />
          </div>

          <div className="space-y-6">
            <DocumentPreview
              copied={copied}
              generationState={generationState}
              onCopy={handleCopy}
              result={result}
            />
            <CredibilityMeter
              generationState={generationState}
              score={result.plausibilityScore}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-8">
      <div className="mx-auto grid max-w-5xl gap-6">
        <div className="border border-stone-300 bg-[#fbfaf6] px-5 py-4 text-sm leading-6 text-slate-700">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
            Порядок рассмотрения
          </p>
          <p className="mt-2">
            Сначала оформите заявление. После отправки система временно
            переключится в режим служебной обработки, а затем покажет итоговое
            предварительное заключение отдельным экраном.
          </p>
        </div>

        <ApplicationForm
          errorMessage={errorMessage}
          form={form}
          isSubmitting={false}
          onChange={setForm}
          onSubmit={handleSubmit}
          validationError={validationError}
        />
        <GenerationProtocol
          activeStep={activeStep}
          generationState={generationState}
        />
      </div>
    </section>
  );
}
