import React, { useState } from 'react'
import { Menu, X, Phone, LogIn, Sun, Moon, Building } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import useThemeStore from '../store/themeStore'
import { APP_CONFIG } from '../config/app.config'
import Icon3D from './common/Icon3D'

const Header = ({ onOpenBooking }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { isDarkMode, toggleTheme } = useThemeStore()
  const navigate = useNavigate()

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const menuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
    open: {
      opacity: 1,
      height: 'auto',
      transition: {
        duration: 0.3,
        ease: 'easeInOut',
      },
    },
  }

  // Clases visuales reutilizadas
  const navLinkClass = `relative font-medium transition-colors duration-200 hover:text-primary-600 focus-visible:outline-none focus-visible:text-primary-600 after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-0 after:rounded-full after:bg-primary-500 after:transition-all after:duration-300 hover:after:w-full ${
    isDarkMode ? 'text-gray-300' : 'text-secondary-500'
  }`
  const mobileLinkClass = `flex items-center w-full px-3 py-2.5 rounded-xl font-medium text-left transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed ${
    isDarkMode
      ? 'text-gray-200 hover:bg-white/5 hover:text-primary-400'
      : 'text-secondary-700 hover:bg-primary-50 hover:text-primary-700'
  }`

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b ${
        isDarkMode
          ? 'bg-secondary-900 border-secondary-800'
          : 'bg-white border-secondary-100 shadow-sm'
      }`}
    >
      <div className="px-3 mx-auto max-w-7xl sm:px-4 lg:px-8">
        <div className="flex items-center justify-between h-[72px] sm:h-[80px] gap-2">
          {/* Logo */}
          <a href="#inicio" className="flex items-center min-w-0 gap-2.5 sm:gap-3 flex-1 group">
            <span className="relative flex items-center justify-center flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-primary-600">
              <Icon3D name="soccer_ball" size={30} loading="eager" />
            </span>
            <span className="min-w-0 leading-none">
              <span
                className={`block text-base sm:text-xl font-extrabold tracking-tight uppercase truncate ${
                  isDarkMode ? 'text-white' : 'text-secondary-900'
                }`}
              >
                PICHANGUITAS
              </span>
              <span className="hidden sm:block mt-1 text-[11px] font-bold tracking-[0.18em] uppercase text-primary-600">
                Reserva de Cancha
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="items-center hidden gap-9 lg:flex">
            <a href="#inicio" className={navLinkClass}>
              Inicio
            </a>
            <button
              onClick={onOpenBooking}
              className={`${navLinkClass} disabled:opacity-50 disabled:cursor-not-allowed`}
              disabled={!onOpenBooking}
            >
              Reservar
            </button>
            <a href="#canchas" className={navLinkClass}>
              Canchas
            </a>
            <a href="#contacto" className={navLinkClass}>
              Contacto
            </a>
          </nav>

          {/* Theme Toggle, Login, Register & Mobile Menu Button */}
          <div className="flex items-center flex-shrink-0 gap-1.5 sm:gap-2.5 lg:flex-1 lg:justify-end">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className={`flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-all duration-300 hover:scale-105 ${
                isDarkMode
                  ? 'bg-yellow-400/15 text-yellow-300 hover:bg-yellow-400/25'
                  : 'bg-secondary-100 text-secondary-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
              aria-label="Toggle theme"
              title={isDarkMode ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>

            {/* Login Link */}
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-full text-sm font-bold text-secondary-900 bg-yellow-400 transition-colors duration-200 hover:bg-yellow-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 focus-visible:ring-offset-2"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden md:inline">Iniciar sesión</span>
              <span className="md:hidden">Login</span>
            </Link>

            {/* Register Field Button */}
            <button
              onClick={() => navigate('/login', { state: { activeTab: 'register-field' } })}
              className="hidden sm:inline-flex items-center justify-center gap-2 min-h-11 px-4 py-2.5 rounded-full text-sm font-bold text-white bg-orange-500 transition-colors duration-200 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              <Building className="w-4 h-4" />
              <span className="hidden lg:inline">Registra tu cancha</span>
              <span className="lg:hidden">Registrar</span>
            </button>

            <button
              onClick={toggleMenu}
              className={`lg:hidden flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl transition-colors duration-200 ${
                isDarkMode
                  ? 'text-gray-200 hover:bg-white/10'
                  : 'text-secondary-700 hover:bg-secondary-100'
              } ${isMenuOpen ? (isDarkMode ? 'bg-white/10' : 'bg-secondary-100') : ''}`}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              ) : (
                <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className={`overflow-hidden border-t lg:hidden ${
                isDarkMode ? 'border-primary-500/30' : 'border-secondary-100'
              }`}
            >
              <div className="py-3 space-y-1">
                <a href="#inicio" onClick={() => setIsMenuOpen(false)} className={mobileLinkClass}>
                  Inicio
                </a>
                <button
                  onClick={() => {
                    if (onOpenBooking) {
                      onOpenBooking()
                      setIsMenuOpen(false)
                    }
                  }}
                  className={mobileLinkClass}
                  disabled={!onOpenBooking}
                >
                  Reservar Ahora
                </button>
                <a href="#canchas" onClick={() => setIsMenuOpen(false)} className={mobileLinkClass}>
                  Canchas
                </a>
                <a
                  href="#contacto"
                  onClick={() => setIsMenuOpen(false)}
                  className={mobileLinkClass}
                >
                  Contacto
                </a>

                {/* Theme Toggle Button Mobile */}
                <button
                  onClick={toggleTheme}
                  className={`flex items-center gap-2 px-3 py-2.5 mt-1 rounded-xl text-sm font-medium transition-colors w-fit ${
                    isDarkMode
                      ? 'bg-yellow-400/15 text-yellow-300'
                      : 'bg-secondary-100 text-secondary-700'
                  }`}
                >
                  {isDarkMode ? (
                    <>
                      <Sun className="w-5 h-5" />
                      <span>Modo Claro</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-5 h-5" />
                      <span>Modo Oscuro</span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-1 gap-2 pt-3 xs:grid-cols-2 sm:hidden">
                  {/* Login Link Mobile */}
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center justify-center gap-2 min-h-11 px-4 py-3 text-sm font-bold rounded-full text-secondary-900 bg-yellow-400"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Iniciar sesión</span>
                  </Link>

                  {/* Register Field Button Mobile */}
                  <button
                    onClick={() => {
                      navigate('/login', { state: { activeTab: 'register-field' } })
                      setIsMenuOpen(false)
                    }}
                    className="flex items-center justify-center gap-2 min-h-11 px-4 py-3 text-sm font-bold text-white rounded-full bg-orange-500"
                  >
                    <Building className="w-4 h-4" />
                    <span>Registra tu cancha</span>
                  </button>
                </div>

                <div
                  className={`flex items-center gap-2 px-3 pt-4 mt-3 border-t text-sm font-medium ${
                    isDarkMode
                      ? 'text-gray-300 border-gray-700'
                      : 'text-secondary-600 border-secondary-100'
                  }`}
                >
                  <Phone className="w-4 h-4 text-primary-600" />
                  <span>{APP_CONFIG.CONTACT_PHONE}</span>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}

export default Header
