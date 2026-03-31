import { startTransition, useEffect, useEffectEvent, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion as Motion, useReducedMotion } from 'framer-motion'
import {
  FlaskConical,
  GitBranch,
  Network,
  Orbit,
  Radar,
  RefreshCw,
  Repeat2,
  Waves,
  Workflow,
} from 'lucide-react'

const themes = {
  sky: {
    card: 'border-sky-300/24 bg-[linear-gradient(140deg,rgba(125,211,252,0.12),rgba(15,23,42,0.8),rgba(2,6,23,0.92))]',
    panel: 'border-sky-300/26 bg-[linear-gradient(145deg,rgba(125,211,252,0.14),rgba(8,47,73,0.26),rgba(2,6,23,0.92))]',
    icon: 'border-sky-200/20 bg-sky-300/12 text-sky-100',
    badge: 'border-sky-200/16 bg-sky-300/10 text-sky-100/90',
    line: 'from-sky-200/90 via-cyan-200/45 to-transparent',
    soft: 'bg-sky-300/12 text-sky-100/88',
    dot: 'bg-sky-200',
    ring: 'border-sky-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(125,211,252,0.6)]',
  },
  violet: {
    card: 'border-violet-300/24 bg-[linear-gradient(140deg,rgba(196,181,253,0.12),rgba(30,27,75,0.48),rgba(2,6,23,0.92))]',
    panel: 'border-violet-300/26 bg-[linear-gradient(145deg,rgba(196,181,253,0.14),rgba(67,56,202,0.22),rgba(2,6,23,0.92))]',
    icon: 'border-violet-200/20 bg-violet-300/12 text-violet-100',
    badge: 'border-violet-200/16 bg-violet-300/10 text-violet-100/90',
    line: 'from-violet-200/90 via-fuchsia-200/40 to-transparent',
    soft: 'bg-violet-300/12 text-violet-100/88',
    dot: 'bg-violet-200',
    ring: 'border-violet-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(196,181,253,0.55)]',
  },
  emerald: {
    card: 'border-emerald-300/24 bg-[linear-gradient(140deg,rgba(110,231,183,0.12),rgba(6,78,59,0.36),rgba(2,6,23,0.92))]',
    panel: 'border-emerald-300/26 bg-[linear-gradient(145deg,rgba(110,231,183,0.14),rgba(6,95,70,0.22),rgba(2,6,23,0.92))]',
    icon: 'border-emerald-200/20 bg-emerald-300/12 text-emerald-100',
    badge: 'border-emerald-200/16 bg-emerald-300/10 text-emerald-100/90',
    line: 'from-emerald-200/90 via-teal-200/40 to-transparent',
    soft: 'bg-emerald-300/12 text-emerald-100/88',
    dot: 'bg-emerald-200',
    ring: 'border-emerald-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(110,231,183,0.55)]',
  },
  amber: {
    card: 'border-amber-300/24 bg-[linear-gradient(140deg,rgba(253,224,71,0.12),rgba(120,53,15,0.38),rgba(2,6,23,0.92))]',
    panel: 'border-amber-300/26 bg-[linear-gradient(145deg,rgba(253,224,71,0.14),rgba(180,83,9,0.2),rgba(2,6,23,0.92))]',
    icon: 'border-amber-200/20 bg-amber-300/12 text-amber-50',
    badge: 'border-amber-200/16 bg-amber-300/10 text-amber-50/90',
    line: 'from-amber-100/90 via-orange-200/40 to-transparent',
    soft: 'bg-amber-300/12 text-amber-50/88',
    dot: 'bg-amber-100',
    ring: 'border-amber-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(253,224,71,0.45)]',
  },
  cyan: {
    card: 'border-cyan-300/24 bg-[linear-gradient(140deg,rgba(103,232,249,0.12),rgba(8,47,73,0.44),rgba(2,6,23,0.92))]',
    panel: 'border-cyan-300/26 bg-[linear-gradient(145deg,rgba(103,232,249,0.14),rgba(14,116,144,0.22),rgba(2,6,23,0.92))]',
    icon: 'border-cyan-200/20 bg-cyan-300/12 text-cyan-100',
    badge: 'border-cyan-200/16 bg-cyan-300/10 text-cyan-100/90',
    line: 'from-cyan-100/90 via-sky-200/40 to-transparent',
    soft: 'bg-cyan-300/12 text-cyan-100/88',
    dot: 'bg-cyan-100',
    ring: 'border-cyan-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(103,232,249,0.55)]',
  },
  rose: {
    card: 'border-rose-300/24 bg-[linear-gradient(140deg,rgba(251,113,133,0.12),rgba(127,29,29,0.34),rgba(2,6,23,0.92))]',
    panel: 'border-rose-300/26 bg-[linear-gradient(145deg,rgba(251,113,133,0.14),rgba(159,18,57,0.2),rgba(2,6,23,0.92))]',
    icon: 'border-rose-200/20 bg-rose-300/12 text-rose-50',
    badge: 'border-rose-200/16 bg-rose-300/10 text-rose-50/90',
    line: 'from-rose-100/90 via-pink-200/40 to-transparent',
    soft: 'bg-rose-300/12 text-rose-50/88',
    dot: 'bg-rose-100',
    ring: 'border-rose-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(251,113,133,0.5)]',
  },
  indigo: {
    card: 'border-indigo-300/24 bg-[linear-gradient(140deg,rgba(165,180,252,0.12),rgba(49,46,129,0.38),rgba(2,6,23,0.92))]',
    panel: 'border-indigo-300/26 bg-[linear-gradient(145deg,rgba(165,180,252,0.14),rgba(67,56,202,0.22),rgba(2,6,23,0.92))]',
    icon: 'border-indigo-200/20 bg-indigo-300/12 text-indigo-100',
    badge: 'border-indigo-200/16 bg-indigo-300/10 text-indigo-100/90',
    line: 'from-indigo-100/90 via-blue-200/40 to-transparent',
    soft: 'bg-indigo-300/12 text-indigo-100/88',
    dot: 'bg-indigo-100',
    ring: 'border-indigo-300/20',
    glow: 'shadow-[0_24px_60px_-38px_rgba(165,180,252,0.5)]',
  },
}

const processModels = [
  {
    id: 'waterfall',
    name: '瀑布模型',
    english: 'Waterfall',
    tagline: '线性顺序推进',
    summary: '按阶段串行推进，评审点和文档边界清晰，适合需求稳定、变更较少的项目。',
    fit: '适合需求明确、监管严格、交付边界清晰的场景。',
    keywords: ['需求冻结', '阶段门禁', '文档驱动'],
    phases: ['需求', '设计', '编码', '测试', '交付'],
    theme: 'sky',
    Icon: Workflow,
  },
  {
    id: 'prototype',
    name: '快速原型模型',
    english: 'Rapid Prototype',
    tagline: '先做可见原型',
    summary: '先把想法做成能看到、能点击的原型，再通过反馈快速修订需求。',
    fit: '适合需求模糊、交互体验强、需快速验证方向的场景。',
    keywords: ['原型验证', '用户反馈', '快速修订'],
    phases: ['想法', '原型', '反馈', '修订'],
    theme: 'violet',
    Icon: FlaskConical,
  },
  {
    id: 'incremental',
    name: '增量模型',
    english: 'Incremental',
    tagline: '分批交付能力',
    summary: '把系统拆成多个可交付增量，主干先上线，功能逐次叠加。',
    fit: '适合核心能力可先落地、希望阶段性交付价值的项目。',
    keywords: ['主干先行', '逐步交付', '反馈吸收'],
    phases: ['核心版', '增强版', '扩展版', '完整版'],
    theme: 'emerald',
    Icon: GitBranch,
  },
  {
    id: 'spiral',
    name: '螺旋模型',
    english: 'Spiral',
    tagline: '风险驱动迭代',
    summary: '每一圈都包含规划、风险分析、构建和评估，越靠外表示成熟度越高。',
    fit: '适合规模大、风险高、技术和需求不确定性都较强的项目。',
    keywords: ['风险分析', '多轮迭代', '渐进收敛'],
    phases: ['规划', '风险', '构建', '评估'],
    theme: 'amber',
    Icon: Orbit,
  },
  {
    id: 'fountain',
    name: '喷泉模型',
    english: 'Fountain',
    tagline: '阶段交织并行',
    summary: '分析、设计、实现、测试并不是严格分段，而是持续交错、反复回流。',
    fit: '适合面向对象开发、模块关系复杂、需要频繁回流调整的系统。',
    keywords: ['并行回流', '对象驱动', '阶段重叠'],
    phases: ['分析', '设计', '实现', '测试'],
    theme: 'cyan',
    Icon: Waves,
  },
  {
    id: 'agile',
    name: '敏捷模型',
    english: 'Agile',
    tagline: '短周期持续反馈',
    summary: '以短 Sprint 为单位交付可用结果，依靠协作、评审和回顾持续校准方向。',
    fit: '适合变化快、产品探索强、需要持续响应反馈的团队。',
    keywords: ['迭代交付', '拥抱变化', '团队协作'],
    phases: ['待办', 'Sprint', '评审', '回顾'],
    theme: 'rose',
    Icon: RefreshCw,
  },
  {
    id: 'unified',
    name: '统一过程模型',
    english: 'Unified Process',
    tagline: '用例驱动 + 架构为中心',
    summary: '在初始、细化、构建、移交四阶段内迭代推进，强调架构主线和用例驱动。',
    fit: '适合中大型系统，既要架构控制，又希望保持迭代增量能力。',
    keywords: ['用例驱动', '架构主线', '迭代增量'],
    phases: ['初始', '细化', '构建', '移交'],
    theme: 'indigo',
    Icon: Network,
  },
]

const comparisonRows = [
  {
    label: '需求变化',
    waterfall: '前期尽量冻结需求，后期改动成本高。',
    agile: '允许需求在迭代中重排，优先级可持续调整。',
  },
  {
    label: '交付节奏',
    waterfall: '通常在后期集中交付，里程碑明确但等待时间长。',
    agile: '每个 Sprint 都可产生可演示成果，交付节奏更密。',
  },
  {
    label: '风险暴露',
    waterfall: '风险容易在集成和验收阶段集中暴露。',
    agile: '通过频繁评审与回顾，让风险更早暴露。',
  },
  {
    label: '团队协作',
    waterfall: '偏阶段交接，角色之间接力明显。',
    agile: '强调持续协作，产品、开发、测试密切联动。',
  },
]

function ProcessBackdrop({ reducedMotion }) {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_0%,rgba(37,99,235,0.4)_0%,rgba(5,18,40,0.92)_54%,rgba(2,6,23,1)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(44%_38%_at_18%_20%,rgba(103,232,249,0.18)_0%,rgba(2,6,23,0)_80%),radial-gradient(48%_40%_at_82%_16%,rgba(165,180,252,0.14)_0%,rgba(2,6,23,0)_78%),radial-gradient(40%_34%_at_55%_88%,rgba(251,146,60,0.12)_0%,rgba(2,6,23,0)_78%)]" />

      <Motion.div
        className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-cyan-300/14 blur-3xl"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, 72, -24, 0], y: [0, -28, 40, 0], scale: [1, 1.14, 0.94, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Motion.div
        className="absolute right-[-10rem] top-24 h-[24rem] w-[28rem] rounded-[50%] bg-sky-300/12 blur-3xl"
        animate={
          reducedMotion
            ? undefined
            : { x: [0, -68, 18, 0], y: [0, 40, -26, 0], rotate: [0, 14, -10, 0] }
        }
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Motion.div
        className="absolute left-[-8%] top-[20%] h-px w-[74rem] bg-gradient-to-r from-transparent via-cyan-200/55 to-transparent"
        animate={
          reducedMotion
            ? undefined
            : { x: ['-6%', '4%', '-6%'], opacity: [0.18, 0.6, 0.18] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div
        className="absolute inset-0 opacity-35 [mask-image:radial-gradient(circle_at_center,black_22%,transparent_86%)] [webkit-mask-image:radial-gradient(circle_at_center,black_22%,transparent_86%)]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)',
          backgroundSize: '7rem 7rem',
        }}
      />
    </div>
  )
}

function SelectorCard({ model, active, index, onSelect, reducedMotion }) {
  const theme = themes[model.theme]
  const Icon = model.Icon

  return (
    <Motion.button
      type="button"
      onClick={() => onSelect(index)}
      onMouseEnter={() => onSelect(index)}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={
        reducedMotion
          ? undefined
          : { y: -6, rotateX: -4, rotateY: 8, transition: { duration: 0.22 } }
      }
      aria-pressed={active}
      className={`group relative overflow-hidden rounded-[1.6rem] border p-4 text-left transition ${
        active ? `${theme.card} ${theme.glow}` : 'border-white/10 bg-slate-950/42'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_110%_at_0%_0%,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_64%)] opacity-70" />
      <div className="pointer-events-none absolute inset-0 rounded-[1.6rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

      <div className="relative flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
            {model.english}
          </div>
          <div className="mt-1 text-base font-semibold text-white">{model.name}</div>
          <div className="mt-1 text-xs text-slate-300/72">{model.tagline}</div>
        </div>
        <div
          className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl border ${theme.icon}`}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>

      <div className="relative mt-4 overflow-hidden rounded-2xl border border-white/8 bg-slate-950/48 px-3 py-3">
        <div className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${theme.line}`} />
        <Motion.div
          className={`absolute right-3 top-3 h-12 w-12 rounded-full blur-2xl ${theme.dot}`}
          animate={reducedMotion || !active ? undefined : { scale: [0.6, 1, 0.7], opacity: [0.1, 0.35, 0.12] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div className="ml-2 flex flex-wrap gap-2">
          {model.keywords.map((keyword) => (
            <span
              key={keyword}
              className={`rounded-full border px-2 py-1 text-[10px] font-medium ${theme.badge}`}
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </Motion.button>
  )
}

function WaterfallScene({ theme, reducedMotion }) {
  const steps = ['需求', '设计', '编码', '测试', '交付']

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45 p-4`}>
      <div className={`absolute left-10 top-8 bottom-8 w-px bg-gradient-to-b ${theme.line}`} />
      <Motion.div
        className={`absolute left-[37px] top-8 h-4 w-4 rounded-full ${theme.dot} shadow-[0_0_18px_rgba(255,255,255,0.35)]`}
        animate={
          reducedMotion
            ? undefined
            : { y: [0, 36, 98, 164, 226, 0], opacity: [0.2, 1, 1, 1, 1, 0.2] }
        }
        transition={{ duration: 7.6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {steps.map((step, index) => (
        <Motion.div
          key={step}
          className="absolute left-16 right-4"
          style={{ top: `${1.9 + index * 3.1}rem` }}
          animate={
            reducedMotion
              ? undefined
              : { x: [0, index % 2 === 0 ? 8 : -8, 0], opacity: [0.75, 1, 0.78] }
          }
          transition={{ duration: 4.4 + index * 0.25, delay: index * 0.16, repeat: Infinity }}
        >
          <div className="origin-left -skew-x-12 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_12px_22px_-18px_rgba(0,0,0,0.9)]">
            <div className="skew-x-12 text-sm font-medium text-white">{step}</div>
          </div>
        </Motion.div>
      ))}
    </div>
  )
}

function PrototypeScene({ theme, reducedMotion }) {
  const orbitNodes = [
    { label: '演示', className: 'left-[12%] top-[20%]' },
    { label: '反馈', className: 'right-[12%] top-[22%]' },
    { label: '修订', className: 'left-1/2 bottom-[14%] -translate-x-1/2' },
  ]

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45`}>
      <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />
      <div className="absolute left-1/2 top-1/2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12" />

      <Motion.div
        className="absolute inset-0"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      >
        {orbitNodes.map((node) => (
          <div
            key={node.label}
            className={`absolute ${node.className} rounded-full border border-white/12 bg-white/6 px-3 py-1 text-xs font-medium text-white`}
          >
            {node.label}
          </div>
        ))}
      </Motion.div>

      <Motion.div
        className={`absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[1.7rem] border ${theme.icon} text-sm font-semibold`}
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1], rotate: [0, -2, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        原型
      </Motion.div>
    </div>
  )
}

function IncrementalScene({ theme, reducedMotion }) {
  const increments = ['V1', 'V2', 'V3', 'V4']

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45 p-5`}>
      <div className="absolute inset-x-5 bottom-5 top-5 flex items-end gap-3">
        {increments.map((increment, index) => (
          <div key={increment} className="relative flex h-full flex-1 items-end">
            <Motion.div
              className={`relative flex w-full origin-bottom flex-col justify-end rounded-[1.3rem] border border-white/10 bg-gradient-to-t ${theme.soft}`}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleY: [0.38 + index * 0.12, 0.9, 0.54 + index * 0.1] }
              }
              transition={{
                duration: 4.2 + index * 0.2,
                delay: index * 0.25,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ height: `${54 + index * 12}px` }}
            >
              <div className="px-3 pb-3 pt-10 text-sm font-semibold text-white">{increment}</div>
            </Motion.div>
            <div className="absolute left-1/2 top-3 -translate-x-1/2 rounded-full border border-white/10 bg-slate-950/68 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SpiralScene({ theme, reducedMotion }) {
  const rings = [72, 116, 160, 204]
  const markers = ['规划', '风险', '构建', '评估']

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45`}>
      {rings.map((size) => (
        <div
          key={size}
          className="absolute left-1/2 top-1/2 rounded-full border border-white/12"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      <Motion.div
        className="absolute inset-0"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      >
        <div className={`absolute left-[67%] top-[18%] h-4 w-4 rounded-full ${theme.dot} shadow-[0_0_18px_rgba(255,255,255,0.4)]`} />
      </Motion.div>

      {markers.map((marker, index) => (
        <div
          key={marker}
          className={`absolute rounded-full border px-3 py-1 text-xs font-medium ${theme.badge}`}
          style={{
            left: ['16%', '66%', '62%', '18%'][index],
            top: ['24%', '30%', '66%', '60%'][index],
          }}
        >
          {marker}
        </div>
      ))}
    </div>
  )
}

function FountainScene({ theme, reducedMotion }) {
  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45 p-5`}>
      <div className="absolute inset-x-5 bottom-5 top-10 flex items-end justify-between gap-3">
        {[0, 1, 2, 3].map((index) => (
          <div key={index} className="relative flex h-full flex-1 items-end justify-center">
            <Motion.div
              className={`w-full rounded-t-[999px] border border-white/10 bg-gradient-to-t ${theme.soft}`}
              animate={
                reducedMotion
                  ? undefined
                  : {
                      height: [
                        `${28 + index * 12}%`,
                        `${78 - index * 6}%`,
                        `${46 + index * 10}%`,
                      ],
                    }
              }
              transition={{
                duration: 4.8 + index * 0.3,
                delay: index * 0.18,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
            <Motion.div
              className={`absolute bottom-10 h-4 w-4 rounded-full ${theme.dot}`}
              animate={reducedMotion ? undefined : { y: [0, -140, 0], opacity: [0, 0.95, 0] }}
              transition={{
                duration: 3.6 + index * 0.25,
                delay: index * 0.24,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        ))}
      </div>

      <div className="absolute left-6 right-6 top-6 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-slate-300">
        <span>分析</span>
        <span>设计</span>
        <span>实现</span>
        <span>测试</span>
      </div>
    </div>
  )
}

function AgileScene({ theme, reducedMotion }) {
  const nodes = [
    { label: '待办', className: 'left-[18%] top-1/2 -translate-y-1/2' },
    { label: 'Sprint', className: 'left-1/2 top-[16%] -translate-x-1/2' },
    { label: '评审', className: 'right-[18%] top-1/2 -translate-y-1/2' },
    { label: '回顾', className: 'left-1/2 bottom-[16%] -translate-x-1/2' },
  ]

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45 p-4`}>
      <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12" />
      <Motion.div
        className="absolute inset-0"
        animate={reducedMotion ? undefined : { rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
      >
        <div className={`absolute left-[70%] top-[18%] h-4 w-4 rounded-full ${theme.dot} shadow-[0_0_18px_rgba(255,255,255,0.4)]`} />
      </Motion.div>

      {nodes.map((node) => (
        <div
          key={node.label}
          className={`absolute ${node.className} rounded-full border px-3 py-1 text-xs font-medium ${theme.badge}`}
        >
          {node.label}
        </div>
      ))}

      <Motion.div
        className={`absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border ${theme.icon} text-xs font-semibold`}
        animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        用户反馈
      </Motion.div>
    </div>
  )
}

function UnifiedScene({ theme, reducedMotion }) {
  const phases = ['初始', '细化', '构建', '移交']

  return (
    <div className={`relative h-72 overflow-hidden rounded-[1.6rem] border ${theme.ring} bg-slate-950/45 p-5`}>
      <div className="grid h-full grid-cols-4 gap-3">
        {phases.map((phase, index) => (
          <div key={phase} className="relative overflow-hidden rounded-[1.3rem] border border-white/10 bg-white/4">
            <Motion.div
              className={`absolute inset-x-0 bottom-0 rounded-t-[1.3rem] bg-gradient-to-t ${theme.soft}`}
              animate={
                reducedMotion
                  ? undefined
                  : { scaleY: [0.32 + index * 0.08, 0.92, 0.42 + index * 0.08] }
              }
              transition={{
                duration: 4.2 + index * 0.2,
                delay: index * 0.28,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ height: `${72 + index * 18}px`, transformOrigin: 'bottom' }}
            />
            <div className="absolute left-3 top-3 text-xs font-medium text-white">{phase}</div>
          </div>
        ))}
      </div>

      <Motion.div
        className={`absolute left-5 right-5 top-1/2 h-px bg-gradient-to-r ${theme.line}`}
        animate={reducedMotion ? undefined : { x: ['-4%', '4%', '-4%'] }}
        transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}

function ModelScene({ model, reducedMotion }) {
  const theme = themes[model.theme]

  switch (model.id) {
    case 'waterfall':
      return <WaterfallScene theme={theme} reducedMotion={reducedMotion} />
    case 'prototype':
      return <PrototypeScene theme={theme} reducedMotion={reducedMotion} />
    case 'incremental':
      return <IncrementalScene theme={theme} reducedMotion={reducedMotion} />
    case 'spiral':
      return <SpiralScene theme={theme} reducedMotion={reducedMotion} />
    case 'fountain':
      return <FountainScene theme={theme} reducedMotion={reducedMotion} />
    case 'agile':
      return <AgileScene theme={theme} reducedMotion={reducedMotion} />
    case 'unified':
      return <UnifiedScene theme={theme} reducedMotion={reducedMotion} />
    default:
      return null
  }
}

function SpotlightPanel({ model, activeIndex, reducedMotion }) {
  const theme = themes[model.theme]
  const Icon = model.Icon

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/42 p-5 shadow-[0_34px_80px_-48px_rgba(0,0,0,0.9)] backdrop-blur">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_120%_at_0%_0%,rgba(255,255,255,0.08)_0%,rgba(255,255,255,0)_62%)]" />
      <div className="pointer-events-none absolute inset-0 rounded-[2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

      <div className="relative flex items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
            Interactive Spotlight
          </div>
          <div className="mt-1 text-sm text-slate-300/72">
            7 种经典软件过程模型，自动轮播并可手动切换。
          </div>
        </div>
        <div className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-[11px] font-semibold tracking-[0.24em] text-slate-200">
          {String(activeIndex + 1).padStart(2, '0')} / 07
        </div>
      </div>

      <div className="mt-5 flex gap-2">
        {processModels.map((item, index) => (
          <Motion.div
            key={item.id}
            className={`h-1.5 flex-1 rounded-full ${index === activeIndex ? theme.dot : 'bg-white/10'}`}
            animate={
              reducedMotion || index !== activeIndex
                ? undefined
                : { opacity: [0.55, 1, 0.55], scaleX: [1, 1.04, 1] }
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <Motion.div
          key={model.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-6 grid gap-6 xl:grid-cols-[0.92fr_1.08fr]"
        >
          <div className="space-y-5">
            <div className="flex items-start gap-4">
              <div
                className={`inline-flex h-12 w-12 items-center justify-center rounded-[1.4rem] border ${theme.icon}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                  {model.english}
                </div>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {model.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-300/82">{model.summary}</p>
              </div>
            </div>

            <div className={`rounded-[1.6rem] border p-4 ${theme.panel} ${theme.glow}`}>
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-300/76">
                适用提醒
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-100/86">{model.fit}</p>
            </div>

            <div className="space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                核心特征
              </div>
              <div className="flex flex-wrap gap-2">
                {model.keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className={`rounded-full border px-3 py-1 text-xs font-medium ${theme.badge}`}
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
                阶段 / 节点
              </div>
              <div className="flex flex-wrap gap-2">
                {model.phases.map((phase) => (
                  <span
                    key={phase}
                    className="rounded-full border border-white/10 bg-slate-950/46 px-3 py-1 text-xs font-medium text-slate-100/84"
                  >
                    {phase}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <ModelScene model={model} reducedMotion={reducedMotion} />
        </Motion.div>
      </AnimatePresence>
    </section>
  )
}

function WaterfallVsPanel({ reducedMotion }) {
  const steps = ['需求冻结', '总体设计', '编码实现', '集中测试', '整体验收']

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-sky-300/16 bg-[linear-gradient(150deg,rgba(56,189,248,0.08),rgba(2,6,23,0.92))] p-5">
      <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
        Waterfall
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">瀑布模型</div>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-300/80">
        一次规划、阶段交接、后期集中集成。结构清晰，但变更成本会随着进度快速抬升。
      </p>

      <div className="relative mt-6 h-[19rem] overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/48 p-4">
        <div className="absolute left-7 top-7 bottom-7 w-px bg-gradient-to-b from-sky-200/70 via-cyan-200/30 to-transparent" />
        <Motion.div
          className="absolute left-[23px] top-7 h-4 w-4 rounded-full bg-sky-200 shadow-[0_0_18px_rgba(186,230,253,0.55)]"
          animate={
            reducedMotion
              ? undefined
              : { y: [0, 42, 104, 170, 236, 0], opacity: [0.25, 1, 1, 1, 1, 0.25] }
          }
          transition={{ duration: 7.2, repeat: Infinity, ease: 'easeInOut' }}
        />

        {steps.map((step, index) => (
          <Motion.div
            key={step}
            className="absolute left-14 right-4"
            style={{ top: `${1.5 + index * 3.2}rem` }}
            animate={
              reducedMotion
                ? undefined
                : { x: [0, index % 2 === 0 ? 8 : -6, 0], opacity: [0.72, 1, 0.72] }
            }
            transition={{ duration: 4 + index * 0.2, delay: index * 0.16, repeat: Infinity }}
          >
            <div className="origin-left -skew-x-12 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <div className="skew-x-12 text-sm font-medium text-white">{step}</div>
            </div>
          </Motion.div>
        ))}
      </div>
    </section>
  )
}

function AgileVsPanel({ reducedMotion }) {
  const nodes = [
    { label: '待办 Backlog', className: 'left-[14%] top-1/2 -translate-y-1/2' },
    { label: 'Sprint 开发', className: 'left-1/2 top-[12%] -translate-x-1/2' },
    { label: '评审 Demo', className: 'right-[12%] top-1/2 -translate-y-1/2' },
    { label: '回顾 Retro', className: 'left-1/2 bottom-[12%] -translate-x-1/2' },
  ]

  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-cyan-300/16 bg-[linear-gradient(150deg,rgba(34,211,238,0.08),rgba(2,6,23,0.92))] p-5">
      <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400">
        Agile
      </div>
      <div className="mt-2 text-2xl font-semibold text-white">敏捷模型</div>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-300/80">
        小步快跑、持续评审、频繁交付。需求不是一次性冻结，而是在协作中不断校准。
      </p>

      <div className="relative mt-6 h-[19rem] overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/48 p-4">
        <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/12" />
        <Motion.div
          className="absolute inset-0"
          animate={reducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
        >
          <div className="absolute left-[68%] top-[20%] h-4 w-4 rounded-full bg-cyan-100 shadow-[0_0_18px_rgba(207,250,254,0.55)]" />
        </Motion.div>

        {nodes.map((node, index) => (
          <Motion.div
            key={node.label}
            className={`absolute ${node.className} rounded-full border border-cyan-200/14 bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-50`}
            animate={reducedMotion ? undefined : { y: [0, index % 2 === 0 ? -4 : 4, 0] }}
            transition={{ duration: 3.2 + index * 0.2, repeat: Infinity, ease: 'easeInOut' }}
          >
            {node.label}
          </Motion.div>
        ))}

        <Motion.div
          className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cyan-200/18 bg-cyan-300/10 text-xs font-semibold text-cyan-50"
          animate={reducedMotion ? undefined : { scale: [1, 1.08, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          持续反馈
        </Motion.div>

        <div className="absolute inset-x-4 bottom-4 flex gap-2">
          {['故事 A', '故事 B', '用户反馈'].map((task, index) => (
            <Motion.div
              key={task}
              className="flex-1 rounded-xl border border-white/10 bg-white/6 px-3 py-2 text-xs font-medium text-slate-100"
              animate={reducedMotion ? undefined : { y: [0, -8, 0], x: [0, index - 1, 0] }}
              transition={{
                duration: 3.1 + index * 0.25,
                delay: index * 0.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {task}
            </Motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function DesignPage() {
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const activeModel = processModels[activeIndex]

  const advanceSpotlight = useEffectEvent(() => {
    startTransition(() => {
      setActiveIndex((current) => (current + 1) % processModels.length)
    })
  })

  useEffect(() => {
    if (reducedMotion) {
      return undefined
    }

    const timer = window.setInterval(() => {
      advanceSpotlight()
    }, 3200)

    return () => window.clearInterval(timer)
  }, [reducedMotion])

  const handleSelect = (index) => {
    startTransition(() => {
      setActiveIndex(index)
    })
  }

  return (
    <div className="min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <ProcessBackdrop reducedMotion={reducedMotion} />

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/50 px-3 py-1 text-[11px] font-medium text-slate-200 shadow-[0_1px_0_rgba(255,255,255,0.06)] transition hover:border-slate-500/80 hover:bg-slate-900/65"
          >
            ← 返回首页
          </Link>
        </div>

        <header className="relative overflow-hidden rounded-[2.2rem] border border-white/10 bg-slate-950/38 px-5 py-6 shadow-[0_34px_80px_-52px_rgba(0,0,0,0.95)] backdrop-blur md:px-7 md:py-7">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.06)_0%,rgba(255,255,255,0)_34%,rgba(56,189,248,0.1)_100%)]" />
          <div className="pointer-events-none absolute inset-0 rounded-[2.2rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />

          <Motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between"
          >
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/14 bg-cyan-300/8 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-cyan-100/90">
                <Radar className="h-3.5 w-3.5" />
                Process Model Motion Board
              </div>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-5xl">
                软件过程模型
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300/82 md:text-base">
                用一个可直接展示的前端动画页面，把瀑布模型、快速原型模型、增量模型、螺旋模型、喷泉模型、敏捷模型、统一过程模型放在同一视图里，并补一块
                “瀑布模型 VS 敏捷模型”的动态对比。
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-[1.4rem] border border-white/10 bg-slate-900/46 px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Models
                </div>
                <div className="mt-2 text-2xl font-semibold text-white">7</div>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-slate-900/46 px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Compare
                </div>
                <div className="mt-2 text-2xl font-semibold text-white">1</div>
              </div>
              <div className="rounded-[1.4rem] border border-white/10 bg-slate-900/46 px-4 py-3">
                <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                  Motion
                </div>
                <div className="mt-2 text-2xl font-semibold text-white">Live</div>
              </div>
            </div>
          </Motion.div>
        </header>

        <section className="mt-8 grid gap-6 xl:grid-cols-[1.12fr_0.88fr]">
          <SpotlightPanel
            model={activeModel}
            activeIndex={activeIndex}
            reducedMotion={reducedMotion}
          />

          <div className="grid gap-3 sm:grid-cols-2">
            {processModels.map((model, index) => (
              <SelectorCard
                key={model.id}
                model={model}
                index={index}
                active={activeIndex === index}
                onSelect={handleSelect}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </section>

        <section className="mt-8 rounded-[2rem] border border-white/10 bg-slate-950/40 p-5 shadow-[0_34px_80px_-52px_rgba(0,0,0,0.95)] backdrop-blur">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/6 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-300">
                <Repeat2 className="h-3.5 w-3.5" />
                Waterfall vs Agile
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                瀑布模型 VS 敏捷模型
              </h2>
              <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-300/80">
                左侧展示“阶段串行推进”，右侧展示“迭代回环推进”。两者不是谁绝对更好，而是在需求稳定性、交付频率、风险控制和团队协作方式上选择不同。
              </p>
            </div>
            <div className="rounded-full border border-white/10 bg-slate-900/48 px-4 py-2 text-[11px] font-semibold tracking-[0.24em] text-slate-200">
              SEQUENTIAL / ITERATIVE
            </div>
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-2">
            <WaterfallVsPanel reducedMotion={reducedMotion} />
            <AgileVsPanel reducedMotion={reducedMotion} />
          </div>

          <div className="mt-6 grid gap-3">
            {comparisonRows.map((row, index) => (
              <Motion.div
                key={row.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="grid gap-3 rounded-[1.5rem] border border-white/10 bg-slate-900/34 p-4 lg:grid-cols-[10rem_1fr_1fr]"
              >
                <div className="flex items-center text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                  {row.label}
                </div>
                <div className="rounded-[1.2rem] border border-sky-300/12 bg-sky-300/8 px-4 py-3 text-sm leading-6 text-slate-100/86">
                  {row.waterfall}
                </div>
                <div className="rounded-[1.2rem] border border-cyan-300/12 bg-cyan-300/8 px-4 py-3 text-sm leading-6 text-slate-100/86">
                  {row.agile}
                </div>
              </Motion.div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
