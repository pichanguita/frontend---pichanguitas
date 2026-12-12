import { getPublicSiteOrigin } from '../config/environment'

const slugify = (value) =>
  String(value || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 48)

/**
 * Dueño de la cancha. Varias canchas del mismo dueño comparten este tramo.
 * Solo el id: el nombre real del dueño no debe quedar en un QR impreso. Los QR
 * antiguos con nombre siguen funcionando porque la cancha se resuelve por su id.
 */
export const getOwnerSlug = (field) => {
  const ownerId = field?.adminId || field?.admin_id || field?.createdBy
  return ownerId == null || ownerId === '' ? 'dueno' : `dueno-${ownerId}`
}

/** Nombre de la cancha más su id, para que miles de nombres parecidos no choquen. */
export const getFieldSlug = (field) => {
  const name = slugify(field?.name) || 'cancha'
  if (field?.id == null || field?.id === '') return name
  return `${name}-${field.id}`
}

export const getFieldReservePath = (field) => {
  if (field && typeof field === 'object') {
    return `/reservar/${getOwnerSlug(field)}/${getFieldSlug(field)}`
  }
  return `/reservar/${field}`
}

export const getFieldReserveUrl = (field) => {
  const origin = getPublicSiteOrigin()
  const path = getFieldReservePath(field)
  return origin ? `${origin}${path}` : path
}

/** El id estable va al final del tramo, así el enlace se resuelve sin recorrer todas las canchas. */
export const fieldIdFromSlug = (fieldSlug) => {
  const match = String(fieldSlug || '').match(/-(\d+)$/)
  return match ? match[1] : null
}

export const ownerIdFromSlug = (ownerSlug) => {
  const match = String(ownerSlug || '').match(/-(\d+)$/)
  return match ? match[1] : null
}
