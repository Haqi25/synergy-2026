import { FaArrowRight } from "react-icons/fa"
import { FaPlayCircle } from "react-icons/fa"
import logoSynergy from '../assets/Overlay+Border+Shadow+OverlayBlur.png'
export default function Hero() {   

    return (
        <>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      <div className="flex flex-col justify-center text-left">
        <p className="font-[Plus Jakarta Sans] font-bold text-[30px] md:text-[48px] ">MENGINSPIRASI,
        BERKARYA & BERDAMPAK
        BERSAMA <span className="text-[#2563EB]">HIMA</span>
        </p>

        <p className="text-[18px] font-[Inter] font-normal">Bergabunglah dengan Synergy 2026. Kami berkomitmen untuk
membangun ekosistem mahasiswa yang inovatif, profesional, dan
inklusif demi kemajuan bersama.</p>
        <div className="mt-4 flex gap-4 ">
            <a href="" className="bg-[#2563EB] py-3 px-10 rounded-md text-[#EEEFFF] hover:bg-blue-800 transition duration-300 ease-in-out ">Jelajahi Prokerja 
            <FaArrowRight className="inline-block ml-2" />
            </a>
             <a href="" className="bg-[#F9F9FB] py-3 px-10 rounded-md text-[#1A1C1D] hover:bg-blue-800 transition duration-300 ease-in-out outline-2 outline-[#737686] "><FaPlayCircle className="inline-block mr-1 mb-1" />Video Profil
           
            </a>
        </div>

      </div>

     
      <div className="flex items-center justify-center">
       <img src={logoSynergy} alt="Logo Synergy" className="w-full h-auto rounded-lg shadow-lg" />
      </div>

    </div>

  </div>
        </>
    )
}