import React from 'react'
import { motion } from 'framer-motion'
import useAuthStore from '../store/authStore'
import { useClientLogin } from '../hooks/useClientLogin'
import { LoginForm, RegisterForm } from './client-login'
import AuthCard from './common/AuthCard'

const ClientLogin = ({ defaultMode = 'login' }) => {
  const authStore = useAuthStore()
  const {
    isLoginMode,
    setIsLoginMode,
    showPassword,
    setShowPassword,
    isLoading,
    loginData,
    setLoginData,
    registerData,
    setRegisterData,
    errors,
    handleLoginSubmit,
    handleRegisterSubmit,
  } = useClientLogin(authStore, defaultMode)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full"
    >
      <AuthCard
        icon={isLoginMode ? 'soccer_ball' : 'sparkles'}
        title={isLoginMode ? 'Iniciar Sesión' : 'Crear cuenta'}
        subtitle={
          isLoginMode ? 'Bienvenido de vuelta, deportista' : 'Únete a la plataforma, es gratis'
        }
        tone={isLoginMode ? 'green' : 'blue'}
      >
        {/* Formularios */}
        {isLoginMode ? (
          <LoginForm
            loginData={loginData}
            setLoginData={setLoginData}
            errors={errors}
            isLoading={isLoading}
            showPassword={showPassword}
            setShowPassword={setShowPassword}
            onSubmit={handleLoginSubmit}
          />
        ) : (
          <RegisterForm
            registerData={registerData}
            setRegisterData={setRegisterData}
            errors={errors}
            isLoading={isLoading}
            onSubmit={handleRegisterSubmit}
          />
        )}

        {/* Alternar Login/Registro */}
        <p className="mt-5 text-sm text-center text-secondary-500">
          {isLoginMode ? '¿Aún no tienes cuenta? ' : '¿Ya tienes cuenta? '}
          <button
            type="button"
            onClick={() => setIsLoginMode(!isLoginMode)}
            className={`font-semibold underline underline-offset-2 ${
              isLoginMode
                ? 'text-primary-600 hover:text-primary-700'
                : 'text-blue-600 hover:text-blue-700'
            }`}
          >
            {isLoginMode ? 'Regístrate gratis' : 'Inicia sesión'}
          </button>
        </p>
      </AuthCard>
    </motion.div>
  )
}

export default ClientLogin
