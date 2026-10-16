import React from 'react'
import Icon3D from '../common/Icon3D'
import { Upload, File, X } from 'lucide-react'
import FileUploader from './FileUploader'

/**
 * Paso 4: Detalles Adicionales y Confirmación
 */
const DetailsStep = ({
  formData,
  errors,
  onInputChange,
  onFileChange,
  onRemoveFile,
  onAddFile,
}) => {
  return (
    <div className="space-y-5">
      <h2 className="pg-section-head">
        <Icon3D name="memo" size={26} />
        <span>Detalles Adicionales</span>
      </h2>

      {/* Experiencia */}
      <div>
        <label className="pg-label">Experiencia en el rubro (Opcional)</label>
        <textarea
          name="experience"
          value={formData.experience}
          onChange={onInputChange}
          rows="3"
          className="pg-input"
          placeholder="Cuéntanos sobre tu experiencia administrando canchas deportivas..."
        />
      </div>

      {/* Razón para unirse */}
      <div>
        <label className="pg-label">
          ¿Por qué quieres inscribir tu cancha en nuestra plataforma?
        </label>
        <textarea
          name="reasonToJoin"
          value={formData.reasonToJoin}
          onChange={onInputChange}
          rows="3"
          className={`pg-input ${errors.reasonToJoin ? 'border-red-500' : ''}`}
          placeholder="Explícanos por qué quieres formar parte de nuestra red de canchas..."
        />
        {errors.reasonToJoin && <p className="mt-1 text-sm text-red-600">{errors.reasonToJoin}</p>}
      </div>

      {/* Adjuntar Documento */}
      <div>
        <label className="pg-label">Adjuntar Documento (Opcional)</label>
        <p className="mb-3 text-xs text-secondary-500">
          Puedes adjuntar documentos como certificados, licencias o referencias. Formatos
          permitidos: PDF, JPG, PNG (máx. 10MB)
        </p>

        {!formData.attachedDocument ? (
          <div className="p-6 text-center transition-colors border-2 border-dashed rounded-2xl border-secondary-200 bg-secondary-50 hover:border-orange-400 hover:bg-orange-50/40">
            <input
              type="file"
              id="document"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={onFileChange}
              className="hidden"
            />
            <label htmlFor="document" className="cursor-pointer">
              <Upload className="w-8 h-8 mx-auto mb-2 text-secondary-400" />
              <p className="text-sm text-secondary-600">Haz clic para seleccionar un archivo</p>
              <p className="mt-1 text-xs text-secondary-400">o arrastra y suelta aquí</p>
            </label>
          </div>
        ) : (
          <div className="p-4 border rounded-2xl bg-secondary-50 border-secondary-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <File className="w-5 h-5 mr-3 text-primary-600" />
                <div>
                  <p className="text-sm font-medium text-secondary-900">
                    {formData.attachedDocument.name}
                  </p>
                  <p className="text-xs text-secondary-500">
                    {(formData.attachedDocument.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveFile()}
                className="text-red-500 transition-colors hover:text-red-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {errors.attachedDocument && (
          <p className="mt-2 text-sm text-red-600">{errors.attachedDocument}</p>
        )}
      </div>

      {/* Términos y condiciones */}
      <div className="p-4 border border-blue-100 rounded-2xl bg-blue-50/70">
        <div className="flex items-start">
          <input
            type="checkbox"
            name="termsAccepted"
            id="terms"
            checked={formData.termsAccepted}
            onChange={onInputChange}
            className="w-4 h-4 mt-1 rounded text-primary-600 border-secondary-300 focus:ring-primary-500"
          />
          <label htmlFor="terms" className="ml-3 text-sm text-secondary-700">
            Acepto los términos y condiciones de uso de la plataforma y autorizo el procesamiento de
            mis datos personales de acuerdo con la política de privacidad.
          </label>
        </div>
        {errors.termsAccepted && (
          <p className="mt-2 text-sm text-red-600">{errors.termsAccepted}</p>
        )}
      </div>

      {/* Sección de carga de documentos y fotos */}
      <FileUploader
        formData={formData}
        errors={errors}
        onAddFile={onAddFile}
        onRemoveFile={onRemoveFile}
      />

      {/* Mensaje importante */}
      <div className="p-4 border rounded-2xl bg-amber-50 border-amber-200">
        <div className="flex items-start">
          <Icon3D name="warning" size={26} />
          <div className="ml-3">
            <p className="text-sm font-medium text-amber-800">Importante</p>
            <p className="mt-1 text-sm text-amber-700">
              Tu solicitud y documentos serán revisados por nuestro equipo de administración.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DetailsStep
