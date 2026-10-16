import { forwardRef } from 'react'
import { AlertCircle } from 'lucide-react'
import PropTypes from 'prop-types'
import PrettySelect from './PrettySelect'

/**
 * Select de formularios. onChange sigue recibiendo un evento con target.value.
 */
const Select = forwardRef(
  (
    {
      label,
      value,
      onChange,
      options = [],
      placeholder = 'Selecciona una opción',
      error = '',
      helperText = '',
      disabled = false,
      required = false,
      className = '',
      name,
      id,
    },
    _ref
  ) => {
    return (
      <div className={`w-full ${className}`}>
        {label && (
          <label className="block mb-1.5 text-sm font-medium text-secondary-700">
            {label}
            {required && <span className="ml-1 text-red-500">*</span>}
          </label>
        )}

        <PrettySelect
          value={value ?? ''}
          disabled={disabled}
          error={Boolean(error)}
          ariaLabel={label || name}
          placeholder={placeholder}
          options={options}
          onChange={(next) => {
            const stringValue = next == null ? '' : String(next)
            onChange?.({
              target: { name, id, value: stringValue },
              currentTarget: { name, id, value: stringValue },
            })
          }}
        />

        {error && (
          <p className="flex items-center gap-1 mt-1.5 text-sm text-red-600">
            <AlertCircle className="w-4 h-4" />
            {error}
          </p>
        )}

        {!error && helperText && <p className="mt-1.5 text-sm text-secondary-500">{helperText}</p>}
      </div>
    )
  }
)

Select.displayName = 'Select'

Select.propTypes = {
  label: PropTypes.string,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
  onChange: PropTypes.func,
  options: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
      label: PropTypes.node.isRequired,
      disabled: PropTypes.bool,
    })
  ).isRequired,
  placeholder: PropTypes.string,
  error: PropTypes.string,
  helperText: PropTypes.string,
  disabled: PropTypes.bool,
  required: PropTypes.bool,
  className: PropTypes.string,
  name: PropTypes.string,
  id: PropTypes.string,
}

export default Select
