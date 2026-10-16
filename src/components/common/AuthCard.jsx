import React from 'react'
import { Lock, Globe, Zap } from 'lucide-react'
import Icon3D from './Icon3D'

/**
 * AuthCard - Contenedor visual para los formularios de acceso (login / registro).
 * Solo presentación: encabezado con ícono 3D, cuerpo y pie de seguridad.
 *
 * @param {string} icon - Nombre del ícono 3D (ver /public/icons3d).
 * @param {string} title - Título del encabezado.
 * @param {string} subtitle - Subtítulo del encabezado.
 * @param {'green'|'slate'|'orange'|'blue'} [tone='green'] - Tinte del encabezado.
 * @param {boolean} [showSecurity=true] - Mostrar el pie con los sellos de seguridad.
 */
const TONES = {
  green: 'bg-primary-50',
  slate: 'bg-secondary-50',
  orange: 'bg-orange-50',
  blue: 'bg-blue-50',
}

const AuthCard = ({ icon, title, subtitle, tone = 'green', showSecurity = true, children }) => (
  <div className="w-full overflow-hidden bg-white border rounded-3xl border-secondary-100 shadow-lift">
    {/* Header */}
    <div
      className={`flex items-center gap-4 px-6 py-5 border-b sm:px-8 sm:py-6 ${TONES[tone] || TONES.green} border-secondary-100`}
    >
      <span className="flex items-center justify-center flex-shrink-0 bg-white border w-14 h-14 rounded-2xl border-secondary-100 shadow-soft">
        <Icon3D name={icon} size={32} loading="eager" />
      </span>
      <div className="min-w-0">
        <h2 className="text-lg font-bold leading-tight sm:text-xl text-secondary-900">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-secondary-500">{subtitle}</p>}
      </div>
    </div>

    {/* Body */}
    <div className="px-6 py-6 sm:px-8 sm:py-7">{children}</div>

    {/* Security Features */}
    {showSecurity && (
      <div className="flex flex-wrap items-center justify-center px-6 py-4 border-t gap-x-5 gap-y-2 border-secondary-100 bg-secondary-50/60">
        <span className="flex items-center gap-1.5 text-xs text-secondary-400">
          <Lock className="w-3.5 h-3.5" />
          Sesión segura
        </span>
        <span className="flex items-center gap-1.5 text-xs text-secondary-400">
          <Globe className="w-3.5 h-3.5" />
          Encriptación SSL
        </span>
        <span className="flex items-center gap-1.5 text-xs text-secondary-400">
          <Zap className="w-3.5 h-3.5" />
          Anti fuerza bruta
        </span>
      </div>
    )}
  </div>
)

export default AuthCard
