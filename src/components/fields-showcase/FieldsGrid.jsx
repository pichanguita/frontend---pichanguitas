import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import FieldCard from './FieldCard'
import Icon3D from '../common/Icon3D'
import { containerVariants, cardVariants } from '../../utils/fields-showcase/constants'

const PREVIEW_COUNT = 6

const FieldsGrid = ({ fields, onFieldClick }) => {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? fields : fields?.slice(0, PREVIEW_COUNT)

  if (!fields || fields.length === 0) {
    return (
      <div className="flex flex-col items-center max-w-md px-6 py-12 mx-auto text-center border border-dashed rounded-3xl border-secondary-200 bg-secondary-50">
        <Icon3D name="stadium" size={72} className="mb-4" />
        <p className="text-lg font-semibold text-secondary-800">
          No hay canchas disponibles en este momento.
        </p>
        <p className="mt-2 text-sm text-secondary-500">
          Próximamente tendremos más canchas disponibles.
        </p>
      </div>
    )
  }

  return (
    <motion.div
      // Remontar al expandir: las tarjetas nuevas no heredan el whileInView ya disparado
      key={showAll ? 'all' : 'preview'}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6 lg:gap-7"
    >
      {visible.map((field) => (
        <FieldCard
          key={field.id}
          field={field}
          onFieldClick={onFieldClick}
          variants={cardVariants}
        />
      ))}
      {fields.length > PREVIEW_COUNT && (
        <div className="flex justify-center col-span-full pt-2">
          <button
            type="button"
            onClick={() => setShowAll((open) => !open)}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-white border rounded-full text-primary-700 border-primary-600 hover:bg-primary-50"
          >
            {showAll ? 'Ver menos' : 'Ver todas las canchas'}
            {!showAll && <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      )}
    </motion.div>
  )
}

export default FieldsGrid
