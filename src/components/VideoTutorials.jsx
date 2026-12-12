import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import useVideoTutorialsStore from '../store/videoTutorialsStore'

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

  const tutorials = videos.filter((v) => v.video_url && v.video_url.trim() !== '')

  // Sin videos configurados no se muestra la sección (antes salían tarjetas sin video)
  if (tutorials.length === 0) return null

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
                key={video.id ?? video.slug}
                variants={itemVariants}
                className="overflow-hidden transition-all duration-300 bg-white border group rounded-3xl shadow-soft border-secondary-100 hover:shadow-lift hover:-translate-y-1"
              >
                <div className="relative aspect-video bg-[#0b1220]">
                  <iframe
                    src={video.video_url}
                    title={video.title}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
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
