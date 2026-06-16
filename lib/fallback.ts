import type { GenerateRequest, GenerateResponse } from "./types";

const situationPhrases: Record<string, string> = {
  "Нарушение графика прибытия":
    "сегодня утром возникла задержка по дороге, из-за которой я выбился из обычного графика прибытия",
  "Пропуск коммуникационного мероприятия":
    "я поздно увидел уведомление и не успел подключиться к обсуждению вовремя",
  "Несвоевременное предоставление результата":
    "оценка объема задачи оказалась неточной, поэтому результат потребовал больше времени, чем я планировал",
  "Несданная домашняя работа":
    "я не успел завершить материал в согласованный срок и не предупредил об этом заранее",
  "Забытый день рождения":
    "я упустил важную дату и осознал это уже после того, как момент был пропущен",
  "Срыв установленного срока":
    "по ходу выполнения всплыли дополнительные детали, из-за чего срок сместился относительно первоначального плана",
  "Неответ на входящее сообщение":
    "сообщение было просмотрено слишком поздно, и я не дал ответ в ожидаемый срок",
  "Отсутствие на плановом совещании":
    "я неверно зафиксировал время встречи и не подключился к ней вовремя",
};

const toneIntros: Record<string, string> = {
  "максимально правдоподобно": "добрый день.",
  официально: "добрый день. Прошу принять краткое пояснение по текущей ситуации.",
  виновато: "добрый день. Прошу прощения за сложившуюся ситуацию.",
  спокойно: "добрый день. Коротко поясню обстоятельства.",
  "с легким юмором":
    "добрый день. Постараюсь объяснить ситуацию без лишней драмы, но по существу.",
};

const closingPhrases: Record<string, string> = {
  Базовый:
    "Сейчас уже вернулся к рабочему режиму и держу задачу под контролем.",
  Повышенный:
    "Сейчас уже на связи, в работу вернулся и постараюсь компенсировать задержку без последствий для общего процесса.",
  "Строго реалистичный":
    "Сейчас уже включился в работу, синхронизировал приоритеты и отдельно прослежу, чтобы ситуация не повторилась.",
};

export function createFallbackResponse(
  request: GenerateRequest,
): GenerateResponse {
  const intro = toneIntros[request.tone] ?? toneIntros["максимально правдоподобно"];
  const reason = describeSituation(request.situation);
  const contextSentence = request.context
    ? `Дополнительно отмечу: ${sanitizeContext(request.context)}.`
    : "";
  const closing =
    closingPhrases[request.plausibilityLevel] ?? closingPhrases.Повышенный;

  const message = [
    `${request.bossName}, ${intro}`,
    `По ситуации могу пояснить следующее: ${reason}.`,
    contextSentence,
    closing,
  ]
    .filter(Boolean)
    .join(" ");

  const plausibilityScore = calculatePlausibilityScore(request);

  return {
    message,
    plausibilityScore,
    verdict: buildVerdict(plausibilityScore, request.tone),
  };
}

function describeSituation(situation: string) {
  return (
    situationPhrases[situation] ??
    `возникли рабочие обстоятельства по пункту "${situation}", которые потребовали дополнительного времени и внимания`
  );
}

function sanitizeContext(context: string) {
  return context.trim().replace(/\s+/g, " ").slice(0, 220);
}

function calculatePlausibilityScore(request: GenerateRequest) {
  let score = 72;

  if (request.plausibilityLevel === "Базовый") {
    score -= 8;
  }

  if (request.plausibilityLevel === "Повышенный") {
    score += 4;
  }

  if (request.plausibilityLevel === "Строго реалистичный") {
    score += 10;
  }

  if (request.tone === "официально" || request.tone === "спокойно") {
    score += 5;
  }

  if (request.tone === "с легким юмором") {
    score -= 7;
  }

  if (request.tone === "виновато") {
    score += 2;
  }

  if (request.context && request.context.trim().length > 18) {
    score += 5;
  }

  if (request.situation in situationPhrases) {
    score += 3;
  }

  return Math.max(58, Math.min(97, score));
}

function buildVerdict(score: number, tone: string) {
  if (score >= 90) {
    return "Комиссия считает формулировку убедительной и пригодной для немедленного направления руководителю.";
  }

  if (score >= 80) {
    return tone === "с легким юмором"
      ? "Комиссия допустила лёгкий неформальный оттенок и признала сообщение пригодным к отправке."
      : "Комиссия признала объяснение правдоподобным и пригодным для отправки без дополнительной редакции.";
  }

  return "Комиссия подготовила рабочий черновик и рекомендует при необходимости смягчить детали вручную.";
}
