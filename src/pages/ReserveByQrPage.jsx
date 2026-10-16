import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import BookingFlow from '../components/BookingFlow'
import PaymentFlow from '../components/PaymentFlow'
import Icon3D from '../components/common/Icon3D'
import useFieldStore from '../store/modules/fieldStore'
import useBookingStore from '../store/bookingStore'
import { getFieldImage, handleFieldImageError } from '../data/fieldImages'
import { fieldIdFromSlug, getFieldReservePath } from '../utils/fieldQr'

const fieldImage = (field) =>
  (field.customImages && field.customImages.length > 0 && field.customImages[0]) ||
  (field.images && field.images.length > 0 && field.images[0]) ||
  getFieldImage(field.sportType || 'multiuso', field.id)

const fieldPlace = (field) =>
  field.location || [field.distrito, field.departamento].filter(Boolean).join(', ')

const ReserveByQrPage = () => {
  const { fieldSlug, fieldId: legacyFieldId } = useParams()
  const navigate = useNavigate()
  const fields = useFieldStore((state) => state.fields)
  const [status, setStatus] = useState('loading')
  const [currentView, setCurrentView] = useState('booking')
  const fieldId = fieldIdFromSlug(fieldSlug) || legacyFieldId

  useEffect(() => {
    let active = true
    const load = async () => {
      setStatus('loading')
      try {
        const fieldStore = useFieldStore.getState()
        await Promise.all([
          fieldStore.loadFields({ is_active: true, approval_status: 'approved' }),
          fieldStore.loadSportTypes(),
        ])
        if (!active) return
        const match = useFieldStore
          .getState()
          .getVisibleFields()
          .find((field) => String(field.id) === String(fieldId))
        setStatus(match ? 'ready' : 'missing')
      } catch {
        if (active) setStatus('missing')
      }
    }
    load()
    return () => {
      active = false
    }
  }, [fieldId])

  useEffect(() => {
    return () => {
      const store = useBookingStore.getState()
      store.setSelectedDepartment('')
      store.setSelectedSportTypes([])
    }
  }, [])

  const field =
    status === 'ready'
      ? fields.find((item) => String(item.id) === String(fieldId)) ||
        useFieldStore
          .getState()
          .getVisibleFields()
          .find((item) => String(item.id) === String(fieldId))
      : null

  useEffect(() => {
    if (!field) return
    const canonical = getFieldReservePath(field)
    if (window.location.pathname !== canonical) {
      navigate(canonical, { replace: true })
    }
  }, [field, navigate])

  const sports = Array.isArray(field?.sportNames) ? field.sportNames.filter(Boolean) : []

  return (
    <div className="min-h-screen bg-secondary-50">
      <header className="sticky top-0 z-30 bg-white border-b border-secondary-100">
        <div className="flex items-center justify-between h-[72px] px-4 mx-auto max-w-6xl sm:px-6">
          <Link to="/" className="flex items-center min-w-0 gap-2.5">
            <span className="flex items-center justify-center flex-shrink-0 w-10 h-10 rounded-full bg-primary-600">
              <Icon3D name="soccer_ball" size={28} alt="" />
            </span>
            <span className="min-w-0 leading-none">
              <span className="block text-base font-extrabold tracking-tight uppercase truncate sm:text-lg text-secondary-900">
                Pichanguitas
              </span>
              <span className="hidden sm:block mt-1 text-[11px] font-bold tracking-[0.18em] uppercase text-primary-600">
                Reserva de cancha
              </span>
            </span>
          </Link>
          <Link to="/" className="text-sm font-semibold text-secondary-600 hover:text-primary-700">
            Inicio
          </Link>
        </div>
      </header>

      <main className="w-full max-w-6xl px-4 py-6 mx-auto sm:px-6 sm:py-8">
        {status === 'loading' && (
          <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
            <div className="w-12 h-12 mb-4 border-b-2 rounded-full animate-spin border-primary-600" />
            <p className="font-semibold text-secondary-800">Abriendo la cancha</p>
          </div>
        )}

        {status === 'missing' && (
          <div className="flex flex-col items-center justify-center px-6 py-24 text-center">
            <span className="flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-primary-50">
              <Icon3D name="magnifying_glass_tilted_left" size={40} alt="" />
            </span>
            <h1 className="text-xl font-bold text-secondary-900">No encontramos esta cancha</h1>
            <p className="max-w-sm mt-2 text-sm text-secondary-500">
              El enlace puede estar desactualizado o la cancha ya no está disponible para reservar.
            </p>
            <Link
              to="/"
              className="inline-flex items-center justify-center min-h-11 px-5 mt-6 text-sm font-bold text-white rounded-full bg-primary-600 hover:bg-primary-700"
            >
              Ver canchas
            </Link>
          </div>
        )}

        {status === 'ready' && field && (
          <div className="overflow-hidden bg-white border rounded-3xl border-secondary-100 shadow-soft">
            <div className="flex items-center gap-4 px-4 py-5 border-b sm:px-8 border-secondary-100">
              <img
                src={fieldImage(field)}
                alt=""
                className="flex-shrink-0 object-cover w-16 h-16 rounded-2xl sm:w-20 sm:h-20"
                onError={handleFieldImageError}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-primary-600">
                  {currentView === 'booking' ? 'Reserva' : 'Confirmar pago'}
                </p>
                <h1 className="text-xl font-bold truncate sm:text-2xl text-secondary-900">
                  {field.name}
                </h1>
                {fieldPlace(field) && (
                  <p className="flex items-center gap-1.5 mt-1 text-sm text-secondary-500">
                    <MapPin className="flex-shrink-0 w-3.5 h-3.5" />
                    <span className="truncate">{fieldPlace(field)}</span>
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-2 mt-2">
                  {field.pricePerHour != null && (
                    <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-yellow-400 text-secondary-900">
                      S/ {field.pricePerHour} por hora
                    </span>
                  )}
                  {sports.slice(0, 3).map((sport) => (
                    <span
                      key={sport}
                      className="px-2.5 py-1 text-xs font-semibold rounded-full bg-primary-50 text-primary-700"
                    >
                      {sport}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {currentView === 'booking' ? (
              <BookingFlow
                onPaymentStep={() => setCurrentView('payment')}
                isAuthenticated={false}
                focusField={field}
                stickyClass="top-[72px]"
              />
            ) : (
              <PaymentFlow
                onBack={() => setCurrentView('booking')}
                onComplete={() => {
                  setCurrentView('booking')
                  navigate('/')
                }}
              />
            )}
          </div>
        )}
      </main>
    </div>
  )
}

export default ReserveByQrPage
