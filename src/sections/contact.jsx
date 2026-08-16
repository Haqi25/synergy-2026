import { useState } from 'react'
import { LuMapPin, LuMail } from 'react-icons/lu'
import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal)
export default function Contact() {
    const [topic, setTopic] = useState('Fasilitas Kampus')
  const [message, setMessage] = useState('')

  const handleSubmitAspirasi = (e) => {
    e.preventDefault()
   
    console.log({ topic, message })
    setMessage('')
    MySwal.fire({
      title: 'Aspirasi Terkirim!',
      text: 'Terima kasih, aspirasi kamu berhasil dikirim dan akan segera diproses.',
      icon: 'success',
      confirmButtonText: 'Siap!',
      confirmButtonColor: '#2563EB', 
      customClass: {
        popup: 'rounded-2xl dark:bg-slate-800 dark:text-white', 
        title: 'dark:text-white',
        htmlContainer: 'dark:text-slate-300',
      },
    })

  
    e.target.reset()
  }

  return (
    <>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
       
          <div className="rounded-2xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-700/80 shadow-xs slide-in-left">
            <h3 className="text-2xl font-bold  mb-6">
              Aspirasi Anonim
            </h3>

            <form onSubmit={handleSubmitAspirasi} className="space-y-4">
       
              <div>
                <label className="block text-xs font-semibold  mb-2">
                  Topik
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border  border-slate-200 dark:border-slate-700  text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition"
                >
                  <option value="Fasilitas Kampus">Fasilitas Kampus</option>
                  <option value="Akademik & Kurikulum">Akademik & Kurikulum</option>
                  <option value="Kegiatan Himpunan">Kegiatan Himpunan</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

         
              <div>
                <label className="block text-xs font-semibold mb-2">
                  Pesan Anda
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sampaikan aspirasi Anda secara anonim..."
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-70  text-sm focus:outline-hidden focus:ring-2 focus:ring-blue-500 transition placeholder:text-slate-400"
                  required
                />
              </div>

      
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-lg bg-blue-600 hover:bg-blue-500 active:bg-blue-700 text-white font-semibold text-sm transition shadow-md shadow-blue-500/20 cursor-pointer"
              >
                Kirim Aspirasi
              </button>
            </form>
          </div>

          
          <div className="space-y-6 slide-in-right ">
            <h3 className="text-[24px] font-bold  font-[Plus Jakarta Sans]  font-semibold">
              Hubungi Kami
            </h3>

        
            <div className=" rounded-2xl p-6 border border-slate-200/80 dark:border-slate-700/80 space-y-4 ">
              <div className="flex items-start gap-4">
                <LuMapPin className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-1" />
                <span className="text-sm   hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer leading-relaxed">
                  Gedung Student Center, Lantai 2<br />
                  Universitas Teknologi, Jakarta
                </span>
              </div>

              <div className="flex items-center gap-4">
                <LuMail className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
                <a
                  href="mailto:contact@himasynergy.ac.id"
                  className="text-sm  hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  contact@himasynergy.ac.id
                </a>
              </div>
            </div>

           
            <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700 shadow-xs h-56">
              <iframe
                title="Lokasi Himpunan"
                src="https://maps.google.com/maps?q=Jakarta&t=&z=13&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 hover:grayscale-0 transition duration-300"
                loading="lazy"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </>
  )
}