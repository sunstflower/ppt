import { motion as Motion } from 'framer-motion'
import { ArrowRight, ListChecks, Users, Wrench } from 'lucide-react'

export default function RequirementsView() {
  const lanes = [
    {
      label: '业务需求',
      icon: ListChecks,
      color: 'from-sky-500/20 to-cyan-500/10 border-sky-400/40 text-sky-200',
      items: ['统一课件展示入口', '降低讲解切换成本', '支持课堂演示与项目汇报'],
    },
    {
      label: '用户需求',
      icon: Users,
      color: 'from-violet-500/20 to-fuchsia-500/10 border-violet-400/40 text-violet-200',
      items: ['首页快速进入主题模块', '页面信息清晰易读', '动画辅助理解软件工程概念'],
    },
    {
      label: '系统需求',
      icon: Wrench,
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-400/40 text-emerald-200',
      items: ['模块化路由结构', '响应式布局适配', '稳定的前端渲染性能'],
    },
  ]

  const roles = [
    {
      label: '教师 / 汇报者',
      detail: '希望按主题顺序快速展示内容，并在讲解时减少页面跳转负担。',
    },
    {
      label: '学生 / 听众',
      detail: '希望通过结构化内容和动效更直观地理解过程模型、需求与设计。',
    },
  ]

  const functionalRequirements = [
    '系统应提供首页，并支持进入需求分析、过程模型、系统设计、测试等页面。',
    '需求分析页面应展示业务需求、用户需求、系统需求和优先级信息。',
    '每个主题页面应支持返回首页，保证演示过程可快速切换。',
    '页面内容应以卡片化方式组织，便于课堂讲解和逐步呈现。',
  ]

  const nonFunctionalRequirements = [
    '界面风格统一，保持深色主题与一致的视觉层级。',
    '首屏信息清晰，关键内容在常见笔记本屏幕上无需频繁滚动即可识别。',
    '动画应平滑且不过度干扰阅读，兼顾展示效果与可读性。',
    '代码结构应便于后续新增模块或替换展示内容。',
  ]

  const priorities = [
    { level: 'P0', title: '核心内容可展示', desc: '确保各主题页面可访问、可阅读、可返回。' },
    { level: 'P1', title: '需求结构完整', desc: '补齐角色、场景、功能与非功能需求。' },
    { level: 'P2', title: '增强动画表达', desc: '用适度动效提升理解和课堂吸引力。' },
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/10 text-sky-400">
          <ListChecks className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">需求分析</h2>
          <p className="text-xs text-slate-400">把模糊想法逐层细化成可实现、可验证的需求</p>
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
            <div className="text-xs font-semibold uppercase tracking-[0.22em] text-sky-200/80">
              Requirement Flow
            </div>
            <h3 className="mt-2 text-lg font-semibold text-slate-50">从目标到实现约束的需求收敛过程</h3>
          </div>
          <div className="hidden rounded-full border border-slate-700/80 bg-slate-900/70 px-3 py-1 text-[11px] text-slate-400 md:block">
            业务 → 用户 → 系统
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {lanes.map((lane, laneIndex) => {
            const Icon = lane.icon

            return (
              <div key={lane.label} className="relative">
                <Motion.div
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: laneIndex * 0.12 }}
                  className="relative rounded-2xl border border-slate-700/70 bg-slate-900/85 p-4"
                >
                  <Motion.div
                    animate={{ y: [0, -4, 0], boxShadow: ['0 0 0 rgba(56,189,248,0)', '0 0 18px rgba(56,189,248,0.15)', '0 0 0 rgba(56,189,248,0)'] }}
                    transition={{ duration: 2.8, repeat: Infinity, delay: laneIndex * 0.35 }}
                    className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br ${lane.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </Motion.div>
                  <div className="mt-4 text-sm font-semibold text-slate-100">{lane.label}</div>
                  <div className="mt-3 space-y-2 text-xs text-slate-100">
                    {lane.items.map((item, itemIndex) => (
                      <Motion.div
                        key={item}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + laneIndex * 0.12 + itemIndex * 0.06 }}
                        className="rounded-xl border border-slate-800 bg-slate-800/80 px-3 py-2"
                      >
                        {item}
                      </Motion.div>
                    ))}
                  </div>
                </Motion.div>

                {laneIndex < lanes.length - 1 ? (
                  <Motion.div
                    initial={{ opacity: 0, scaleX: 0.6 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.26 + laneIndex * 0.12 }}
                    className="pointer-events-none absolute -right-3 top-1/2 hidden -translate-y-1/2 md:flex"
                  >
                    <Motion.div
                      animate={{ x: [0, 8, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, delay: laneIndex * 0.2 }}
                      className="rounded-full border border-slate-700/80 bg-slate-950/90 p-2 text-sky-300"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </Motion.div>
                  </Motion.div>
                ) : null}
              </div>
            )
          })}
        </div>
      </Motion.div>

      <div className="grid gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-3 text-sm font-semibold text-slate-100">用户角色与场景</div>
          <div className="space-y-3">
            {roles.map((role, index) => (
              <Motion.div
                key={role.label}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.32 + index * 0.08 }}
                className="rounded-lg bg-slate-800/80 p-3"
              >
                <div className="text-xs font-medium text-sky-300">{role.label}</div>
                <p className="mt-1 text-xs leading-5 text-slate-300">{role.detail}</p>
              </Motion.div>
            ))}
          </div>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.34 }}
          className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-3 text-sm font-semibold text-slate-100">需求优先级</div>
          <div className="space-y-3">
            {priorities.map((item, index) => (
              <Motion.div
                key={item.level}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.36 + index * 0.08 }}
                className="rounded-lg border border-slate-700/70 bg-slate-800/80 p-3"
              >
                <div className="flex items-center gap-2">
                  <Motion.span
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.3 }}
                    className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-semibold text-sky-300"
                  >
                    {item.level}
                  </Motion.span>
                  <span className="text-xs font-medium text-slate-100">{item.title}</span>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</p>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-3 text-sm font-semibold text-slate-100">功能需求</div>
          <ul className="space-y-2 text-xs leading-5 text-slate-300">
            {functionalRequirements.map((item, index) => (
              <Motion.li
                key={item}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.44 + index * 0.05 }}
                className="flex gap-2 rounded-lg bg-slate-800/80 px-3 py-2"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{item}</span>
              </Motion.li>
            ))}
          </ul>
        </Motion.div>

        <Motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.46 }}
          className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-3 text-sm font-semibold text-slate-100">非功能需求</div>
          <ul className="space-y-2 text-xs leading-5 text-slate-300">
            {nonFunctionalRequirements.map((item, index) => (
              <Motion.li
                key={item}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.05 }}
                className="flex gap-2 rounded-lg bg-slate-800/80 px-3 py-2"
              >
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </Motion.li>
            ))}
          </ul>
        </Motion.div>
      </div>
    </section>
  )
}
