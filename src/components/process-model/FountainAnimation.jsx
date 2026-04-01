import { useState } from 'react'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'
import ArrowFlow from './ArrowFlow.jsx'

const blocks = [
  { title: '分析', desc: '理解问题与对象' },
  { title: '设计', desc: '规划结构与职责' },
  { title: '编码', desc: '形成可执行实现' },
  { title: '测试', desc: '持续反馈和修正' },
]

export default function FountainAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="喷泉模型"
      description="喷泉模型突出多个开发活动之间的交叉与回流。页面不使用严格单线流程，而用交错布局表达分析、设计、编码和测试之间的迭代关系。"
    >
      <StepPlayer steps={['活动并行', '分析与设计交叉', '编码与测试回流', '持续迭代']} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-4">
          <StageCard title={blocks[0].title} subtitle={blocks[0].desc} active={currentStep >= 1} accent="cyan" />
          <div className="flex justify-end"><ArrowFlow active={currentStep >= 1} /></div>
          <StageCard title={blocks[2].title} subtitle={blocks[2].desc} active={currentStep >= 2} accent="emerald" />
        </div>
        <div className="grid gap-4">
          <StageCard title={blocks[1].title} subtitle={blocks[1].desc} active={currentStep >= 1} accent="violet" />
          <div className="flex justify-start"><ArrowFlow active={currentStep >= 2} /></div>
          <StageCard title={blocks[3].title} subtitle={blocks[3].desc} active={currentStep >= 2} accent="amber" />
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：喷泉模型中的各活动不是严格线性串行，而是可以交叉推进、相互回流。
      </div>
    </ProcessModelPageLayout>
  )
}
