import { Link } from 'react-router-dom'
import TestingView from '../../modules/testing/TestingView.jsx'

export default function TestingPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_20%_10%,rgba(16,185,129,0.14)_0%,rgba(2,6,23,0)_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,rgba(99,102,241,0.12)_0%,rgba(2,6,23,0)_55%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)] hover:border-slate-600/80 hover:bg-slate-900/65"
          >
            ← 返回首页
          </Link>
        </div>

        <section className="relative overflow-hidden rounded-[2rem] border border-slate-800/80 bg-slate-900/55 p-6 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.05)] backdrop-blur md:p-7">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_38%,rgba(16,185,129,0.06)_100%)]" />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/16 bg-emerald-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-emerald-100/90">
              Software Testing
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight md:text-3xl">测试</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300/80">
              从最小代码单元到最终用户验收，测试通过分层验证、缺陷跟踪与回归检查，持续保证软件质量。
            </p>
          </div>

          <div className="relative mt-6">
            <TestingView />
          </div>
        </section>
      </div>
    </div>
  )
}
