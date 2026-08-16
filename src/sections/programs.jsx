import React, { useState } from 'react'

export default function Programs(){
    
     const [activeTab, setActiveTab] = useState('All')


  const prokerList = [
    {
      id: 1,
      title: 'Tech Symposium 2026',
      category: 'AKADEMIK',
      status: 'Finished',
      statusColor: 'bg-emerald-500/80 text-white',
      desc: 'Annual gathering of student developers and industry professionals sharing insights on...',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=500',
      animation : 'slide-in-left'
    },
    {
      id: 2,
      title: 'Desa Binaan: Smart Village',
      category: 'PENGABDIAN',
      status: 'Upcoming',
      statusColor: 'bg-amber-500/80 text-white',
      desc: 'Implementing basic IoT solutions for local farming communities to improve yield and...',
      image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=500',
      animation : 'slide-in-down'
    },
    {
      id: 3,
      title: 'Synergy Sports Week',
      category: 'NON-AKADEMIK',
      status: 'Finished',
      statusColor: 'bg-emerald-500/80 text-white',
      desc: 'Fostering camaraderie through inter-departmental sports competitions and e-...',
      image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=500',
      animation : 'slide-in-right'
    },
  ]

  const filteredProker = activeTab === 'All' 
    ? prokerList 
    : prokerList.filter((item) => item.category.toLowerCase().includes(activeTab.toLowerCase()))


    return (
        <>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-section">
                <h2 className="font-[Plus Jakarta Sans] font-bold text-[48px] text-center">Discover Our Initiatives</h2>
                <p className="font-[Inter] font-normal text-[18px] text-center">Explore the diverse range of academic, non-academic, and community service<br></br>
programs driven by HIMA Synergy 2026.</p>


       
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 fade-in-section">
          <h2 className=" sm:text-3xl font-semibold text-[24px] font-[Plus Jakarta Sans] ">
            Program Kerja & Kegiatan
          </h2>

          <div className="flex items-center gap-2">
            {['All', 'Akademik', 'Non-Akademik'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition duration-200 ${
                  activeTab === tab
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-[#E8E8EA] text-[#434655]  font-medium hover:bg-blue-400 '
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

    
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProker.map((item) => (
            <div
              key={item.id}
              className={` rounded-2xl p-3 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-md transition duration-200 flex flex-col justify-between ${item.animation}`}
            >
              <div>
           
                <div className="relative mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover rounded-xl"
                  />
                  <span
                    className={`absolute top-3 right-3 px-3 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${item.statusColor}`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="px-1">
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 tracking-wider uppercase mb-1 block">
                    {item.category}
                  </span>
                  <h3 className="text-[24px] font-[Plus Jakarta Sans] font-semibold  mb-2 leading-snug ">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[16px] font-[Inter]   leading-relaxed mb-4">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
        

        </>
    )
}