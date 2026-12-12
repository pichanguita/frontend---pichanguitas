import React, { useState, useEffect } from 'react'
import Icon3D from '../common/Icon3D'
import { fetchDepartments } from '../../services/locations/locationsService'
import { getToken } from '../../config/api.config'
import SystemSelect from '../common/SystemSelect'

/**
 * Paso 1: Información Personal
 */
const PersonalInfoStep = ({
  formData,
  errors,
  availableProvincias,
  availableDistritos,
  onInputChange,
}) => {
  const [departments, setDepartments] = useState([])
  const [loadingDepartments, setLoadingDepartments] = useState(true)

  /**
   * Cargar departamentos al montar el componente
   */
  useEffect(() => {
    const loadDepartments = async () => {
      try {
        setLoadingDepartments(true)
        const token = getToken()
        const data = await fetchDepartments(token)
        setDepartments(data)
      } catch (error) {
        console.error('Error al cargar departamentos:', error)
        setDepartments([])
      } finally {
        setLoadingDepartments(false)
      }
    }
    loadDepartments()
  }, [])
  return (
    <div className="space-y-5">
      <h2 className="pg-section-head">
        <Icon3D name="bust_in_silhouette" size={26} />
        <span>Información Personal</span>
      </h2>

      {/* Nombre y Apellido */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div>
          <label className="pg-label">Nombre</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={onInputChange}
            className={`pg-input ${errors.firstName ? 'border-red-500' : ''}`}
            placeholder="Juan"
          />
          {errors.firstName && <p className="mt-1 text-sm text-red-600">{errors.firstName}</p>}
        </div>

        <div>
          <label className="pg-label">Apellido</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={onInputChange}
            className={`pg-input ${errors.lastName ? 'border-red-500' : ''}`}
            placeholder="Pérez García"
          />
          {errors.lastName && <p className="mt-1 text-sm text-red-600">{errors.lastName}</p>}
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="pg-label">Correo Electrónico</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={onInputChange}
          className={`pg-input ${errors.email ? 'border-red-500' : ''}`}
          placeholder="juan@ejemplo.com"
        />
        {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}
      </div>

      {/* Teléfono y DNI */}
      <div className="grid grid-cols-1 gap-4 xs:grid-cols-2">
        <div>
          <label className="pg-label">Teléfono</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={(e) => {
              // Solo permitir números
              const value = e.target.value.replace(/\D/g, '')
              onInputChange({ target: { name: 'phone', value } })
            }}
            maxLength="9"
            pattern="[0-9]{9}"
            className={`pg-input ${errors.phone ? 'border-red-500' : ''}`}
            placeholder="999888777"
          />
          {errors.phone && <p className="mt-1 text-sm text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label className="pg-label">DNI</label>
          <input
            type="text"
            name="dni"
            value={formData.dni}
            onChange={(e) => {
              // Solo permitir números
              const value = e.target.value.replace(/\D/g, '')
              onInputChange({ target: { name: 'dni', value } })
            }}
            maxLength="8"
            pattern="[0-9]{8}"
            className={`pg-input ${errors.dni ? 'border-red-500' : ''}`}
            placeholder="12345678"
          />
          {errors.dni && <p className="mt-1 text-sm text-red-600">{errors.dni}</p>}
        </div>
      </div>

      {/* Dirección del Propietario */}
      <div className="p-4 mt-6 border sm:p-5 rounded-2xl bg-orange-50/50 border-orange-100">
        <h3 className="pg-section-head">
          <Icon3D name="round_pushpin" size={24} />
          <span>Dirección del Propietario</span>
        </h3>

        <div className="space-y-4">
          <div>
            <label className="pg-label">Dirección</label>
            <input
              type="text"
              name="ownerAddress"
              value={formData.ownerAddress}
              onChange={onInputChange}
              className={`pg-input ${errors.ownerAddress ? 'border-red-500' : ''}`}
              placeholder="Jr. Los Libertadores 123"
            />
            {errors.ownerAddress && (
              <p className="mt-1 text-sm text-red-600">{errors.ownerAddress}</p>
            )}
          </div>

          {/* Cascada de ubicación */}
          <div className="grid items-end grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="pg-label">Departamento *</label>
              <SystemSelect
                error={!!errors.department}
                name="department"
                value={formData.department}
                onChange={onInputChange}
                disabled={loadingDepartments}
                className={`pg-input ${
                  errors.department ? 'border-red-500' : ''
                } ${loadingDepartments ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <option value="">{loadingDepartments ? 'Cargando...' : 'Selecciona...'}</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.name}>
                    {dept.name}
                  </option>
                ))}
              </SystemSelect>
              {errors.department && (
                <p className="mt-1 text-sm text-red-600">{errors.department}</p>
              )}
            </div>

            <div>
              <label className="pg-label">Provincia *</label>
              <SystemSelect
                error={!!errors.city}
                name="city"
                value={formData.city}
                onChange={onInputChange}
                disabled={!formData.department || availableProvincias.length === 0}
                className={`pg-input ${
                  errors.city ? 'border-red-500' : ''
                } ${!formData.department || availableProvincias.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <option value="">Selecciona...</option>
                {availableProvincias.map((prov) => (
                  <option key={prov.id} value={prov.name}>
                    {prov.name}
                  </option>
                ))}
              </SystemSelect>
              {errors.city && <p className="mt-1 text-sm text-red-600">{errors.city}</p>}
            </div>

            <div>
              <label className="pg-label">Distrito *</label>
              <SystemSelect
                error={!!errors.district}
                name="district"
                value={formData.district}
                onChange={onInputChange}
                disabled={!formData.city || availableDistritos.length === 0}
                className={`pg-input ${
                  errors.district ? 'border-red-500' : ''
                } ${!formData.city || availableDistritos.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <option value="">Selecciona...</option>
                {availableDistritos.map((dist) => (
                  <option key={dist.id} value={dist.name}>
                    {dist.name}
                  </option>
                ))}
              </SystemSelect>
              {errors.district && <p className="mt-1 text-sm text-red-600">{errors.district}</p>}
            </div>
          </div>

          {/* Referencias */}
          <div>
            <label className="pg-label">Referencias (Opcional)</label>
            <textarea
              name="addressReferences"
              value={formData.addressReferences}
              onChange={onInputChange}
              rows="2"
              className="pg-input"
              placeholder="Frente al parque central, al lado de la farmacia..."
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default PersonalInfoStep
