import { prisma } from '@/lib/prisma'
import RawMaterialsSection from '@/components/home/RawMaterialsSection'
import Link from 'next/link' 

export const dynamic = 'force-dynamic'

export default async function MaterialsPage() {
  try {
    const materials = await prisma.material.findMany({ where: { active: true }, orderBy: { order: 'asc' } })

    return (
      <main className="min-h-screen w-full overflow-x-hidden">
        <section
        className="relative min-h-screen bg-cover bg-center bg-no-repeat flex items-center justify-center overflow-hidden"
        style={{ backgroundImage: "url('/hero5.jfif')" }}
      >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-black/20"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/10 to-transparent"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-8 md:py-12 relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg text-[#b87333]">Quality Construction Materials</h1>
            <p className="text-lg md:text-2xl max-w-2xl mx-auto text-white leading-relaxed font-medium">Sourcing high-quality recyclable and construction materials to meet project needs with responsible procurement practices.</p>

            <div className="mt-6 flex items-center gap-3 justify-center">
              <a
                href={`https://wa.me/966583954403?text=${encodeURIComponent('Hello Riyadh Scrap Trader, I would like to inquire about your materials.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-4 py-2 sm:px-5 sm:py-3 bg-gradient-to-r from-[#25D366] to-[#1EBEA5] text-white font-bold rounded-lg hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center min-w-[120px] sm:min-w-[150px] text-sm sm:text-base"
              >
                <i className="fab fa-whatsapp text-lg mr-2"></i>
                <span>WhatsApp</span>
              </a>

              <Link href="/contact" className="group relative px-4 py-2 sm:px-5 sm:py-3 bg-gradient-to-r from-[#2c3e50] to-[#4a5568] text-white font-bold rounded-lg hover:scale-[1.02] transition-all duration-300 shadow-lg flex items-center justify-center min-w-[120px] sm:min-w-[150px] text-sm sm:text-base">
                <i className="fas fa-envelope text-base mr-2"></i>
                <span>Contact us</span>
              </Link>
            </div> 
          </div> 
        </section>

        <RawMaterialsSection materials={materials || []} />
      </main>
    )
  } catch (error) {
    console.error('Error loading materials page:', error)
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center px-4">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Error Loading Materials</h1>
          <p className="text-gray-600">Please check your database connection and try again.</p>
        </div>
      </main>
    )
  }
}