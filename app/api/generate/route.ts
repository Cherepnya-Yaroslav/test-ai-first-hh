import { NextResponse } from "next/server";
import OpenAI from "openai";

import { createFallbackResponse } from "@/lib/fallback";
import type { GenerateRequest, GenerateResponse } from "@/lib/types";

const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";
const OPENROUTER_MODEL =
  process.env.OPENROUTER_MODEL ?? "openai/gpt-oss-20b:free";

type ValidationResult =
  | { ok: true; data: GenerateRequest }
  | { ok: false; error: string };

export async function POST(request: Request) {
  const validation = await validateRequest(request);

  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const fallback = createFallbackResponse(validation.data);

  if (!process.env.OPENROUTER_API_KEY) {
    return NextResponse.json(fallback);
  }

  try {
    const client = new OpenAI({
      apiKey: process.env.OPENROUTER_API_KEY,
      baseURL: OPENROUTER_BASE_URL,
      defaultHeaders: {
        "HTTP-Referer": "http://localhost:3000",
        "X-Title": "Unified Explanatory Registry",
      },
    });

    const completion = await client.chat.completions.create({
      model: OPENROUTER_MODEL,
      temperature: 0.55,
      max_tokens: 400,
      messages: [
        {
          role: "system",
          content:
            "You write believable, polite, ready-to-send explanations in Russian for workplace situations. Avoid illegal, medical, dangerous, or extreme claims. Keep the message concise, natural, and realistic. Return strict JSON only with keys: message, plausibilityScore, verdict.",
        },
        {
          role: "user",
          content: buildUserPrompt(validation.data),
        },
      ],
    });

    const content = completion.choices[0]?.message.content;
    const parsed = parseGenerateResponse(content);

    return NextResponse.json(parsed ?? fallback);
  } catch (error) {
    console.error("OpenRouter generation failed", error);
    return NextResponse.json(fallback);
  }
}

async function validateRequest(request: Request): Promise<ValidationResult> {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return { ok: false, error: "Invalid JSON body." };
  }

  if (!isRecord(body)) {
    return { ok: false, error: "Request body must be an object." };
  }

  const bossName = readRequiredString(body, "bossName");
  const situation = readRequiredString(body, "situation");
  const tone = readRequiredString(body, "tone");
  const plausibilityLevel = readRequiredString(body, "plausibilityLevel");

  if (!bossName || !situation || !tone || !plausibilityLevel) {
    return { ok: false, error: "Missing required generation fields." };
  }

  const context = readOptionalString(body, "context");

  return {
    ok: true,
    data: {
      bossName,
      situation,
      tone,
      plausibilityLevel,
      context,
    },
  };
}

function buildUserPrompt(request: GenerateRequest) {
  return JSON.stringify(
    {
      task: "Сформируй готовое сообщение на русском языке для отправки руководителю.",
      constraints: [
        "Обращайся к руководителю по имени или обращению из bossName.",
        "Сообщение должно быть пригодно для рабочего мессенджера.",
        "Не добавляй незаконные, медицинские, опасные или экстремальные причины.",
        "Не выдумывай катастрофы и драматичные происшествия.",
        "Не используй markdown и лишние пояснения.",
        "Верни только JSON.",
      ],
      input: request,
      responseShape: {
        message: "string",
        plausibilityScore: "number from 1 to 100",
        verdict: "short Russian commission-style verdict",
      },
    },
    null,
    2,
  );
}

function parseGenerateResponse(content: string | null | undefined) {
  if (!content) {
    return null;
  }

  const directParse = parseJsonObject(content);

  if (directParse) {
    return directParse;
  }

  const jsonMatch = content.match(/\{[\s\S]*\}/);

  if (!jsonMatch) {
    return null;
  }

  return parseJsonObject(jsonMatch[0]);
}

function parseJsonObject(input: string) {
  try {
    const parsed: unknown = JSON.parse(input);

    if (!isRecord(parsed)) {
      return null;
    }

    const message = readRequiredString(parsed, "message");
    const verdict = readRequiredString(parsed, "verdict");
    const plausibilityScore = readScore(parsed.plausibilityScore);

    if (!message || !verdict || plausibilityScore === null) {
      return null;
    }

    return {
      message,
      plausibilityScore,
      verdict,
    } satisfies GenerateResponse;
  } catch {
    return null;
  }
}

function readRequiredString(record: Record<string, unknown>, key: string) {
  const value = record[key];

  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, 800);
}

function readOptionalString(record: Record<string, unknown>, key: string) {
  const value = record[key];

  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim().slice(0, 1200);
  return trimmed || undefined;
}

function readScore(value: unknown) {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return null;
  }

  return Math.max(1, Math.min(100, Math.round(value)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
