import { motion } from 'framer-motion'

export default function ArrowFlow({ active = false, vertical = false }) {
  return (
    <div className={`relative flex items-center justify-center ${vertical ? 'h-10 w-6' : 'h-6 w-10'}`}>
      <motion.div
        animate={{ opacity: active ? 1 : 0.35, scale: active ? 1 : 0.92 }}
        className={`rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 ${vertical ? 'h-8 w-0.5' : 'h-0.5 w-8'}`}
      />
      <motion.div
        animate={{ opacity: active ? 1 : 0.35, x: vertical ? 0 : active ? 2 : 0, y: vertical ? (active ? 2 : 0) : 0 }}
        className={`absolute border-emerald-300 ${vertical ? 'bottom-1 border-x-[5px] border-t-[8px] border-x-transparent border-t-emerald-300' : 'right-1 border-y-[5px] border-l-[8px] border-y-transparent border-l-emerald-300'}`}
      />
    </div>
  )
}
