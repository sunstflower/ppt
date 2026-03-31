import { motion as Motion } from 'framer-motion'
import { ArrowRight, Workflow } from 'lucide-react'

export default function ProcessModelView() {
  const phases = [
    {
      title: '可行性分析',
      desc: '确认项目值不值得做，先评估成本、收益与风险。',
      output: '立项判断',
    },
    {
      title: '需求分析',
      desc: '澄清用户真正需要什么，整理范围、目标与约束。',
      output: '需求规格',
    },
    {
      title: '系统设计',
      desc: '把需求转成架构、模块、接口和数据方案。',
      output: '设计蓝图',
    },
    {
      title: '编码与实现',
      desc: '开发人员依据设计完成功能实现与联调。',
      output: '可运行系统',
    },
    {
      title: '测试与维护',
      desc: '验证质量、修复问题，并在运行后持续优化。',
      output: '稳定交付',
    },
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
          <Workflow className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">软件过程模型</h2>
          <p className="text-xs text-slate-400">让“从想法到交付”的生命周期变得可视、可讲解</p>
        </div>
      </header>

      <Motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-200/80">
              Lifecycle Demo
            </div>
            <h3 className="mt-2 text-lg font-semibold text-slate-50">项目如何一步步流向交付</h3>
          </div>
          <div className="hidden rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-400 lg:block">
            顺序推进 · 产出逐步明确
          </div>
        </div>

        <div className="mt-5 grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
          <div className="grid gap-4 md:grid-cols-5">
            {phases.map((phase, index) => (
              <div key={phase.title} className="relative">
                <Motion.div
                  initial={{ opacity: 0, y: 16, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: index * 0.12 }}
                  className="h-full rounded-2xl border border-slate-700/70 bg-slate-900/85 p-4"
                >
                  <Motion.div
                    animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: index * 0.28 }}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/15 text-sm font-semibold text-emerald-300"
                  >
                    {index + 1}
                  </Motion.div>
                  <div className="mt-3 text-sm font-semibold text-slate-100">{phase.title}</div>
                  <div className="mt-2 text-xs leading-5 text-slate-400">{phase.desc}</div>
                  <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/8 px-3 py-2 text-[11px] text-emerald-200/90">
                    输出：{phase.output}
                  </div>
                </Motion.div>

                {index < phases.length - 1 ? (
                  <Motion.div
                    initial={{ opacity: 0, scaleX: 0.65 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.15 + index * 0.12 }}
                    className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 md:flex"
                  >
                    <Motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, delay: index * 0.2 }}
                      className="rounded-full border border-slate-700/80 bg-slate-950/90 p-2 text-emerald-300"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Motion.div>
                  </Motion.div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-700/70 bg-slate-900/80 p-4">
            <div className="text-sm font-semibold text-slate-100">动画表达重点</div>
            <div className="mt-4 space-y-3 text-xs leading-5 text-slate-300">
              {[
                '编号脉冲表示阶段按时间顺序推进。',
                '箭头往复移动表示工作成果持续向下一阶段传递。',
                '每个阶段都明确输入活动与阶段产出，便于课堂讲解。',
              ].map((item, index) => (
                <Motion.div
                  key={item}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08 }}
                  className="rounded-xl bg-slate-800/80 px-3 py-3"
                >
                  {item}
                </Motion.div>
              ))}
            </div>
          </div>
        </div>
      </Motion.div>
    </section>
  )
}
