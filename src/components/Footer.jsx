import React, { useEffect } from 'react'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaWhatsapp, FaYoutube, FaTiktok } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { HiLink } from 'react-icons/hi'
import useConfigStore from '../store/configStore'
import Icon3D from './common/Icon3D'
import { isWhatsappSocial } from './WhatsAppFloat'

// Map de iconos disponibles - íconos oficiales de redes sociales
const iconMap = {
  Facebook: FaFacebookF,
  facebook: FaFacebookF,
  FaFacebookF: FaFacebookF,
  fb: FaFacebookF,
  Instagram: FaInstagram,
  instagram: FaInstagram,
  Twitter: FaXTwitter,
  twitter: FaXTwitter,
  x: FaXTwitter,
  MessageCircle: FaWhatsapp,
  Whatsapp: FaWhatsapp,
  whatsapp: FaWhatsapp,
  WhatsApp: FaWhatsapp,
  Youtube: FaYoutube,
  youtube: FaYoutube,
  YouTube: FaYoutube,
  Music: FaTiktok,
  TikTok: FaTiktok,
  tiktok: FaTiktok,
  LinkIcon: HiLink,
}

// Función para obtener el ícono correcto basándose en icon o name
const getIcon = (social) => {
  // Primero intentar por el valor de icon
  if (social.icon && iconMap[social.icon]) {
    return iconMap[social.icon]
  }
  // Si no, intentar por el nombre de la red social
  const nameLower = (social.name || '').toLowerCase()
  if (nameLower.includes('facebook')) return FaFacebookF
  if (nameLower.includes('instagram')) return FaInstagram
  if (nameLower.includes('twitter') || nameLower.includes('x')) return FaXTwitter
  if (nameLower.includes('whatsapp')) return FaWhatsapp
  if (nameLower.includes('youtube')) return FaYoutube
  if (nameLower.includes('tiktok')) return FaTiktok
  // Fallback
  return HiLink
}

const Footer = ({ onOpenBooking }) => {
  const currentYear = new Date().getFullYear()
  const { getEnabledSocialMedia, getContactInfo, fetchContactInfo, fetchEnabledSocialMedia } =
    useConfigStore()
  const socialMedia = getEnabledSocialMedia().filter((social) => !isWhatsappSocial(social))
  const contactInfo = getContactInfo()

  // Cargar información de contacto y redes sociales al montar
  useEffect(() => {
    fetchContactInfo()
    fetchEnabledSocialMedia()
  }, [])

  const getHref = (social) => {
    if (social.isPhone) {
      return `https://wa.me/${social.url}`
    }
    return social.url
  }

  const linkClass =
    'block w-full py-1.5 text-left rounded-lg text-secondary-300 transition-colors duration-200 hover:text-primary-400 disabled:cursor-not-allowed'
  const headingClass = 'text-xs sm:text-sm font-bold tracking-[0.18em] uppercase text-secondary-300'

  return (
    <footer className="relative text-white bg-[#0b1220]">

      <div className="px-4 pt-14 pb-8 mx-auto max-w-7xl sm:px-6 sm:pt-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-600">
                <Icon3D name="soccer_ball" size={30} />
              </span>
              <div className="leading-none">
                <h3 className="text-xl font-extrabold tracking-tight text-white uppercase">
                  PICHANGUITAS
                </h3>
                <p className="mt-1 text-[11px] font-bold tracking-[0.18em] uppercase text-primary-400">
                  Reserva de Cancha
                </p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed sm:text-base text-secondary-400">
              La forma más rápida y sencilla de reservar canchas deportivas en todo el Perú.
              Sin complicaciones, solo diversión.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h4 className={headingClass}>Enlaces Rápidos</h4>
            <ul className="m-0 space-y-1 text-sm list-none sm:text-base">
              <li>
                <a href="#inicio" className={linkClass}>
                  Inicio
                </a>
              </li>
              <li>
                {/* No existe una sección #reservar: el flujo de reserva vive en
                    un modal. Igual que el botón "Reservar" del Header, este enlace
                    abre el modal en vez de apuntar a un ancla inexistente. */}
                <button
                  type="button"
                  onClick={onOpenBooking}
                  disabled={!onOpenBooking}
                  className={linkClass}
                >
                  Reservar Cancha
                </button>
              </li>
              <li>
                <a href="#canchas" className={linkClass}>
                  Nuestras Canchas
                </a>
              </li>
              <li>
                <a href="#contacto" className={linkClass}>
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-5">
            <h4 className={headingClass}>Contacto</h4>
            <ul className="m-0 space-y-2 text-sm list-none sm:text-base">
              {contactInfo.phone && (
                <li className="flex items-center gap-3">
                  <Phone className="flex-shrink-0 w-4 h-4 text-primary-400" />
                  <span className="text-secondary-300">{contactInfo.phone}</span>
                </li>
              )}
              {contactInfo.email && (
                <li className="flex items-center gap-3">
                  <Mail className="flex-shrink-0 w-4 h-4 text-primary-400" />
                  <span className="break-all text-secondary-300">{contactInfo.email}</span>
                </li>
              )}
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-1 text-primary-400" />
                <div className="text-secondary-300">
                  <p>{contactInfo.location || 'Perú'}</p>
                  {contactInfo.address && (
                    <p className="text-xs text-secondary-400">{contactInfo.address}</p>
                  )}
                </div>
              </li>
            </ul>
          </div>

          {/* Social Media & Hours */}
          <div className="space-y-5">
            <h4 className={headingClass}>Síguenos</h4>
            {socialMedia.length > 0 ? (
              <div className="flex flex-wrap gap-2.5">
                {socialMedia.map((social) => {
                  const Icon = getIcon(social)
                  return (
                    <a
                      key={social.id}
                      href={getHref(social)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center text-white transition-all duration-200 shadow-lg w-11 h-11 rounded-xl hover:-translate-y-1 hover:brightness-110"
                      style={{ backgroundColor: social.color || '#16a34a' }}
                      aria-label={social.name}
                      title={social.name}
                    >
                      <Icon className="w-5 h-5" />
                    </a>
                  )
                })}
              </div>
            ) : (
              <p className="text-sm text-secondary-400">
                Configura tus redes sociales desde el panel de administración
              </p>
            )}

            <div className="pt-2">
              <h5 className={`${headingClass} mb-3`}>Horarios de Atención</h5>
              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 flex-shrink-0 mt-0.5 text-primary-400" />
                <p className="text-sm leading-snug text-secondary-400">
                  {contactInfo.scheduleWeekdays || 'Lunes - Domingo'}
                  <br />
                  <span className="font-bold text-white">
                    {contactInfo.scheduleHours || '5:00 PM - 12:00 AM'}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-center justify-between gap-3 pt-8 mt-12 border-t sm:flex-row border-white/10">
          <p className="text-xs text-center sm:text-sm sm:text-left text-secondary-500">
            © {currentYear} PICHANGUITA. Todos los derechos reservados.
          </p>
          <p className="text-xs sm:text-sm text-secondary-500">
            Hecho con <span className="text-red-500">♥</span> para los deportistas del Perú
          </p>
          {/* Enlaces legales - descomentar cuando existan las páginas
          <div className="flex mt-3 space-x-4 sm:mt-0 sm:space-x-6">
            <a href="/privacidad" className="text-xs transition-colors duration-200 sm:text-sm" style={{ color: '#6b7280' }}>
              Privacidad
            </a>
            <a href="/terminos" className="text-xs transition-colors duration-200 sm:text-sm" style={{ color: '#6b7280' }}>
              Términos
            </a>
            <a href="/soporte" className="text-xs transition-colors duration-200 sm:text-sm" style={{ color: '#6b7280' }}>
              Soporte
            </a>
          </div>
          */}
        </div>
      </div>
    </footer>
  )
}

export default Footer
