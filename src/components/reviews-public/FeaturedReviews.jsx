import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import ReviewItem from './ReviewItem'
import { fetchFeaturedReviews } from '../../services/reviews/reviewsService'

// Cantidad de reseñas destacadas a mostrar en la landing.
const FEATURED_LIMIT = 6

/**
 * FeaturedReviews - Sección de la landing con reseñas destacadas globales.
 *
 * Consume el endpoint público de destacadas. Si no hay reseñas con comentario,
 * la sección no se renderiza (no deja un hueco vacío en la landing).
 */
const FeaturedReviews = () => {
  const [reviews, setReviews] = useState([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let active = true
    fetchFeaturedReviews(FEATURED_LIMIT)
      .then((data) => {
        if (active) setReviews(data)
      })
      .catch(() => {
        if (active) setReviews([])
      })
      .finally(() => {
        if (active) setIsLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  // Mientras carga o si no hay reseñas, no ocupamos espacio en la landing.
  if (isLoading || reviews.length === 0) return null

  return (
    <section className="py-16 bg-white sm:py-24">
      <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <div className="mb-10 text-center sm:mb-14">
          <span className="pg-eyebrow">Opiniones reales</span>
          <h3 className="mt-3 mb-3 text-4xl pg-title sm:text-5xl">
            Lo que dicen <span className="text-primary-600">nuestros jugadores</span>
          </h3>
          <p className="max-w-2xl px-4 mx-auto text-base text-secondary-500">
            Reseñas reales de clientes que ya reservaron sus canchas
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <ReviewItem review={review} showFieldName variant="featured" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedReviews
