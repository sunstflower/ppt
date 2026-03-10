import { Link } from 'react-router-dom'
import { Brain, GitBranch, LayoutPanelLeft, TestTube2 } from 'lucide-react'

const topicButtons = [
  {
    to: '/process-model',
    label: '软件过程模型',
    description: '过程视角下的软件生命周期',
    icon: GitBranch,
  },
  {
    to: '/requirements',
    label: '需求分析',
    description: '把需求从模糊变清晰',
    icon: Brain,
  },
  {
    to: '/design',
    label: '系统设计',
    description: '架构与模块的分解与组合',
    icon: LayoutPanelLeft,
  },
  {
    to: '/testing',
    label: '测试',
    description: '多层保障软件质量',
    icon: TestTube2,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_20%_10%,rgba(16,185,129,0.16)_0%,rgba(2,6,23,0)_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_20%,rgba(99,102,241,0.14)_0%,rgba(2,6,23,0)_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_90%,rgba(56,189,248,0.10)_0%,rgba(2,6,23,0)_55%)]" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-8 px-4 py-10 md:px-8">
        <header className="space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            软件工程 · 交互动画知识点
          </div>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
              四大知识点入口
            </h1>
            <p className="mt-1 max-w-2xl text-xs text-slate-400 md:text-sm">
              选择一个知识点进入后续的动画展示页面（页面内容后续再补充）。
            </p>
          </div>
        </header>

        <main className="grid gap-4 md:grid-cols-2">
          {topicButtons.map((topic) => {
            const Icon = topic.icon
            return (
              <Link
                key={topic.to}
                to={topic.to}
                className="group relative overflow-hidden rounded-2xl border border-slate-800/80 bg-slate-900/55 p-5 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.85),0_1px_0_rgba(255,255,255,0.05)] backdrop-blur transition hover:-translate-y-0.5 hover:border-slate-600/80 hover:bg-slate-900/70 hover:shadow-[0_26px_80px_-34px_rgba(0,0,0,0.9),0_1px_0_rgba(255,255,255,0.06)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                  <div className="absolute -inset-24 bg-[conic-gradient(from_180deg_at_50%_50%,rgba(16,185,129,0.10),rgba(99,102,241,0.10),rgba(56,189,248,0.10),rgba(16,185,129,0.10))] blur-2xl" />
                </div>
                <div className="pointer-events-none absolute inset-0 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="text-base font-semibold text-slate-50">
                      {topic.label}
                    </div>
                    <div className="text-xs text-slate-400">
                      {topic.description}
                    </div>
                  </div>
                  <div className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/60 text-slate-200 shadow-[0_10px_30px_-18px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.06)] transition group-hover:border-emerald-400/40 group-hover:bg-emerald-500/10 group-hover:text-emerald-200">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
              </Link>
            )
          })}
        </main>
      </div>
    </div>
  )
}

