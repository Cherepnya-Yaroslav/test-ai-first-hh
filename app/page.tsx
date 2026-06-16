import { RegistryWorkspace } from "@/components/RegistryWorkspace";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col px-5 py-5 sm:px-6 lg:px-8">
        <header className="border-b border-stone-300 pb-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Федеральный контур служебных объяснений
              </p>
              <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-slate-950 sm:text-4xl lg:text-5xl">
                Единый Реестр Объяснительных
              </h1>
            </div>
            <div className="grid gap-2 text-xs text-slate-600 sm:grid-cols-3 lg:w-[430px]">
              <div className="border border-stone-300 bg-[#fbfaf6] px-3 py-2">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  Версия
                </span>
                ЕРО v4.3
              </div>
              <div className="border border-stone-300 bg-[#fbfaf6] px-3 py-2">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  Статус
                </span>
                Прием обращений
              </div>
              <div className="border border-stone-300 bg-[#fbfaf6] px-3 py-2">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate-500">
                  Регламент
                </span>
                12-ОБ/2026
              </div>
            </div>
          </div>
        </header>

        <RegistryWorkspace />

        <footer className="border-t border-stone-300 py-4 text-xs leading-5 text-slate-500">
          Эксплуатация системы осуществляется согласно внутреннему регламенту.
          Номер демонстрационного стенда: ЕРО-МВП-0001. Данные не направляются
          в настоящий реестр.
        </footer>
      </div>
    </main>
  );
}
