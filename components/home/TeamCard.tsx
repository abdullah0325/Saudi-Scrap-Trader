// 'use client'

// import Image from 'next/image'
// import { motion } from 'framer-motion'

// interface TeamMember {
//   id: string
//   name: string
//   arabicName: string
//   role: string
//   phone: string
//   whatsapp: string
//   email?: string | null
//   imageUrl: string
// }

// interface TeamCardProps {
//   member: TeamMember
// }

// const itemVariants = {
//   hidden: { opacity: 0, y: 20 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
// }

// export default function TeamCard({ member }: TeamCardProps) {
//   const whatsappNumber = member.whatsapp.replace(/[^0-9]/g, '')

//   return (
//     <motion.div
//       variants={itemVariants}
//       className="bg-white rounded-2xl shadow-lg hover:shadow-xl overflow-hidden border border-gray-100 hover:border-primary/20 transition-all duration-300 hover:-translate-y-1 group"
//     >
//       {/* Image */}
//       <div className="relative h-80 w-full overflow-hidden bg-gray-300">
//         {member.imageUrl ? (
//           <Image
//             src={member.imageUrl}
//             alt={member.name}
//             fill
//             className="object-cover transition-transform duration-500 group-hover:scale-110"
//             unoptimized
//           />
//         ) : (
//           <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-400">
//             <i className="fas fa-user text-gray-500 text-4xl"></i>
//           </div>
//         )}

//         {/* Overlay */}
//         <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

//         {/* Contact Icons on Image */}
//         <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20">
//           <a
//             href={`tel:${member.phone}`}
//             className="w-12 h-12 bg-primary hover:bg-primary-dark text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-110"
//             aria-label="Call"
//           >
//             <i className="fas fa-phone"></i>
//           </a>
//           <a
//             href={`https://wa.me/${whatsappNumber}`}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="w-12 h-12 bg-green-600 hover:bg-green-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-110"
//             aria-label="WhatsApp"
//           >
//             <i className="fab fa-whatsapp"></i>
//           </a>
//           {member.email && (
//             <a
//               href={`mailto:${member.email}`}
//               className="w-12 h-12 bg-accent hover:bg-accent-dark text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-110"
//               aria-label="Email"
//             >
//               <i className="fas fa-envelope"></i>
//             </a>
//           )}
//         </div>
//       </div>

//       {/* Content */}
//       <div className="p-6 text-center">
//         <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{member.name}</h3>
//         <p className="text-gray-600 font-semibold mb-4 text-sm">{member.role}</p>

//         {/* Mobile Contact Icons */}
//         <div className="flex justify-center space-x-3 md:hidden">
//           <a href={`tel:${member.phone}`} className="text-primary hover:text-primary-dark text-lg" aria-label="Call">
//             <i className="fas fa-phone"></i>
//           </a>
//           <a href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:text-green-700 text-lg" aria-label="WhatsApp">
//             <i className="fab fa-whatsapp"></i>
//           </a>
//           {member.email && (
//             <a href={`mailto:${member.email}`} className="text-accent hover:text-accent-dark text-lg" aria-label="Email">
//               <i className="fas fa-envelope"></i>
//             </a>
//           )}
//         </div>
//       </div>
//     </motion.div>
//   )
// }

'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

interface TeamMember {
  id: string
  name: string
  arabicName: string
  role: string
  phone: string
  whatsapp: string
  facebook?: string | null
  imageUrl: string
}

interface TeamCardProps {
  member: TeamMember
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function TeamCard({ member }: TeamCardProps) {
  const whatsappNumber = member.whatsapp.replace(/[^0-9]/g, '')

  return (
    <motion.div
      variants={itemVariants}
      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg hover:shadow-xl overflow-hidden border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:-translate-y-1 group p-6 flex flex-col items-center text-center"
    >
      {/* Circular Image Container */}
      <div className="relative w-48 h-48 md:w-56 md:h-56 mb-6">
        {member.imageUrl ? (
          <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src={member.imageUrl}
              alt={member.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              unoptimized
            />
            {/* Image overlay on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-gray-400/10 via-transparent to-gray-300/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"></div>
          </div>
        ) : (
          <div className="w-full h-full rounded-full border-4 border-white shadow-lg flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <i className="fas fa-user text-gray-400 text-5xl"></i>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-grow w-full">
        <h3 className="text-xl font-bold text-gray-900 mb-1 transition-colors">
          {member.name}
        </h3>
        
        {/* Role */}
        <p className="text-gray-600 font-semibold mb-6 text-sm md:text-base">{member.role}</p>

        {/* Contact Buttons - Always visible below role */}
        <div className="flex justify-center space-x-4 mt-4">
          {/* Call Button - Subtle slate */}
          <a
            href={`tel:${member.phone}`}
            className="w-12 h-12 bg-gradient-to-br from-slate-500 to-slate-600 hover:from-slate-600 hover:to-slate-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110 active:scale-105"
            aria-label="Call"
          >
            <i className="fas fa-phone text-base"></i>
          </a>
          
          {/* WhatsApp Button - Subtle green */}
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110 active:scale-105"
            aria-label="WhatsApp"
          >
            <i className="fab fa-whatsapp text-base"></i>
          </a>
          
          {member.facebook && (
            <a
              href={member.facebook?.startsWith('http') ? member.facebook : `https://facebook.com/${member.facebook}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 bg-gradient-to-br from-sky-500 to-sky-600 hover:from-sky-600 hover:to-sky-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-sm hover:shadow-md hover:scale-110 active:scale-105"
              aria-label="Facebook"
            >
              <i className="fab fa-facebook-f text-base"></i>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}