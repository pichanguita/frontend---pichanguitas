import React from 'react'
import { ChevronLeft, ChevronRight, MapPin, CalendarDays, Clock } from 'lucide-react'
import PrettySelect from '../common/PrettySelect'

/**
 * FilterPanel - Componente de Filtros para BookingFlow (Paso 1)
 *
 * Componente "controlled" puro que renderiza los filtros de búsqueda.
 * TODO el estado y lógica de negocio permanecen en el padre (BookingFlow).
 *
 * Props:
 * - Valores de filtros: selectedDepartment, selectedProvince, selectedDistrict,
 *   selectedSportTypes (array), selectedDate, startTime, endTime
 * - Datos: departments, provinces, districts, sportTypes, timeRanges
 * - Estados calendario: currentMonth, currentYear, monthNames, weekDays
 * - Handlers: onDepartmentSelect, onProvinceSelect, onDistrictSelect,
 *   onSportTypeSelect, onDateSelect, onStartTimeChange, onEndTimeChange,
 *   onMonthChange, onYearChange
 * - Helpers: generateCalendar
 * - Validación: canSearch, onSearch
 * - UI: visibleFieldsCount
 */

const FilterPanel = ({
  // Valores de los filtros
  selectedDepartment,
  selectedProvince,
  selectedDistrict,
  selectedSportTypes = [], // Ahora es un array
  selectedDate,
  startTime,
  endTime,
  // Datos para los selects
  departments,
  provinces,
  districts,
  sportTypes,
  timeRanges,
  // Estados del calendario
  currentMonth,
  currentYear,
  // Handlers
  onDepartmentSelect,
  onProvinceSelect,
  onDistrictSelect,
  onSportTypeSelect,
  onDateSelect,
  onStartTimeChange,
  onEndTimeChange,
  onMonthChange,
  onYearChange,
  // Helpers del calendario
  generateCalendar,
  monthNames,
  weekDays,
  // Validación y búsqueda
  canSearch,
  onSearch,
  pinnedField,
  onBrowseMore,
  // Contador de resultados
  visibleFieldsCount,
}) => {
  // Helper para manejar cambio de mes anterior
  const handlePreviousMonth = () => {
    if (currentMonth === 0) {
      onMonthChange(11)
      onYearChange(currentYear - 1)
    } else {
      onMonthChange(currentMonth - 1)
    }
  }

  // Helper para manejar cambio de mes siguiente
  const handleNextMonth = () => {
    if (currentMonth === 11) {
      onMonthChange(0)
      onYearChange(currentYear + 1)
    } else {
      onMonthChange(currentMonth + 1)
    }
  }

  const dateLabel = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString('es-PE', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : ''

  const toMinutes = (value) => {
    if (!value) return null
    const [hours, minutes] = String(value).slice(0, 5).split(':').map(Number)
    if (Number.isNaN(hours) || Number.isNaN(minutes)) return null
    return hours * 60 + minutes
  }

  const timeLabel = (value) => timeRanges.find((time) => time.startTime === value)?.label || value

  const shortHour = (value) => {
    const minutes = toMinutes(value)
    if (minutes == null) return ''
    const hour = Math.floor(minutes / 60)
    const period = hour < 12 ? 'am' : 'pm'
    const hour12 = hour % 12 === 0 ? 12 : hour % 12
    return `${hour12}${period}`
  }

  const spanHours = startTime && endTime ? (toMinutes(endTime) - toMinutes(startTime)) / 60 : null

  const handleHourTap = (value) => {
    if (!startTime || endTime || value <= startTime) {
      onStartTimeChange(value)
      onEndTimeChange('')
      return
    }
    onEndTimeChange(value)
  }

  const pinnedSportIds = Array.isArray(pinnedField?.sportTypes)
    ? pinnedField.sportTypes.map((id) => Number(id))
    : []
  const pinnedSports = pinnedField
    ? sportTypes.filter((sport) => pinnedSportIds.includes(Number(sport.id)))
    : sportTypes
  const sportsToShow = pinnedField && pinnedSports.length > 0 ? pinnedSports : sportTypes

  return (
    <div className="w-full lg:col-span-12">
      <div className="w-full max-w-6xl px-4 py-5 mx-auto sm:px-6 sm:py-6 md:px-8">
        <div className="flex items-start gap-3 pb-4 mb-5 border-b border-secondary-100">
          <span className="flex items-center justify-center flex-shrink-0 w-8 h-8 text-sm font-bold text-white rounded-full bg-primary-600">
            1
          </span>
          <div>
            <h3 className="text-lg font-bold text-secondary-900">
              {pinnedField ? `Reserva · ${pinnedField.name}` : 'Paso 1 · Filtros'}
            </h3>
            <p className="text-sm text-secondary-400">
              {pinnedField
                ? 'Elige fecha y horario para esta cancha. Puedes ver otras si quieres.'
                : 'Personaliza tu búsqueda para encontrar la cancha ideal'}
            </p>
          </div>
        </div>

        {pinnedField && (
          <div className="flex flex-col gap-3 p-4 mb-6 border sm:flex-row sm:items-center sm:justify-between rounded-2xl border-primary-100 bg-primary-50">
            <div>
              <p className="text-sm font-bold text-secondary-900">{pinnedField.name}</p>
              <p className="text-sm text-secondary-600">
                {[pinnedField.distrito, pinnedField.departamento].filter(Boolean).join(', ')}
                {pinnedField.pricePerHour ? ` · S/ ${pinnedField.pricePerHour} por hora` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={onBrowseMore}
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold bg-white border rounded-full border-primary-200 text-primary-700 hover:bg-primary-100"
            >
              Ver otras canchas
            </button>
          </div>
        )}

        {/* 1. Tipo de Deporte - en una cancha fija, solo los deportes de esa cancha */}
        <div className="mb-6">
          <label className="flex items-center gap-2 mb-3 text-xs font-bold tracking-wide uppercase text-secondary-500">
            ¿Qué deporte(s) quieres jugar?
          </label>
          <div className="flex flex-wrap gap-2.5">
            {sportsToShow.map((sport) => {
              const isSelected = selectedSportTypes.includes(sport.id)
              return (
                <button
                  key={sport.id}
                  type="button"
                  onClick={() => onSportTypeSelect(sport.id)}
                  className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all flex items-center gap-2 border ${
                    isSelected
                      ? 'text-white bg-primary-600 border-primary-600'
                      : 'bg-white text-secondary-700 border-secondary-200 hover:border-primary-300'
                  }`}
                >
                  <span>{sport.icon}</span>
                  <span>{sport.name}</span>
                  {isSelected && <span>✓</span>}
                </button>
              )
            })}
          </div>
        </div>

        {!pinnedField && (
          <>
            {/* 2. Ubicación (DESPUÉS del deporte) */}
            <div className="mb-6">
              <label className="flex items-center gap-2 mb-3 text-xs font-bold tracking-wide uppercase text-secondary-500">
                <MapPin className="w-4 h-4 text-primary-600" />
                ¿Dónde quieres jugar?
              </label>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-secondary-400">
                    Departamento
                  </p>
                  <PrettySelect
                    ariaLabel="Departamento"
                    value={selectedDepartment}
                    placeholder="Selecciona"
                    onChange={onDepartmentSelect}
                    options={departments.map((department) => ({
                      value: department.name,
                      label: department.name,
                    }))}
                  />
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-secondary-400">
                    Provincia
                  </p>
                  <PrettySelect
                    ariaLabel="Provincia"
                    value={selectedProvince}
                    placeholder="Selecciona"
                    disabled={!selectedDepartment}
                    onChange={onProvinceSelect}
                    options={provinces.map((province) => ({
                      value: province.name,
                      label: province.name,
                    }))}
                  />
                </div>
                <div>
                  <p className="mb-1.5 text-[11px] font-semibold tracking-wider uppercase text-secondary-400">
                    Distrito
                  </p>
                  <PrettySelect
                    ariaLabel="Distrito"
                    value={selectedDistrict}
                    placeholder="Selecciona"
                    disabled={!selectedProvince}
                    onChange={onDistrictSelect}
                    options={districts.map((district) => ({
                      value: district.name,
                      label: district.name,
                    }))}
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {/* Fecha y Rango de Búsqueda */}
        <div className="grid grid-cols-1 gap-6 mb-6 md:grid-cols-2">
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-xs font-bold tracking-wide uppercase text-secondary-500">
                <CalendarDays className="w-4 h-4 text-primary-600" />
                Seleccionar fecha
              </label>
              {dateLabel && (
                <span className="px-3 py-1 text-[11px] font-bold tracking-wide uppercase rounded-full text-primary-700 bg-primary-50">
                  {dateLabel}
                </span>
              )}
            </div>
            <div className="p-3 bg-white border rounded-2xl border-secondary-100">
              <div className="flex items-center justify-between px-2 py-2 mb-3 text-white rounded-xl bg-primary-600">
                <button
                  type="button"
                  onClick={handlePreviousMonth}
                  className="p-1.5 rounded-full hover:bg-white/15"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm font-bold">
                  {monthNames[currentMonth]} {currentYear}
                </span>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="p-1.5 rounded-full hover:bg-white/15"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-1">
                {weekDays.map((day) => (
                  <div
                    key={day}
                    className="py-1 text-xs font-medium text-center text-secondary-400"
                  >
                    {day.charAt(0)}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {generateCalendar().map((day, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => {
                      if (day.isCurrentMonth && !day.isPast) {
                        onDateSelect(day.date.toISOString().split('T')[0])
                      }
                    }}
                    disabled={!day.isCurrentMonth || day.isPast}
                    className={`flex items-center justify-center text-sm rounded-lg aspect-square transition-all ${
                      !day.isCurrentMonth ? 'text-secondary-300 cursor-default' : ''
                    } ${day.isPast && day.isCurrentMonth ? 'text-secondary-300 cursor-not-allowed' : ''} ${
                      day.isSelected
                        ? 'font-bold text-white bg-primary-600'
                        : 'text-secondary-800 hover:bg-primary-50'
                    }`}
                  >
                    {day.day}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="flex items-center gap-2 text-xs font-bold tracking-wide uppercase text-secondary-500">
                <Clock className="w-4 h-4 text-primary-600" />
                Rango de horas
              </label>
              {(startTime || endTime) && (
                <button
                  type="button"
                  onClick={() => {
                    onStartTimeChange('')
                    onEndTimeChange('')
                  }}
                  className="text-xs font-semibold text-secondary-500 hover:text-primary-700"
                >
                  Limpiar
                </button>
              )}
            </div>
            <div className="p-3 bg-white border rounded-2xl border-secondary-100">
              <p className="mb-3 text-sm text-secondary-500">
                {!startTime && 'Toca la hora de inicio y luego la hora de fin.'}
                {startTime &&
                  !endTime &&
                  `Inicio ${timeLabel(startTime)}. Ahora toca hasta qué hora.`}
                {startTime && endTime && (
                  <>
                    De <span className="font-bold text-secondary-900">{timeLabel(startTime)}</span>{' '}
                    a <span className="font-bold text-secondary-900">{timeLabel(endTime)}</span>
                    {spanHours > 0 && (
                      <span className="font-semibold text-primary-700">
                        {' '}
                        · {spanHours === 1 ? '1 hora' : `${spanHours} horas`}
                      </span>
                    )}
                  </>
                )}
              </p>
              <div
                role="group"
                aria-label="Rango de horas"
                className="grid grid-cols-4 gap-1.5 sm:grid-cols-6"
              >
                {timeRanges.map((time) => {
                  const value = time.startTime
                  const isStart = value === startTime
                  const isEnd = Boolean(endTime) && value === endTime
                  const inRange = Boolean(endTime) && value > startTime && value < endTime
                  const selected = isStart || isEnd || inRange
                  return (
                    <button
                      key={time.id || value}
                      type="button"
                      aria-pressed={selected}
                      aria-label={time.label}
                      onClick={() => handleHourTap(value)}
                      className={`min-h-10 px-1 text-xs font-bold rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 ${
                        isStart || isEnd
                          ? 'text-white bg-primary-600'
                          : inRange
                            ? 'text-primary-800 bg-primary-100'
                            : 'text-secondary-700 bg-secondary-50 hover:bg-primary-50 hover:text-primary-700'
                      }`}
                    >
                      {shortHour(value)}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {canSearch && visibleFieldsCount > 0 && (
          <p className="mb-4 text-sm font-medium text-center text-primary-700">
            {visibleFieldsCount === 1
              ? '1 cancha encontrada'
              : `${visibleFieldsCount} canchas encontradas`}
          </p>
        )}

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={onSearch}
            disabled={!canSearch}
            className={`inline-flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 text-sm font-bold rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 ${
              canSearch
                ? 'text-white bg-primary-600 hover:bg-primary-700'
                : 'text-secondary-500 bg-secondary-200 cursor-not-allowed'
            }`}
          >
            Buscar
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default FilterPanel
