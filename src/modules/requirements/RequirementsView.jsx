import { motion as Motion } from 'framer-motion'
import { ListChecks } from 'lucide-react'

export default function RequirementsView() {
  const lanes = [
    {
      label: '业务需求',
      items: ['统一课件展示入口', '降低讲解切换成本', '支持课堂演示与项目汇报'],
    },
    {
      label: '用户需求',
      items: ['首页快速进入主题模块', '页面信息清晰易读', '动画辅助理解软件工程概念'],
    },
    {
      label: '系统需求',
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
          <p className="text-xs text-slate-400">把模糊想法拆成可实现的需求列表</p>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        {lanes.map((lane, laneIndex) => (
          <Motion.div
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
          </Motion.div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="rounded-xl border border-slate-700/70 bg-slate-900/80 p-4"
        >
          <div className="mb-3 text-sm font-semibold text-slate-100">用户角色与场景</div>
          <div className="space-y-3">
            {roles.map((role) => (
              <div key={role.label} className="rounded-lg bg-slate-800/80 p-3">
                <div className="text-xs font-medium text-sky-300">{role.label}</div>
                <p className="mt-1 text-xs leading-5 text-slate-300">{role.detail}</p>
              </div>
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
            {priorities.map((item) => (
              <div
                key={item.level}
                className="rounded-lg border border-slate-700/70 bg-slate-800/80 p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[11px] font-semibold text-sky-300">
                    {item.level}
                  </span>
                  <span className="text-xs font-medium text-slate-100">{item.title}</span>
                </div>
                <p className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</p>
              </div>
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
            {functionalRequirements.map((item) => (
              <li key={item} className="flex gap-2 rounded-lg bg-slate-800/80 px-3 py-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                <span>{item}</span>
              </li>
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
            {nonFunctionalRequirements.map((item) => (
              <li key={item} className="flex gap-2 rounded-lg bg-slate-800/80 px-3 py-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Motion.div>
      </div>
    </section>
  )
}
