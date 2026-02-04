'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import MaterialCard from '@/components/home/MaterialCard' 

interface Material {
  id: string
  title: string
  arabicTitle: string
  description: string
  imageUrl: string
  category: string
  price?: string | null
}

interface RawMaterialsSectionProps {
  materials: Material[]
}

export default function RawMaterialsSection({ materials }: RawMaterialsSectionProps) {
  if (materials.length === 0) {
    return null
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }



  return (
    <section id="materials" className="py-12 md:py-16 lg:py-20 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">Procurement of Materials</h2>
        <p className="text-lg md:text-xl text-gray-600">We purchase all scrap types from every region in the Kingdom.</p>
        </motion.div>

        {/* Materials Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {materials.map((material) => (
            <MaterialCard key={material.id} material={material} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}