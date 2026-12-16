import { useEffect, useMemo } from 'react'
import { UserPlus, Building, Search, ChevronDown, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useConfigStore from '../store/configStore'
import useThemeStore from '../store/themeStore'
import useFieldStore from '../store/modules/fieldStore'
import { FIELD_IMAGE_PLACEHOLDER } from '../data/fieldImages'

const LOCAL_HERO = '/CampoFutbol.png'
const DEFAULT_HOURS = 7

const averageOpenHours = (visibleFields) => {
  const dayHours = (day) => {
    if (!day?.isOpen || !day.openTime || !day.closeTime) return null
    const [openH, openM] = String(day.openTime).slice(0, 5).split(':').map(Number)
    const [closeH, closeM] = String(day.closeTime).slice(0, 5).split(':').map(Number)
    if ([openH, openM, closeH, closeM].some((n) => Number.isNaN(n))) return null
    // Cierre a medianoche (00:00) o pasada: cuenta hasta el día siguiente
    const raw = closeH * 60 + closeM - (openH * 60 + openM)
    const minutes = raw <= 0 ? raw + 1440 : raw
    return minutes > 0 ? minutes / 60 : null
  }

  const averages = visibleFields
    .map((field) => {
      const schedule = field?.schedule
      if (!schedule || typeof schedule !== 'object') return null
      const days = Object.values(schedule).map(dayHours).filter((hours) => hours != null)
      if (!days.length) return null
      return days.reduce((sum, hours) => sum + hours, 0) / days.length
    })
    .filter((hours) => hours != null)

  if (!averages.length) return DEFAULT_HOURS
  return Math.round(averages.reduce((sum, hours) => sum + hours, 0) / averages.length)
}

const Hero = ({ onOpenBooking }) => {
  const navigate = useNavigate()
  // Obtener configuración desde el store
  const { images, fetchImagesFromBackend } = useConfigStore()
  const { isDarkMode } = useThemeStore()

  // Solo lectura: se reutilizan las canchas ya cargadas para mostrar cifras en el hero
  const { fields, getVisibleFields } = useFieldStore()

  // 🆕 Cargar imágenes del backend al montar el componente
  useEffect(() => {
    fetchImagesFromBackend()
  }, [fetchImagesFromBackend])

  // Cifras del hero. Canchas, distritos y calificación salen de los datos.
  // Las horas usan el horario real y, si aún no hay canchas, 7 h como en el diseño.
  const heroStats = useMemo(() => {
    const visible = getVisibleFields()
    const distritos = new Set(visible.map((f) => f.distrito).filter(Boolean)).size
    const rated = visible.filter((f) => f.totalReviews > 0 && f.rating > 0)
    const avgRating = rated.length
      ? rated.reduce((acc, f) => acc + f.rating, 0) / rated.length
      : null

    const hours = averageOpenHours(visible)

    return [
      { value: visible.length, label: visible.length === 1 ? 'Cancha' : 'Canchas' },
      { value: distritos, label: distritos === 1 ? 'Distrito' : 'Distritos' },
      { value: `${hours}hrs`, label: 'Promedio/día' },
      {
        value: avgRating ? avgRating.toFixed(1) : '0.0',
        label: 'Calificación',
        star: true,
      },
    ]
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields])

  // Obtener imagen de fondo Hero desde configStore
  const heroBackground = images?.heroBackground?.url || LOCAL_HERO
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const ctaBase =
    'group inline-flex items-center justify-center gap-2.5 min-h-12 px-5 py-3.5 sm:px-6 rounded-full font-bold text-sm sm:text-[15px] uppercase tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white'

  return (
    <section
      id="inicio"
      className="relative flex items-center min-h-[calc(100vh-72px)] sm:min-h-[calc(100vh-80px)] overflow-hidden transition-colors duration-300"
      style={{ backgroundColor: isDarkMode ? '#0f172a' : '#0b1f14' }}
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroBackground}
          alt="Cancha deportiva de césped sintético"
          className="object-cover w-full h-full scale-105"
          onError={(e) => {
            const img = e.currentTarget
            if (!img || img.dataset.fallbackApplied === 'placeholder') return
            // La foto del backend puede fallar si el API no responde. Se prueba
            // el archivo local una sola vez y, si también falla, un SVG embebido
            // que no vuelve a disparar error (evita el bucle de carga).
            if (!img.src.includes('CampoFutbol.png')) {
              img.dataset.fallbackApplied = 'local'
              img.src = LOCAL_HERO
              return
            }
            img.dataset.fallbackApplied = 'placeholder'
            img.src = FIELD_IMAGE_PLACEHOLDER
          }}
        />
        {/* Overlay: velo oscuro con tinte verde para dar contraste al texto */}
        <div
          className="absolute inset-0"
          style={{
            background: isDarkMode
              ? 'linear-gradient(180deg, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.28) 42%, rgba(15,23,42,0.78) 100%)'
              : 'linear-gradient(180deg, rgba(15,23,42,0.28) 0%, rgba(15,23,42,0.12) 46%, rgba(15,23,42,0.72) 100%)',
          }}
        />
      </div>

      <div className="relative w-full px-4 py-14 mx-auto max-w-7xl sm:px-6 lg:px-8 sm:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center text-center"
        >
          {/* Ubicación */}
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 sm:mb-8 text-xs sm:text-sm font-bold tracking-[0.16em] uppercase text-white rounded-full bg-primary-600"
          >
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex w-full h-full rounded-full opacity-75 animate-ping bg-primary-400" />
              <span className="relative inline-flex w-2 h-2 rounded-full bg-primary-400" />
            </span>
            En todo el Perú
          </motion.span>

          {/* Title */}
          <motion.div variants={itemVariants} className="mb-5 sm:mb-6">
            <h1 className="font-sans font-black text-5xl leading-[0.95] xs:text-6xl sm:text-7xl lg:text-8xl text-white uppercase tracking-tight break-words">
              PICHANGUITA
            </h1>
            <p className="mt-3 text-base font-extrabold tracking-[0.14em] uppercase xs:text-lg sm:text-2xl text-primary-300">
              RESERVA DE CANCHA
            </p>
          </motion.div>

          {/* Main Message */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl px-2 mb-9 text-base leading-relaxed sm:mb-12 sm:text-xl text-white/85"
          >
            ¡Reserva tu cancha de grass sintético en segundos! La plataforma más fácil y rápida del
            Perú.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-stretch w-full max-w-sm gap-3 sm:max-w-none sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center sm:gap-4"
          >
            {/* Botón Regístrate pelotero */}
            <button
              onClick={() => navigate('/login', { state: { activeTab: 'register-client' } })}
              className={`${ctaBase} text-white bg-blue-500 hover:bg-blue-600`}
            >
              <UserPlus className="flex-shrink-0 w-5 h-5" />
              <span>Regístrate pelotero</span>
            </button>

            {/* Botón Buscar canchas */}
            <button
              onClick={onOpenBooking}
              className={`${ctaBase} text-white bg-primary-600 hover:bg-primary-700`}
            >
              <Search className="flex-shrink-0 w-5 h-5" />
              <span>Buscar canchas disponibles</span>
            </button>

            {/* Botón Registra tu cancha (amarillo) */}
            <button
              onClick={() => navigate('/login', { state: { activeTab: 'register-field' } })}
              className={`${ctaBase} text-secondary-900 bg-yellow-400 hover:bg-yellow-500`}
            >
              <Building className="flex-shrink-0 w-5 h-5" />
              <span>Registra tu cancha</span>
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 mt-12 sm:mt-16 gap-x-8 gap-y-6 sm:grid-cols-4 sm:gap-14"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex items-center justify-center gap-1 text-3xl font-black leading-none text-white sm:text-4xl">
                  <span>{stat.value}</span>
                  {stat.star && (
                    <Star className="w-6 h-6 text-white fill-white sm:w-7 sm:h-7" aria-hidden="true" />
                  )}
                </div>
                <div className="mt-1.5 text-xs font-medium sm:text-sm text-white/80">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          {/* Indicador de scroll */}
          <motion.a
            variants={itemVariants}
            href="#canchas"
            className="flex flex-col items-center mt-10 text-xs font-medium sm:mt-12 text-white/80 hover:text-white"
          >
            <span>Descubre más</span>
            <ChevronDown className="w-5 h-5 mt-1 animate-pg-float" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
