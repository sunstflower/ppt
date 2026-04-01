import { Link } from 'react-router-dom'

export default function SubtopicSkeletonPage({ topicTitle, subtopicTitle, description, parentPath }) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_20%_10%,rgba(16,185,129,0.14)_0%,rgba(2,6,23,0)_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,rgba(99,102,241,0.12)_0%,rgba(2,6,23,0)_55%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
        <div className="mb-6 flex flex-wrap gap-3">
          <Link
            to={parentPath}
            className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)] hover:border-slate-600/80 hover:bg-slate-900/65"
          >
            ← 返回上一级
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)] hover:border-slate-600/80 hover:bg-slate-900/65"
          >
            返回首页
          </Link>
        </div>

        <section className="rounded-2xl border border-slate-800/80 bg-slate-900/55 p-6 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.05)] backdrop-blur">
          <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-300/80">
            {topicTitle}
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{subtopicTitle}</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{description}</p>

          <div className="mt-8 rounded-2xl border border-dashed border-slate-700 bg-slate-950/45 p-6">
            <div className="text-sm font-medium text-slate-200">动画页面骨架已建立</div>
            <div className="mt-2 text-xs leading-6 text-slate-400">
              当前页面仅完成命名、路由与结构占位，后续可在此独立实现该小知识点的交互式动画。
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
