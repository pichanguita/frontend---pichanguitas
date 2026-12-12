import { useEffect } from 'react'
import { FaWhatsapp } from 'react-icons/fa'
import useConfigStore from '../store/configStore'

export const isWhatsappSocial = (social) => {
  const name = String(social?.name || '').toLowerCase()
  const icon = String(social?.icon || '').toLowerCase()
  return (
    Boolean(social?.isPhone) ||
    name.includes('whatsapp') ||
    icon.includes('whatsapp') ||
    icon === 'messagecircle'
  )
}

const WhatsAppFloat = () => {
  const { getEnabledSocialMedia, fetchEnabledSocialMedia } = useConfigStore()
  const whatsapp = getEnabledSocialMedia().find(isWhatsappSocial)

  useEffect(() => {
    fetchEnabledSocialMedia()
  }, [])

  if (!whatsapp?.url) return null

  // wa.me solo acepta dígitos (sin +, espacios ni guiones); un número suelto también es teléfono
  const isNumber = whatsapp.isPhone || /^\+?[\d\s-]+$/.test(whatsapp.url)
  const href = isNumber ? `https://wa.me/${whatsapp.url.replace(/\D/g, '')}` : whatsapp.url

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      title="WhatsApp"
      className="fixed z-40 flex items-center justify-center text-white transition-transform rounded-full shadow-lg bottom-5 right-4 w-14 h-14 bg-[#25D366] hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <FaWhatsapp className="w-8 h-8" />
    </a>
  )
}

export default WhatsAppFloat
