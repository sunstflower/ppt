import { Link } from 'react-router-dom'
import DesignView from '../../modules/design/DesignView.jsx'

export default function DesignPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(72%_58%_at_20%_10%,rgba(168,85,247,0.16)_0%,rgba(2,6,23,0)_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_82%_18%,rgba(56,189,248,0.12)_0%,rgba(2,6,23,0)_58%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(44%_36%_at_54%_84%,rgba(99,102,241,0.14)_0%,rgba(2,6,23,0)_60%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 md:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-800/80 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)] transition hover:border-slate-600/80 hover:bg-slate-900/65"
          >
            ← 返回首页
          </Link>
        </div>

        <section className="relative overflow-hidden rounded-[2rem] border border-slate-800/80 bg-slate-900/50 p-6 shadow-[0_24px_70px_-34px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.05)] backdrop-blur md:p-7">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.05)_0%,rgba(255,255,255,0)_38%,rgba(168,85,247,0.08)_100%)]" />
          <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

          <div className="relative">
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-300/16 bg-violet-300/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-violet-100/90">
              System Design
            </div>
            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-slate-50 md:text-3xl">
              系统设计
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300/80">
              通过分层卡片、流程链路和质量属性视图，展示系统设计的目标、原则、设计层次与关键知识点。
            </p>
          </div>

          <div className="relative mt-6">
            <DesignView />
          </div>
        </section>
      </div>
    </div>
  )
}
