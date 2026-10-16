import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock } from 'lucide-react'
import { getFieldImage, handleFieldImageError } from '../../data/fieldImages'
import StatusBadge from './StatusBadge'

const formatClock = (time) => {
  if (!time) return ''
  const [rawH, rawM] = String(time).slice(0, 5).split(':')
  const h = Number(rawH)
  const m = Number(rawM || 0)
  if (Number.isNaN(h)) return ''
  const suffix = h >= 12 ? 'pm' : 'am'
  const hour12 = h % 12 || 12
  return `${hour12}:${String(m).padStart(2, '0')}${suffix}`
}

const fieldHoursLabel = (field) => {
  const schedule = field?.schedule
  if (!schedule || typeof schedule !== 'object') return ''
  const openDay = Object.values(schedule).find((day) => day?.isOpen && (day.openTime || day.closeTime))
  if (!openDay) return ''
  const open = formatClock(openDay.openTime)
  const close = formatClock(openDay.closeTime)
  if (open && close) return `${open} – ${close}`
  return open || close
}

const FieldCard = ({ field, onFieldClick, variants }) => {
  const hours = fieldHoursLabel(field)

  return (
    <motion.div
      variants={variants}
      role="button"
      tabIndex={0}
      onClick={() => onFieldClick(field)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onFieldClick(field)
        }
      }}
      className="flex flex-col overflow-hidden transition-all duration-300 bg-white border cursor-pointer group rounded-2xl border-secondary-100 shadow-soft hover:shadow-lift hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2"
    >
      {/* Field Image */}
      <div className="relative h-48 overflow-hidden sm:h-52 bg-primary-600">
        <img
          src={
            (field.customImages && field.customImages.length > 0 && field.customImages[0]) ||
            (field.images && field.images.length > 0 && field.images[0]) ||
            getFieldImage(field.sportType || 'multiuso', field.id)
          }
          alt={field.name}
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={handleFieldImageError}
        />
        <div className="absolute top-3 right-3">
          <StatusBadge status={field.status} />
        </div>
      </div>

      {/* Field Info */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="mb-1 text-lg font-bold sm:text-xl text-secondary-900 line-clamp-1">
          {field.name}
        </h3>

        <div className="flex items-center gap-1.5 mb-3 text-secondary-400">
          <MapPin className="flex-shrink-0 w-3.5 h-3.5" />
          <span className="text-sm truncate">{field.location}</span>
        </div>

        <div className="flex items-end justify-between gap-2 mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-xl font-bold text-primary-600">S/. {field.pricePerHour}</span>
            <span className="text-sm text-secondary-400">/hora</span>
          </div>
          {hours && (
            <div className="flex items-center gap-1 text-xs text-secondary-500">
              <Clock className="w-3.5 h-3.5" />
              <span>{hours}</span>
            </div>
          )}
        </div>

        <div className="flex items-center justify-center w-full py-3 mt-auto text-sm font-bold text-white rounded-full bg-primary-600 group-hover:bg-primary-700">
          Click para más info
        </div>
      </div>
    </motion.div>
  )
}

export default FieldCard
