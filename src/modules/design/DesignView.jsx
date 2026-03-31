import { motion as Motion } from 'framer-motion'
import {
  Boxes,
  Component,
  Database,
  Layers3,
  Network,
  Shield,
  Sparkles,
  Waypoints,
} from 'lucide-react'

export default function DesignView() {
  const designGoals = [
    '把需求转换为可实现的技术方案',
    '在复杂度、成本、性能之间取得平衡',
    '为编码、测试、部署和维护提供结构基础',
  ]

  const layers = [
    {
      label: '架构设计',
      detail: '确定系统边界、技术风格、核心子系统与部署形态',
      icon: Layers3,
      badge: 'L1',
      tone: 'from-violet-500/20 to-fuchsia-500/10 border-violet-400/40 text-violet-200',
      points: ['B/S 或 C/S', '分层 / 微服务 / 事件驱动', '高可用与可扩展策略'],
    },
    {
      label: '模块设计',
      detail: '划分模块职责，明确输入输出、依赖关系和协作方式',
      icon: Component,
      badge: 'L2',
      tone: 'from-sky-500/20 to-cyan-500/10 border-sky-400/40 text-sky-200',
      points: ['高内聚低耦合', '接口与契约', '控制流与数据流'],
    },
    {
      label: '数据设计',
      detail: '围绕业务对象组织数据结构、存储模型与一致性规则',
      icon: Database,
      badge: 'L3',
      tone: 'from-emerald-500/20 to-teal-500/10 border-emerald-400/40 text-emerald-200',
      points: ['实体与关系', '缓存与持久化', '一致性与冗余控制'],
    },
    {
      label: '接口与交互设计',
      detail: '定义人机交互与模块通信的方式，保证易用与稳定',
      icon: Network,
      badge: 'L4',
      tone: 'from-amber-500/20 to-orange-500/10 border-amber-400/40 text-amber-200',
      points: ['UI 流程与页面跳转', 'API 参数与错误码', '消息与状态同步'],
    },
  ]

  const principles = [
    {
      label: '抽象与分层',
      desc: '通过层次隔离变化，让问题在不同抽象级别上被理解和处理。',
    },
    {
      label: '模块化',
      desc: '把系统拆成职责单一的模块，方便开发、测试、复用与维护。',
    },
    {
      label: '高内聚低耦合',
      desc: '模块内部紧密关联，模块之间减少不必要依赖。',
    },
    {
      label: '面向变化设计',
      desc: '预留扩展点，让未来需求变更不会破坏主体结构。',
    },
  ]

  const flow = [
    { step: '输入', detail: '需求规格说明、约束条件、业务流程' },
    { step: '分析', detail: '识别核心对象、职责边界与关键场景' },
    { step: '拆解', detail: '形成架构、模块、数据和接口视图' },
    { step: '评审', detail: '验证可行性、风险点、性能与安全性' },
    { step: '输出', detail: '设计文档、原型图、接口说明与数据库方案' },
  ]

  const qualityAttributes = [
    { label: '性能', desc: '响应时间、吞吐量、资源利用率', icon: Sparkles },
    { label: '安全性', desc: '鉴权、权限、审计、数据保护', icon: Shield },
    { label: '可维护性', desc: '结构清晰、便于定位与演进', icon: Waypoints },
  ]

  return (
    <section className="flex flex-col gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 shadow-lg">
      <header className="flex items-center gap-3">
        <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
          <Boxes className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-slate-50">系统设计</h2>
          <p className="text-xs text-slate-400">用分层动画把“从需求到蓝图”的拆解过程讲清楚</p>
        </div>
      </header>

      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]"
      >
        <div className="rounded-2xl border border-slate-700/70 bg-slate-950/70 p-5">
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200/80">
            Design Goals
          </div>
          <h3 className="mt-2 text-xl font-semibold text-slate-50">系统设计解决什么问题？</h3>
          <div className="mt-4 space-y-3">
            {designGoals.map((goal, index) => (
              <Motion.div
                key={goal}
                initial={{ opacity: 0, x: -18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + index * 0.08 }}
                className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-[11px] font-semibold text-violet-200">
                  {index + 1}
                </span>
                <span className="text-sm leading-6 text-slate-200">{goal}</span>
              </Motion.div>
            ))}
          </div>
        </div>

        <Motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.12 }}
          className="relative overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-slate-900/90 to-slate-950 p-5"
        >
          <div className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-200/80">Layered Demo</div>
          <div className="mt-5 flex min-h-[250px] flex-col justify-center gap-3">
            {layers.map((layer, index) => (
              <Motion.div
                key={layer.label}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.18 + index * 0.1 }}
                className="relative rounded-xl border border-slate-700/70 bg-slate-950/75 px-4 py-3"
              >
                <Motion.div
                  animate={{ x: [0, 10, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, delay: index * 0.24 }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1 rounded-l-xl bg-gradient-to-b from-violet-300/70 to-transparent"
                />
                <div className="flex items-center justify-between gap-3">
                  <div className="text-sm font-medium text-slate-100">{layer.label}</div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-slate-400">{layer.badge}</div>
                </div>
                <div className="mt-1 text-xs text-slate-400">{layer.detail}</div>
              </Motion.div>
            ))}
          </div>
        </Motion.div>
      </Motion.div>

      <div className="space-y-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">设计层次</h3>
          <p className="text-xs text-slate-400">动画突出“先架构、再模块、再数据、最后接口”的逐步细化关系</p>
        </div>

        {layers.map((layer, index) => {
          const Icon = layer.icon

          return (
            <Motion.div
              key={layer.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="rounded-2xl border border-slate-700/70 bg-slate-900/80 px-4 py-4 text-sm"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-3">
                  <Motion.span
                    animate={{ y: [0, -4, 0] }}
                    transition={{ duration: 2.3, repeat: Infinity, delay: index * 0.2 }}
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${layer.tone}`}
                  >
                    <Icon className="h-4 w-4" />
                  </Motion.span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-300">
                        {layer.badge}
                      </span>
                      <div className="font-medium text-slate-100">{layer.label}</div>
                    </div>
                    <div className="mt-1 text-xs leading-5 text-slate-400">{layer.detail}</div>
                  </div>
                </div>

                <div className="grid gap-2 md:grid-cols-3 lg:min-w-[420px]">
                  {layer.points.map((point, pointIndex) => (
                    <Motion.div
                      key={point}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + index * 0.08 + pointIndex * 0.05 }}
                      className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2 text-xs text-slate-200"
                    >
                      {point}
                    </Motion.div>
                  ))}
                </div>
              </div>
            </Motion.div>
          )
        })}
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-2xl border border-slate-700/70 bg-slate-950/60 p-5">
          <div className="text-sm font-semibold text-slate-100">核心原则</div>
          <div className="mt-4 space-y-3">
            {principles.map((item, index) => (
              <Motion.div
                key={item.label}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + index * 0.08 }}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-4"
              >
                <div className="text-sm font-medium text-slate-100">{item.label}</div>
                <div className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</div>
              </Motion.div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-700/70 bg-slate-950/60 p-5">
          <div className="text-sm font-semibold text-slate-100">设计流程</div>
          <div className="mt-4 space-y-3">
            {flow.map((item, index) => (
              <Motion.div
                key={item.step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.14 + index * 0.08 }}
                className="relative rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-3"
              >
                {index !== flow.length - 1 ? (
                  <div className="pointer-events-none absolute bottom-[-14px] left-6 top-full w-px bg-gradient-to-b from-violet-400/60 to-transparent" />
                ) : null}
                <div className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-violet-500/15 text-[11px] font-semibold text-violet-200">
                    {index + 1}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-slate-100">{item.step}</div>
                    <div className="mt-1 text-xs text-slate-400">{item.detail}</div>
                  </div>
                </div>
              </Motion.div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-700/70 bg-slate-950/60 p-5">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">设计关注的质量属性</h3>
          <p className="mt-1 text-xs text-slate-400">优秀设计不只关心功能实现，也关心长期演进质量</p>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {qualityAttributes.map((item, index) => {
            const Icon = item.icon

            return (
              <Motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.18 + index * 0.08 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/75 p-4"
              >
                <Motion.div
                  animate={{ rotate: [0, 6, 0, -6, 0] }}
                  transition={{ duration: 3.2, repeat: Infinity, delay: index * 0.35 }}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-violet-300"
                >
                  <Icon className="h-5 w-5" />
                </Motion.div>
                <div className="mt-3 text-sm font-medium text-slate-100">{item.label}</div>
                <div className="mt-1 text-xs leading-5 text-slate-400">{item.desc}</div>
              </Motion.div>
            )
          })}
        </div>
      </section>
    </section>
  )
}
