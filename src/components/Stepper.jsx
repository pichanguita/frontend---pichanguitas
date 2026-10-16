import React from 'react'
import { Check } from 'lucide-react'
import { motion } from 'framer-motion'

const Stepper = ({ currentStep, steps }) => {
  return (
    <div className="w-full px-2 py-4 sm:px-6 sm:py-5">
      <div className="relative flex items-start justify-between max-w-3xl mx-auto">
        <div className="absolute left-[16%] right-[16%] top-[18px] h-px bg-white/35" />
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isActive = currentStep === stepNumber
          const isCompleted = currentStep > stepNumber

          return (
            <div key={stepNumber} className="relative z-10 flex flex-col items-center flex-1 px-1">
              <motion.div
                className={`flex items-center justify-center font-bold rounded-full ${
                  isActive
                    ? 'w-10 h-10 text-base text-secondary-900 bg-yellow-400 shadow-md'
                    : isCompleted
                      ? 'w-9 h-9 text-white bg-primary-700'
                      : 'w-9 h-9 text-sm text-white bg-primary-700 ring-2 ring-white/80'
                }`}
                animate={{ scale: isActive ? 1 : 1 }}
                transition={{ duration: 0.25 }}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : <span>{stepNumber}</span>}
              </motion.div>
              <p
                className={`mt-2 text-sm font-bold text-center leading-tight ${
                  isActive ? 'text-white' : 'text-white/90'
                }`}
              >
                {step.label}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Stepper
