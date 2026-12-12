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
  const triggerRef = useRef(null)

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

  const optionButtons = () => Array.from(menuRef.current?.querySelectorAll('[role="option"]') || [])

  // Enfocar la búsqueda al abrir; sin búsqueda, la opción elegida o la primera
  useEffect(() => {
    if (!isOpen) return
    window.requestAnimationFrame(() => {
      if (inputRef.current) {
        inputRef.current.focus()
        return
      }
      const buttons = optionButtons()
      ;(
        buttons.find((node) => node.getAttribute('aria-selected') === 'true') || buttons[0]
      )?.focus()
    })
  }, [isOpen])

  // Mantener la lista pegada al botón al hacer scroll o cambiar el tamaño
  useEffect(() => {
    if (!isOpen) return undefined
    window.addEventListener('resize', placeMenu)
    window.addEventListener('scroll', placeMenu, true)
    return () => {
      window.removeEventListener('resize', placeMenu)
      window.removeEventListener('scroll', placeMenu, true)
    }
  }, [isOpen])

  const closeMenu = () => {
    setIsOpen(false)
    setSearchTerm('')
    triggerRef.current?.focus()
  }

  // Flechas recorren las opciones, Enter en la búsqueda elige la primera, Escape/Tab cierran
  const handleMenuKeyDown = (event) => {
    const buttons = optionButtons()
    const current = buttons.indexOf(document.activeElement)
    if (event.key === 'Escape' || event.key === 'Tab') {
      event.preventDefault()
      closeMenu()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      buttons[Math.min(current + 1, buttons.length - 1)]?.focus()
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (current <= 0 && inputRef.current) inputRef.current.focus()
      else buttons[Math.max(current - 1, 0)]?.focus()
    } else if (event.key === 'Enter' && event.target === inputRef.current) {
      event.preventDefault()
      if (filteredOptions.length > 0) handleSelect(filteredOptions[0].value)
    }
  }

  const handleTriggerKeyDown = (event) => {
    if (isOpen || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    handleToggle()
  }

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
    closeMenu()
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
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={handleToggle}
        onKeyDown={handleTriggerKeyDown}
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
          <div
            ref={menuRef}
            style={menuStyle}
            onKeyDown={handleMenuKeyDown}
            className="overflow-hidden bg-white border shadow-lift rounded-xl border-secondary-100"
          >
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
            <ul
              role="listbox"
              aria-label={label}
              className="p-1.5 m-0 overflow-y-auto list-none max-h-60"
            >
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
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelect(option.value)}
                        className={`flex items-center justify-between w-full px-3 py-2.5 text-sm text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 ${
                          isSelected
                            ? 'font-bold text-white bg-primary-600'
                            : 'font-medium text-secondary-800 hover:bg-primary-50 hover:text-primary-700 focus:bg-primary-50 focus:text-primary-700'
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
