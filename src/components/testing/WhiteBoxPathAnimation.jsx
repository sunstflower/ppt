import { useState } from 'react'
import { motion } from 'framer-motion'
import TestingPageLayout from './TestingPageLayout.jsx'
import StepPlayer from '../process-model/StepPlayer.jsx'
import StageCard from '../process-model/StageCard.jsx'

const paths = [
  {
    title: '路径 A',
    summary: '条件成立，流程沿主路径执行。',
    activeNodes: [0, 1, 3, 5],
  },
  {
    title: '路径 B',
    summary: '第一处分支不成立，流程转向备用处理。',
    activeNodes: [0, 2, 4, 5],
  },
  {
    title: '路径 C',
    summary: '多分支组合形成新的测试路径。',
    activeNodes: [0, 1, 4, 5],
  },
]

const nodes = ['开始', '条件 1 = true', '条件 1 = false', '执行主逻辑', '执行替代逻辑', '结束']

export default function WhiteBoxPathAnimation() {
  const [currentStep, setCurrentStep] = useState(0)
  const currentPath = paths[currentStep]

  return (
    <TestingPageLayout
      title="白盒测试路径走查"
      description="页面通过路径切换和节点高亮，展示控制流图中的不同执行路径，帮助理解分支覆盖和路径覆盖的基本思路。"
    >
      <StepPlayer steps={paths.map((item) => item.title)} currentStep={currentStep} onStepChange={setCurrentStep} />

      <div className="grid gap-6 md:grid-cols-[1fr_0.9fr] md:items-start">
        <div className="rounded-2xl border border-slate-800 bg-slate-950/45 p-5">
          <div className="grid gap-3">
            {nodes.map((node, index) => {
              const active = currentPath.activeNodes.includes(index)

              return (
                <div key={node} className="flex items-center gap-3">
                  <motion.div
                    animate={{ scale: active ? 1.05 : 1, opacity: active ? 1 : 0.45 }}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold ${active ? 'border-emerald-400/70 bg-emerald-500/10 text-emerald-100' : 'border-slate-700/80 bg-slate-900/70 text-slate-400'}`}
                  >
                    {index + 1}
                  </motion.div>
                  <div className={`flex-1 rounded-2xl border px-4 py-3 text-sm ${active ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-50' : 'border-slate-800 bg-slate-950/35 text-slate-400'}`}>
                    {node}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="grid gap-3">
          <StageCard title={currentPath.title} subtitle={currentPath.summary} active accent="emerald" />
          <StageCard title="覆盖提示" subtitle="不同路径覆盖不同分支组合，白盒测试关注代码内部控制结构。" active={false} />
          <StageCard title="当前覆盖节点" subtitle={currentPath.activeNodes.map((node) => nodes[node]).join(' → ')} active={false} />
        </div>
      </div>
    </TestingPageLayout>
  )
}
