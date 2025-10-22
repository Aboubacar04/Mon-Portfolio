import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Contact() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [formStatus, setFormStatus] = useState(null)

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 50,
        y: (e.clientY / window.innerHeight - 0.5) * 50
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simuler l'envoi du formulaire
    setFormStatus('sending')
    setTimeout(() => {
      setFormStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setFormStatus(null), 5000)
    }, 2000)
  }

  const contactInfo = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'EMAIL',
      value: 'aboubacrisow99@gmail.com',
      link: 'mailto:aboubacrisow99@gmail.com'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'TÉLÉPHONE',
      value: '+221 77 390 98 90',
      link: 'tel:+221773909890'
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      label: 'LOCALISATION',
      value: 'Dakar, Sénégal',
      link: null
    }
  ]

  const availability = [
    { day: 'Lundi - Vendredi', hours: '09:00 - 18:00' },
    { day: 'Samedi', hours: '10:00 - 14:00' },
    { day: 'Dimanche', hours: 'Fermé' }
  ]

  return (
    <div className="relative bg-black text-white overflow-hidden">
      
      {/* Curseur lumineux */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none z-50 opacity-15 blur-3xl transition-all duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
          left: `${mousePosition.x * 3 + (typeof window !== 'undefined' ? window.innerWidth / 2 : 0)}px`,
          top: `${mousePosition.y * 3 + (typeof window !== 'undefined' ? window.innerHeight / 2 : 0)}px`,
          transform: 'translate(-50%, -50%)'
        }}
      ></div>

      {/* Grille animée */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)',
            backgroundSize: '100px 100px',
            transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px) rotate(${scrollY * 0.01}deg)`
          }}
        ></div>
      </div>

      {/* Particules */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(40)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 3 + 1}px`,
              height: `${Math.random() * 3 + 1}px`,
              background: `rgba(255, 255, 255, ${Math.random() * 0.3})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float-particle ${15 + Math.random() * 20}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`,
              boxShadow: `0 0 ${Math.random() * 10 + 5}px rgba(255,255,255,${Math.random() * 0.5})`
            }}
          ></div>
        ))}
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen pt-32 pb-16 flex items-center">
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-3 px-6 py-3 border border-white/20 mb-12 transition-all duration-1000 ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
              <span className="text-xs tracking-[0.4em] text-white/60">DISPONIBLE</span>
            </div>

            {/* Titre principal */}
            <div className="mb-12 overflow-hidden">
              <h1 
                className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight transition-all duration-1500 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}
                style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}
              >
                CONTACTEZ-MOI
              </h1>
            </div>

            {/* Ligne décorative */}
            <div className="flex items-center justify-center gap-4 mb-16">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>

            {/* Description */}
            <div 
              className={`max-w-3xl mx-auto transition-all duration-1500 delay-700 ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
            >
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-6">
                Une question ? Un projet ? Une collaboration ?
              </p>
              <p className="text-base text-white/50">
                N'hésitez pas à me contacter. Je réponds généralement sous 24 heures.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Séparateur */}
      <div className="relative h-32 flex items-center justify-center">
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full animate-pulse"></div>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
        </div>
      </div>

      {/* Section Contact */}
      <section className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Formulaire */}
            <div className={`transition-all duration-1500 ${isLoaded ? 'translate-x-0 opacity-100' : '-translate-x-12 opacity-0'}`}>
              <div className="border border-white/10 p-8 sm:p-10 relative group">
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                
                <div className="relative z-10">
                  <h2 className="text-2xl sm:text-3xl font-extralight tracking-wide mb-8">
                    ENVOYEZ UN MESSAGE
                  </h2>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Nom */}
                    <div className="group">
                      <label className="block text-xs tracking-[0.3em] text-white/50 mb-3">
                        NOM COMPLET
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border border-white/10 focus:border-white/40 px-4 py-3 text-white text-sm transition-all duration-300 focus:outline-none"
                        placeholder="Votre nom"
                      />
                    </div>

                    {/* Email */}
                    <div className="group">
                      <label className="block text-xs tracking-[0.3em] text-white/50 mb-3">
                        EMAIL
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border border-white/10 focus:border-white/40 px-4 py-3 text-white text-sm transition-all duration-300 focus:outline-none"
                        placeholder="votre@email.com"
                      />
                    </div>

                    {/* Sujet */}
                    <div className="group">
                      <label className="block text-xs tracking-[0.3em] text-white/50 mb-3">
                        SUJET
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-transparent border border-white/10 focus:border-white/40 px-4 py-3 text-white text-sm transition-all duration-300 focus:outline-none"
                        placeholder="Sujet du message"
                      />
                    </div>

                    {/* Message */}
                    <div className="group">
                      <label className="block text-xs tracking-[0.3em] text-white/50 mb-3">
                        MESSAGE
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full bg-transparent border border-white/10 focus:border-white/40 px-4 py-3 text-white text-sm transition-all duration-300 focus:outline-none resize-none"
                        placeholder="Votre message..."
                      ></textarea>
                    </div>

                    {/* Bouton Submit */}
                    <button
                      type="submit"
                      disabled={formStatus === 'sending'}
                      className="group relative overflow-hidden w-full px-8 py-4 border border-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <span className="relative z-10 text-xs tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                        {formStatus === 'sending' ? 'ENVOI...' : 'ENVOYER'}
                      </span>
                      <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                    </button>

                    {/* Message de succès */}
                    {formStatus === 'success' && (
                      <div className="border border-white/30 p-4 bg-white/5">
                        <p className="text-sm text-white/70 text-center">
                          ✓ Message envoyé avec succès !
                        </p>
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>

            {/* Informations de contact */}
            <div className={`space-y-8 transition-all duration-1500 delay-300 ${isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'}`}>
              
              {/* Cartes de contact */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div
                    key={index}
                    className="group border border-white/10 hover:border-white/30 p-6 transition-all duration-500"
                  >
                    <div className="flex items-start gap-4">
                      <div className="text-white/40 group-hover:text-white transition-colors group-hover:scale-110 transition-transform duration-300">
                        {info.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs tracking-[0.3em] text-white/40 mb-2">
                          {info.label}
                        </div>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-sm text-white/70 hover:text-white transition-colors"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <div className="text-sm text-white/70">
                            {info.value}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Disponibilité */}
              <div className="border border-white/10 p-6">
                <h3 className="text-lg tracking-[0.25em] text-white mb-6 font-light">
                  DISPONIBILITÉ
                </h3>
                <div className="space-y-3">
                  {availability.map((slot, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="text-xs text-white/50">{slot.day}</span>
                      <span className="text-xs text-white/70">{slot.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Réseaux sociaux / Liens rapides */}
              <div className="border border-white/10 p-6">
                <h3 className="text-lg tracking-[0.25em] text-white mb-6 font-light">
                  LIENS RAPIDES
                </h3>
                <div className="space-y-3">
                  <Link
                    to="/projects"
                    className="flex items-center gap-3 text-xs text-white/50 hover:text-white transition-colors group"
                  >
                    <span className="w-1 h-1 bg-white/50 rounded-full group-hover:scale-150 transition-transform"></span>
                    Voir mes projets
                  </Link>
                  <Link
                    to="/about"
                    className="flex items-center gap-3 text-xs text-white/50 hover:text-white transition-colors group"
                  >
                    <span className="w-1 h-1 bg-white/50 rounded-full group-hover:scale-150 transition-transform"></span>
                    En savoir plus sur moi
                  </Link>
                  <a
                    href="#"
                    className="flex items-center gap-3 text-xs text-white/50 hover:text-white transition-colors group"
                  >
                    <span className="w-1 h-1 bg-white/50 rounded-full group-hover:scale-150 transition-transform"></span>
                    Télécharger mon CV
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wider mb-6" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
            PRÊT À DÉMARRER ?
          </h2>
          <p className="text-base text-white/50 mb-12">
            Transformons vos idées en réalité.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="mailto:aboubacrisow99@gmail.com"
              className="group relative overflow-hidden px-12 py-5 border-2 border-white"
            >
              <span className="relative z-10 text-sm tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                EMAIL DIRECT
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </a>

            <a
              href="tel:+221773909890"
              className="group px-12 py-5 border border-white/20 hover:border-white/40 transition-all"
            >
              <span className="text-sm tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">
                APPELER
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/20"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/20"></div>
            </div>
            <p className="text-xs tracking-[0.3em] text-white/30">
              © 2025 ABOUBACAR SOW
            </p>
          </div>
        </div>
      </footer>

      {/* Styles */}
      <style jsx>{`
        @keyframes float-particle {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(-100vh) translateX(50px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}

export default Contact