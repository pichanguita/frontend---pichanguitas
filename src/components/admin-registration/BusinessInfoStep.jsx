import React from 'react'
import Icon3D from '../common/Icon3D'
import LocationMap from './LocationMap'
import SportCard from './SportCard'
import SportsErrorBoundary from './SportsErrorBoundary'
import SportsSkeletonLoader from './SportsSkeletonLoader'
import { getSportName } from '../../services/sportsService'

/**
 * Paso 3: Información del Negocio
 */
const BusinessInfoStep = ({
  formData,
  errors,
  onInputChange,
  onLocationUpdate,
  availableSportTypes = [],
  loadingSportTypes = false,
}) => {
  return (
    <div className="space-y-5">
      <h2 className="pg-section-head">
        <Icon3D name="office_building" size={26} />
        <span>Información del Negocio</span>
      </h2>

      {/* Nombre del Negocio */}
      <div>
        <label className="pg-label">Nombre del Negocio/Complejo</label>
        <input
          type="text"
          name="businessName"
          value={formData.businessName}
          onChange={onInputChange}
          className={`pg-input ${errors.businessName ? 'border-red-500' : ''}`}
          placeholder="Complejo Deportivo Los Campeones"
        />
        {errors.businessName && <p className="mt-1 text-sm text-red-600">{errors.businessName}</p>}
      </div>

      {/* RUC */}
      <div>
        <label className="pg-label">RUC (Opcional)</label>
        <input
          type="text"
          name="businessRuc"
          value={formData.businessRuc}
          onChange={onInputChange}
          maxLength="11"
          className="pg-input"
          placeholder="20123456789"
        />
      </div>

      {/* Selector de tipos de deporte */}
      <div>
        <label className="pg-label mb-3">¿Qué tipo de canchas vas a registrar? *</label>
        <p className="mb-3 text-xs text-secondary-500">
          Selecciona todos los tipos de deporte que ofreces en tu complejo
        </p>

        <SportsErrorBoundary>
          {loadingSportTypes ? (
            <SportsSkeletonLoader count={8} showHeader={false} />
          ) : (
            <>
              <div
                className="gap-4 md:gap-5 lg:gap-6 xl:gap-7 max-w-7xl mx-auto"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gridAutoRows: '1fr',
                }}
              >
                {availableSportTypes.map((sport) => {
                  // Usar getSportName para normalizar el nombre (igual que SportCard)
                  const sportName = getSportName(sport)

                  return (
                    <SportCard
                      key={sportName}
                      sport={sport}
                      isSelected={formData.sportTypes.includes(sportName)}
                      onToggle={(selectedSportName) =>
                        onInputChange({
                          target: {
                            name: 'sportTypes',
                            value: selectedSportName,
                            type: 'checkbox',
                            checked: !formData.sportTypes.includes(selectedSportName),
                          },
                        })
                      }
                      disabled={loadingSportTypes}
                    />
                  )
                })}
              </div>
              {errors.sportTypes && (
                <p className="mt-2 text-sm text-red-600">{errors.sportTypes}</p>
              )}
              {formData.sportTypes.length > 0 && (
                <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-800">
                    ✓ Seleccionados: <strong>{formData.sportTypes.join(', ')}</strong>
                  </p>
                </div>
              )}
            </>
          )}
        </SportsErrorBoundary>
      </div>

      {/* Mapa de ubicación */}
      <LocationMap
        coordinates={formData.businessCoordinates}
        currentAddress={formData.businessAddress}
        onLocationUpdate={onLocationUpdate}
      />

      {/* Dirección del Negocio */}
      <div>
        <label className="pg-label">Dirección del Negocio</label>
        <input
          type="text"
          name="businessAddress"
          value={formData.businessAddress}
          onChange={onInputChange}
          className={`pg-input ${errors.businessAddress ? 'border-red-500' : ''}`}
          placeholder="Av. Los Deportistas 123, Abancay"
        />
        {errors.businessAddress && (
          <p className="mt-1 text-sm text-red-600">{errors.businessAddress}</p>
        )}
        <p className="mt-1 text-xs text-green-600">
          💡 La dirección se autocompletará al seleccionar una ubicación en el mapa
        </p>
      </div>

      {/* Teléfono del Negocio */}
      <div>
        <label className="pg-label">Teléfono del Negocio (Opcional)</label>
        <input
          type="tel"
          name="businessPhone"
          value={formData.businessPhone}
          onChange={onInputChange}
          className="pg-input"
          placeholder="083-321123 o 999888777"
        />
      </div>

      {/* Referencia de Ubicación */}
      <div>
        <label className="pg-label">Referencia de Ubicación (Opcional)</label>
        <textarea
          name="businessReference"
          value={formData.businessReference}
          onChange={onInputChange}
          rows="2"
          className="pg-input"
          placeholder="Frente al parque central, al lado del banco, cerca del mercado..."
        />
        <p className="mt-1 text-xs text-secondary-500">
          Describe puntos de referencia que ayuden a ubicar tu negocio
        </p>
      </div>
    </div>
  )
}

export default BusinessInfoStep
