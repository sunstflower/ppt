import { useState } from 'react'
import { motion } from 'framer-motion'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'
import ArrowFlow from './ArrowFlow.jsx'

const steps = [
  {
    label: '初始需求',
    focus: '需求尚不清晰',
  },
  {
    label: '快速原型',
    focus: '先做出可观察原型',
  },
  {
    label: '用户反馈',
    focus: '通过试用获得修正意见',
  },
  {
    label: '需求修正',
    focus: '根据反馈继续迭代',
  },
]

export default function PrototypeAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="快速原型模型"
      description="快速原型模型通过“先做出来、再看反馈、再修需求”的循环，让需求从模糊走向清晰。页面用闭环动画表达这种快速迭代。"
    >
      <StepPlayer steps={steps.map((item) => item.label)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-4">
          <StageCard title="需求想法" subtitle="一开始只有模糊目标" active={currentStep === 0} dimmed={currentStep > 0} accent="amber" />
          <div className="flex justify-center"><ArrowFlow active={currentStep >= 1} vertical /></div>
          <StageCard title="原型构建" subtitle="快速做出可演示版本" active={currentStep === 1} dimmed={currentStep > 1} accent="cyan" />
        </div>

        <div className="grid gap-4">
          <StageCard title="用户反馈" subtitle="看到原型后提出修正意见" active={currentStep === 2} dimmed={currentStep > 2} accent="violet" />
          <div className="flex justify-center"><ArrowFlow active={currentStep >= 3} vertical /></div>
          <StageCard title="需求修正" subtitle="反馈回流并形成下一轮" active={currentStep === 3} accent="emerald" />
        </div>
      </div>

      <motion.div
        animate={{ rotate: currentStep >= 3 ? 360 : 0 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="mt-6 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/10 text-center text-xs text-emerald-100"
      >
        迭代循环
      </motion.div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：<span className="font-semibold text-cyan-200">{steps[currentStep].focus}</span>。
      </div>
    </ProcessModelPageLayout>
  )
}
