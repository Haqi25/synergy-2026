import { FaArrowRight } from "react-icons/fa"
import { FaPlayCircle } from "react-icons/fa"
import logoSynergy from '../assets/Overlay+Border+Shadow+OverlayBlur.png'
export default function Hero() {   

    return (
        <>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 fade-in-section">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
      <div className="flex flex-col justify-center text-left">
        <h1 className="font-[Plus Jakarta Sans] font-bold text-[30px] md:text-[48px] ">MENGINSPIRASI,
        BERKARYA & BERDAMPAK
        BERSAMA <span className="text-[#2563EB]">HIMA</span>
        </h1>

        <p className="text-[18px] font-[Inter] font-normal">Bergabunglah dengan Synergy 2026. Kami berkomitmen untuk
membangun ekosistem mahasiswa yang inovatif, profesional, dan
inklusif demi kemajuan bersama.</p>
        {/* Tombol CTA */}
      <div className="mt-8 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center">
        <a
          href="#programs"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/25 transition duration-200"
        >
          <span>Jelajahi Prokerja</span>
          <FaArrowRight className="w-4 h-4" />
        </a>

        <a
          href="#video"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-sm sm:text-base border border-slate-200 dark:border-slate-700 transition duration-200"
        >
          <FaPlayCircle className="w-5 h-5 " />
          <span>Video Profil</span>
        </a>
      </div>

      </div>

     
      <div className="flex items-center justify-center">
      <div className="relative w-full max-w-lg lg:max-w-none">
     
        <div className="absolute -inset-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-2xl blur-xl opacity-20 dark:opacity-30"></div>
        
        <img
          src={logoSynergy}
          alt="Logo Synergy"
          className="relative w-full h-auto rounded-2xl shadow-xl object-cover border border-slate-200/50 dark:border-slate-700/50"
        />
      </div>
    </div>

    </div>

  </div>
        </>
    )
}