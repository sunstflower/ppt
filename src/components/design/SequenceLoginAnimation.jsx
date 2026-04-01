import { useState } from 'react'
import { motion } from 'framer-motion'
import DesignPageLayout from './DesignPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'

const steps = [
  { title: '用户发起登录', summary: '用户对象向前端界面提交登录请求。', activeIndex: 0 },
  { title: '前端请求服务端', summary: '前端把账号密码发送给认证服务。', activeIndex: 1 },
  { title: '服务端查询数据', summary: '认证服务向用户仓库查询用户信息。', activeIndex: 2 },
  { title: '返回认证结果', summary: '服务端把成功或失败结果返回前端。', activeIndex: 3 },
]

const actors = ['用户', '登录页', '认证服务', '用户仓库']

export default function SequenceLoginAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <DesignPageLayout
      title="顺序图（登录场景）"
      description="页面通过登录场景展示对象生命线与消息调用顺序，让‘谁先发消息、谁后响应’的时序关系变得直观。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-5">
        <div className="grid grid-cols-4 gap-4">
          {actors.map((actor, index) => (
            <div key={actor} className="text-center">
              <div className={`mx-auto inline-flex rounded-full border px-3 py-1 text-xs ${currentStep === index ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-100' : 'border-slate-700/80 bg-slate-900/70 text-slate-200'}`}>
                {actor}
              </div>
              <div className="mx-auto mt-3 h-48 w-px bg-slate-700/80" />
            </div>
          ))}
        </div>

        <div className="mt-[-11rem] space-y-5 px-4 md:px-8">
          {steps.map((step, index) => {
            const start = index * 20

            return (
              <motion.div
                key={step.title}
                animate={{ opacity: currentStep >= index ? 1 : 0.2, x: currentStep === index ? 0 : -4 }}
                className="relative h-8"
              >
                <div className="absolute left-[0%] right-[25%] top-1/2 hidden h-0.5 -translate-y-1/2 bg-cyan-400 md:block" style={index === 0 ? { left: '5%', right: '54%' } : index === 1 ? { left: '30%', right: '28%' } : index === 2 ? { left: '55%', right: '4%' } : { left: '30%', right: '54%' }} />
                <div className="rounded-full border border-slate-700 bg-slate-900/90 px-3 py-1 text-center text-[11px] text-slate-200 md:mx-auto md:w-fit">
                  {step.title}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[1fr_0.9fr]">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4 text-sm leading-6 text-slate-300">
          当前强调：<span className="font-semibold text-emerald-200">{steps[currentStep].summary}</span>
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
        </div>
      </div>
    </DesignPageLayout>
  )
}
