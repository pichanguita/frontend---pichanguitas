import { useEffect, useState } from 'react'
import { X, Copy, Download, Check } from 'lucide-react'
import QRCode from 'qrcode'
import { getFieldReserveUrl } from '../../utils/fieldQr'

const SITE_LABEL = 'pichanguitas.com'
const LOGO_SRC = '/LOGO.png'

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('image'))
    image.src = src
  })

const logoOnWhite = (image) => {
  const source = document.createElement('canvas')
  source.width = image.width
  source.height = image.height
  const sourceCtx = source.getContext('2d')
  sourceCtx.drawImage(image, 0, 0)
  const pixels = sourceCtx.getImageData(0, 0, source.width, source.height)
  const { data } = pixels
  let top = source.height
  let left = source.width
  let right = 0
  let bottom = 0

  for (let i = 0; i < data.length; i += 4) {
    if (data[i] < 24 && data[i + 1] < 24 && data[i + 2] < 24) {
      data[i + 3] = 0
      continue
    }
    const x = (i / 4) % source.width
    const y = Math.floor(i / 4 / source.width)
    if (x < left) left = x
    if (x > right) right = x
    if (y < top) top = y
    if (y > bottom) bottom = y
  }

  sourceCtx.putImageData(pixels, 0, 0)
  if (right < left || bottom < top) return source

  const cropped = document.createElement('canvas')
  cropped.width = right - left + 1
  cropped.height = bottom - top + 1
  cropped
    .getContext('2d')
    .drawImage(source, left, top, cropped.width, cropped.height, 0, 0, cropped.width, cropped.height)
  return cropped
}

const nameLines = (ctx, text, maxWidth) => {
  const words = String(text || 'Cancha').trim().split(/\s+/).filter(Boolean)
  const lines = []
  let line = ''
  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word
    if (line && ctx.measureText(next).width > maxWidth) {
      lines.push(line)
      line = word
      return
    }
    line = next
  })
  if (line) lines.push(line)
  return lines.slice(0, 3)
}

const composePoster = async ({ qrUrl, fieldName }) => {
  const qr = await loadImage(qrUrl)
  const logoImage = await loadImage(LOGO_SRC).catch(() => null)
  const logo = logoImage ? logoOnWhite(logoImage) : null

  const width = 900
  const pad = 72
  const qrSize = 520
  const contentWidth = width - pad * 2
  const measure = document.createElement('canvas').getContext('2d')
  measure.font = '700 52px Segoe UI, Arial, sans-serif'
  const lines = nameLines(measure, fieldName, contentWidth)

  let logoW = 0
  let logoH = 0
  if (logo) {
    const scale = Math.min(440 / logo.width, 210 / logo.height)
    logoW = logo.width * scale
    logoH = logo.height * scale
  }

  const nameBlock = lines.length * 66
  const height = pad + logoH + (logo ? 28 : 0) + qrSize + 44 + nameBlock + 56 + pad
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext('2d')

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, width, height)

  let y = pad
  if (logo) {
    ctx.drawImage(logo, (width - logoW) / 2, y, logoW, logoH)
    y += logoH + 28
  }

  const qrX = (width - qrSize) / 2
  ctx.fillStyle = '#f8fafc'
  ctx.fillRect(qrX - 18, y - 18, qrSize + 36, qrSize + 36)
  ctx.drawImage(qr, qrX, y, qrSize, qrSize)
  y += qrSize + 48

  ctx.fillStyle = '#14532d'
  ctx.font = '700 52px Segoe UI, Arial, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  lines.forEach((line) => {
    ctx.fillText(line, width / 2, y)
    y += 66
  })

  ctx.fillStyle = '#16a34a'
  ctx.font = '600 34px Segoe UI, Arial, sans-serif'
  ctx.fillText(SITE_LABEL, width / 2, y + 8)

  return canvas.toDataURL('image/png')
}

const FieldQrModal = ({ field, onClose }) => {
  const [posterUrl, setPosterUrl] = useState('')
  const [copied, setCopied] = useState(false)
  const url = getFieldReserveUrl(field)
  const fieldName = field?.name || 'Cancha'

  useEffect(() => {
    let active = true
    QRCode.toDataURL(url, {
      width: 640,
      margin: 1,
      errorCorrectionLevel: 'H',
      color: { dark: '#14532d', light: '#ffffff' },
    })
      .then((qrUrl) => composePoster({ qrUrl, fieldName }))
      .then((next) => {
        if (active) setPosterUrl(next)
      })
      .catch(() => {
        if (active) setPosterUrl('')
      })
    return () => {
      active = false
    }
  }, [url, fieldName])

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const download = () => {
    if (!posterUrl) return
    const link = document.createElement('a')
    const safeName = String(fieldName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '-')
      .replace(/^-|-$/g, '')
    link.href = posterUrl
    link.download = `qr-${safeName || field?.id || 'cancha'}.png`
    link.click()
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-secondary-900/60">
      <div className="w-full max-w-md overflow-hidden bg-white shadow-2xl rounded-2xl">
        <div className="flex items-center justify-between gap-3 px-5 py-4 text-white bg-primary-600">
          <p className="text-sm font-bold tracking-wide uppercase">Código QR</p>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white/15 hover:bg-white/25"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-5">
          <div className="flex justify-center">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={`QR de ${fieldName} para Pichanguitas`}
                className="w-full max-w-[280px] border rounded-2xl border-secondary-100"
              />
            ) : (
              <div className="w-full max-w-[280px] h-80 bg-secondary-50 rounded-2xl" />
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold border rounded-xl border-secondary-200 text-secondary-800 hover:bg-secondary-50"
            >
              {copied ? <Check className="w-4 h-4 text-primary-600" /> : <Copy className="w-4 h-4" />}
              {copied ? 'Copiado' : 'Copiar enlace'}
            </button>
            <button
              type="button"
              onClick={download}
              disabled={!posterUrl}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-semibold text-white rounded-xl bg-primary-600 hover:bg-primary-700 disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              Descargar imagen
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FieldQrModal
