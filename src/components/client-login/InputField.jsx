import React from 'react'
import { AlertCircle, Eye, EyeOff } from 'lucide-react'

const InputField = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  Icon,
  error,
  maxLength,
  helpText,
  showPasswordToggle,
  showPassword,
  onTogglePassword,
  isResponsive = true,
  badge,
  badgeIcon: BadgeIcon,
  badgeClassName = 'bg-green-100 text-green-700',
  required = false,
}) => {
  // isResponsive se mantiene por compatibilidad; el estilo visual es unificado
  const inputClasses = `pg-input ${Icon ? 'pl-11' : ''} ${showPasswordToggle ? 'pr-12' : ''}`

  const iconSizeClasses = 'w-4 h-4'

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
        <label className="mb-0 pg-label">
          <span>{label}</span>
          {required && <span className="text-orange-500">*</span>}
        </label>
        {badge && (
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold ${badgeClassName}`}
          >
            {BadgeIcon && <BadgeIcon className="w-3 h-3" />}
            {badge}
          </span>
        )}
      </div>
      <div className="relative">
        {Icon && (
          <Icon
            className={`absolute left-4 top-1/2 transform -translate-y-1/2 ${iconSizeClasses} text-secondary-400 pointer-events-none`}
          />
        )}
        <input
          type={showPasswordToggle ? (showPassword ? 'text' : 'password') : type}
          value={value}
          onChange={onChange}
          className={`${inputClasses} ${error ? 'pg-input-error' : ''}`}
          placeholder={placeholder}
          maxLength={maxLength}
        />
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute transform -translate-y-1/2 right-4 top-1/2 text-secondary-400 hover:text-secondary-600"
          >
            {showPassword ? (
              <EyeOff className={iconSizeClasses} />
            ) : (
              <Eye className={iconSizeClasses} />
            )}
          </button>
        )}
      </div>
      {error && (
        <p
          className={`text-red-500 ${isResponsive ? 'text-xs sm:text-sm' : 'text-sm'} mt-1 flex items-center gap-1`}
        >
          <AlertCircle className={isResponsive ? 'w-3 h-3 sm:w-4 sm:h-4' : 'w-4 h-4'} />
          {error}
        </p>
      )}
      {helpText && <p className="mt-1.5 text-xs text-secondary-400">{helpText}</p>}
    </div>
  )
}

export default InputField
