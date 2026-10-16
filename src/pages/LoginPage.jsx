import React, { useState, useEffect } from 'react'
import { Shield, User, Building, UserPlus, ArrowLeft, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate, useLocation } from 'react-router-dom'
import AdminLogin from '../components/AdminLogin'
import ClientLogin from '../components/ClientLogin'
import AdminRegistration from '../components/AdminRegistration'
import useAuthStore from '../store/authStore'
import { USER_ROLES } from '@/constants'
import { APP_CONFIG } from '@/config/app.config'
import Icon3D from '../components/common/Icon3D'
import AuthCard from '../components/common/AuthCard'

// Estilo visual de cada pestaña (ícono 3D y color de acento)
const TAB_STYLES = {
  admin: {
    icon3d: 'shield',
    active: 'border-secondary-900 text-secondary-900 ring-secondary-900/10',
    dot: 'bg-secondary-900',
  },
  client: {
    icon3d: 'soccer_ball',
    active: 'border-primary-500 text-primary-700 ring-primary-500/15',
    dot: 'bg-primary-500',
  },
  'register-field': {
    icon3d: 'stadium',
    active: 'border-orange-500 text-orange-600 ring-orange-500/15',
    dot: 'bg-orange-500',
  },
  'register-client': {
    icon3d: 'sparkles',
    active: 'border-blue-500 text-blue-600 ring-blue-500/15',
    dot: 'bg-blue-500',
  },
}

const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { isAuthenticated, user } = useAuthStore()
  const [activeTab, setActiveTab] = useState(location.state?.activeTab || 'admin') // 'admin', 'client', 'register-field', 'register-client'
  // Estado visual: el formulario de inscripción de cancha se muestra en un modal
  const [isFieldModalOpen, setIsFieldModalOpen] = useState(activeTab === 'register-field')

  useEffect(() => {
    if (activeTab === 'register-field') setIsFieldModalOpen(true)
  }, [activeTab])

  // Redirección automática basada en autenticación y rol
  useEffect(() => {
    if (isAuthenticated && user) {
      // Redirigir según el rol del usuario
      if (user.role === USER_ROLES.SUPER_ADMIN || user.role === USER_ROLES.ADMIN) {
        navigate('/admin', { replace: true })
      } else if (user.role === USER_ROLES.CUSTOMER) {
        navigate('/cliente', { replace: true })
      }
    }
  }, [isAuthenticated, user, navigate])

  const tabs = [
    { id: 'admin', label: 'Admin', icon: Shield, description: 'SuperAdmin y Administradores' },
    { id: 'client', label: 'Cliente', icon: User, description: 'Acceso para clientes' },
    {
      id: 'register-field',
      label: 'Inscribir Cancha',
      icon: Building,
      description: 'Registra tu cancha deportiva',
    },
    {
      id: 'register-client',
      label: 'Registrarse',
      icon: UserPlus,
      description: 'Crear cuenta de cliente',
    },
  ]

  return (
    <div className="relative min-h-screen px-3 py-6 overflow-hidden sm:px-4 sm:py-10 md:py-14 bg-primary-50">

      <div className="relative max-w-xl mx-auto">
        {/* Botón Volver */}
        <div className="mb-5 sm:mb-6">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200 sm:text-base text-secondary-500 hover:text-primary-600 group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 sm:w-5 sm:h-5 group-hover:-translate-x-1" />
            <span>Volver al inicio</span>
          </button>
        </div>

        {/* Header */}
        <div className="mb-7 text-center sm:mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <span className="flex items-center justify-center w-12 h-12 rounded-full bg-primary-600">
              <Icon3D name="soccer_ball" size={30} loading="eager" />
            </span>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl text-secondary-900">
              Canchas Apurímac
            </h1>
          </div>
          <p className="text-sm sm:text-base text-secondary-500">Selecciona el tipo de acceso</p>
        </div>

        {/* Tabs */}
        <div className="grid grid-cols-2 gap-2.5 mb-6 xs:grid-cols-4 sm:gap-3 sm:mb-7">
          {tabs.map((tab) => {
            const style = TAB_STYLES[tab.id]
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                title={tab.description}
                className={`relative flex flex-col items-center justify-center gap-2 px-2 py-4 sm:py-5 rounded-2xl bg-white border-2 transition-all duration-200 ${
                  isActive
                    ? `${style.active} ring-4 shadow-card -translate-y-0.5`
                    : 'border-transparent text-secondary-500 shadow-soft hover:-translate-y-0.5 hover:shadow-card hover:text-secondary-800'
                }`}
              >
                {isActive && (
                  <span
                    className={`absolute top-2.5 right-2.5 w-2 h-2 rounded-full ${style.dot}`}
                  />
                )}
                <Icon3D
                  name={style.icon3d}
                  size={34}
                  loading="eager"
                  className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''}`}
                />
                <span className="text-xs font-bold leading-tight text-center sm:text-sm">
                  {tab.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full"
        >
          {activeTab === 'admin' && <AdminLogin />}
          {activeTab === 'client' && <ClientLogin defaultMode="login" />}
          {activeTab === 'register-field' && (
            <AuthCard
              icon="stadium"
              title="Inscribir Cancha"
              subtitle="Registra tu complejo deportivo"
              tone="orange"
            >
              <div className="flex flex-col items-center py-6 text-center">
                <span className="flex items-center justify-center w-20 h-20 mb-5 rounded-3xl bg-orange-50 ring-1 ring-orange-100">
                  <Icon3D name="stadium" size={48} loading="eager" />
                </span>
                <p className="max-w-xs text-sm leading-relaxed text-secondary-500">
                  El formulario se abrió automáticamente. Si se cerró,
                </p>
                <button
                  type="button"
                  onClick={() => setIsFieldModalOpen(true)}
                  className="mt-1 text-lg font-bold text-orange-600 underline decoration-2 underline-offset-4 hover:text-orange-700"
                >
                  haz clic aquí
                </button>
                <p className="mt-5 text-sm text-secondary-500">
                  ¿Ya tienes cuenta?{' '}
                  <button
                    type="button"
                    onClick={() => setActiveTab('admin')}
                    className="font-semibold text-orange-600 underline underline-offset-2 hover:text-orange-700"
                  >
                    Ingresar aquí
                  </button>
                </p>
              </div>
            </AuthCard>
          )}
          {activeTab === 'register-client' && <ClientLogin defaultMode="register" />}
        </motion.div>

        {/* Info Footer */}
        <div className="px-4 mt-7 text-xs text-center sm:mt-8 sm:text-sm text-secondary-500">
          ¿Necesitas ayuda?{' '}
          {APP_CONFIG.CONTACT_PHONE ? (
            <>
              Contáctanos:{' '}
              <span className="font-semibold text-primary-600">{APP_CONFIG.CONTACT_PHONE}</span>
            </>
          ) : (
            <a
              href="/#contacto"
              className="font-semibold underline text-primary-600 underline-offset-2"
            >
              Contáctanos
            </a>
          )}
        </div>
      </div>

      {/* Modal: Inscripción de Cancha */}
      <AnimatePresence>
        {activeTab === 'register-field' && isFieldModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-secondary-900/60 backdrop-blur-sm sm:p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl"
            >
              <button
                type="button"
                onClick={() => setIsFieldModalOpen(false)}
                className="absolute z-10 flex items-center justify-center text-white transition-all rounded-full top-5 right-5 w-9 h-9 sm:w-10 sm:h-10 bg-white/20 hover:bg-white/30 hover:rotate-90"
                aria-label="Cerrar formulario"
              >
                <X className="w-5 h-5" />
              </button>
              <AdminRegistration variant="modal" onCancel={() => setIsFieldModalOpen(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default LoginPage
