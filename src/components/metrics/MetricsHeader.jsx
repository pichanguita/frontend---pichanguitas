import React from 'react'
import { BarChart3, MapPin, Filter, RefreshCw, Download, X } from 'lucide-react'
import SystemSelect from '../common/SystemSelect'

const FilterField = ({ label, children }) => (
  <label className="flex flex-col gap-1.5 min-w-0">
    <span className="text-[11px] font-bold tracking-wide uppercase text-secondary-400">{label}</span>
    {children}
  </label>
)

/**
 * Cabecera del panel de métricas: título y acciones arriba,
 * filtros en una barra con etiqueta propia.
 */
const MetricsHeader = ({
  selectedPeriod,
  selectedField,
  selectedDepartment,
  selectedDistrict,
  availableDepartments,
  availableDistricts,
  visibleFields,
  onPeriodChange,
  onFieldChange,
  onDepartmentChange,
  onDistrictChange,
  onRefresh,
  onExport,
}) => {
  const fieldName = visibleFields.find((f) => String(f.id) === String(selectedField))?.name
  const filteredFields = visibleFields.filter((f) => {
    const matchesDept =
      selectedDepartment === 'all' || (f.departamento || f.department) === selectedDepartment
    const matchesDist =
      selectedDistrict === 'all' || (f.distrito || f.district) === selectedDistrict
    return matchesDept && matchesDist
  })

  const chips = [
    selectedDepartment !== 'all' && {
      key: 'dept',
      label: selectedDepartment,
      tone: 'bg-primary-50 text-primary-700 ring-primary-200',
      icon: MapPin,
      onClear: () => onDepartmentChange('all'),
    },
    selectedDistrict !== 'all' && {
      key: 'dist',
      label: selectedDistrict,
      tone: 'bg-purple-50 text-purple-700 ring-purple-200',
      icon: MapPin,
      onClear: () => onDistrictChange('all'),
    },
    selectedField !== 'all' && {
      key: 'field',
      label: fieldName || 'Cancha',
      tone: 'bg-blue-50 text-blue-700 ring-blue-200',
      icon: Filter,
      onClear: () => onFieldChange('all'),
    },
  ].filter(Boolean)

  return (
    <div className="overflow-hidden bg-white border shadow-sm rounded-2xl border-secondary-200">
      <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-lg font-bold sm:text-xl text-secondary-900">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary-50 text-primary-600">
              <BarChart3 className="w-5 h-5" />
            </span>
            Panel de Métricas
          </h2>
          <p className="mt-1 text-sm text-secondary-500">Análisis de rendimiento y ocupación</p>
        </div>

        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={onRefresh}
            className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-2.5 text-sm font-semibold text-white transition-colors rounded-xl sm:flex-none bg-primary-600 hover:bg-primary-700"
          >
            <RefreshCw className="w-4 h-4" />
            Actualizar
          </button>
          <button
            type="button"
            onClick={onExport}
            className="inline-flex items-center justify-center flex-1 gap-2 px-4 py-2.5 text-sm font-semibold transition-colors border rounded-xl sm:flex-none border-secondary-200 text-secondary-700 hover:bg-secondary-50"
          >
            <Download className="w-4 h-4" />
            Exportar
          </button>
        </div>
      </div>

      <div className="px-5 py-4 border-t sm:px-6 border-secondary-100 bg-secondary-50/70">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {availableDepartments.length > 0 && (
            <FilterField label="Departamento">
              <SystemSelect
                aria-label="Departamento"
                value={selectedDepartment}
                onChange={(e) => onDepartmentChange(e.target.value)}
              >
                <option value="all">Todos</option>
                {availableDepartments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </SystemSelect>
            </FilterField>
          )}

          {availableDistricts.length > 0 && (
            <FilterField label="Distrito">
              <SystemSelect
                aria-label="Distrito"
                value={selectedDistrict}
                onChange={(e) => onDistrictChange(e.target.value)}
              >
                <option value="all">Todos</option>
                {availableDistricts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </SystemSelect>
            </FilterField>
          )}

          <FilterField label="Período">
            <SystemSelect
              aria-label="Período"
              value={selectedPeriod}
              onChange={(e) => onPeriodChange(e.target.value)}
            >
              <option value="day">Hoy</option>
              <option value="week">Última semana</option>
              <option value="month">Último mes</option>
              <option value="year">Último año</option>
            </SystemSelect>
          </FilterField>

          <FilterField label="Cancha">
            <SystemSelect
              aria-label="Cancha"
              value={selectedField}
              onChange={(e) => onFieldChange(e.target.value)}
            >
              <option value="all">Todas</option>
              {filteredFields.map((field) => (
                <option key={field.id} value={field.id}>
                  {field.name}
                </option>
              ))}
            </SystemSelect>
          </FilterField>
        </div>

        {chips.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {chips.map((chip) => {
              const Icon = chip.icon
              return (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onClear}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full ring-1 ring-inset ${chip.tone}`}
                >
                  <Icon className="w-3 h-3" />
                  {chip.label}
                  <X className="w-3 h-3 opacity-70" />
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default MetricsHeader
