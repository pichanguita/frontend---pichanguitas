import React, { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import Hero from '../components/Hero'
import BookingFlow from '../components/BookingFlow'
import PaymentFlow from '../components/PaymentFlow'
import VideoTutorials from '../components/VideoTutorials'
import FieldsShowcase from '../components/FieldsShowcase'
import { X, Phone, Mail, MapPin } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import useFieldStore from '../store/modules/fieldStore'
import useConfigStore from '../store/configStore'

const HomePage = () => {
  const [currentView, setCurrentView] = useState('booking') // 'booking' | 'payment'
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoadingFields, setIsLoadingFields] = useState(true)
  const { getContactInfo, fetchContactInfo } = useConfigStore()
  const contactInfo = getContactInfo()

  const handlePaymentStep = () => {
    setCurrentView('payment')
  }

  const handleBackToBooking = () => {
    setCurrentView('booking')
  }

  const handlePaymentComplete = () => {
    setCurrentView('booking')
    setIsModalOpen(false)
  }

  const openBookingModal = () => {
    setIsModalOpen(true)
    setCurrentView('booking')
  }

  const closeBookingModal = () => {
    setIsModalOpen(false)
    setCurrentView('booking')
  }

  // Cargar canchas, tipos de deportes e información de contacto al montar el componente
  useEffect(() => {
    const loadInitialData = async () => {
      try {
        setIsLoadingFields(true)
        const fieldStore = useFieldStore.getState()

        // Cargar canchas, tipos de deportes e información de contacto en paralelo
        await Promise.all([
          fieldStore.loadFields(),
          fieldStore.loadSportTypes(),
          fetchContactInfo(),
        ])
      } catch (error) {
        console.error('❌ Error cargando datos iniciales:', error)
      } finally {
        setIsLoadingFields(false)
      }
    }

    loadInitialData()
  }, [])

  return (
    <Layout onOpenBooking={openBookingModal}>
      <Hero onOpenBooking={openBookingModal} />
      <VideoTutorials />
      <FieldsShowcase />

      {/* Modal flotante para reservas */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-2 bg-secondary-900/60 backdrop-blur-sm sm:p-4 md:p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="relative flex flex-col w-full overflow-hidden bg-white shadow-2xl rounded-2xl sm:rounded-3xl h-[92vh] sm:h-[90vh]"
              style={{
                maxWidth: 'min(1400px, 95vw)',
              }}
            >
              {/* Header con botón cerrar - sticky */}
              <div className="sticky top-0 z-20 flex items-start justify-between px-4 py-4 text-white sm:px-6 bg-primary-600">
                <div>
                  <h2 className="text-xl font-bold sm:text-2xl">
                    {currentView === 'booking' ? 'Reserva tu Cancha' : 'Confirmar Pago'}
                  </h2>
                  <p className="mt-0.5 text-sm text-white/80">
                    {currentView === 'booking'
                      ? 'Encuentra y reserva tu cancha disponible'
                      : 'Revisa el método de pago y confirma'}
                  </p>
                </div>
                <button
                  onClick={closeBookingModal}
                  className="flex items-center justify-center flex-shrink-0 text-white transition-all rounded-full w-9 h-9 sm:w-10 sm:h-10 bg-white/15 hover:bg-white/25"
                  aria-label="Cerrar modal"
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>

              {/* Contenido del modal - scrollable */}
              <div className="flex-1 overflow-y-auto overscroll-contain">
                {isLoadingFields ? (
                  <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mb-4"></div>
                    <p className="text-gray-600">Cargando canchas disponibles...</p>
                  </div>
                ) : (
                  <>
                    {currentView === 'booking' && (
                      <BookingFlow
                        onPaymentStep={handlePaymentStep}
                        onClose={closeBookingModal}
                        isAuthenticated={false}
                      />
                    )}
                    {currentView === 'payment' && (
                      <PaymentFlow
                        onBack={handleBackToBooking}
                        onComplete={handlePaymentComplete}
                      />
                    )}
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Section */}
      <section id="contacto" className="py-16 sm:py-24 bg-secondary-50">
        <div className="px-4 mx-auto text-center max-w-7xl sm:px-6 lg:px-8">
          <span className="pg-eyebrow">Estamos aquí</span>
          <h2 className="mt-3 mb-3 text-4xl pg-title sm:text-5xl">¿Necesitas ayuda?</h2>
          <p className="mb-10 text-base sm:mb-14 sm:text-lg text-secondary-500">
            Contáctanos y te ayudamos con tu reserva
          </p>

          <div className="flex flex-col items-stretch justify-center max-w-5xl gap-4 mx-auto sm:flex-row sm:gap-6">
            {contactInfo.phone && (
              <div className="flex flex-col items-center flex-1 px-6 py-8 bg-white border rounded-2xl border-secondary-100 shadow-soft">
                <span className="flex items-center justify-center w-14 h-14 mb-4 text-primary-600 bg-primary-50 rounded-full">
                  <Phone className="w-6 h-6" />
                </span>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase text-secondary-400">
                  Teléfono
                </p>
                <p className="mt-1 text-base font-bold break-all sm:text-lg text-secondary-900">
                  {contactInfo.phone}
                </p>
              </div>
            )}

            {contactInfo.email && (
              <div className="flex flex-col items-center flex-1 px-6 py-8 bg-white border rounded-2xl border-secondary-100 shadow-soft">
                <span className="flex items-center justify-center w-14 h-14 mb-4 text-blue-600 bg-blue-50 rounded-full">
                  <Mail className="w-6 h-6" />
                </span>
                <p className="text-xs font-semibold tracking-[0.15em] uppercase text-secondary-400">
                  Email
                </p>
                <p className="mt-1 text-base font-bold break-all sm:text-lg text-secondary-900">
                  {contactInfo.email}
                </p>
              </div>
            )}

            <div className="flex flex-col items-center flex-1 px-6 py-8 bg-white border rounded-2xl border-secondary-100 shadow-soft">
              <span className="flex items-center justify-center w-14 h-14 mb-4 text-orange-500 bg-orange-50 rounded-full">
                <MapPin className="w-6 h-6" />
              </span>
              <p className="text-xs font-semibold tracking-[0.15em] uppercase text-secondary-400">
                Ubicación
              </p>
              <p className="mt-1 text-base font-bold sm:text-lg text-secondary-900">
                {contactInfo.location || 'Perú'}
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default HomePage
