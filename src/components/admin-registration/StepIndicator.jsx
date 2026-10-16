import React from 'react'
import { Check } from 'lucide-react'

/**
 * Indicador de pasos del wizard (diseñado para ir sobre el encabezado naranja)
 */
const StepIndicator = ({ currentStep }) => {
  const steps = [
    { number: 1, title: 'Personal' },
    { number: 2, title: 'Credenciales' },
    { number: 3, title: 'Negocio' },
    { number: 4, title: 'Confirmación' },
  ]

  return (
    <div className="flex items-start">
      {steps.map((step, index) => {
        const isDone = currentStep > step.number
        const isCurrent = currentStep === step.number
        return (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center flex-shrink-0 w-16 sm:w-20">
              <div
                className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-300 ${
                  isCurrent
                    ? 'bg-white text-orange-600 ring-4 ring-white/30 shadow-lg scale-110'
                    : isDone
                      ? 'bg-orange-700/60 text-white ring-2 ring-white/70'
                      : 'bg-white/20 text-white ring-1 ring-white/40'
                }`}
              >
                {isDone ? <Check className="w-4 h-4 sm:w-5 sm:h-5" /> : step.number}
              </div>
              <span
                className={`mt-2 text-[10px] sm:text-xs text-center leading-tight ${
                  isCurrent ? 'text-white font-bold' : 'text-orange-50/80 font-medium'
                }`}
              >
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-0.5 mt-[18px] sm:mt-[22px] rounded-full bg-white/25 overflow-hidden">
                <div
                  className={`h-full bg-white transition-all duration-500 ${
                    isDone ? 'w-full' : 'w-0'
                  }`}
                />
              </div>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}

export default StepIndicator
