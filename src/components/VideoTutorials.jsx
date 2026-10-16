import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2, Play, Youtube } from 'lucide-react'
import useVideoTutorialsStore from '../store/videoTutorialsStore'

const FALLBACK_TUTORIALS = [
  {
    slug: 'como-reservar',
    title: '¿Cómo reservar una cancha en 6 pasos?',
    description:
      'Reserva tu cancha en Pichanguita en 6 pasos — regístrate, autentícate, selecciona la cancha, elige fecha y hora, confirma y ¡listo! ¿Qué esperas? Reserva ahora con nosotros.',
  },
  {
    slug: 'como-registrar',
    title: '¿Cómo registrar tu cancha deportiva?',
    description:
      'Inscribe tu cancha en Pichanguita. Confirma que cumple los estándares, completa el formulario y dale a Enviar. Nuestro equipo revisará y activará tu cancha.',
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
}

const VideoTutorials = () => {
  const { videos, loadVideos } = useVideoTutorialsStore()

  useEffect(() => {
    loadVideos().catch(() => {})
  }, [loadVideos])

  const renderable = videos.filter((v) => v.video_url && v.video_url.trim() !== '')
  const tutorials = renderable.length > 0 ? renderable : FALLBACK_TUTORIALS

  return (
    <section className="py-16 sm:py-24 bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div variants={itemVariants} className="mb-10 text-center sm:mb-14">
            <span className="pg-eyebrow">Aprende rápido</span>
            <h2 className="mt-3 text-4xl pg-title sm:text-5xl">Tutoriales en Video</h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {tutorials.map((video) => (
              <motion.div
                key={video.slug}
                variants={itemVariants}
                className="overflow-hidden transition-all duration-300 bg-white border group rounded-3xl shadow-soft border-secondary-100 hover:shadow-lift hover:-translate-y-1"
              >
                <div className="relative aspect-video bg-[#0b1220]">
                  {video.video_url ? (
                    <iframe
                      src={video.video_url}
                      title={video.title}
                      className="w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="absolute inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold text-white bg-red-600 rounded top-3 left-3">
                        <Youtube className="w-3.5 h-3.5" />
                        Ver en YouTube
                      </span>
                      <span className="flex items-center justify-center text-white bg-red-600 rounded-full w-14 h-14">
                        <Play className="w-6 h-6 fill-white" />
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-2 mb-2">
                    <CheckCircle2 className="flex-shrink-0 w-5 h-5 mt-0.5 text-primary-600" />
                    <h3 className="text-base font-bold leading-snug sm:text-lg text-secondary-900">
                      {video.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-secondary-500 sm:pl-7">
                    {video.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default VideoTutorials
