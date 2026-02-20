'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface Material {
  id: string
  title: string
  arabicTitle: string
  description: string
  imageUrl: string
  category: string
  price?: string | null
}

interface MaterialCardProps {
  material: Material
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function MaterialCard({ material }: MaterialCardProps) {
  return (
    <motion.div variants={itemVariants} className="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden border border-gray-100 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 group">
      {/* Image */}
      <div className="relative h-64 w-full overflow-hidden bg-gray-200">
        {material.imageUrl ? (
          <Image
            src={material.imageUrl}
            alt={material.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            unoptimized
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
            <i className="fas fa-image text-gray-500 text-4xl"></i>
          </div>
        )}

        {material.price && (
          <div className="absolute top-4 right-4 bg-gradient-to-r from-primary to-primary-dark text-white px-5 py-2 rounded-full text-sm font-bold shadow-xl">
            {material.price}
          </div>
        )}

        <div className="absolute top-4 left-4 bg-primary/90 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-semibold">
          {material.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col justify-between h-full min-h-[250px]">
        <div className="mb-4">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">{material.title}</h3>
          <p className="text-gray-600 text-sm leading-relaxed break-words line-clamp-3">{material.description}</p>
        </div>

        <div className="mt-4 flex flex-col gap-4 flex-shrink-0">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`https://wa.me/966583954403?text=${encodeURIComponent('Hello, I am interested in ' + material.title)}`}
              target="_blank"
              rel="noopener noreferrer"
              title="Contact via WhatsApp"
              className="flex items-center justify-center px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-sm text-sm font-semibold transition-all"
              aria-label="WhatsApp"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              WhatsApp
            </a>

            <a
              href="tel:+966583954403"
              title="Call +966583954403"
              className="flex items-center justify-center px-4 py-2 bg-gray-800 hover:bg-gray-900 text-white rounded-full shadow-sm text-sm font-semibold transition-all"
              aria-label="Call"
            >
              <i className="fas fa-phone-alt mr-2"></i>
              Call
            </a>

            <a
              href="/contact"
              title="Contact Us"
              className="flex items-center justify-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-sm text-sm font-semibold transition-all"
              aria-label="Contact"
            >
              <i className="fas fa-envelope mr-2"></i>
              Contact
            </a>
          </div>

          {material.price && (
            <div className="text-sm text-gray-500">Price: <span className="font-semibold text-gray-900">{material.price}</span></div>
          )}
        </div>
      </div>
    </motion.div>
  )
}
