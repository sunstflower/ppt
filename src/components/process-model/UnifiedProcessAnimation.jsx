import { useState } from 'react'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'

const phases = [
  { title: '初始', desc: '明确范围与目标' },
  { title: '细化', desc: '细化需求与架构基础' },
  { title: '构建', desc: '逐轮实现系统主体' },
  { title: '交付', desc: '完成验收与上线准备' },
]

export default function UnifiedProcessAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="统一过程模型"
      description="统一过程模型把阶段推进与迭代开发结合起来。页面通过阶段列与阶段内小迭代块，表达‘有阶段、也有迭代’的特点。"
    >
      <StepPlayer steps={phases.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-4 md:grid-cols-4">
        {phases.map((phase, index) => (
          <div key={phase.title} className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
            <StageCard title={phase.title} subtitle={phase.desc} active={currentStep === index} dimmed={currentStep < index} accent="violet" />
            <div className="mt-3 flex gap-2">
              {[0, 1, 2].map((iteration) => (
                <div
                  key={iteration}
                  className={`h-2 flex-1 rounded-full ${currentStep >= index ? 'bg-violet-400/70' : 'bg-slate-800'}`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：统一过程模型不是单线推进，而是在阶段框架内保持迭代开发节奏。
      </div>
    </ProcessModelPageLayout>
  )
}
