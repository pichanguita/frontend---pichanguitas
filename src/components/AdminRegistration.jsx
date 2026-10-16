import React, { useState, useEffect } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import useAdminRegistrationForm from '../hooks/useAdminRegistrationForm'
import useFieldStore from '../store/modules/fieldStore'
import StepIndicator from './admin-registration/StepIndicator'
import PersonalInfoStep from './admin-registration/PersonalInfoStep'
import CredentialsStep from './admin-registration/CredentialsStep'
import BusinessInfoStep from './admin-registration/BusinessInfoStep'
import DetailsStep from './admin-registration/DetailsStep'
import Swal from 'sweetalert2'

// Fix para los iconos de Leaflet
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

/**
 * @param {'page'|'modal'} [variant='page'] - Presentación visual (página completa o dentro de un modal).
 * @param {Function} [onCancel] - Si se pasa, el botón del paso 1 lo usa en lugar de navegar al login.
 */
const AdminRegistration = ({ variant = 'page', onCancel } = {}) => {
  const navigate = useNavigate()
  const isModal = variant === 'modal'

  // Estados para gestión de deportes
  const { sportTypes, loadSportTypes } = useFieldStore()
  const [loadingSportTypes, setLoadingSportTypes] = useState(true)

  // Hook para manejo del formulario
  const {
    formData,
    errors,
    currentStep,
    isLoading,
    availableProvincias,
    availableDistritos,
    showPassword,
    showConfirmPassword,
    setShowPassword,
    setShowConfirmPassword,
    handleInputChange,
    handleNext,
    handlePrevious,
    handleSubmit,
    handleFileChange,
    removeFile,
    addFile,
    updateBusinessLocation,
  } = useAdminRegistrationForm()

  // Cargar tipos de deportes desde la base de datos al montar el componente
  useEffect(() => {
    const loadSports = async () => {
      try {
        setLoadingSportTypes(true)
        await loadSportTypes()
      } catch (_error) {
        Swal.fire({
          icon: 'error',
          title: 'Error al cargar deportes',
          text: 'No se pudieron cargar los deportes disponibles. Por favor, recarga la página.',
          confirmButtonColor: '#ef4444',
          showCloseButton: true,
          allowEscapeKey: true,
        })
      } finally {
        setLoadingSportTypes(false)
      }
    }
    loadSports()
  }, [loadSportTypes])

  const card = (
    <div
      className={`flex flex-col w-full overflow-hidden bg-white shadow-2xl rounded-3xl ${
        isModal ? 'max-h-[94vh]' : ''
      }`}
    >
      {/* Header */}
      <div className="relative flex-shrink-0 px-5 pt-6 pb-5 overflow-hidden text-white sm:px-8 sm:pt-7 bg-orange-500">
        <div className="relative pr-12">
          <motion.h1
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold sm:text-2xl"
          >
            Inscripción de Cancha
          </motion.h1>
          <p className="mt-1 text-sm text-orange-50/90">
            Completa el formulario para inscribir tu cancha en nuestra plataforma
          </p>
        </div>

        {/* Progress Steps */}
        <div className="relative mt-6">
          <StepIndicator currentStep={currentStep} />
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
        <div className="flex items-center flex-shrink-0 px-5 py-3 border-b sm:px-8 border-secondary-100 bg-white">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handlePrevious}
              className="inline-flex items-center gap-1.5 -ml-1 px-1 py-1 text-sm font-semibold rounded-full text-secondary-800 hover:bg-secondary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <ArrowLeft className="w-4 h-4" />
              Paso {currentStep - 1}
            </button>
          ) : (
            <button
              type="button"
              onClick={() => (onCancel ? onCancel() : navigate('/admin'))}
              className="inline-flex items-center gap-1.5 -ml-1 px-1 py-1 text-sm font-semibold rounded-full text-secondary-800 hover:bg-secondary-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              <ArrowLeft className="w-4 h-4" />
              {onCancel ? 'Cancelar' : 'Volver'}
            </button>
          )}
        </div>
        <div className="flex-1 min-h-0 px-5 py-6 overflow-y-auto sm:px-8 sm:py-7 overscroll-contain">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {/* Step 1: Información Personal */}
            {currentStep === 1 && (
              <PersonalInfoStep
                formData={formData}
                errors={errors}
                availableProvincias={availableProvincias}
                availableDistritos={availableDistritos}
                onInputChange={handleInputChange}
              />
            )}

            {/* Step 2: Credenciales */}
            {currentStep === 2 && (
              <CredentialsStep
                formData={formData}
                errors={errors}
                showPassword={showPassword}
                showConfirmPassword={showConfirmPassword}
                onInputChange={handleInputChange}
                onTogglePassword={() => setShowPassword(!showPassword)}
                onToggleConfirmPassword={() => setShowConfirmPassword(!showConfirmPassword)}
              />
            )}

            {/* Step 3: Información del Negocio */}
            {currentStep === 3 && (
              <BusinessInfoStep
                formData={formData}
                errors={errors}
                onInputChange={handleInputChange}
                onLocationUpdate={updateBusinessLocation}
                availableSportTypes={sportTypes}
                loadingSportTypes={loadingSportTypes}
              />
            )}

            {/* Step 4: Detalles y Confirmación */}
            {currentStep === 4 && (
              <DetailsStep
                formData={formData}
                errors={errors}
                onInputChange={handleInputChange}
                onFileChange={handleFileChange}
                onRemoveFile={removeFile}
                onAddFile={addFile}
              />
            )}
          </motion.div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-end flex-shrink-0 gap-3 px-5 py-4 border-t sm:px-8 border-secondary-100 bg-secondary-50/80">
          {/* Indicador de progreso */}
          <div className="items-center hidden gap-1.5 mr-auto xs:flex">
            {[1, 2, 3, 4].map((n) => (
              <span
                key={n}
                className={`h-2 rounded-full transition-all duration-300 ${
                  n === currentStep
                    ? 'w-7 bg-orange-500'
                    : n < currentStep
                      ? 'w-2 bg-orange-300'
                      : 'w-2 bg-secondary-200'
                }`}
              />
            ))}
          </div>

          {currentStep < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 sm:px-6 text-sm font-bold text-white transition-colors sm:text-base rounded-full bg-orange-500 hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              Siguiente
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 min-h-11 px-5 py-2.5 sm:px-6 text-sm font-bold text-white transition-colors sm:text-base rounded-full bg-primary-600 hover:bg-primary-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-600 focus-visible:ring-offset-2 disabled:bg-secondary-200 disabled:text-secondary-600 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-b-2 border-white rounded-full animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  <CheckCircle className="w-4 h-4" />
                  <span className="hidden sm:inline">Enviar Solicitud</span>
                  <span className="sm:hidden">Enviar</span>
                </>
              )}
            </button>
          )}
        </div>
      </form>
    </div>
  )

  if (isModal) return card

  return (
    <div className="min-h-screen px-3 py-6 sm:px-4 sm:py-10 bg-orange-50">
      <div className="max-w-3xl mx-auto">{card}</div>
    </div>
  )
}

export default AdminRegistration
