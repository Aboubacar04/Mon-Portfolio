import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

function About() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const sectionRefs = useRef([])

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
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set([...prev, entry.target.id]))
          }
        })
      },
      { threshold: 0.1 }
    )

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    window.addEventListener('scroll', handleScroll)
    
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const values = [
    {
      icon: '🎯',
      title: 'EXCELLENCE',
      description: 'Viser la perfection dans chaque ligne de code et chaque pixel de design'
    },
    {
      icon: '🚀',
      title: 'INNOVATION',
      description: 'Adopter les dernières technologies et méthodologies de développement'
    },
    {
      icon: '🤝',
      title: 'COLLABORATION',
      description: 'Travailler en équipe pour créer des solutions qui dépassent les attentes'
    },
    {
      icon: '📚',
      title: 'APPRENTISSAGE',
      description: 'Apprendre continuellement et évoluer avec l\'industrie technologique'
    }
  ]

  const interests = [
    { name: 'DÉVELOPPEMENT WEB', icon: '💻' },
    { name: 'UI/UX DESIGN', icon: '🎨' },
    { name: 'ARCHITECTURE LOGICIELLE', icon: '🏗️' },
    { name: 'BASES DE DONNÉES', icon: '💾' },
    { name: 'API REST', icon: '🔌' },
    { name: 'CLOUD COMPUTING', icon: '☁️' },
    { name: 'SÉCURITÉ WEB', icon: '🔒' },
    { name: 'PERFORMANCE', icon: '⚡' }
  ]

  const tools = [
    { category: 'Frontend', items: ['Angular', 'React', 'TypeScript', 'Tailwind CSS'] },
    { category: 'Backend', items: ['Laravel', 'Spring Boot', 'Node.js', 'PHP'] },
    { category: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB'] },
    { category: 'Tools', items: ['Git', 'Docker', 'VS Code', 'Postman'] }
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
              <span className="text-xs tracking-[0.4em] text-white/60">À PROPOS</span>
            </div>

            {/* Titre principal */}
            <div className="mb-12 overflow-hidden">
              <h1 
                className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight transition-all duration-1500 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}
                style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}
              >
                QUI SUIS-JE ?
              </h1>
            </div>

            {/* Ligne décorative */}
            <div className="flex items-center justify-center gap-4 mb-16">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>

            {/* Photo alternative + intro */}
            <div 
              className={`max-w-4xl mx-auto transition-all duration-1500 delay-700 ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
            >
              <p className="text-lg sm:text-xl text-white/70 leading-relaxed mb-8">
                Développeur Full Stack passionné par la création d'expériences digitales exceptionnelles. 
                Diplômé de l'Institut Supérieur d'Informatique de Dakar avec une spécialisation en développement web moderne.
              </p>
              <p className="text-base sm:text-lg text-white/50 leading-relaxed">
                Je transforme des idées complexes en solutions élégantes et performantes, 
                en combinant créativité technique et rigueur professionnelle.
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

      {/* Section Mon Histoire */}
      <section ref={el => sectionRefs.current[0] = el} id="story" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('story') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">MON PARCOURS</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              MON HISTOIRE
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            <div className={`group border border-white/10 hover:border-white/30 p-8 transition-all duration-700 ${visibleSections.has('story') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              <h3 className="text-xl tracking-[0.2em] text-white mb-4 relative z-10">Le Début</h3>
              <p className="text-sm text-white/60 leading-relaxed relative z-10">
                Ma passion pour la technologie a commencé très tôt. Fasciné par la manière dont les applications web 
                transforment nos vies quotidiennes, j'ai décidé de poursuivre une formation en informatique à l'ISI de Dakar. 
                Cette décision a marqué le début d'un voyage extraordinaire dans le monde du développement.
              </p>
            </div>

            <div className={`group border border-white/10 hover:border-white/30 p-8 transition-all duration-700 ${visibleSections.has('story') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: '200ms' }}>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              <h3 className="text-xl tracking-[0.2em] text-white mb-4 relative z-10">La Formation</h3>
              <p className="text-sm text-white/60 leading-relaxed relative z-10">
                Pendant mes trois années à l'Institut Supérieur d'Informatique, j'ai acquis une solide base en développement 
                web, bases de données, et architecture logicielle. J'ai exploré diverses technologies comme Laravel, Angular, 
                React, et Spring Boot, me permettant de devenir polyvalent et adaptable.
              </p>
            </div>

            <div className={`group border border-white/10 hover:border-white/30 p-8 transition-all duration-700 ${visibleSections.has('story') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: '400ms' }}>
              <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              <h3 className="text-xl tracking-[0.2em] text-white mb-4 relative z-10">Aujourd'hui</h3>
              <p className="text-sm text-white/60 leading-relaxed relative z-10">
                Aujourd'hui, je suis un développeur Full Stack passionné, prêt à relever de nouveaux défis. 
                J'ai travaillé sur plusieurs projets majeurs incluant des plateformes e-commerce, des systèmes de gestion, 
                et des applications web complexes. Mon objectif est de continuer à apprendre, innover, et créer des solutions 
                qui ont un impact réel.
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

      {/* Section Valeurs */}
      <section ref={el => sectionRefs.current[1] = el} id="values" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('values') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">MES PRINCIPES</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              MES VALEURS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className={`group relative border border-white/10 hover:border-white/40 p-8 transition-all duration-700 ${visibleSections.has('values') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20 group-hover:w-12 group-hover:h-12 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20 group-hover:w-12 group-hover:h-12 transition-all duration-500"></div>
                
                <div className="relative z-10">
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">
                    {value.icon}
                  </div>
                  <h3 className="text-lg tracking-[0.25em] text-white mb-3 font-light">
                    {value.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                    {value.description}
                  </p>
                </div>
                
                <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-white via-white/50 to-transparent transition-all duration-1000"></div>
              </div>
            ))}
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

      {/* Section Intérêts */}
      <section ref={el => sectionRefs.current[2] = el} id="interests" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('interests') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">DOMAINES</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              CENTRES D'INTÉRÊT
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {interests.map((interest, index) => (
              <div
                key={index}
                className={`group relative px-6 py-4 border border-white/10 hover:border-white/30 transition-all duration-500 ${visibleSections.has('interests') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="absolute inset-0 bg-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                <div className="relative z-10 flex items-center gap-3">
                  <span className="text-2xl group-hover:scale-110 transition-transform duration-300">
                    {interest.icon}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-white/60 group-hover:text-white transition-colors">
                    {interest.name}
                  </span>
                </div>
              </div>
            ))}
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

      {/* Section Outils */}
      <section ref={el => sectionRefs.current[3] = el} id="tools" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('tools') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">STACK TECHNIQUE</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              OUTILS & TECHNOLOGIES
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {tools.map((tool, index) => (
              <div
                key={index}
                className={`group border border-white/10 hover:border-white/30 p-6 transition-all duration-700 ${visibleSections.has('tools') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                <h3 className="text-sm tracking-[0.3em] text-white/70 mb-4 relative z-10">
                  {tool.category}
                </h3>
                <ul className="space-y-2 relative z-10">
                  {tool.items.map((item, i) => (
                    <li key={i} className="text-xs text-white/50 group-hover:text-white/70 transition-colors">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-8" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
            TRAVAILLONS ENSEMBLE
          </h2>
          <p className="text-base sm:text-lg text-white/50 mb-12 leading-relaxed">
            Vous avez un projet en tête ? Discutons-en !
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="group relative overflow-hidden px-12 py-5 border-2 border-white">
              <span className="relative z-10 text-sm tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                ME CONTACTER
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </Link>

            <Link to="/projects" className="group px-12 py-5 border border-white/20 hover:border-white/40 transition-all">
              <span className="text-sm tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">
                VOIR MES PROJETS
              </span>
            </Link>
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

export default About