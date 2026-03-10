import { motion } from 'framer-motion'
import { Boxes } from 'lucide-react'

export default function DesignView() {
  const layers = [
    { label: '架构层', detail: '分层 / 微服务 / 模块边界' },
    { label: '模块层', detail: '接口设计、依赖关系、数据流' },
    { label: '组件层', detail: 'UI 组件、状态流转、交互协议' },
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
          <Boxes className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">系统设计</h2>
          <p className="text-xs text-slate-400">从黑盒到白盒的逐层拆解</p>
        </div>
      </header>

      <div className="space-y-3">
        {layers.map((layer, index) => (
          <motion.div
            key={layer.label}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08 }}
            className="flex items-center justify-between rounded-xl border border-slate-700/70 bg-slate-900/80 px-4 py-3 text-sm"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-violet-500/15 text-xs font-medium text-violet-300">
                L{index + 1}
              </span>
              <div>
                <div className="font-medium text-slate-100">{layer.label}</div>
                <div className="text-xs text-slate-400">{layer.detail}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

