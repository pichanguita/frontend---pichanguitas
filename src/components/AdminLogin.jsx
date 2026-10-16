import { useState, useEffect } from 'react'
import { Eye, EyeOff, Shield, Mail, Lock, AlertCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useNavigate, Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import Swal from 'sweetalert2'
import AuthCard from './common/AuthCard'

const AdminLogin = ({ onLoginSuccess }) => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const { login, isBlocked, loginAttempts, security } = useAuthStore()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Limpiar errores cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.username.trim()) {
      newErrors.username = 'El usuario es requerido'
    }

    if (!formData.password.trim()) {
      newErrors.password = 'La contraseña es requerida'
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) return

    setIsLoading(true)

    try {
      const result = await login(formData)

      Swal.fire({
        icon: 'success',
        title: '¡Bienvenido!',
        text: `Hola ${result.user}`,
        timer: 1500,
        showConfirmButton: false,
        showCloseButton: true,
        allowEscapeKey: true,
      }).then(() => {
        if (onLoginSuccess) onLoginSuccess()
      })
    } catch (error) {
      Swal.fire({
        icon: 'error',
        title: 'Error de Autenticación',
        text: error.message,
        confirmButtonColor: '#22c55e',
        showCloseButton: true,
        allowEscapeKey: true,
      })
    } finally {
      setIsLoading(false)
    }
  }

  const remainingAttempts = security.maxLoginAttempts - loginAttempts

  // Debug logs removed for production

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="relative w-full"
    >
      <AuthCard
        icon="shield"
        title="Panel de Administración"
        subtitle="Ingresa tus credenciales"
        tone="slate"
      >
        {/* Security Status */}
        {loginAttempts > 0 && !isBlocked && (
          <div className="p-3 mb-5 border sm:p-4 bg-amber-50 border-amber-200 rounded-2xl">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
              <p className="text-xs text-amber-800 sm:text-sm">
                <strong>{remainingAttempts}</strong> intento{remainingAttempts !== 1 ? 's' : ''}{' '}
                restante{remainingAttempts !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5" autoComplete="off">
          {/* Username Field */}
          <div>
            <label className="pg-label">
              Usuario o Email <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <Mail className="w-4 h-4 text-secondary-400" />
              </div>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleInputChange}
                autoComplete="off"
                className={`pg-input pl-11 ${errors.username ? 'pg-input-error' : ''}`}
                placeholder="admin o admin@canchasapurimac.com"
                disabled={isLoading}
              />
            </div>
            {errors.username && (
              <p className="flex items-center mt-1.5 text-xs text-red-600 sm:text-sm">
                <AlertCircle className="w-3 h-3 mr-1 sm:w-4 sm:h-4" />
                {errors.username}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="pg-label">
              Contraseña <span className="text-orange-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                <Lock className="w-4 h-4 text-secondary-400" />
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                autoComplete="new-password"
                className={`pg-input pl-11 pr-12 ${errors.password ? 'pg-input-error' : ''}`}
                placeholder="••••••••"
                disabled={isLoading}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-4"
                disabled={isLoading}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400 hover:text-secondary-600" />
                ) : (
                  <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-secondary-400 hover:text-secondary-600" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="flex items-center mt-1.5 text-xs text-red-600 sm:text-sm">
                <AlertCircle className="w-3 h-3 mr-1 sm:w-4 sm:h-4" />
                {errors.password}
              </p>
            )}
          </div>

          {/* Forgot password */}
          <div className="-mt-1 text-right">
            <Link
              to="/forgot-password"
              className="text-xs font-medium underline sm:text-sm text-secondary-500 hover:text-secondary-800 underline-offset-2"
            >
              ¿Olvidaste tu contraseña?
            </Link>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full min-h-12 py-3.5 px-4 rounded-full font-bold transition-colors duration-200 flex items-center justify-center gap-2 text-sm sm:text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary-900 focus-visible:ring-offset-2 ${
              isLoading
                ? 'bg-secondary-200 text-secondary-600 cursor-not-allowed'
                : 'bg-secondary-900 text-white hover:bg-secondary-800'
            }`}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white rounded-full sm:w-5 sm:h-5 border-t-transparent animate-spin"></div>
                <span>Verificando...</span>
              </>
            ) : (
              <>
                <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Iniciar Sesión Admin</span>
              </>
            )}
          </button>
        </form>

        {/* Register Link */}
        <div className="mt-5 text-center">
          <p className="text-sm text-secondary-500">
            ¿No tienes una cuenta?{' '}
            <button
              onClick={() => navigate('/admin/register')}
              className="font-semibold transition-colors text-primary-600 hover:text-primary-700"
            >
              Inscribir mi cancha
            </button>
          </p>
        </div>
      </AuthCard>
    </motion.div>
  )
}

export default AdminLogin
