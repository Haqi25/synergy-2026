export default function Footer(){
    return(
        <>
       <footer className="w-full bg-slate-900 text-slate-300 border-t border-slate-800 py-8 sm:py-10 transition-colors duration-200 fade-in-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          
          
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Synergy 2026
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-400">
              © 2026 Student Association (HIMA). Synergy 2026 Theme.
            </p>
          </div>

      
          <nav className="flex flex-wrap justify-center md:justify-end items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-400">
            <a href="#privacy" className="hover:text-blue-400 transition-colors duration-150">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-blue-400 transition-colors duration-150">
              Terms of Service
            </a>
            <a href="#contact" className="hover:text-blue-400 transition-colors duration-150">
              Contact Us
            </a>
            <a href="#sitemap" className="hover:text-blue-400 transition-colors duration-150">
              Sitemap
            </a>
          </nav>

        </div>
      </div>
    </footer>
        </>
    )
}