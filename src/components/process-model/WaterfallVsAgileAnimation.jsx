import { useState } from 'react'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'
import ArrowFlow from './ArrowFlow.jsx'

const steps = ['流程方式', '反馈时机', '交付节奏', '适应变化']

export default function WaterfallVsAgileAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <ProcessModelPageLayout
      title="瀑布模型 VS 敏捷模型"
      description="对比页面不追求复杂控制，而是用同步对照方式，让两种模型在流程推进、反馈时机和变化适应性上的差异一眼可见。"
    >
      <StepPlayer steps={steps} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
          <div className="mb-4 text-sm font-semibold text-slate-100">瀑布模型</div>
          <div className="grid gap-3">
            <StageCard title="线性推进" subtitle="按阶段顺序前进" active={currentStep === 0} accent="cyan" />
            <div className="flex justify-center"><ArrowFlow active={currentStep <= 1} vertical /></div>
            <StageCard title="反馈较晚" subtitle="通常到后期才看到完整结果" active={currentStep === 1} accent="amber" />
            <StageCard title="集中交付" subtitle="往往在后期形成主要交付物" active={currentStep === 2} accent="violet" />
            <StageCard title="变更成本高" subtitle="后期改动影响更大" active={currentStep === 3} accent="rose" />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
          <div className="mb-4 text-sm font-semibold text-slate-100">敏捷模型</div>
          <div className="grid gap-3">
            <StageCard title="迭代循环" subtitle="短周期持续推进" active={currentStep === 0} accent="emerald" />
            <StageCard title="反馈更快" subtitle="每轮迭代都能得到反馈" active={currentStep === 1} accent="emerald" />
            <StageCard title="持续交付" subtitle="更快形成可用成果" active={currentStep === 2} accent="emerald" />
            <StageCard title="更易适应变化" subtitle="可根据反馈调整优先级" active={currentStep === 3} accent="emerald" />
          </div>
        </div>
      </div>
    </ProcessModelPageLayout>
  )
}
