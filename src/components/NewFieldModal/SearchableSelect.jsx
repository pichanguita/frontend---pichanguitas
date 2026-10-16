import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Search, AlertCircle, Check } from 'lucide-react'

/**
 * Componente select con busqueda y dropdown controlado
 * Mantiene el dropdown dentro de los limites del contenedor padre
 */
const SearchableSelect = ({
  label,
  name,
  value,
  onChange,
  options = [],
  error,
  required = false,
  disabled = false,
  hint,
  customClassName = '',
  placeholder = 'Selecciona...',
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [menuStyle, setMenuStyle] = useState(null)
  const containerRef = useRef(null)
  const menuRef = useRef(null)
  const inputRef = useRef(null)

  // Normalizar opciones a formato {value, label}
  const normalizedOptions = options.map((option) => {
    if (typeof option === 'string') {
      return { value: option, label: option }
    }
    return {
      value: option.value !== undefined ? option.value : option.id,
      label: option.label !== undefined ? option.label : option.name,
    }
  })

  // Filtrar opciones basado en busqueda
  const filteredOptions = normalizedOptions.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  )

  // Encontrar label del valor seleccionado
  const selectedLabel =
    normalizedOptions.find((opt) => String(opt.value) === String(value))?.label || ''

  // Cerrar dropdown al hacer click fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      const insideTrigger = containerRef.current?.contains(event.target)
      const insideMenu = menuRef.current?.contains(event.target)
      if (!insideTrigger && !insideMenu) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Enfocar input de busqueda cuando se abre
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const handleSelect = (optionValue) => {
    // Buscar la opción seleccionada para obtener el label (nombre)
    const selectedOption = normalizedOptions.find(
      (opt) => String(opt.value) === String(optionValue)
    )

    // Simular evento onChange como un select nativo
    // Incluir tanto el value (ID) como el label (nombre)
    const syntheticEvent = {
      target: {
        name,
        value: optionValue,
        selectedLabel: selectedOption?.label || '', // Nombre del elemento seleccionado
      },
    }
    onChange(syntheticEvent)
    setIsOpen(false)
    setSearchTerm('')
  }

  const placeMenu = () => {
    const node = containerRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    setMenuStyle({
      position: 'fixed',
      left: rect.left,
      width: rect.width,
      top: rect.bottom + 6,
      zIndex: 10000,
    })
  }

  const handleToggle = () => {
    if (!disabled) {
      if (!isOpen) placeMenu()
      setIsOpen(!isOpen)
      if (!isOpen) setSearchTerm('')
    }
  }

  return (
    <div className="relative" ref={containerRef}>
      <label className="block text-sm font-medium text-secondary-700 mb-2">
        {label} {required && '*'}
        {hint && <span className="text-xs text-green-600 ml-2">{hint}</span>}
      </label>

      {/* Boton trigger */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className={`flex items-center justify-between w-full gap-3 px-4 text-sm font-semibold text-left border shadow-sm min-h-12 rounded-xl ${
          error ? 'border-red-400' : isOpen ? 'border-primary-500' : 'border-secondary-200'
        } ${disabled ? 'bg-secondary-100 cursor-not-allowed text-secondary-400 shadow-none' : 'bg-white hover:border-primary-400'} ${customClassName}`}
      >
        <span className={selectedLabel ? 'text-secondary-900' : 'text-secondary-400'}>
          {selectedLabel || placeholder}
        </span>
        <ChevronDown
          className={`flex-shrink-0 w-4 h-4 text-primary-600 transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      {/* Dropdown */}
      {isOpen &&
        menuStyle &&
        createPortal(
        <div ref={menuRef} style={menuStyle} className="overflow-hidden bg-white border shadow-lift rounded-xl border-secondary-100">
          {/* Campo de busqueda */}
          {normalizedOptions.length > 5 && (
            <div className="p-2 border-b border-secondary-100">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-secondary-400" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Buscar..."
                  className="w-full pl-9 pr-3 py-2 border border-secondary-200 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                />
              </div>
            </div>
          )}

          {/* Lista de opciones */}
          <ul className="p-1.5 m-0 overflow-y-auto list-none max-h-60">
            {filteredOptions.length === 0 ? (
              <li className="px-3 py-2.5 text-sm text-center list-none text-secondary-400">
                No se encontraron resultados
              </li>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = String(option.value) === String(value)
                return (
                  <li key={option.value} className="list-none">
                    <button
                      type="button"
                      onClick={() => handleSelect(option.value)}
                      className={`flex items-center justify-between w-full px-3 py-2.5 text-sm text-left rounded-lg ${
                        isSelected
                          ? 'font-bold text-white bg-primary-600'
                          : 'font-medium text-secondary-800 hover:bg-primary-50 hover:text-primary-700'
                      }`}
                    >
                      <span>{option.label}</span>
                      {isSelected && <Check className="w-4 h-4" />}
                    </button>
                  </li>
                )
              })
            )}
          </ul>
        </div>,
        document.body
      )}

      {error && (
        <p className="mt-1 text-sm text-red-600 flex items-center">
          <AlertCircle className="w-4 h-4 mr-1" />
          {error}
        </p>
      )}
    </div>
  )
}

export default SearchableSelect
