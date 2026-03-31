import { motion as Motion } from 'framer-motion'
import {
  BadgeCheck,
  Bug,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
  Siren,
} from 'lucide-react'

export default function TestingView() {
  const testLevels = [
    {
      label: '单元测试',
      tone: 'green',
      desc: '验证函数、类和组件等最小单元的逻辑正确性。',
      focus: '速度快、定位准、覆盖细节',
      defects: 1,
    },
    {
      label: '集成测试',
      tone: 'amber',
      desc: '验证模块之间的接口调用、数据流和协同是否正常。',
      focus: '关注接口契约与协作链路',
      defects: 2,
    },
    {
      label: '系统测试',
      tone: 'sky',
      desc: '站在完整系统视角检查功能、性能和稳定性。',
      focus: '覆盖真实运行环境下的整体行为',
      defects: 3,
    },
    {
      label: '验收测试',
      tone: 'red',
      desc: '从用户和业务目标出发确认系统是否真正可交付。',
      focus: '检验“是否满足需求并可上线”',
      defects: 4,
    },
  ]

  const workflow = [
    {
      title: '测试计划',
      detail: '明确范围、策略、资源、进度与退出条件。',
      icon: ClipboardCheck,
      color: 'emerald',
    },
    {
      title: '设计用例',
      detail: '围绕正常流、异常流、边界值设计测试数据。',
      icon: Bug,
      color: 'amber',
    },
    {
      title: '执行与记录',
      detail: '执行脚本与手工验证，记录缺陷、现象与复现路径。',
      icon: Siren,
      color: 'rose',
    },
    {
      title: '回归与评估',
      detail: '修复后重新验证，并评估质量是否达到发布标准。',
      icon: CheckCircle2,
      color: 'sky',
    },
  ]

  const principles = [
    '测试目标是尽早发现问题，而不是证明程序绝对无错。',
    '好的测试要覆盖高风险场景、边界条件和关键业务路径。',
    '测试应具备可重复性，结果可追踪、缺陷可复现。',
    '自动化测试适合高频回归，手工测试适合探索体验问题。',
  ]

  const toneToColor = {
    green: 'from-emerald-400/30 to-emerald-500/20 border-emerald-500/60',
    amber: 'from-amber-400/25 to-amber-500/20 border-amber-500/60',
    sky: 'from-sky-400/25 to-cyan-500/20 border-sky-500/60',
    red: 'from-rose-400/25 to-rose-500/20 border-rose-500/60',
  }

  const iconTone = {
    emerald: 'bg-emerald-500/12 text-emerald-300 border-emerald-400/30',
    amber: 'bg-amber-500/12 text-amber-300 border-amber-400/30',
    rose: 'bg-rose-500/12 text-rose-300 border-rose-400/30',
    sky: 'bg-sky-500/12 text-sky-300 border-sky-400/30',
  }

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">测试</h2>
          <p className="text-xs text-slate-400">用多层测试与闭环流程把缺陷逐步拦截</p>
        </div>
      </header>

      <Motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200/80">
              Defect Defense
            </div>
            <h3 className="mt-2 text-lg font-semibold text-slate-50">缺陷在不同测试层的逐级拦截</h3>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {testLevels.map((item, index) => (
            <Motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.09 }}
              className={`relative overflow-hidden rounded-2xl border bg-gradient-to-b p-5 ${toneToColor[item.tone]}`}
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_56%)]" />
              <Motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, delay: index * 0.22 }}
                className="relative flex items-center gap-2 text-xs font-semibold text-slate-50"
              >
                <BadgeCheck className="h-4 w-4" />
                {item.label}
              </Motion.div>
              <div className="relative mt-3 text-xs leading-5 text-slate-100/85">{item.desc}</div>
              <div className="relative mt-4 rounded-xl border border-white/10 bg-slate-950/25 px-3 py-2 text-[11px] text-slate-100/75">
                核心关注：{item.focus}
              </div>
              <div className="relative mt-4 flex items-center gap-1.5">
                {Array.from({ length: item.defects }).map((_, dotIndex) => (
                  <Motion.span
                    key={`${item.label}-${dotIndex}`}
                    animate={{ scale: [1, 1.25, 1], opacity: [0.55, 1, 0.55] }}
                    transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.2 + dotIndex * 0.12 }}
                    className="h-2.5 w-2.5 rounded-full bg-white/80"
                  />
                ))}
                <span className="ml-2 text-[11px] text-slate-100/70">示意该层可发现的典型问题</span>
              </div>
            </Motion.div>
          ))}
        </div>
      </Motion.div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
          <div className="mb-4 text-sm font-semibold text-slate-100">测试流程</div>
          <div className="space-y-3">
            {workflow.map((item, index) => {
              const Icon = item.icon

              return (
                <Motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.18 + index * 0.08 }}
                  className="relative flex gap-3 rounded-xl border border-slate-700/70 bg-slate-800/80 p-3"
                >
                  {index !== workflow.length - 1 ? (
                    <div className="pointer-events-none absolute bottom-[-14px] left-8 top-full w-px bg-gradient-to-b from-emerald-400/60 to-transparent" />
                  ) : null}
                  <div
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${iconTone[item.color]}`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-slate-100">{item.title}</div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{item.detail}</div>
                  </div>
                </Motion.div>
              )
            })}
          </div>
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-4 text-sm font-semibold text-slate-100">关键知识点</div>
          <div className="space-y-3 text-xs leading-5 text-slate-300">
            {principles.map((item, index) => (
              <Motion.div
                key={item}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.44 + index * 0.07 }}
                className="flex gap-3 rounded-xl bg-slate-800/80 px-3 py-3"
              >
                <Motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className="mt-1 h-2 w-2 shrink-0 rounded-full bg-emerald-400"
                />
                <span>{item}</span>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </div>
    </section>
  )
}
