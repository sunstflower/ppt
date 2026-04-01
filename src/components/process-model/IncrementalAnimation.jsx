import { useState } from 'react'
import { motion } from 'framer-motion'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'

const increments = [
  { title: '增量 1', desc: '提供核心可用功能' },
  { title: '增量 2', desc: '补充关键业务能力' },
  { title: '增量 3', desc: '完善体验与扩展特性' },
]

export default function IncrementalAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="增量模型"
      description="增量模型把系统拆成多个可逐次交付的部分。页面通过逐块叠加的方式，展示系统能力随着每次交付不断扩展。"
    >
      <StepPlayer steps={['整体目标', ...increments.map((item) => item.title)]} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="rounded-3xl border border-slate-800 bg-slate-950/45 p-5">
        <div className="mb-4 text-sm font-medium text-slate-300">系统能力累计</div>
        <div className="grid gap-3 md:grid-cols-3">
          {increments.map((increment, index) => (
            <motion.div
              key={increment.title}
              animate={{ opacity: currentStep > index ? 1 : 0.35, y: currentStep > index ? 0 : 6 }}
              className="rounded-2xl border border-slate-700/80 bg-slate-900/70 p-4"
            >
              <StageCard
                title={increment.title}
                subtitle={increment.desc}
                active={currentStep === index + 1}
                dimmed={currentStep <= index}
                accent="emerald"
              />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        {currentStep === 0
          ? '当前强调：先明确整体系统目标，再拆分可逐次交付的增量。'
          : `当前强调：${increments[currentStep - 1].title} 已加入系统，能力边界继续扩大。`}
      </div>
    </ProcessModelPageLayout>
  )
}
