import { useState } from 'react'
import { motion } from 'framer-motion'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'

const steps = [
  { title: '需求进入迭代', desc: '挑选本轮最重要需求' },
  { title: '快速开发', desc: '短周期内完成可运行成果' },
  { title: '反馈评审', desc: '获取用户和团队反馈' },
  { title: '持续改进', desc: '基于反馈进入下一轮' },
]

export default function AgileAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="敏捷模型"
      description="敏捷模型强调短迭代、快速反馈和持续改进。页面通过循环冲刺节奏，表达‘持续交付、持续调整’的特点。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[1fr_1.1fr] md:items-center">
        <div className="flex justify-center">
          <motion.div
            animate={{ rotate: currentStep * 90 }}
            transition={{ type: 'spring', stiffness: 110, damping: 18 }}
            className="relative flex h-60 w-60 items-center justify-center rounded-full border border-emerald-400/35"
          >
            <div className="absolute top-4 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs">需求</div>
            <div className="absolute right-4 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs">开发</div>
            <div className="absolute bottom-4 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs">反馈</div>
            <div className="absolute left-4 rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 text-xs">改进</div>
            <div className="rounded-full border border-emerald-400/45 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-100">
              Sprint
            </div>
          </motion.div>
        </div>

        <div className="grid gap-3">
          {steps.map((step, index) => (
            <StageCard
              key={step.title}
              title={step.title}
              subtitle={step.desc}
              active={currentStep === index}
              dimmed={currentStep < index}
              accent="emerald"
            />
          ))}
        </div>
      </div>
    </ProcessModelPageLayout>
  )
}
