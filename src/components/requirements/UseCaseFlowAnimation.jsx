import { useState } from 'react'
import { motion } from 'framer-motion'
import RequirementsPageLayout from './RequirementsPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'

const steps = [
  {
    title: '参与者发起',
    summary: '用户进入系统并触发核心用例。',
    actor: '用户',
    useCases: ['登录系统'],
  },
  {
    title: '进入主用例',
    summary: '系统接收请求并进入主要业务流程。',
    actor: '系统',
    useCases: ['验证身份'],
  },
  {
    title: '扩展处理',
    summary: '根据执行结果可能进入扩展或异常分支。',
    actor: '系统',
    useCases: ['查询数据', '异常提示'],
  },
  {
    title: '流程完成',
    summary: '主流程结束并把结果返回给参与者。',
    actor: '用户',
    useCases: ['显示结果'],
  },
]

export default function UseCaseFlowAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <RequirementsPageLayout
      title="用例图执行流程"
      description="页面通过‘参与者 → 主用例 → 扩展处理 → 返回结果’的推进方式，把用例图中的业务执行过程转化为可观察的动态流程。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[0.7fr_1.3fr] md:items-center">
        <motion.div
          animate={{ x: currentStep === 0 ? 0 : currentStep === 3 ? 12 : 6 }}
          className="mx-auto flex h-28 w-28 items-center justify-center rounded-full border border-cyan-400/60 bg-cyan-500/10 text-sm font-semibold text-cyan-100"
        >
          {steps[currentStep].actor}
        </motion.div>

        <div className="grid gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            <StageCard
              title="登录系统"
              subtitle="参与者触发核心业务"
              active={currentStep === 0}
              dimmed={currentStep > 0}
              accent="cyan"
            />
            <StageCard
              title="验证身份"
              subtitle="主用例推进到业务处理"
              active={currentStep === 1}
              dimmed={currentStep > 1}
              accent="emerald"
            />
            <StageCard
              title="显示结果"
              subtitle="向参与者返回执行结果"
              active={currentStep === 3}
              dimmed={currentStep < 3}
              accent="violet"
            />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
            <div className="text-xs font-medium text-slate-300">当前扩展 / 分支</div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <StageCard
                title="查询数据"
                subtitle="主流程中的业务处理分支"
                active={currentStep === 2}
                dimmed={currentStep < 2}
                accent="amber"
              />
              <StageCard
                title="异常提示"
                subtitle="失败时可进入替代处理"
                active={currentStep === 2}
                dimmed={currentStep < 2}
                accent="rose"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
        当前强调：<span className="font-semibold text-emerald-200">{steps[currentStep].summary}</span>
      </div>
    </RequirementsPageLayout>
  )
}
