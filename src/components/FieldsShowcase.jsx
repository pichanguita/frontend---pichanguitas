import React from 'react'
import useBookingStore from '../store/bookingStore'
import useFieldStore from '../store/modules/fieldStore'
import { useFieldsShowcase } from '../hooks/useFieldsShowcase'
import { FieldsGrid, InfoSection, FieldDetailModal } from './fields-showcase'
import { FeaturedReviews } from './reviews-public'

const FieldsShowcase = () => {
  const { getVisibleFields } = useBookingStore()
  const { selectedField, handleFieldClick, closeModal } = useFieldsShowcase()

  // getVisibleFields() delega a fieldStore. Nos suscribimos a fieldStore.fields
  // para re-renderizar cuando las canchas se cargan de forma asíncrona; sin esta
  // suscripción el componente (que escucha a bookingStore) se quedaba mostrando
  // "No hay canchas" aunque el backend ya las hubiera devuelto.
  useFieldStore((state) => state.fields)

  // Obtener canchas visibles (aprobadas y activas)
  const visibleFields = getVisibleFields()

  return (
    <>
      <section id="canchas" className="py-16 bg-white sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-10 text-center sm:mb-14">
            <span className="pg-eyebrow">Encuentra tu espacio</span>
            <h2 className="mt-3 mb-4 text-4xl pg-title sm:text-5xl">
              Nuestras <span className="text-primary-600">Canchas Deportivas</span>
            </h2>
            <p className="max-w-xl px-4 mx-auto text-base sm:text-lg text-secondary-500">
              Canchas sintéticas de alta calidad en las mejores ubicaciones del Perú
            </p>
          </div>

          {/* Fields Grid */}
          <FieldsGrid fields={visibleFields} onFieldClick={handleFieldClick} />
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 sm:py-24 bg-secondary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <InfoSection />
        </div>
      </section>

      {/* Reseñas destacadas de clientes */}
      <FeaturedReviews />

      {/* Modal de información de cancha */}
      {selectedField && <FieldDetailModal field={selectedField} onClose={closeModal} />}
    </>
  )
}

export default FieldsShowcase
