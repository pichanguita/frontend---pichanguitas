import React from 'react'
import { Check, Wrench, X } from 'lucide-react'

const StatusBadge = ({ status }) => {
  switch (status) {
    case 'available':
    case 'active':
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-bold text-white rounded-full bg-primary-700">
          <Check className="w-3.5 h-3.5" />
          Disponible
        </span>
      )
    case 'unavailable':
    case 'closed':
    case 'inactive':
      return (
        <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-bold text-white bg-red-600 rounded-full">
          <X className="w-3.5 h-3.5" />
          No disponible
        </span>
      )
    case 'maintenance':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm font-bold bg-amber-400 text-amber-950 shadow-lg shadow-amber-900/30 ring-1 ring-white/40">
          <Wrench className="w-3 h-3" />
          Mantenimiento
        </span>
      )
    default:
      return null
  }
}

export default StatusBadge
