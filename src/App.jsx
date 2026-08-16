import { useState, useEffect } from 'react'
import Navbar from './sections/navbar'
import Hero from './sections/hero'
import Achievement from './sections/achievement'
import About from './sections/about'
import VisionMission from './sections/vision-mission'
import OrganizationStructure from './sections/organization-structure'
import Programs from './sections/programs'
import Contact from './sections/contact'
import Footer from './sections/footer'
import Whatsapp from './sections/whatsapp-button'
import {useScrollAnimation} from './hooks/useScrollAnimation'
function App() {
      useScrollAnimation();
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    

  }, [darkMode])

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} transition-colors duration-300`}>
      
      {/* Navbar Section */}
 
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
    

      {/* Hero Section */}
      <section id="hero" className="relative overflow-hidden py-12 md:py-20">
        <Hero />
      </section>

      {/* Achievement Section */}
      <section id="achievement" className="py-12 md:py-16">
        <Achievement />
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-16">
        <About />
      </section>

      {/* Vision And Mission */}
      <section id="vision-mission" className="py-12 md:py-16">
        <VisionMission />
      </section>

      {/* Organization Structure */}
      <section id="organization-structure" className="py-12 md:py-16">
        <OrganizationStructure />
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-12 md:py-16">
        <Programs />
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-16">
        <Contact />
      </section>

      {/* Footer Section */}
      <section id="footer">
        <Footer />
      </section>
      {/* //whatsapp button */}
      <Whatsapp/>
    </div>
  )
}

export default App