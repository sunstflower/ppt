import { useState } from 'react'
import { motion } from 'framer-motion'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'

const steps = [
  { title: '目标分析', desc: '明确本轮目标与约束' },
  { title: '风险分析', desc: '识别并评估关键风险' },
  { title: '开发验证', desc: '完成实现并验证方案' },
  { title: '下一轮计划', desc: '进入更外层的下一圈迭代' },
]

export default function SpiralAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="螺旋模型"
      description="螺旋模型以风险驱动为核心。页面通过螺旋层级和步骤高亮，强调每一轮都围绕目标、风险、开发和规划展开。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-center">
        <div className="relative mx-auto flex h-80 w-80 items-center justify-center">
          {[0, 1, 2].map((ring) => (
            <motion.div
              key={ring}
              animate={{ scale: currentStep === ring ? 1.04 : 1, opacity: currentStep >= ring ? 1 : 0.45 }}
              className="absolute rounded-full border border-emerald-400/40"
              style={{ width: `${110 + ring * 70}px`, height: `${110 + ring * 70}px` }}
            />
          ))}
          <motion.div
            animate={{ rotate: currentStep * 90 }}
            transition={{ type: 'spring', stiffness: 120, damping: 18 }}
            className="absolute h-52 w-52 rounded-full border-t-2 border-emerald-300/80"
          />
          <div className="rounded-full border border-emerald-400/50 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-100">
            风险驱动
          </div>
        </div>

        <div className="grid gap-3">
          {steps.map((step, index) => (
            <StageCard
              key={step.title}
              title={step.title}
              subtitle={step.desc}
              active={currentStep === index}
              dimmed={currentStep < index}
              accent={index === 1 ? 'rose' : 'emerald'}
            />
          ))}
        </div>
      </div>
    </ProcessModelPageLayout>
  )
}
