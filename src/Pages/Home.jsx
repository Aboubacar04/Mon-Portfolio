import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

function Home() {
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

  const skills = [
    { name: 'JAVA', level: 90 },
    { name: 'JAVASCRIPT', level: 95 },
    { name: 'PHP', level: 85 },
    { name: 'SQL', level: 88 },
    { name: 'LARAVEL', level: 92 },
    { name: 'ANGULAR', level: 90 },
    { name: 'REACT', level: 87 },
    { name: 'SPRING BOOT', level: 85 },
    { name: 'MYSQL', level: 90 }
  ]

  const experiences = [
    {
      year: '2024',
      title: 'Développement site e-commerce',
      company: 'Projet de Mémoire - ISI',
      description: 'Conception et développement complet d\'une plateforme e-commerce avec Laravel et Angular',
      tags: ['Laravel', 'Angular', 'E-commerce']
    },
    {
      year: '2024',
      title: 'Stage Développement Frontend',
      company: 'BuurElec Consulting',
      description: 'Développement d\'un système de gestion RH avec focus sur l\'interface utilisateur',
      tags: ['Angular', 'Frontend', 'UI/UX']
    },
    {
      year: '2023',
      title: 'Système de Gestion de Stock',
      company: 'Biosen100',
      description: 'Application complète de gestion de stock avec suivi en temps réel',
      tags: ['Laravel', 'Angular', 'Stock']
    },
    {
      year: '2023',
      title: 'Application de Gestion Clients',
      company: 'Baye Fall Code',
      description: 'Intégration API REST et synchronisation de données en temps réel',
      tags: ['Laravel', 'API REST', 'Angular']
    }
  ]

  const services = [
    {
      number: '01',
      icon: '⚡',
      title: 'DÉVELOPPEMENT WEB',
      description: 'Création d\'applications web modernes et performantes avec les dernières technologies'
    },
    {
      number: '02',
      icon: '🔧',
      title: 'DÉVELOPPEMENT BACKEND',
      description: 'APIs REST robustes et sécurisées avec Laravel et Spring Boot'
    },
    {
      number: '03',
      icon: '✨',
      title: 'DÉVELOPPEMENT FRONTEND',
      description: 'Interfaces utilisateur élégantes et réactives avec Angular et React'
    },
    {
      number: '04',
      icon: '💾',
      title: 'BASE DE DONNÉES',
      description: 'Conception et optimisation de bases de données MySQL'
    }
  ]

  return (
    <div className="relative bg-black text-white overflow-hidden">
      
      {/* Curseur lumineux personnalisé */}
      <div 
        className="fixed w-96 h-96 rounded-full pointer-events-none z-50 opacity-15 blur-3xl transition-all duration-300"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%)',
          left: `${mousePosition.x * 3 + (typeof window !== 'undefined' ? window.innerWidth / 2 : 0)}px`,
          top: `${mousePosition.y * 3 + (typeof window !== 'undefined' ? window.innerHeight / 2 : 0)}px`,
          transform: 'translate(-50%, -50%)'
        }}
      ></div>

      {/* Grille animée multi-couches */}
      <div className="fixed inset-0 opacity-[0.02] pointer-events-none">
        <div 
          className="absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '100px 100px, 100px 100px, 20px 20px, 20px 20px',
            transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px) rotate(${scrollY * 0.01}deg)`
          }}
        ></div>
      </div>

      {/* Particules flottantes avancées */}
      <div className="fixed inset-0 pointer-events-none">
        {[...Array(50)].map((_, i) => (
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

      {/* ========== SECTION 1: HERO ========== */}
      <section 
        ref={el => sectionRefs.current[0] = el}
        id="hero"
        className="relative min-h-screen pt-20 pb-16 flex items-center"
      >
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            
            {/* Photo ultra sophistiquée */}
            <div 
              className={`relative w-full lg:w-5/12 transition-all duration-2000 ${
                isLoaded ? 'translate-x-0 opacity-100 scale-100' : '-translate-x-32 opacity-0 scale-95'
              }`}
            >
              <div className="relative group">
                <div 
                  className="absolute -inset-6 border border-white/10 transition-all duration-1000 group-hover:border-white/30"
                  style={{
                    transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px) rotate(${scrollY * 0.02}deg)`
                  }}
                ></div>
                
                <div 
                  className="absolute -inset-3 border border-white/20 transition-all duration-700"
                  style={{
                    transform: `translate(${mousePosition.x * -0.2}px, ${mousePosition.y * -0.2}px) rotate(${scrollY * -0.02}deg)`
                  }}
                ></div>

                <div className="absolute -inset-4 bg-white/5 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                
                <div 
                  className="relative overflow-hidden"
                  style={{
                    transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`
                  }}
                >
                  <img 
                    src="/images/image.jpg" 
                    alt="Aboubacar Sow"
                    className="w-full h-[380px] sm:h-[420px] lg:h-[480px] object-cover grayscale contrast-125 brightness-90 transition-all duration-700 group-hover:scale-105"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30"></div>
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20"></div>
                  
                  <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-scan"></div>
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-scan-reverse"></div>
                  
                  <div className="absolute bottom-6 left-6 right-6 backdrop-blur-2xl bg-black/60 border border-white/30 px-5 py-4 transform transition-all duration-500 group-hover:translate-y-[-8px]">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-[9px] tracking-[0.4em] text-white/50 mb-1">2025 PORTFOLIO</div>
                        <div className="text-sm tracking-[0.25em] text-white font-light">FULL STACK DEVELOPER</div>
                      </div>
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>

                {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((corner, i) => (
                  <div
                    key={corner}
                    className={`absolute ${corner.includes('top') ? 'top-0' : 'bottom-0'} ${corner.includes('left') ? 'left-0' : 'right-0'} w-8 h-8 border-white/40 transition-all duration-500 group-hover:w-12 group-hover:h-12 ${corner === 'top-left' ? 'border-t border-l' : ''} ${corner === 'top-right' ? 'border-t border-r' : ''} ${corner === 'bottom-left' ? 'border-b border-l' : ''} ${corner === 'bottom-right' ? 'border-b border-r' : ''}`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  ></div>
                ))}

                <div className="absolute -left-12 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent hidden lg:block"></div>
                <div className="absolute -right-12 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/20 to-transparent hidden lg:block"></div>
              </div>
            </div>

            {/* Contenu texte */}
            <div 
              className={`w-full lg:w-7/12 transition-all duration-2000 ${
                isLoaded ? 'translate-x-0 opacity-100' : 'translate-x-32 opacity-0'
              }`}
            >
              <div 
                className={`mb-8 transition-all duration-1000 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="inline-flex items-center gap-3 px-6 py-3 border border-white/20 backdrop-blur-sm relative overflow-hidden group">
                  <div className="absolute inset-0 bg-white/5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <span className="relative flex h-2 w-2 z-10">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  <span className="text-xs tracking-[0.3em] text-white/70 group-hover:text-white transition-colors z-10">
                    DISPONIBLE POUR MISSIONS
                  </span>
                </div>
              </div>

              <div className="mb-8 overflow-hidden">
                <h1 
                  className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight mb-2 transition-all duration-1500 delay-500 ${
                    isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}
                  style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}
                >
                  ABOUBACAR
                </h1>
              </div>
              
              <div className="overflow-hidden mb-8">
                <h1 
                  className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-[0.2em] transition-all duration-1500 delay-700 ${
                    isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}
                  style={{ textShadow: '0 0 40px rgba(255,255,255,0.1)' }}
                >
                  SOW
                </h1>
              </div>

              <div className="relative h-[1px] mb-8 overflow-hidden">
                <div className="absolute inset-0 bg-white/10"></div>
                <div 
                  className={`absolute inset-0 bg-gradient-to-r from-white via-white/50 to-transparent transition-all duration-2000 delay-900 ${
                    isLoaded ? 'translate-x-0' : '-translate-x-full'
                  }`}
                ></div>
              </div>

              <div 
                className={`mb-6 transition-all duration-1000 delay-1100 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="text-xl sm:text-2xl font-light tracking-[0.3em] text-white/80 mb-2">
                  DÉVELOPPEUR
                </div>
                <div className="text-lg sm:text-xl font-extralight tracking-[0.4em] text-white/60">
                  FULL STACK
                </div>
              </div>

              <p 
                className={`text-sm sm:text-base text-white/60 leading-relaxed mb-6 transition-all duration-1000 delay-1300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                Diplômé de l'<span className="text-white/80 relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-white/30">Institut Supérieur d'Informatique</span> de Dakar. 
                Passionné par la création d'expériences digitales exceptionnelles et le développement d'applications modernes.
              </p>

              <div 
                className={`flex items-center gap-2 mb-8 transition-all duration-1000 delay-1500 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <div className="relative">
                  <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="absolute inset-0 animate-ping opacity-20">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                  </div>
                </div>
                <span className="text-xs tracking-[0.35em] text-white/40 font-light">DAKAR, SÉNÉGAL</span>
              </div>

              <div 
                className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-1700 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <Link to="/projects" className="group relative overflow-hidden px-8 py-4 border border-white text-center">
                  <span className="relative z-10 text-xs tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                    VOIR PROJETS
                  </span>
                  <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                  <div className="absolute inset-0 border border-white/50 transform scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></div>
                </Link>

                <Link to="/contact" className="group relative px-8 py-4 border border-white/30 hover:border-white/60 transition-all text-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  <span className="relative z-10 text-xs tracking-[0.3em] text-white/70 group-hover:text-white transition-colors">
                    ME CONTACTER
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Séparateur */}
      <div className="relative h-32 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        <div className="relative flex items-center gap-4">
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full animate-pulse"></div>
          <div className="w-1 h-1 bg-white/50 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
          <div className="w-1 h-1 bg-white/50 rounded-full animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
        </div>
      </div>

      {/* ========== SECTION 2: SERVICES ========== */}
      <section ref={el => sectionRefs.current[1] = el} id="services" className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('services') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">CE QUE JE FAIS</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-4" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              EXPERTISE
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`group relative border border-white/10 hover:border-white/40 p-8 transition-all duration-700 ${visibleSections.has('services') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: `${index * 200}ms` }}>
                <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-white/20 group-hover:w-12 group-hover:h-12 transition-all duration-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-white/20 group-hover:w-12 group-hover:h-12 transition-all duration-500"></div>
                
                <div className="relative z-10 flex items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="relative w-16 h-16 flex items-center justify-center">
                      <div className="absolute inset-0 border border-white/20 rotate-45 group-hover:rotate-[135deg] transition-transform duration-700"></div>
                      <span className="text-2xl font-extralight text-white/30 group-hover:text-white/60 transition-colors relative z-10">
                        {service.number}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-500">
                      {service.icon}
                    </div>
                    <h3 className="text-lg tracking-[0.25em] text-white mb-4 font-light group-hover:tracking-[0.3em] transition-all">
                      {service.title}
                    </h3>
                    <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">
                      {service.description}
                    </p>
                  </div>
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

      {/* ========== SECTION 3: COMPÉTENCES ========== */}
      <section ref={el => sectionRefs.current[2] = el} id="skills" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">TECHNOLOGIES</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-4" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              COMPÉTENCES
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {skills.map((skill, index) => (
              <div key={index} className={`group transition-all duration-1000 ${visibleSections.has('skills') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="flex justify-between mb-3">
                  <span className="text-xs tracking-[0.2em] text-white/70 group-hover:text-white transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs text-white/40">{skill.level}%</span>
                </div>
                <div className="h-[2px] bg-white/10 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-white/40 animate-pulse"></div>
                  <div 
                    className={`absolute top-0 left-0 h-full bg-white transition-all duration-2000 ${visibleSections.has('skills') ? 'scale-x-100' : 'scale-x-0'}`}
                    style={{ 
                      width: `${skill.level}%`,
                      transformOrigin: 'left',
                      transitionDelay: `${index * 100 + 500}ms`
                    }}
                  ></div>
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

      {/* ========== SECTION 4: EXPÉRIENCES ========== */}
      <section ref={el => sectionRefs.current[3] = el} id="experiences" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('experiences') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">PARCOURS</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-4" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              EXPÉRIENCES
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>
          </div>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className={`group relative border-l-2 border-white/20 hover:border-white/40 pl-8 transition-all duration-500 ${visibleSections.has('experiences') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`} style={{ transitionDelay: `${index * 200}ms` }}>
                <div className="absolute -left-[9px] top-0 w-4 h-4 border-2 border-white/40 bg-black group-hover:bg-white group-hover:scale-125 transition-all duration-300"></div>
                
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4">
                  <div>
                    <div className="text-xs tracking-[0.3em] text-white/40 mb-2">{exp.year}</div>
                    <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white mb-2 group-hover:text-white/90 transition-colors">
                      {exp.title}
                    </h3>
                    <div className="text-sm tracking-[0.2em] text-white/60 mb-4">
                      {exp.company}
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-white/50 leading-relaxed mb-4">
                  {exp.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 text-[10px] tracking-[0.2em] text-white/30 border border-white/10 hover:border-white/30 hover:text-white/60 transition-all">
                      {tag}
                    </span>
                  ))}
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

      {/* ========== SECTION 5: FORMATION ========== */}
      <section ref={el => sectionRefs.current[4] = el} id="education" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-20 transition-all duration-1500 ${visibleSections.has('education') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="inline-block relative mb-6">
              <span className="text-xs tracking-[0.5em] text-white/40">ÉDUCATION</span>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            </div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-4" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              FORMATION
            </h2>
            <div className="flex items-center justify-center gap-3">
              <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
              <div className="w-2 h-2 border border-white/30 rotate-45"></div>
              <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
            </div>
          </div>

          <div className={`max-w-3xl mx-auto border border-white/20 p-8 sm:p-12 relative group transition-all duration-1000 ${visibleSections.has('education') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
            <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/20 transition-all duration-500"></div>
            <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-white/20 transition-all duration-500"></div>
            
            <div className="relative z-10 text-center">
              <div className="text-sm tracking-[0.3em] text-white/40 mb-4">2021 - 2024</div>
              <h3 className="text-2xl sm:text-3xl font-light tracking-wide text-white mb-4">
                Licence en Informatique
              </h3>
              <div className="text-lg tracking-[0.2em] text-white/70 mb-6">
                Institut Supérieur d'Informatique (ISI)
              </div>
              <div className="h-[1px] w-24 bg-white/20 mx-auto mb-6"></div>
              <p className="text-sm text-white/50 leading-relaxed">
                Spécialisation en développement web et bases de données. 
                Mémoire de fin d'études sur le développement d'une plateforme e-commerce complète.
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

      {/* ========== SECTION 6: STATS ========== */}
      <section ref={el => sectionRefs.current[5] = el} id="stats" className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid grid-cols-2 lg:grid-cols-4 gap-8 text-center transition-all duration-1500 ${visibleSections.has('stats') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            {[
              { number: '2024', label: 'DIPLOMÉ ISI', sub: 'Licence' },
              { number: '04+', label: 'PROJETS', sub: 'Majeurs' },
              { number: '09', label: 'TECHNOLOGIES', sub: 'Maîtrisées' },
              { number: '100%', label: 'ENGAGEMENT', sub: 'Qualité' }
            ].map((stat, index) => (
              <div key={index} className="group" style={{ transitionDelay: `${index * 100}ms` }}>
                <div className="text-5xl sm:text-6xl font-extralight mb-3 group-hover:scale-110 transition-transform duration-300">
                  {stat.number}
                </div>
                <div className="text-xs tracking-[0.3em] text-white/70 mb-1">
                  {stat.label}
                </div>
                <div className="text-[10px] tracking-[0.2em] text-white/40">
                  {stat.sub}
                </div>
                <div className="h-[1px] w-0 group-hover:w-full bg-white/30 mx-auto mt-4 transition-all duration-500"></div>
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

      {/* ========== SECTION 7: CTA FINAL ========== */}
      <section ref={el => sectionRefs.current[6] = el} id="cta" className="relative py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className={`transition-all duration-1500 ${visibleSections.has('cta') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-8" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
              UN PROJET EN TÊTE ?
            </h2>
            <p className="text-base sm:text-lg text-white/50 mb-12 leading-relaxed">
              Je suis disponible pour des missions freelance, des collaborations ou des opportunités d'emploi. 
              Discutons de votre projet !
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link to="/contact" className="group relative overflow-hidden px-12 py-5 border-2 border-white">
                <span className="relative z-10 text-sm tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                  COMMENÇONS
                </span>
                <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
              </Link>

              <a href="mailto:aboubacrisow99@gmail.com" className="group px-12 py-5 border border-white/20 hover:border-white/40 transition-all">
                <span className="text-sm tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">
                  EMAIL DIRECT
                </span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 pt-12 border-t border-white/10">
              <a href="mailto:aboubacrisow99@gmail.com" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>aboubacrisow99@gmail.com</span>
              </a>
              
              <a href="tel:+221773909890" className="flex items-center gap-3 text-white/40 hover:text-white transition-colors text-sm group">
                <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span>+221 77 390 98 90</span>
              </a>
            </div>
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
              © 2025 ABOUBACAR SOW — PORTFOLIO
            </p>
            <div className="flex items-center gap-4">
              <div className="w-1 h-1 bg-white/20 rounded-full"></div>
              <span className="text-[10px] tracking-[0.4em] text-white/20">CRAFTED WITH PASSION</span>
              <div className="w-1 h-1 bg-white/20 rounded-full"></div>
            </div>
          </div>
        </div>
      </footer>

      {/* Styles CSS */}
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

        @keyframes scan {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(480px);
            opacity: 0;
          }
        }

        @keyframes scan-reverse {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateY(-480px);
            opacity: 0;
          }
        }

        .animate-scan {
          animation: scan 3s ease-in-out infinite;
        }

        .animate-scan-reverse {
          animation: scan-reverse 3s ease-in-out infinite;
          animation-delay: 1.5s;
        }
      `}</style>
    </div>
  )
}

export default Home