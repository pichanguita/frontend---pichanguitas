import React from 'react'

const ModalRules = ({ rules }) => {
  return (
    <div>
      <h4 className="font-bold text-secondary-900 mb-3">Reglas y políticas:</h4>
      <ul className="m-0 space-y-2 list-none">
        {rules.map((rule, index) => (
          <li
            key={index}
            className="flex items-start gap-3 px-3 py-2 text-sm leading-relaxed rounded-xl bg-orange-50 text-secondary-800"
          >
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-orange-500 flex-shrink-0" />
            <span>{rule}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ModalRules
