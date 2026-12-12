import React from 'react'
import Icon3D from '../common/Icon3D'
import { Eye, EyeOff } from 'lucide-react'

/**
 * Paso 2: Credenciales de Acceso
 */
const CredentialsStep = ({
  formData,
  errors,
  showPassword,
  showConfirmPassword,
  onInputChange,
  onTogglePassword,
  onToggleConfirmPassword,
}) => {
  return (
    <div className="space-y-5">
      <h2 className="pg-section-head">
        <Icon3D name="key" size={26} />
        <span>Credenciales de Acceso</span>
      </h2>

      {/* Nombre de Usuario */}
      <div>
        <label className="pg-label">Nombre de Usuario</label>
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={(e) => {
            const value = e.target.value.replace(/[^A-Za-z0-9]/g, '')
            onInputChange({ target: { name: 'username', value } })
          }}
          className={`pg-input ${errors.username ? 'border-red-500' : ''}`}
          placeholder="juanperez"
          autoComplete="off"
        />
        {errors.username && <p className="mt-1 text-sm text-red-600">{errors.username}</p>}
        <p className="mt-1 text-xs text-secondary-500">Solo letras y números, sin espacios</p>
      </div>

      {/* Contraseña */}
      <div>
        <label className="pg-label">Contraseña</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            value={formData.password}
            onChange={onInputChange}
            className={`pg-input pr-12 ${errors.password ? 'border-red-500' : ''}`}
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={onTogglePassword}
            className="absolute transform -translate-y-1/2 right-3 top-1/2 text-secondary-500 hover:text-secondary-700"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}
        <p className="mt-1 text-xs text-secondary-500">
          Mínimo 8 caracteres, con una mayúscula, un número y un carácter especial
        </p>
      </div>

      {/* Confirmar Contraseña */}
      <div>
        <label className="pg-label">Confirmar Contraseña</label>
        <div className="relative">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={onInputChange}
            className={`pg-input pr-12 ${errors.confirmPassword ? 'border-red-500' : ''}`}
            placeholder="••••••••"
          />
          <button
            type="button"
            onClick={onToggleConfirmPassword}
            className="absolute transform -translate-y-1/2 right-3 top-1/2 text-secondary-500 hover:text-secondary-700"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="mt-1 text-sm text-red-600">{errors.confirmPassword}</p>
        )}
      </div>
    </div>
  )
}

export default CredentialsStep
