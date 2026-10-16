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
  const listId = useId()
  const selected = options.find((option) => String(option.value) === String(value ?? ''))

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
      if (event.key === 'Escape') setOpen(false)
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
    setOpen(false)
  }

  const menu = open && !disabled && (
    <ul id={listId} role="listbox" style={menuStyle} className={menuClass}>
      {options.length === 0 ? (
        <li className="px-3 py-2.5 text-sm list-none text-secondary-400">Sin opciones</li>
      ) : (
        options.map((option, index) => {
          const isSelected = String(option.value) === String(value ?? '')
          return (
            <li key={`${index}-${option.value}`} className="list-none">
              <button
                type="button"
                role="option"
                aria-selected={isSelected}
                disabled={option.disabled}
                onClick={() => choose(option)}
                className={`w-full px-3 py-2.5 text-sm text-left rounded-lg ${
                  option.disabled
                    ? 'cursor-not-allowed text-secondary-300'
                    : isSelected
                      ? 'font-bold text-white bg-primary-600'
                      : 'font-medium text-secondary-800 hover:bg-primary-50 hover:text-primary-700'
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
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        onClick={() => {
          if (disabled) return
          if (!open) placeMenu()
          setOpen((current) => !current)
        }}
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
