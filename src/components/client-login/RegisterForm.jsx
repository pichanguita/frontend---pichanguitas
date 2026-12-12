import React from 'react'
import {
  User,
  CreditCard,
  Phone,
  Mail,
  KeyRound,
  UserCircle,
  LifeBuoy,
  ChevronRight,
} from 'lucide-react'
import InputField from './InputField'
import Icon3D from '../common/Icon3D'

const RegisterForm = ({ registerData, setRegisterData, errors, isLoading, onSubmit }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Nombre y Apellido */}
      <div className="grid grid-cols-1 gap-5 xs:grid-cols-2 xs:gap-4">
        <InputField
          label="Nombre"
          value={registerData.name}
          onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
          placeholder="Juan"
          Icon={User}
          error={errors.name}
          required
        />

        <InputField
          label="Apellido"
          value={registerData.lastName}
          onChange={(e) => setRegisterData({ ...registerData, lastName: e.target.value })}
          placeholder="Pérez"
          Icon={User}
          error={errors.lastName}
          isResponsive={false}
          required
        />
      </div>

      <InputField
        label="Teléfono"
        type="tel"
        value={registerData.phone}
        onChange={(e) => {
          const value = e.target.value.replace(/\D/g, '')
          if (value.length <= 9) {
            setRegisterData({ ...registerData, phone: value })
          }
        }}
        placeholder="999888777"
        Icon={Phone}
        error={errors.phone}
        maxLength={9}
        helpText="Debe comenzar con 9 y tener 9 dígitos"
        isResponsive={false}
        badge="Será tu usuario"
        badgeIcon={UserCircle}
        badgeClassName="bg-blue-50 text-blue-700"
        required
      />

      <InputField
        label="DNI"
        type="text"
        value={registerData.dni}
        onChange={(e) => {
          const value = e.target.value.replace(/\D/g, '')
          if (value.length <= 8) {
            setRegisterData({ ...registerData, dni: value })
          }
        }}
        placeholder="12345678"
        Icon={CreditCard}
        error={errors.dni}
        maxLength={8}
        helpText="Debe tener 8 dígitos"
        isResponsive={false}
        badge="Será tu contraseña"
        badgeIcon={KeyRound}
        badgeClassName="bg-amber-50 text-amber-700"
        required
      />

      <InputField
        label="Correo Electrónico"
        type="email"
        value={registerData.email}
        onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
        placeholder="juan@ejemplo.com"
        Icon={Mail}
        error={errors.email}
        isResponsive={false}
        badge="Recuperación"
        badgeIcon={LifeBuoy}
        badgeClassName="bg-purple-50 text-purple-700"
        required
      />

      {/* Aviso sobre la contraseña */}
      <div className="flex items-start gap-3 p-4 border border-blue-100 rounded-2xl bg-blue-50/70">
        <Icon3D name="key" size={28} className="mt-0.5" />
        <div className="text-sm text-blue-900">
          <p className="font-semibold">Tu contraseña será tu DNI</p>
          <p className="text-blue-700/80">
            Inicia sesión con tu teléfono y tu DNI. En tu primer ingreso te pediremos crear una
            contraseña nueva.
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center justify-center w-full gap-1.5 min-h-12 py-3.5 text-sm font-bold text-white transition-colors duration-200 rounded-full sm:text-base bg-blue-500 hover:bg-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:bg-secondary-300 disabled:text-secondary-600 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          'Creando cuenta...'
        ) : (
          <>
            Crear mi cuenta <ChevronRight className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  )
}

export default RegisterForm
