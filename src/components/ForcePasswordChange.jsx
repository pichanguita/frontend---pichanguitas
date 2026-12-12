import { useState } from 'react'
import { Eye, EyeOff, AlertCircle, LogOut } from 'lucide-react'
import Swal from 'sweetalert2'
import useAuthStore from '../store/authStore'
import AuthCard from './common/AuthCard'
import { isValidPassword, PASSWORD_POLICY_MESSAGE } from '../utils/passwordPolicy'

/**
 * Pantalla obligatoria para cuentas con `mustChangePassword` (p. ej. clientes que se
 * registraron con su DNI como contraseña). Mientras la marca esté activa el backend
 * rechaza todo salvo el cambio de la propia contraseña, así que App la muestra en lugar
 * de las rutas.
 */
const EMPTY_FORM = { currentPassword: '', newPassword: '', confirmPassword: '' }

const ForcePasswordChange = () => {
  const { user, changePassword, completePasswordChange, logout } = useAuthStore()
  const [formData, setFormData] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [showPasswords, setShowPasswords] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value })
    setErrors({ ...errors, [field]: '' })
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.currentPassword) {
      newErrors.currentPassword = 'Ingresa tu contraseña actual'
    }
    if (!isValidPassword(formData.newPassword)) {
      newErrors.newPassword = PASSWORD_POLICY_MESSAGE
    } else if (formData.newPassword === formData.currentPassword) {
      newErrors.newPassword = 'La nueva contraseña debe ser distinta a la actual'
    }
    if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSaving(true)
    try {
      await changePassword(formData.currentPassword, formData.newPassword)
      completePasswordChange()
      Swal.fire({
        icon: 'success',
        title: '¡Contraseña actualizada!',
        text: 'Ya puedes usar tu cuenta con tu nueva contraseña',
        timer: 2500,
        showConfirmButton: false,
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: error.message || 'No se pudo cambiar la contraseña',
        confirmButtonColor: '#22c55e',
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleLogout = () => {
    logout()
    window.location.assign('/login')
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm sm:text-base ${
      errors[field] ? 'border-red-500' : 'border-secondary-200'
    }`

  const renderField = (field, label, placeholder, autoComplete) => (
    <div>
      <label htmlFor={field} className="block mb-1.5 text-sm font-medium text-secondary-700">
        {label}
      </label>
      <input
        id={field}
        type={showPasswords ? 'text' : 'password'}
        value={formData[field]}
        onChange={handleChange(field)}
        className={inputClass(field)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={isSaving}
      />
      {errors[field] && (
        <p className="flex items-center gap-1 mt-1 text-xs text-red-500 sm:text-sm">
          <AlertCircle className="flex-shrink-0 w-4 h-4" />
          {errors[field]}
        </p>
      )}
    </div>
  )

  return (
    <div className="flex items-center justify-center min-h-screen px-4 py-10 bg-secondary-50">
      <div className="w-full max-w-md">
        <AuthCard
          icon="locked"
          title="Crea una nueva contraseña"
          subtitle={`Hola ${user?.name || ''}, por seguridad debes cambiarla para continuar`}
        >
          <p className="mb-5 text-sm text-secondary-600">
            Tu contraseña actual es temporal (por ejemplo, tu DNI). Elige una nueva con al menos 8
            caracteres, una mayúscula, un número y un carácter especial.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {renderField(
              'currentPassword',
              'Contraseña actual',
              'Tu DNI o contraseña temporal',
              'current-password'
            )}
            {renderField(
              'newPassword',
              'Nueva contraseña',
              'Mín. 8, mayúscula, número y símbolo',
              'new-password'
            )}
            {renderField(
              'confirmPassword',
              'Confirmar nueva contraseña',
              'Repite tu nueva contraseña',
              'new-password'
            )}

            <button
              type="button"
              onClick={() => setShowPasswords(!showPasswords)}
              className="flex items-center gap-1.5 text-sm text-secondary-500 hover:text-secondary-700"
            >
              {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showPasswords ? 'Ocultar contraseñas' : 'Mostrar contraseñas'}
            </button>

            <button
              type="submit"
              disabled={isSaving}
              className="w-full py-3 font-semibold text-white transition-colors bg-green-600 rounded-xl hover:bg-green-700 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSaving ? 'Guardando...' : 'Guardar y continuar'}
            </button>
          </form>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center w-full gap-1.5 mt-4 text-sm text-secondary-500 hover:text-secondary-700"
          >
            <LogOut className="w-4 h-4" />
            Cerrar sesión
          </button>
        </AuthCard>
      </div>
    </div>
  )
}

export default ForcePasswordChange
