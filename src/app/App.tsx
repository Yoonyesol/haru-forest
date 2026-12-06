import { formatForestDate } from './date'

export function App() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-3xl flex-col justify-center px-5 py-10 sm:px-10">
      <section className="overflow-hidden rounded-[2rem] border border-leaf/15 bg-paper shadow-xl shadow-leaf/5">
        <div className="grove grid min-h-52 place-items-center sm:min-h-72" aria-hidden="true">
          <img src="/forest.svg" alt="" width="144" height="144" className="drop-shadow-lg" />
        </div>
        <div className="px-7 py-8 sm:px-12 sm:py-11">
          <p className="text-sm font-semibold text-moss">{formatForestDate(new Date())}</p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-leaf sm:text-5xl">하루숲</h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-moss">
            오늘의 작은 습관을 기록하고, 쌓여 가는 변화를 돌아보는 곳이에요.
          </p>
          <p className="mt-6 border-t border-leaf/15 pt-5 text-sm text-moss">
            초기 화면입니다. 퀘스트 기록은 다음 단계에서 열려요.
          </p>
        </div>
      </section>
    </main>
  )
}
