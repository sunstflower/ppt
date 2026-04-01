import { useState } from 'react'
import { motion } from 'framer-motion'
import RequirementsPageLayout from './RequirementsPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'
import ArrowFlow from '../process-model/ArrowFlow.jsx'

const steps = [
  { title: '外部输入', summary: '外部实体向系统提交数据。' },
  { title: '处理转换', summary: '处理过程对输入数据进行加工。' },
  { title: '存储读写', summary: '数据进入存储或从存储中读取。' },
  { title: '结果输出', summary: '系统把结果流向外部实体。' },
]

export default function DfdFlowAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <RequirementsPageLayout
      title="数据流图（DFD）数据流动"
      description="页面把数据在外部实体、处理过程和数据存储之间的流动可视化。通过高亮流向和节点状态，帮助理解 DFD 的核心表达方式。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-center">
        <StageCard
          title="外部实体"
          subtitle="用户 / 外部系统"
          active={currentStep === 0}
          dimmed={currentStep > 0}
          accent="cyan"
        />
        <ArrowFlow active={currentStep >= 1} />
        <StageCard
          title="处理过程"
          subtitle="验证、计算、转换"
          active={currentStep === 1}
          dimmed={currentStep > 1}
          accent="emerald"
        />
        <ArrowFlow active={currentStep >= 2} />
        <StageCard
          title="数据存储"
          subtitle="数据库 / 文件 / 记录"
          active={currentStep === 2}
          dimmed={currentStep > 2}
          accent="amber"
        />
        <ArrowFlow active={currentStep >= 3} />
        <StageCard
          title="输出结果"
          subtitle="处理后返回外部实体"
          active={currentStep === 3}
          accent="violet"
        />
      </div>

      <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/45 p-5">
        <div className="mb-3 text-sm font-medium text-slate-200">数据对象流动示意</div>
        <div className="relative h-20 overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/60">
          <motion.div
            animate={{ left: `${currentStep * 24}%` }}
            transition={{ type: 'spring', stiffness: 100, damping: 18 }}
            className="absolute top-1/2 flex h-10 w-16 -translate-y-1/2 items-center justify-center rounded-xl border border-emerald-400/60 bg-emerald-500/10 text-xs font-medium text-emerald-100"
            style={{ left: '0%' }}
          >
            数据包
          </motion.div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：<span className="font-semibold text-emerald-200">{steps[currentStep].summary}</span>
      </div>
    </RequirementsPageLayout>
  )
}
