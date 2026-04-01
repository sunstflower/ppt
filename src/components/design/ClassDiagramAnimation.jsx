import { useState } from 'react'
import { motion } from 'framer-motion'
import DesignPageLayout from './DesignPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'

const steps = [
  {
    title: '类结构',
    summary: '先识别系统中的核心类、属性与方法。',
  },
  {
    title: '关联 / 聚合',
    summary: '再区分类之间的普通关联与整体-部分关系。',
  },
  {
    title: '继承 / 依赖',
    summary: '最后区分继承关系与临时依赖关系。',
  },
]

function ClassBox({ title, attributes, methods, active }) {
  return (
    <motion.div
      animate={{ opacity: active ? 1 : 0.55, y: active ? 0 : 4 }}
      className={`rounded-2xl border ${active ? 'border-emerald-400/60 bg-emerald-500/10' : 'border-slate-700/80 bg-slate-950/45'} p-4`}
    >
      <div className="border-b border-slate-700/80 pb-2 text-sm font-semibold text-slate-50">{title}</div>
      <div className="mt-3 text-xs text-slate-300">
        <div className="font-medium text-slate-200">属性</div>
        <div className="mt-1 space-y-1">
          {attributes.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      </div>
      <div className="mt-3 border-t border-slate-700/80 pt-3 text-xs text-slate-300">
        <div className="font-medium text-slate-200">方法</div>
        <div className="mt-1 space-y-1">
          {methods.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function ClassDiagramAnimation() {
  const [currentStep, setCurrentStep] = useState(0)

  return (
    <DesignPageLayout
      title="类图"
      description="页面通过类结构展示和关系高亮，帮助区分类、属性、方法，以及聚合、关联、继承、依赖四类关系。"
    >
      <StepPlayer steps={steps.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <div className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <ClassBox title="用户 User" attributes={['id', 'name']} methods={['login()', 'logout()']} active={currentStep >= 0} />
            <ClassBox title="订单 Order" attributes={['orderNo', 'status']} methods={['create()', 'cancel()']} active={currentStep >= 0} />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <ClassBox title="会员 Member" attributes={['level']} methods={['upgrade()']} active={currentStep >= 2} />
            <ClassBox title="支付服务 PaymentService" attributes={['gateway']} methods={['pay()']} active={currentStep >= 2} />
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
            <div className="text-xs font-medium text-slate-300">关系示意</div>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              <StageCard title="关联" subtitle="User 与 Order 之间的业务关联" active={currentStep === 1} accent="cyan" />
              <StageCard title="聚合" subtitle="Order 包含多个条目形成整体-部分" active={currentStep === 1} accent="amber" />
              <StageCard title="继承" subtitle="Member 继承自 User 的通用特征" active={currentStep === 2} accent="violet" />
              <StageCard title="依赖" subtitle="Order 临时依赖 PaymentService 完成支付" active={currentStep === 2} accent="rose" />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-4">
          <div className="text-sm font-medium text-slate-100">当前讲解重点</div>
          <div className="mt-4 grid gap-3">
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
      </div>
    </DesignPageLayout>
  )
}
