import React from 'react'
import PrettySelect from '../../common/PrettySelect'
import {
  DEFAULT_SCHEDULE_OPEN_TIME,
  DEFAULT_SCHEDULE_CLOSE_TIME,
} from '@/utils/field-config/fieldConfigConstants'

const WEEKDAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']
const WEEKEND = ['saturday', 'sunday']

const hourValue = (hour) => `${String(hour).padStart(2, '0')}:00`

const hourLabel = (value) => {
  const [rawHour, rawMinute] = String(value || '').slice(0, 5).split(':')
  const hour = Number(rawHour)
  const minute = Number(rawMinute || 0)
  if (Number.isNaN(hour)) return value || ''
  const suffix = hour >= 12 ? 'pm' : 'am'
  const hour12 = hour % 12 || 12
  return `${hour12}:${String(minute).padStart(2, '0')} ${suffix}`
}

// Todo el día: hay canchas que abren de madrugada
const BASE_HOURS = Array.from({ length: 24 }, (_, index) => {
  const value = hourValue(index)
  return { value, label: hourLabel(value) }
})

const normalizeTime = (value, fallback) => {
  const time = String(value || fallback || '').slice(0, 5)
  return /^\d{2}:\d{2}$/.test(time) ? time : fallback
}

const withCurrent = (options, current) => {
  if (!current || options.some((option) => option.value === current)) return options
  return [{ value: current, label: hourLabel(current) }, ...options]
}

const ScheduleTab = ({ schedule = {}, onScheduleChange, daysOfWeek }) => {
  const applyDay = (dayKey, next) => {
    onScheduleChange(dayKey, 'isOpen', next.isOpen)
    if (next.openTime) onScheduleChange(dayKey, 'openTime', next.openTime)
    if (next.closeTime) onScheduleChange(dayKey, 'closeTime', next.closeTime)
  }

  const copyDayTo = (sourceKey, targetKeys) => {
    const source = schedule[sourceKey] || {}
    const next = {
      isOpen: Boolean(source.isOpen),
      openTime: normalizeTime(source.openTime, DEFAULT_SCHEDULE_OPEN_TIME),
      closeTime: normalizeTime(source.closeTime, DEFAULT_SCHEDULE_CLOSE_TIME),
    }
    targetKeys.forEach((dayKey) => {
      if (dayKey !== sourceKey) applyDay(dayKey, next)
    })
  }

  const setOpen = (dayKey, isOpen) => {
    onScheduleChange(dayKey, 'isOpen', isOpen)
    if (!isOpen) return
    const current = schedule[dayKey] || {}
    if (!current.openTime) onScheduleChange(dayKey, 'openTime', DEFAULT_SCHEDULE_OPEN_TIME)
    if (!current.closeTime) onScheduleChange(dayKey, 'closeTime', DEFAULT_SCHEDULE_CLOSE_TIME)
  }

  const setOpenTime = (dayKey, value) => {
    onScheduleChange(dayKey, 'openTime', value)
    const closeTime = normalizeTime(schedule[dayKey]?.closeTime, '')
    if (closeTime && closeTime <= value) {
      const next = BASE_HOURS.find((hour) => hour.value > value)
      if (next) onScheduleChange(dayKey, 'closeTime', next.value)
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-lg font-bold text-secondary-900">Horario de la semana</h3>
        <p className="mt-1 text-sm text-secondary-500">
          Marca cada día como abierto o cerrado y elige desde qué hora hasta qué hora.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => copyDayTo('monday', daysOfWeek.map((day) => day.key))}
          className="px-3 py-2 text-sm font-semibold bg-white border rounded-full border-secondary-200 text-secondary-800 hover:border-primary-300 hover:text-primary-700"
        >
          Lunes en toda la semana
        </button>
        <button
          type="button"
          onClick={() => copyDayTo('monday', WEEKDAYS)}
          className="px-3 py-2 text-sm font-semibold bg-white border rounded-full border-secondary-200 text-secondary-800 hover:border-primary-300 hover:text-primary-700"
        >
          Lunes a viernes
        </button>
        <button
          type="button"
          onClick={() => WEEKEND.forEach((dayKey) => onScheduleChange(dayKey, 'isOpen', false))}
          className="px-3 py-2 text-sm font-semibold bg-white border rounded-full border-secondary-200 text-secondary-800 hover:border-primary-300 hover:text-primary-700"
        >
          Cerrar fin de semana
        </button>
      </div>

      <div className="space-y-3">
        {daysOfWeek.map((day) => {
          const current = schedule[day.key] || {}
          const isOpen = current.isOpen !== false && Boolean(current.isOpen)
          const openTime = normalizeTime(current.openTime, DEFAULT_SCHEDULE_OPEN_TIME)
          const closeTime = normalizeTime(current.closeTime, DEFAULT_SCHEDULE_CLOSE_TIME)
          const closeOptions = withCurrent(
            BASE_HOURS.filter((hour) => hour.value > openTime),
            closeTime > openTime ? closeTime : ''
          )

          return (
            <div
              key={day.key}
              className={`p-4 border rounded-2xl ${
                isOpen ? 'bg-white border-secondary-100' : 'bg-secondary-50 border-secondary-100'
              }`}
            >
              <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
                <div className="flex items-center justify-between gap-3 lg:w-52 lg:flex-col lg:items-start">
                  <p className="text-base font-bold text-secondary-900">{day.label}</p>
                  <button
                    type="button"
                    onClick={() => setOpen(day.key, !isOpen)}
                    className={`inline-flex items-center min-h-10 px-3 text-sm font-bold rounded-full ${
                      isOpen
                        ? 'text-white bg-primary-600'
                        : 'bg-white border text-secondary-500 border-secondary-200'
                    }`}
                  >
                    {isOpen ? 'Abierto' : 'Cerrado'}
                  </button>
                </div>

                {isOpen && (
                  <>
                    <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-secondary-400">
                          Abre
                        </p>
                        <PrettySelect
                          ariaLabel={`Hora de apertura del ${day.label}`}
                          value={openTime}
                          onChange={(value) => setOpenTime(day.key, value)}
                          options={withCurrent(BASE_HOURS, openTime)}
                        />
                      </div>
                      <div>
                        <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-secondary-400">
                          Cierra
                        </p>
                        <PrettySelect
                          ariaLabel={`Hora de cierre del ${day.label}`}
                          value={closeTime}
                          onChange={(value) => onScheduleChange(day.key, 'closeTime', value)}
                          options={closeOptions}
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyDayTo(day.key, daysOfWeek.map((item) => item.key))}
                      className="text-sm font-semibold text-left text-primary-700 hover:text-primary-800 lg:mb-3 lg:whitespace-nowrap"
                    >
                      Copiar a los demás
                    </button>
                  </>
                )}
              </div>

              {isOpen && (
                <p className="mt-3 text-sm text-secondary-500">
                  De {hourLabel(openTime)} a {hourLabel(closeTime)}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ScheduleTab
