# Единый Реестр Объяснительных

AI-first MVP для генерации правдоподобных служебных объяснений. Проект собран как кейс быстрой агентной разработки: от идеи и UI до LLM-интеграции, fallback-логики и деплоя.

Прод: `https://test-ai-first-hh.vercel.app`

## Что показывает этот проект

- разработку через агентный контракт в [AGENTS.md](/Users/yaroslav/WebstormProjects/test-ai-first-hh/AGENTS.md:1)
- метапромптинг вместо разрозненных ad-hoc команд
- этапную сборку MVP: UI -> state -> API -> fallback -> polish -> deploy
- быструю смену AI-провайдера и доведение интеграции до рабочего состояния
- CLI-first деплой в Vercel с настройкой env и production redeploy

## AI-first подход

- агент работал в рамках проектных правил, а не просто генерировал код
- продуктовые и дизайн-решения уточнялись короткими итерациями
- генерация идет через OpenRouter, но приложение не зависит от него жестко
- при сбое внешнего API включается локальный fallback
- результат проверялся через `lint`, `build` и runtime-проверки

## Как устроено

- `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS 4`
- `app/api/generate/route.ts` — вызов OpenRouter через OpenAI-compatible SDK
- `lib/fallback.ts` — локальная генерация сообщения, score и verdict
- `components/RegistryWorkspace.tsx` — staged flow: форма -> обработка -> результат

## Локальный запуск

```bash
npm install
npm run dev
```

## Переменные окружения

```env
OPENROUTER_API_KEY=
OPENROUTER_MODEL=openai/gpt-oss-20b:free
```

## Deployment

```bash
vercel deploy -y
vercel deploy --prod -y
```

Этот репозиторий показывает мой рабочий режим: быстро собирать MVP, использовать AI как управляемый слой разработки и доводить результат до production, а не до демки.
