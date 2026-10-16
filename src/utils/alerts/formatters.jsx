/**
 * Utilidades de formateo para alertas
 */

import React from 'react'
import { Bell, AlertCircle, Check, Gift } from 'lucide-react'
import { ALERT_TYPES } from '@/constants'

export const formatAlertDate = (dateString) => {
  if (!dateString) return 'Fecha no disponible'

  const date = new Date(dateString)

  // Verificar si la fecha es válida
  if (isNaN(date.getTime())) return 'Fecha no disponible'

  return date.toLocaleDateString('es-PE', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const GRAVE_ALERT_TYPES = new Set([
  'error',
  'field_rejected',
  'reservation_cancelled',
  'cancellation',
  'reservation_no_show',
  'no_show',
])

export const getPriorityColor = (_priority, type) => {
  if (GRAVE_ALERT_TYPES.has(type)) {
    return 'border-l-red-500 bg-red-50'
  }
  if (type === 'warning' || type === 'maintenance') {
    return 'border-l-amber-500 bg-amber-50'
  }
  return 'border-l-primary-500 bg-primary-50'
}

export const getTypeIcon = (type) => {
  switch (type) {
    case ALERT_TYPES.RESERVATION:
      return <Bell className="w-5 h-5 text-blue-600" />
    case ALERT_TYPES.SYSTEM:
      return <AlertCircle className="w-5 h-5 text-orange-600" />
    case ALERT_TYPES.FIELD_APPROVAL:
      return <AlertCircle className="w-5 h-5 text-yellow-600" />
    case ALERT_TYPES.FIELD_APPROVED:
      return <Check className="w-5 h-5 text-green-600" />
    case ALERT_TYPES.FIELD_REJECTED:
      return <AlertCircle className="w-5 h-5 text-red-600" />
    case ALERT_TYPES.USER_ANNIVERSARY:
      return <Gift className="w-5 h-5 text-purple-600" />
    default:
      return <Bell className="w-5 h-5 text-gray-600" />
  }
}
