import { useState } from 'react'

export default function StrukturOrganisasi() {
  const [activeTab, setActiveTab] = useState('Semua')

  const categories = ['Semua', 'BPH', 'PSDM', 'Humas', 'IPTEK']

  const members = [
    {
      id: 1,
      name: 'Budi Santoso',
      role: 'Ketua Himpunan',
      dept: 'BPH',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      animation : 'slide-in-left'
    },
    {
      id: 2,
      name: 'Siti Rahma',
      role: 'Wakil Ketua',
      dept: 'BPH',
      image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=400',
      animation: 'slide-in-down'
    },
    {
      id: 3,
      name: 'Andi Wijaya',
      role: 'Kepala Departemen',
      dept: 'IPTEK',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      animation : 'slide-in-down'
    },
    {
      id: 4,
      name: 'Nisa Putri',
      role: 'Kepala Departemen',
      dept: 'Humas',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      animation : 'slide-in-right'
    },
  ]

  const filteredMembers = activeTab === 'Semua' 
    ? members 
    : members.filter(member => member.dept === activeTab)

  return (
    
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
   
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 fade-in-section">
          <div>
            <h2 className="text-3xl font-bold tracking-tight   mb-2">
              Struktur Organisasi
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base">
              Kenali penggerak di balik kabinet Synergy 2026.
            </p>
          </div>

      
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition duration-200 ${
                  activeTab === category
                    ? 'bg-blue-600 text-white shadow-sm'
                    : ' bg-[#EDEEF0] text-[#434655] font-medium dark:text-slate-400 hover:bg-blue-400'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {filteredMembers.map((member) => (
            <div
              key={member.id}
              className={` rounded-2xl p-3 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition duration-200 ${member.animation}`}
            >
             
              <div className="relative mb-4">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-300"
                />
                
                <span className="absolute bottom-2 left-2 px-2.5 py-0.5 rounded-md bg-white/90 dark:bg-slate-900/90 text-[10px] font-semibold text-slate-600 dark:text-slate-300 uppercase tracking-wider backdrop-blur-xs">
                  {member.dept}
                </span>
              </div>

          
              <div className="px-1 pb-2">
                <h3 className="text-base font-bold   leading-snug">
                  {member.name}
                </h3>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                  {member.role}
                </p>
              </div>
            </div>
          ))}
        </div>

  
        <div className="text-center">
          <a
            href="#semua-pengurus"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-500 dark:text-blue-400 transition"
          >
            <span>Lihat Seluruh Pengurus</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>

      </div>
 
  )
}