import { motion } from 'framer-motion'

export default function StageCard({ title, subtitle, active = false, dimmed = false, accent = 'emerald' }) {
  const activeStyles = {
    emerald: 'border-emerald-400/70 bg-emerald-500/10 text-emerald-50',
    violet: 'border-violet-400/70 bg-violet-500/10 text-violet-50',
    amber: 'border-amber-400/70 bg-amber-500/10 text-amber-50',
    cyan: 'border-cyan-400/70 bg-cyan-500/10 text-cyan-50',
    rose: 'border-rose-400/70 bg-rose-500/10 text-rose-50',
  }

  return (
    <motion.div
      layout
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className={`rounded-2xl border p-4 shadow-[0_18px_50px_-30px_rgba(0,0,0,0.85)] ${
        active
          ? activeStyles[accent]
          : dimmed
            ? 'border-slate-800/80 bg-slate-950/30 text-slate-500'
            : 'border-slate-700/80 bg-slate-950/45 text-slate-100'
      }`}
    >
      <div className="text-sm font-semibold">{title}</div>
      {subtitle ? <div className="mt-2 text-xs leading-5 opacity-85">{subtitle}</div> : null}
    </motion.div>
  )
}
