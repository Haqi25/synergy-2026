import { useState, useEffect } from 'react'
import { LuMenu, LuX, LuSun, LuMoon } from 'react-icons/lu'

export default function Navbar({ darkMode, setDarkMode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  
  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Organizations', href: '#organization-structure', id: 'organization-structure' },
    { name: 'Programs', href: '#programs', id: 'programs' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]
  useEffect(() => {
    const handleScroll = () => {
    
      const scrollPosition = window.scrollY + 100

    
      const sectionMapping = {
        'hero': 'about',
        'achievement': 'about',
        'about': 'about',
        'vision-mission': 'organization-structure',
        'organization-structure': 'organization-structure',
        'programs': 'programs',
        'contact': 'contact',
        'footer': 'contact',
      }


      const sections = document.querySelectorAll('section[id]')

      sections.forEach((section) => {
        const sectionTop = section.offsetTop
        const sectionHeight = section.offsetHeight
        const sectionId = section.getAttribute('id')

        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          const targetNavId = sectionMapping[sectionId] || sectionId
          setActiveSection(targetNavId)
        }
      })
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  return (
    <header className="sticky top-0 z-50  backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          
          <a href="#" className="text-xl sm:text-2xl font-bold text-blue-600 dark:text-blue-500 tracking-tight">
            Synergy 2026
          </a>

        
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition ${
                    isActive
                      ? 'text-blue-600 dark:text-blue-400 font-bold underline underline-offset-8 decoration-2'
                      : ' hover:text-blue-600 dark:hover:text-blue-400'
                  }`}
                >
                  {link.name}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg  text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <LuSun className="w-5 h-5 text-amber-400" /> : <LuMoon className="w-5 h-5 text-black " />}
            </button>
          
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg md:hidden text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 transition"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <LuX className="w-6 h-6" /> : <LuMenu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

    
      {isMobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800  px-4 pt-2 pb-4 space-y-1 transition-all">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id
            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                className={`block px-4 py-2.5 text-base font-medium rounded-lg transition ${
                  isActive
                    ? 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 font-bold border-l-4 border-blue-600 dark:border-blue-400'
                    : ' hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {link.name}
              </a>
            )
          })}
        </div>
      )}
    </header>
  )
}