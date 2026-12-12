import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown } from 'lucide-react'

const triggerClass =
  'flex items-center justify-between w-full gap-3 px-4 text-sm font-semibold text-left bg-white border min-h-12 rounded-xl border-secondary-200 text-secondary-900 shadow-sm hover:border-primary-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-1 disabled:bg-secondary-100 disabled:text-secondary-400 disabled:cursor-not-allowed disabled:shadow-none'

const menuClass =
  'p-1.5 m-0 overflow-y-auto list-none bg-white border shadow-lift rounded-xl border-secondary-100'

/**
 * Select del sistema. La lista siempre se abre hacia abajo.
 * onChange recibe el valor de la opción, con su tipo original.
 */
const PrettySelect = ({
  value,
  onChange,
  options = [],
  placeholder = 'Selecciona',
  disabled = false,
  ariaLabel,
  error = false,
}) => {
  const [open, setOpen] = useState(false)
  const [menuStyle, setMenuStyle] = useState(null)
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const optionRefs = useRef([])
  const listId = useId()
  const selected = options.find((option) => String(option.value) === String(value ?? ''))

  const enabledIndexes = () =>
    options.map((option, index) => (option.disabled ? -1 : index)).filter((index) => index >= 0)

  const focusOption = (index) => optionRefs.current[index]?.focus()

  const closeMenu = ({ restoreFocus = true } = {}) => {
    setOpen(false)
    if (restoreFocus) triggerRef.current?.focus()
  }

  const openMenu = () => {
    if (disabled) return
    placeMenu()
    setOpen(true)
  }

  const placeMenu = () => {
    const node = rootRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const spaceBelow = Math.max(160, window.innerHeight - rect.bottom - 12)
    setMenuStyle({
      position: 'fixed',
      left: rect.left,
      width: rect.width,
      top: rect.bottom + 6,
      maxHeight: Math.min(280, spaceBelow),
      zIndex: 10000,
    })
  }

  useEffect(() => {
    if (!open) return undefined
    placeMenu()
    const close = (event) => {
      if (event.key === 'Escape') closeMenu()
    }
    const reposition = () => placeMenu()
    document.addEventListener('keydown', close)
    window.addEventListener('resize', reposition)
    window.addEventListener('scroll', reposition, true)
    return () => {
      document.removeEventListener('keydown', close)
      window.removeEventListener('resize', reposition)
      window.removeEventListener('scroll', reposition, true)
    }
  }, [open])

  // Al abrir, el foco entra en la opción elegida (o la primera disponible)
  useEffect(() => {
    if (!open) return
    const selectedIndex = options.findIndex(
      (option) => !option.disabled && String(option.value) === String(value ?? '')
    )
    const target = selectedIndex >= 0 ? selectedIndex : enabledIndexes()[0]
    if (target != null) window.requestAnimationFrame(() => focusOption(target))
  }, [open])

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => {
      const menu = document.getElementById(listId)
      if (rootRef.current?.contains(event.target) || menu?.contains(event.target)) return
      setOpen(false)
    }
    document.addEventListener('mousedown', onPointer)
    return () => document.removeEventListener('mousedown', onPointer)
  }, [open, listId])

  const choose = (option) => {
    if (option.disabled) return
    onChange(option.value)
    closeMenu()
  }

  // Navegación como en un <select>: flechas, Inicio/Fin, letra inicial y Tab para salir
  const handleMenuKeyDown = (event) => {
    const enabled = enabledIndexes()
    if (enabled.length === 0) return
    const current = optionRefs.current.findIndex((node) => node === document.activeElement)
    const position = enabled.indexOf(current)
    let next = null
    if (event.key === 'ArrowDown') next = enabled[Math.min(position + 1, enabled.length - 1)]
    else if (event.key === 'ArrowUp') next = enabled[Math.max(position - 1, 0)]
    else if (event.key === 'Home') next = enabled[0]
    else if (event.key === 'End') next = enabled[enabled.length - 1]
    else if (event.key === 'Tab') {
      closeMenu({ restoreFocus: false })
      triggerRef.current?.focus()
      return
    } else if (event.key.length === 1 && /\S/.test(event.key)) {
      const letter = event.key.toLowerCase()
      const ordered = [...enabled.slice(position + 1), ...enabled.slice(0, position + 1)]
      next = ordered.find((index) =>
        String(options[index].label).trim().toLowerCase().startsWith(letter)
      )
    }
    if (next == null) return
    event.preventDefault()
    focusOption(next)
  }

  const handleTriggerKeyDown = (event) => {
    if (open || !['ArrowDown', 'ArrowUp'].includes(event.key)) return
    event.preventDefault()
    openMenu()
  }

  const menu = open && !disabled && (
    <ul
      id={listId}
      role="listbox"
      aria-label={ariaLabel}
      style={menuStyle}
      className={menuClass}
      onKeyDown={handleMenuKeyDown}
    >
      {options.length === 0 ? (
        <li className="px-3 py-2.5 text-sm list-none text-secondary-400">Sin opciones</li>
      ) : (
        options.map((option, index) => {
          const isSelected = String(option.value) === String(value ?? '')
          return (
            <li key={`${index}-${option.value}`} className="list-none">
              <button
                ref={(node) => {
                  optionRefs.current[index] = node
                }}
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={option.disabled}
                onClick={() => choose(option)}
                className={`w-full px-3 py-2.5 text-sm text-left rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 ${
                  option.disabled
                    ? 'cursor-not-allowed text-secondary-300'
                    : isSelected
                      ? 'font-bold text-white bg-primary-600'
                      : 'font-medium text-secondary-800 hover:bg-primary-50 hover:text-primary-700 focus:bg-primary-50 focus:text-primary-700'
                }`}
              >
                {option.label}
              </button>
            </li>
          )
        })
      )}
    </ul>
  )

  return (
    <div ref={rootRef} className="relative w-full">
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        onClick={() => (open ? closeMenu({ restoreFocus: false }) : openMenu())}
        onKeyDown={handleTriggerKeyDown}
        className={`${triggerClass} ${error ? 'border-red-400 focus-visible:ring-red-500' : ''}`}
      >
        <span className={`truncate ${selected ? '' : 'font-medium text-secondary-400'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <ChevronDown
          className={`flex-shrink-0 w-4 h-4 text-primary-600 transition-transform ${open ? 'rotate-180' : ''} ${
            disabled ? 'text-secondary-400' : ''
          }`}
        />
      </button>
      {menu && createPortal(menu, document.body)}
    </div>
  )
}

export default PrettySelect
