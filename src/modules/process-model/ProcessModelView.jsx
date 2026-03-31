import { motion as Motion } from 'framer-motion'
import { Workflow } from 'lucide-react'

export default function ProcessModelView() {
  const phases = [
    '可行性分析',
    '需求分析',
    '系统设计',
    '编码与实现',
    '测试与维护',
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
          <Workflow className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">软件过程模型</h2>
          <p className="text-xs text-slate-400">从想法到交付的整体生命周期</p>
        </div>
      </header>

      <div className="flex flex-wrap gap-3">
        {phases.map((phase, index) => (
          <Motion.div
            key={phase}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-center gap-2 rounded-xl border border-slate-700/70 bg-slate-800/80 px-3 py-2 text-sm text-slate-100"
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-[11px] font-medium text-emerald-300">
              {index + 1}
            </span>
            <span>{phase}</span>
          </Motion.div>
        ))}
      </div>
    </section>
  )
}
