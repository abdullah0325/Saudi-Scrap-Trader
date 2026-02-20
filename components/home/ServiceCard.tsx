'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface Service {
  id: string
  title: string
  arabicTitle: string
  description: string
  imageUrl: string
  icon?: string | null
}

interface ServiceCardProps {
  service: Service
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
    >
      <div className="relative">
        {service.imageUrl ? (
          <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-gray-200">
            <Image
              src={service.imageUrl}
              alt={service.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              unoptimized
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute left-4 bottom-4 text-white z-10">
              <h3 className="text-lg font-bold leading-tight">{service.title}</h3>
              <p className="text-sm font-cairo font-semibold mt-1">{service.arabicTitle}</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-56 sm:h-64 w-full bg-gradient-to-br from-primary to-accent text-white">
            <div className="text-center px-4">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-white/10 mb-3">
                <i className="fas fa-construction text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="text-sm font-cairo font-semibold mt-1">{service.arabicTitle}</p>
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="text-gray-700 text-sm leading-relaxed h-16 overflow-hidden">{service.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/966583954403?text=${encodeURIComponent('Hello, I am interested in ' + service.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Contact via WhatsApp"
              className="inline-flex items-center justify-center px-2.5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-sm"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp text-lg"></i>
              <span className="ml-2 text-xs font-semibold hidden sm:inline">WhatsApp</span>
            </a>

            <a
              href="tel:+966583954403"
              title="Call +966583954403"
              className="inline-flex items-center justify-center px-2.5 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-full shadow-sm"
              aria-label="Call"
            >
              <i className="fas fa-phone-alt text-sm"></i>
              <span className="ml-2 text-xs font-semibold hidden sm:inline">Call</span>
            </a>
          </div>

          {service.icon && (
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-accent text-white">
              <i className={`${service.icon} text-lg`}></i>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
