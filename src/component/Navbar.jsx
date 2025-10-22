import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  // Détection du scroll pour effet de navbar
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Fermer le menu mobile quand on change de page
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/', label: 'HOME', number: '01' },
    { path: '/about', label: 'ABOUT', number: '02' },
    { path: '/projects', label: 'PROJECTS', number: '03' },
    { path: '/blog', label: 'BLOG', number: '04' },
    { path: '/contact', label: 'CONTACT', number: '05' }
  ]

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled 
            ? 'bg-black/95 backdrop-blur-2xl border-b border-white/10 py-4' 
            : 'bg-black/80 backdrop-blur-xl py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Logo ultra-sophistiqué */}
            <Link 
              to="/" 
              className="group relative z-50"
            >
              <div className="flex items-center gap-3">
                {/* Icône géométrique animée - NOIR ET BLANC */}
                <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                  <div className="absolute inset-0 border border-white/30 rotate-45 transition-all duration-700 group-hover:rotate-[135deg] group-hover:border-white"></div>
                  <div className="absolute inset-2 border border-white/50 rotate-45 transition-all duration-500 group-hover:rotate-[225deg] group-hover:border-white"></div>
                  <div className="absolute inset-4 bg-white transition-all duration-300 group-hover:inset-3"></div>
                </div>
                
                {/* Nom avec effet - BLANC PUR */}
                <div className="hidden sm:block">
                  <div className="text-white font-light text-xl tracking-[0.3em] transition-all duration-300 group-hover:tracking-[0.4em]">
                    PORTFOLIO
                  </div>
                  <div className="text-white/40 text-xs tracking-[0.4em] font-extralight">
                    2025
                  </div>
                </div>
              </div>
            </Link>

            {/* Menu desktop - Ultra élégant NOIR ET BLANC */}
            <div className="hidden lg:flex items-center gap-8 xl:gap-12">
              {navLinks.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="group relative overflow-hidden"
                >
                  <div className="flex items-center gap-2">
                    {/* Numéro - BLANC */}
                    <span className="text-[10px] text-white/30 font-light tracking-wider transition-colors duration-300 group-hover:text-white">
                      {item.number}
                    </span>
                    
                    {/* Label - BLANC */}
                    <span className={`text-xs font-light tracking-[0.25em] transition-all duration-300 ${
                      isActive(item.path) 
                        ? 'text-white' 
                        : 'text-white/50 group-hover:text-white group-hover:tracking-[0.3em]'
                    }`}>
                      {item.label}
                    </span>
                  </div>
                  
                  {/* Barre de progression - BLANCHE */}
                  <div className="relative h-[1px] mt-2 bg-white/10">
                    <div 
                      className={`absolute left-0 top-0 h-full bg-white transition-all duration-500 ${
                        isActive(item.path) 
                          ? 'w-full' 
                          : 'w-0 group-hover:w-full'
                      }`}
                    ></div>
                  </div>
                </Link>
              ))}
            </div>

            {/* CTA Button Desktop - NOIR ET BLANC */}
            <Link
              to="/contact"
              className="hidden lg:block group relative overflow-hidden px-8 py-3 border border-white/20 hover:border-white transition-all duration-300"
            >
              <span className="relative z-10 text-xs tracking-[0.25em] text-white/80 group-hover:text-black transition-colors duration-300">
                HIRE ME
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </Link>

            {/* Menu Hamburger - BLANC */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden relative z-50 w-10 h-10 flex flex-col justify-center items-center gap-1.5"
              aria-label="Menu"
            >
              <span 
                className={`w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
              ></span>
              <span 
                className={`w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  isMenuOpen ? 'opacity-0' : ''
                }`}
              ></span>
              <span 
                className={`w-6 h-[1.5px] bg-white transition-all duration-300 ${
                  isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
              ></span>
            </button>
          </div>
        </div>
      </nav>

      {/* Menu Mobile Full-Screen - FOND NOIR PUR */}
      <div 
        className={`lg:hidden fixed inset-0 z-40 bg-black transition-all duration-700 ${
          isMenuOpen 
            ? 'opacity-100 pointer-events-auto' 
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {/* Grille animée en arrière-plan - BLANCHE */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="relative h-full flex flex-col justify-center items-center px-8">
          {navLinks.map((item, index) => (
            <Link
              key={item.path}
              to={item.path}
              className={`group relative mb-8 transition-all duration-500 ${
                isMenuOpen 
                  ? 'translate-y-0 opacity-100' 
                  : 'translate-y-10 opacity-0'
              }`}
              style={{
                transitionDelay: isMenuOpen ? `${index * 100}ms` : '0ms'
              }}
            >
              <div className="flex items-center gap-4">
                {/* Numéro - BLANC */}
                <span className="text-sm text-white/30 font-light tracking-wider">
                  {item.number}
                </span>
                
                {/* Label - BLANC */}
                <span className={`text-3xl sm:text-4xl font-extralight tracking-[0.2em] transition-all duration-300 ${
                  isActive(item.path)
                    ? 'text-white scale-110'
                    : 'text-white/60 group-hover:text-white group-hover:tracking-[0.3em]'
                }`}>
                  {item.label}
                </span>
              </div>
              
              {/* Ligne décorative - BLANCHE */}
              {isActive(item.path) && (
                <div className="absolute -left-8 top-1/2 w-4 h-[1px] bg-white"></div>
              )}
            </Link>
          ))}

          {/* Contact info en bas - BLANC */}
          <div className={`absolute bottom-12 left-8 right-8 transition-all duration-700 ${
            isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`} style={{ transitionDelay: '500ms' }}>
            <div className="flex flex-col gap-2 text-white/40 text-xs tracking-wider">
              <a href="mailto:aboubacrisow99@gmail.com" className="hover:text-white transition-colors">
                aboubacrisow99@gmail.com
              </a>
              <a href="tel:+221773909890" className="hover:text-white transition-colors">
                +221 77 390 98 90
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar