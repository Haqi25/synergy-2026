import Users from '../assets/users.png'
import Calendar from '../assets/calendar.png'
import Cup from '../assets/cup.png'
import Globe from '../assets/globe.png'

export default function StatCards() {
 const stats = [
  { id: 1, icon: Users, count: '550+', label: 'Members Aktif', animation: 'slide-in-left' },
  { id: 2, icon: Calendar, count: '24+', label: 'Program Kerja', animation: 'slide-in-down' },
  { id: 3, icon: Cup, count: '15+', label: 'Penghargaan', animation: 'slide-in-down' },
  { id: 4, icon: Globe, count: '3500+', label: 'Penerima Manfaat', animation: 'slide-in-right' },
]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((item) => (
        <div
          key={item.id}
          className={`p-6 rounded-2xl  shadow-xs hover:shadow-md transition-all duration-200 flex flex-col items-center justify-center text-center gap-2 ${item.animation}`}
        >
       
          <div className="w-10 h-10 flex items-center justify-center mb-1">
            <img className="w-8 h-8 object-contain" src={item.icon} alt={item.label} />
          </div>

      
          <p className="text-2xl font-bold font-[Inter]">
            {item.count}
          </p>

         
          <p className="text-sm font-medium font-[Inter]">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  )
}