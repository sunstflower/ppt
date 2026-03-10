import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

export default function TestingView() {
  const rings = [
    { label: '单元测试', tone: 'green', desc: '验证最小单元的正确性' },
    { label: '集成测试', tone: 'amber', desc: '验证模块之间的协作' },
    { label: '系统 / 验收测试', tone: 'red', desc: '从用户视角检查整体质量' },
  ]

  const toneToColor = {
    green: 'from-emerald-400/30 to-emerald-500/20 border-emerald-500/60',
    amber: 'from-amber-400/25 to-amber-500/20 border-amber-500/60',
    red: 'from-rose-400/25 to-rose-500/20 border-rose-500/60',
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">测试</h2>
          <p className="text-xs text-slate-400">多层防线共同保证软件质量</p>
        </div>
      </header>

      <div className="flex flex-wrap justify-center gap-4">
        {rings.map((ring, index) => (
          <motion.div
            key={ring.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.09 }}
            className={`relative flex h-32 w-32 flex-col items-center justify-center rounded-full border bg-gradient-to-b ${toneToColor[ring.tone]} text-center`}
          >
            <div className="text-xs font-semibold text-slate-50">
              {ring.label}
            </div>
            <div className="mt-1 px-4 text-[10px] text-slate-100/80">
              {ring.desc}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

