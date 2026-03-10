import { motion } from 'framer-motion'
import { ListChecks } from 'lucide-react'

export default function RequirementsView() {
  const lanes = [
    { label: '业务视角', items: ['业务目标', '干系人', '约束条件'] },
    { label: '用户视角', items: ['用户画像', '使用场景', '痛点与机会'] },
    { label: '系统视角', items: ['功能需求', '非功能需求', '优先级'] },
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
          <ListChecks className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">需求分析</h2>
          <p className="text-xs text-slate-400">把模糊想法拆成可实现的需求列表</p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {lanes.map((lane, laneIndex) => (
          <motion.div
            key={lane.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: laneIndex * 0.1 }}
            className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-3"
          >
            <div className="mb-2 text-xs font-medium tracking-wide text-slate-400">
              {lane.label}
            </div>
            <ul className="space-y-2 text-xs text-slate-100">
              {lane.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 rounded-lg bg-slate-800/80 px-2 py-1"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

