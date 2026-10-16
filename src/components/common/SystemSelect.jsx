import { Children, isValidElement } from 'react'
import PrettySelect from './PrettySelect'

const collectOptions = (children, bucket = []) => {
  Children.forEach(children, (child) => {
    if (child == null || child === false || child === true) return
    if (Array.isArray(child)) {
      collectOptions(child, bucket)
      return
    }
    if (!isValidElement(child)) return
    if (child.type === 'option') {
      const raw = child.props.children
      const label = Array.isArray(raw) ? raw.filter((part) => part != null).join('') : (raw ?? '')
      bucket.push({
        value: child.props.value ?? '',
        label,
        disabled: Boolean(child.props.disabled),
      })
      return
    }
    if (child.props?.children) collectOptions(child.props.children, bucket)
  })
  return bucket
}

/**
 * Reemplazo de <select> nativo. Conserva value, name y onChange(evento).
 * La lista se dibuja hacia abajo con el mismo estilo en todo el sistema.
 */
const SystemSelect = ({
  value,
  onChange,
  disabled = false,
  children,
  name,
  id,
  error = false,
  'aria-label': ariaLabel,
}) => {
  const options = collectOptions(children)

  return (
    <PrettySelect
      value={value ?? ''}
      disabled={disabled}
      error={Boolean(error)}
      ariaLabel={ariaLabel || name}
      placeholder="Selecciona"
      options={options}
      onChange={(next) => {
        const stringValue = next == null ? '' : String(next)
        onChange?.({
          target: { name, id, value: stringValue },
          currentTarget: { name, id, value: stringValue },
        })
      }}
    />
  )
}

export default SystemSelect
