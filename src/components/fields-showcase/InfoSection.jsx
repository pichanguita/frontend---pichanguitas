import React, { useMemo } from 'react'
import { Search } from 'lucide-react'
import useFieldStore from '../../store/modules/fieldStore'
import Icon3D from '../common/Icon3D'

// Ventajas mostradas en la sección (solo presentación)
const ADVANTAGES = [
  { icon: 'seedling', text: 'Césped sintético de última generación' },
  { icon: 'light_bulb', text: 'Iluminación LED para partidos nocturnos' },
  { icon: 'shower', text: 'Vestuarios y duchas disponibles' },
  { icon: 'automobile', text: 'Estacionamiento gratuito' },
  { icon: 'round_pushpin', text: 'Ubicaciones estratégicas en todo el Perú' },
]

const InfoSection = () => {
  // Fuente única de "canchas visibles" (activas, aprobadas y abiertas algún día):
  // se reutiliza getVisibleFields del store en lugar de duplicar el filtro, para
  // que el conteo y la grilla siempre coincidan.
  const { fields, getVisibleFields } = useFieldStore()

  // Calcular estadísticas dinámicamente desde los datos reales
  const stats = useMemo(() => {
    const visibleFields = getVisibleFields()

    // Contar canchas disponibles
    const totalCanchas = visibleFields.length

    // Contar distritos únicos
    const distritosUnicos = new Set(visibleFields.map((field) => field.distrito).filter(Boolean))
    const totalDistritos = distritosUnicos.size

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

    const horasPromedio = averages.length
      ? Math.round(averages.reduce((sum, hours) => sum + hours, 0) / averages.length)
      : 7

    return {
      canchas: totalCanchas || 0,
      distritos: totalDistritos || 0,
      horas: horasPromedio,
    }
    // getVisibleFields() lee del store; `fields` es el disparador real de recálculo
    // (las funciones del store son estables y no cambian de referencia).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fields])

  return (
    <div className="grid overflow-hidden bg-white border md:grid-cols-2 rounded-[2rem] shadow-card border-secondary-100">
      <div className="p-7 sm:p-10 lg:p-12">
        <span className="pg-eyebrow">Nuestras ventajas</span>
        <h3 className="mt-3 mb-8 text-3xl pg-title sm:text-4xl">
          ¿Por qué elegir
          <br className="hidden sm:block" /> nuestras canchas?
        </h3>
        <ul className="m-0 space-y-2 list-none text-secondary-700">
          {ADVANTAGES.map((item) => (
            <li
              key={item.text}
              className="flex items-center gap-4 px-3 py-2.5 rounded-2xl bg-secondary-50/80"
            >
              <span className="flex items-center justify-center flex-shrink-0 bg-white w-11 h-11 rounded-xl ring-1 ring-primary-100">
                <Icon3D name={item.icon} size={26} />
              </span>
              <span className="text-base font-medium leading-snug">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative flex flex-col justify-center p-8 overflow-hidden text-center text-white sm:p-10 lg:p-12 bg-primary-600">
        <div className="relative">
          <h4 className="text-7xl font-black leading-none sm:text-8xl">{stats.canchas}</h4>
          <p className="mt-2 text-lg font-semibold text-white">
            {stats.canchas === 1 ? 'Cancha Disponible' : 'Canchas Disponibles'}
          </p>

          <div className="grid grid-cols-2 gap-4 pt-8 mt-8 text-center border-t border-white/20">
            <div>
              <div className="text-4xl font-black leading-none">{stats.distritos}</div>
              <div className="mt-1 text-sm font-medium text-white/90">
                {stats.distritos === 1 ? 'Distrito' : 'Distritos'}
              </div>
            </div>
            <div>
              <div className="text-4xl font-black leading-none">{stats.horas}hrs</div>
              <div className="mt-1 text-sm font-medium text-white/90">Por día</div>
            </div>
          </div>

          <a
            href="#canchas"
            className="flex items-center justify-center w-full gap-2 min-h-12 py-3.5 mt-8 text-sm font-bold text-primary-700 bg-white sm:text-base rounded-full hover:bg-primary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary-600"
          >
            <Search className="w-4 h-4" />
            Ver canchas ahora
          </a>
        </div>
      </div>
    </div>
  )
}

export default InfoSection
