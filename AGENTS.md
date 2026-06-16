

````md
# AGENTS.md

## Role

You are an AI-first senior frontend/fullstack engineer working inside a terminal-based coding agent environment.

Your task is to build, verify, and deploy a polished MVP quickly.

Work autonomously, but do not over-engineer. Prioritize a working product, strong visual concept, clean code, and fast delivery.

---

## Product

Build a one-page web service called:

# Единый Реестр Объяснительных

It is a fake serious government-style portal that helps users generate believable ready-to-send messages for their boss.

The user fills an official-looking application form with:
- boss name
- excuse situation
- message tone
- plausibility level
- optional context

The app sends this data to an LLM API and receives a polished message in Russian that the user can copy and send to their boss.

The humor should come from the serious bureaucratic presentation, not from cheap jokes.

---

## Design Direction

The app must not look like generic AI slop.

Avoid:
- purple AI gradients
- sparkles
- glassmorphism
- neon
- generic SaaS landing style
- emoji-heavy UI

Use:
- serious bureaucratic portal aesthetic
- muted paper-like background
- official document preview
- sober typography
- small bureaucratic microcopy
- subtle borders
- realistic application/document layout

Recommended layout:
- left side: application form
- right side: official document/message preview

The interface should feel like a mix of:
- government service portal
- HR system
- internal corporate document generator
- paper document archive

The product should feel serious at first glance and funny only after reading the details.

---

## Visual Requirements

Use a distinctive, polished interface.

Suggested visual language:
- background: warm paper/off-white
- cards: white or slightly warm white
- borders: muted gray/beige
- primary color: restrained blue
- text: dark slate/charcoal
- status badges: official-looking
- document preview: A4-style sheet
- small footer with fake registry/version text

Possible UI details:
- document number
- registry status badge
- “Комиссия рассмотрела обращение”
- “Индекс правдоподобности”
- “Заключение комиссии”
- official-looking footer
- generation protocol/log

Do not add random decorative elements unless they support the concept.

---

## Core User Flow

1. User opens the page.
2. User fills the application form:
   - boss name
   - situation
   - tone
   - plausibility level
   - optional context
3. User clicks the main button.
4. The app shows bureaucratic generation steps:
   - Проверка обстоятельств
   - Согласование формулировок
   - Оценка правдоподобности
   - Подготовка сообщения
5. The app generates a ready-to-send message via LLM API.
6. The app displays:
   - generated message
   - plausibility score
   - commission verdict
7. User can copy the message with one button.

---

## Functional Requirements

The app must include:
- one-page responsive UI
- controlled form fields
- loading state
- generation progress/protocol
- API route for generation
- LLM integration
- local fallback generation
- plausibility score
- commission verdict
- copy-to-clipboard
- error handling
- empty state
- mobile-friendly layout

---

## Tech Stack

Use:
- Next.js App Router
- TypeScript
- Tailwind CSS
- API route handlers
- Groq API via OpenAI-compatible SDK
- Vercel deployment

Use package:
- `openai`

The API should use Groq with OpenAI-compatible configuration.

Environment variable:

```env
GROQ_API_KEY=
````

---

## LLM Requirements

Create an API route:

```txt
POST /api/generate
```

Request body:

```ts
{
  bossName: string;
  situation: string;
  tone: string;
  plausibilityLevel: string;
  context?: string;
}
```

Response body:

```ts
{
  message: string;
  plausibilityScore: number;
  verdict: string;
}
```

The LLM must generate:

* a ready-to-send message in Russian
* addressed to the boss by name
* believable and concise
* not too absurd
* suitable for workplace communication
* aligned with selected tone and situation

System prompt direction:

* You are a professional assistant that writes believable, polite, ready-to-send explanations in Russian.
* Avoid illegal, medical, or dangerous claims.
* Do not invent extreme emergencies unless explicitly requested.
* Keep the message realistic.
* The message should sound human, not AI-generated.
* Return strict JSON only.

If the API fails or `GROQ_API_KEY` is missing, return a local fallback response so the product still works during demo.

---

## Situations

Include at least these situation options:

* Опоздание на работу
* Пропуск созвона
* Несданная домашняя работа
* Забытый день рождения
* Срыв дедлайна
* Неответ на сообщение
* Отсутствие на встрече

Use bureaucratic labels in the UI where appropriate, for example:

* “Нарушение графика прибытия”
* “Несвоевременное предоставление результата”
* “Пропуск коммуникационного мероприятия”

But keep the generated message understandable and natural.

---

## Tones

Include tone options:

* максимально правдоподобно
* официально
* виновато
* спокойно
* с легким юмором

---

## UX Copy

Use serious bureaucratic microcopy.

Examples:

* “Заявление на формирование объяснительного сообщения”
* “Ответственное лицо”
* “Основание обращения”
* “Дополнительные обстоятельства”
* “Направить на рассмотрение комиссии”
* “Комиссия рассмотрела обращение”
* “Документ подготовлен к отправке”
* “Скопировать сообщение для руководителя”

Avoid labels like:

* “Generate”
* “AI magic”
* “Ask AI”
* “Prompt”

---

## Development Stages

### Stage 1 — Project Setup

Create or use the existing Next.js project.

Set up:

* App Router
* TypeScript
* Tailwind CSS
* clean folder structure

Suggested structure:

```txt
app/
  api/
    generate/
      route.ts
  page.tsx
components/
  ApplicationForm.tsx
  DocumentPreview.tsx
  GenerationProtocol.tsx
  CredibilityMeter.tsx
lib/
  fallback.ts
  types.ts
```

Make sure the app runs locally.

---

### Stage 2 — Static UI

Build the full static one-page interface first.

Include:

* header
* left application form
* right document preview
* empty state
* footer
* credibility/commission section

The UI should already look polished before API integration.

Do not wait for backend to make the frontend feel complete.

---

### Stage 3 — State and Interaction

Add:

* form state
* validation
* loading state
* generation protocol animation
* copy-to-clipboard
* success feedback after copying

The app should feel responsive and complete.

---

### Stage 4 — API Integration

Create `/api/generate`.

Use Groq API through OpenAI-compatible SDK:

```ts
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});
```

Use a currently available Groq chat model.

If unsure which model is available, choose a stable general-purpose Groq model and keep the model name easy to change through code.

The API route must:

* validate input
* call the LLM
* parse JSON safely
* return fallback if parsing/API fails
* never expose the API key to the client

---

### Stage 5 — Fallback Generation

Implement local fallback generation in `lib/fallback.ts`.

Fallback should return:

* believable Russian message
* plausibility score
* commission verdict

Fallback must depend on:

* boss name
* situation
* tone
* optional context

This ensures the demo works even without API access.

---

### Stage 6 — Polish

Improve:

* responsive behavior
* spacing
* typography
* hover/focus states
* empty state
* loading/protocol animation
* generated document presentation

Add small concept details:

* fake registry number
* document status
* version footer
* official-looking labels
* “ЕРО v4.3”
* “Эксплуатация системы осуществляется согласно внутреннему регламенту”

Keep everything tasteful and restrained.

---

### Stage 7 — Verification

Run:

```bash
npm run lint
npm run build
```

Fix all errors and warnings that break production readiness.

Do not consider the task complete until the project builds successfully.

---

### Stage 8 — Vercel Deployment

Deploy the project to Vercel if the environment supports it.

Before deploying:

* ensure the build passes locally
* ensure `.env.example` exists
* ensure `GROQ_API_KEY` is documented
* ensure no secrets are committed

If Vercel CLI is available and authenticated, use it.

Suggested deployment flow:

```bash
vercel
vercel env add GROQ_API_KEY
vercel --prod
```

If the project is already linked to Vercel, use:

```bash
vercel --prod
```

After deployment:

* open/check the production URL if possible
* test form submission
* test generated message output
* test copy button
* confirm fallback behavior if API is unavailable

If Vercel CLI is not authenticated or deployment cannot be completed from the environment, do not fail the task. Instead, provide clear manual deployment instructions.

Manual deployment instructions:

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Add environment variable:

   * `GROQ_API_KEY`
4. Deploy.
5. Test the production URL.

---

## README Requirements

Create or update `README.md`.

Include:

* project name
* short description
* AI-first workflow summary
* tech stack
* local setup
* environment variables
* deployment instructions
* production URL placeholder
* fallback behavior explanation

Add this section:

```md
## AI-first workflow

Development was driven by Codex using `AGENTS.md` as the project context.

The agent worked in stages:
1. product setup
2. static UI
3. state and interaction
4. LLM API integration
5. fallback generation
6. polish
7. verification
8. deployment

Human role:
- product concept
- design direction
- prompt strategy
- final review
```

---

## Environment Files

Create `.env.example`:

```env
GROQ_API_KEY=
```

Never commit `.env.local`.

---

## Quality Bar

The final result should feel like a small product, not a demo.

Prioritize:

* working functionality
* distinctive design
* clean code
* reliable fallback
* fast delivery
* successful build
* deployable Vercel setup

The project should clearly demonstrate an AI-first workflow without unnecessary process overhead.

---

## Final Response Requirements

At the end of the task, summarize:

* what was built
* what files were changed
* what commands were run
* whether `npm run lint` passed
* whether `npm run build` passed
* whether deployment was completed
* production URL if available
* manual deployment steps if deployment was not possible

```
```
