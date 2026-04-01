import { motion } from 'framer-motion'

export default function StepPlayer({ steps, currentStep, onStepChange }) {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3">
      {steps.map((step, index) => {
        const isActive = index === currentStep

        return (
          <button
            key={step}
            type="button"
            onClick={() => onStepChange(index)}
            className={`relative overflow-hidden rounded-full border px-3 py-1.5 text-xs transition ${
              isActive
                ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-100'
                : 'border-slate-700/80 bg-slate-950/50 text-slate-300 hover:border-slate-500/80'
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="step-pill"
                className="absolute inset-0 -z-10 rounded-full bg-emerald-500/10"
              />
            ) : null}
            {index + 1}. {step}
          </button>
        )
      })}
    </div>
  )
}
