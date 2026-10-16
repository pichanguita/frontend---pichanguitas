import React from 'react'
import StarRating from '../common/StarRating'

/**
 * ReviewItem - Tarjeta de una reseña individual para la vista pública.
 *
 * Reutilizada por la lista de reseñas de una cancha (FieldReviews) y por la
 * sección de reseñas destacadas de la landing (FeaturedReviews).
 *
 * @param {Object} review - Reseña en formato camelCase (reviewsService).
 * @param {boolean} [showFieldName=false] - Mostrar el nombre de la cancha (destacadas).
 * @param {'default'|'featured'} [variant='default'] - Estilo visual de la tarjeta.
 */
const ReviewItem = ({ review, showFieldName = false, variant = 'default' }) => {
  const formattedDate = review.createdAt
    ? new Date(review.createdAt).toLocaleDateString('es-PE', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  // Iniciales para el avatar (solo visual)
  const initials = (review.customerName || '?')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

  if (variant === 'featured') {
    return (
      <div className="flex flex-col h-full p-6 transition-all duration-300 bg-white border sm:p-7 rounded-3xl border-secondary-100 shadow-soft hover:shadow-card hover:-translate-y-1">
        <StarRating rating={review.overallRating} showValue={false} size={5} />

        {review.comment && (
          <p className="flex-1 mt-5 text-base leading-relaxed text-secondary-700">
            "{review.comment}"
          </p>
        )}

        <div className="flex items-center gap-3 pt-5 mt-6 border-t border-secondary-100">
          <span className="flex items-center justify-center flex-shrink-0 text-sm font-bold rounded-full w-11 h-11 bg-primary-50 text-primary-700 ring-1 ring-primary-100">
            {initials}
          </span>
          <div className="min-w-0">
            <p className="font-bold truncate text-secondary-900">{review.customerName}</p>
            <p className="text-xs truncate text-secondary-400">
              {showFieldName && review.fieldName ? review.fieldName : ''}
              {showFieldName && review.fieldName && formattedDate ? ' · ' : ''}
              {formattedDate}
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 bg-white border shadow-sm rounded-2xl border-secondary-100">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <p className="font-semibold text-gray-900 truncate">{review.customerName}</p>
          {showFieldName && review.fieldName && (
            <p className="text-xs text-primary-600 font-medium truncate">{review.fieldName}</p>
          )}
          {formattedDate && <p className="text-xs text-gray-400">{formattedDate}</p>}
        </div>
        <StarRating rating={review.overallRating} showValue size={4} />
      </div>

      {review.comment && (
        <p className="text-sm text-gray-700 italic leading-relaxed">"{review.comment}"</p>
      )}
    </div>
  )
}

export default ReviewItem
