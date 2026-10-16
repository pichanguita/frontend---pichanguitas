import React from 'react'

/**
 * Icon3D - Ícono 3D moderno (estilo Fluent 3D) servido desde /public/icons3d.
 * Componente puramente visual.
 *
 * @param {string} name - Nombre del archivo sin extensión (ej: 'soccer_ball').
 * @param {number|string} [size=32] - Tamaño en px (ancho y alto).
 * @param {string} [className] - Clases extra.
 * @param {string} [alt] - Texto alternativo (por defecto decorativo).
 */
const Icon3D = ({ name, size = 32, className = '', alt = '', style, ...rest }) => (
  <img
    src={`/icons3d/${name}.webp`}
    alt={alt}
    aria-hidden={alt ? undefined : true}
    width={size}
    height={size}
    loading="lazy"
    draggable={false}
    className={`icon-3d ${className}`}
    style={{ width: size, height: size, ...style }}
    {...rest}
  />
)

export default Icon3D
