import React from 'react'
import { Phone, Lock, UserCircle, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import InputField from './InputField'

const LoginForm = ({
  loginData,
  setLoginData,
  errors,
  isLoading,
  showPassword,
  setShowPassword,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <InputField
        label="Teléfono"
        type="tel"
        value={loginData.phone}
        onChange={(e) => {
          const value = e.target.value.replace(/\D/g, '')
          if (value.length <= 9) {
            setLoginData({ ...loginData, phone: value })
          }
        }}
        placeholder="999888777"
        Icon={Phone}
        error={errors.phone}
        maxLength={9}
        required
        badge="Tu usuario"
        badgeIcon={UserCircle}
        badgeClassName="bg-blue-50 text-blue-700"
      />

      <InputField
        label="Contraseña"
        value={loginData.password}
        onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
        placeholder="••••••••"
        Icon={Lock}
        error={errors.password}
        showPasswordToggle
        showPassword={showPassword}
        onTogglePassword={() => setShowPassword(!showPassword)}
        required
      />

      <div className="-mt-1 text-right">
        <Link
          to="/forgot-password"
          className="text-xs font-medium underline sm:text-sm text-primary-600 hover:text-primary-700 underline-offset-2"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center w-full gap-1.5 min-h-12 py-3.5 text-sm font-bold text-white transition-colors duration-200 rounded-full sm:text-base bg-primary-600 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:bg-secondary-300 disabled:text-secondary-600 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          'Iniciando sesión...'
        ) : (
          <>
            Ingresar <ChevronRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}

export default LoginForm
