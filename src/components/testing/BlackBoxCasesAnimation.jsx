import { useState } from 'react'
import { motion } from 'framer-motion'
import TestingPageLayout from './TestingPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'

const steps = [
  {
    title: '输入范围',
    summary: '先明确输入区间，例如年龄范围 1 到 120。',
  },
  {
    title: '等价类划分',
    summary: '划分有效等价类与无效等价类。',
  },
  {
    title: '边界值识别',
    summary: '重点关注最小值、最大值及其附近数据。',
  },
  {
    title: '生成用例',
    summary: '从等价类和边界值组合出测试用例。',
  },
]

const cases = [
  '0 → 无效边界外',
  '1 → 最小有效值',
  '120 → 最大有效值',
  '121 → 无效边界外',
]

export default function BlackBoxCasesAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <TestingPageLayout
      title="黑盒测试用例生成"
      description="页面通过‘输入范围 → 等价类划分 → 边界值识别 → 用例生成’的过程，展示黑盒测试如何从输入条件推导出测试用例。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-start">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-5">
          <div className="text-sm font-medium text-slate-200">输入范围示意：年龄 1 ~ 120</div>
          <div className="mt-5 relative h-14 rounded-full border border-slate-800 bg-slate-900/70">
            <div className="absolute left-[8%] top-1/2 h-6 w-[74%] -translate-y-1/2 rounded-full bg-emerald-500/15" />
            <motion.div
              animate={{ left: currentStep === 0 ? '8%' : currentStep === 1 ? '36%' : currentStep === 2 ? '80%' : '92%' }}
              transition={{ type: 'spring', stiffness: 110, damping: 18 }}
              className="absolute top-1/2 flex h-8 w-14 -translate-y-1/2 items-center justify-center rounded-full border border-emerald-400/70 bg-emerald-500/10 text-xs font-medium text-emerald-100"
              style={{ left: '8%' }}
            >
              输入值
            </motion.div>
            <div className="absolute left-[8%] top-full mt-2 text-[11px] text-slate-400">1</div>
            <div className="absolute right-[8%] top-full mt-2 text-[11px] text-slate-400">120</div>
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2">
            <StageCard title="有效等价类" subtitle="1 ~ 120" active={currentStep >= 1} accent="emerald" />
            <StageCard title="无效等价类" subtitle="≤ 0 或 > 120" active={currentStep >= 1} accent="rose" />
            <StageCard title="关键边界" subtitle="0 / 1 / 120 / 121" active={currentStep >= 2} accent="amber" />
            <StageCard title="测试用例" subtitle="由等价类和边界值共同生成" active={currentStep >= 3} accent="violet" />
          </div>
        </div>

        <div className="grid gap-3">
          {steps.map((step, index) => (
            <StageCard
              key={step.title}
              title={step.title}
              subtitle={step.summary}
              active={currentStep === index}
              dimmed={currentStep < index}
              accent="emerald"
            />
          ))}

          <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
            <div className="text-xs font-medium text-slate-300">示例测试用例</div>
            <div className="mt-3 space-y-2 text-sm text-slate-300">
              {cases.map((item, index) => (
                <div key={item} className={`${currentStep >= 3 ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {index + 1}. {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TestingPageLayout>
  )
}
