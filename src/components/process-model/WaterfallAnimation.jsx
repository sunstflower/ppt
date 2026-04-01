import { useMemo, useState } from 'react'
import ProcessModelPageLayout from './ProcessModelPageLayout.jsx'
import StepPlayer from './StepPlayer.jsx'
import StageCard from './StageCard.jsx'
import ArrowFlow from './ArrowFlow.jsx'

const stages = [
  { title: '需求分析', subtitle: '明确目标与边界' },
  { title: '系统设计', subtitle: '规划结构与接口' },
  { title: '编码实现', subtitle: '按设计完成开发' },
  { title: '测试验证', subtitle: '逐阶段检查结果' },
  { title: '部署交付', subtitle: '形成最终软件版本' },
]

export default function WaterfallAnimation() {
  const [currentStep, setCurrentStep] = useState(0)
  const stepNames = useMemo(() => stages.map((stage) => stage.title), [])

  return (
    <ProcessModelPageLayout
      title="瀑布模型"
      description="瀑布模型强调阶段按顺序推进：上一阶段完成后，才进入下一阶段。页面通过逐步高亮阶段和单向连接，直观展示其线性特征。"
    >
      <StepPlayer steps={stepNames} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-3 md:grid-cols-[repeat(5,minmax(0,1fr))] md:items-center">
        {stages.map((stage, index) => (
          <div key={stage.title} className="contents md:contents">
            <StageCard
              title={stage.title}
              subtitle={stage.subtitle}
              active={index === currentStep}
              dimmed={index > currentStep}
              accent="emerald"
            />
            {index < stages.length - 1 ? <div className="hidden md:flex"><ArrowFlow active={index < currentStep} /></div> : null}
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：<span className="font-semibold text-emerald-200">{stages[currentStep].title}</span>。
        瀑布模型更适合需求较稳定、阶段边界清晰的项目场景。
      </div>
    </ProcessModelPageLayout>
  )
}
