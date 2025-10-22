import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

function Projects() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [selectedFilter, setSelectedFilter] = useState('ALL')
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

  const projects = [
    {
      id: 1,
      title: 'KHADIJA STORE',
      year: '2024',
      category: 'FULLSTACK',
      tags: ['Spring Boot', 'Angular', 'MySQL', 'JWT'],
      description: 'Système complet de gestion de boutique en ligne avec gestion avancée des produits (tailles, modèles, couleurs), authentification sécurisée, et interface d\'administration moderne. Projet déployé en production.',
      features: [
        'Gestion complète des produits',
        'Gestion des tailles, modèles et couleurs',
        'Authentification JWT sécurisée',
        'Panel d\'administration complet',
        'Interface utilisateur moderne',
        'Déployé en production'
      ],
      tech: 'Spring Boot, Angular, MySQL, JWT, REST API',
      role: 'Développeur Full Stack - Projet Personnel',
      link: 'http://www.khadijastore.shop',
      deployed: true
    },
    {
      id: 2,
      title: 'PLATEFORME E-COMMERCE',
      year: '2024',
      category: 'FULLSTACK',
      tags: ['Laravel', 'Angular', 'MySQL', 'Stripe'],
      description: 'Développement complet d\'une plateforme e-commerce moderne avec système de paiement intégré, gestion de stock en temps réel, et interface utilisateur responsive.',
      features: [
        'Système d\'authentification sécurisé',
        'Panier d\'achat dynamique',
        'Paiement en ligne avec Stripe',
        'Panel d\'administration complet',
        'Gestion de stock automatisée',
        'Notifications en temps réel'
      ],
      tech: 'Laravel 10, Angular 16, MySQL, Tailwind CSS',
      role: 'Développeur Full Stack - Projet de Mémoire ISI'
    },
    {
      id: 3,
      title: 'SYSTÈME DE GESTION RH',
      year: '2024',
      category: 'FRONTEND',
      tags: ['Angular', 'TypeScript', 'Material UI', 'API REST'],
      description: 'Application de gestion des ressources humaines avec focus sur l\'expérience utilisateur. Interface moderne et intuitive pour gérer les employés, les congés, et les performances.',
      features: [
        'Gestion des employés',
        'Suivi des congés et absences',
        'Évaluation des performances',
        'Dashboard analytique',
        'Génération de rapports',
        'Interface responsive'
      ],
      tech: 'Angular, TypeScript, Material UI, RxJS',
      role: 'Développeur Frontend - Stage BuurElec Consulting'
    },
    {
      id: 4,
      title: 'APPLICATION GESTION DE STOCK',
      year: '2023',
      category: 'FULLSTACK',
      tags: ['Laravel', 'Angular', 'MySQL', 'Charts'],
      description: 'Solution complète pour la gestion de stock avec suivi en temps réel, alertes automatiques, et génération de rapports détaillés. Optimisation des processus d\'inventaire.',
      features: [
        'Suivi de stock en temps réel',
        'Alertes de stock faible',
        'Gestion des fournisseurs',
        'Historique des mouvements',
        'Rapports et statistiques',
        'Code-barres et scanning'
      ],
      tech: 'Laravel, Angular, MySQL, Chart.js',
      role: 'Développeur Full Stack - Biosen100'
    },
    {
      id: 5,
      title: 'PLATEFORME GESTION CLIENTS',
      year: '2023',
      category: 'BACKEND',
      tags: ['Laravel', 'API REST', 'PostgreSQL', 'JWT'],
      description: 'API REST robuste pour la gestion de clients avec authentification JWT, synchronisation de données, et intégration avec services tiers. Architecture scalable et sécurisée.',
      features: [
        'API REST complète',
        'Authentification JWT',
        'CRUD clients optimisé',
        'Synchronisation de données',
        'Intégrations tierces',
        'Documentation Swagger'
      ],
      tech: 'Laravel, PostgreSQL, Redis, JWT',
      role: 'Développeur Backend - Baye Fall Code'
    }
  ]

  const filters = ['ALL', 'FULLSTACK', 'FRONTEND', 'BACKEND']

  const filteredProjects = selectedFilter === 'ALL' 
    ? projects 
    : projects.filter(p => p.category === selectedFilter)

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
              <span className="text-xs tracking-[0.4em] text-white/60">PORTFOLIO</span>
            </div>

            {/* Titre principal */}
            <div className="mb-12 overflow-hidden">
              <h1 
                className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extralight tracking-tight transition-all duration-1500 delay-300 ${
                  isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                }`}
                style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}
              >
                MES PROJETS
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
                Découvrez mes réalisations récentes en développement web Full Stack.
              </p>
              <p className="text-base text-white/50">
                Chaque projet représente une opportunité d'innover et de créer des solutions impactantes.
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

      {/* Filtres */}
      <section className="relative py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center gap-4 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`group relative px-6 py-3 border transition-all duration-300 ${
                  selectedFilter === filter 
                    ? 'border-white bg-white text-black' 
                    : 'border-white/20 hover:border-white/40'
                }`}
              >
                <span className={`text-xs tracking-[0.3em] ${
                  selectedFilter === filter ? 'text-black' : 'text-white/60 group-hover:text-white'
                }`}>
                  {filter}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section Projets */}
      <section ref={el => sectionRefs.current[0] = el} id="projects" className="relative py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {filteredProjects.map((project, index) => (
              <div
                key={project.id}
                className={`group transition-all duration-1500 ${visibleSections.has('projects') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="border border-white/10 hover:border-white/30 p-8 sm:p-12 transition-all duration-700 relative">
                  {/* Effet de glow */}
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                  
                  {/* Coins décoratifs */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-white/20 group-hover:w-16 group-hover:h-16 transition-all duration-500"></div>
                  <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-white/20 group-hover:w-16 group-hover:h-16 transition-all duration-500"></div>
                  <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-white/20 group-hover:w-16 group-hover:h-16 transition-all duration-500"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-white/20 group-hover:w-16 group-hover:h-16 transition-all duration-500"></div>
                  
                  <div className="relative z-10">
                    {/* En-tête */}
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-8">
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <span className="text-xs tracking-[0.3em] text-white/40">{project.year}</span>
                          <span className="px-3 py-1 text-[10px] tracking-[0.25em] text-white/50 border border-white/20">
                            {project.category}
                          </span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wide text-white mb-4 group-hover:tracking-wider transition-all">
                          {project.title}
                        </h2>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-base text-white/60 leading-relaxed mb-8 max-w-3xl">
                      {project.description}
                    </p>

                    {/* Features en 2 colonnes */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {project.features.map((feature, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-white/40 rounded-full mt-2"></div>
                          <span className="text-sm text-white/50">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="mb-8">
                      <div className="text-xs tracking-[0.3em] text-white/40 mb-3">TECHNOLOGIES</div>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, i) => (
                          <span
                            key={i}
                            className="px-4 py-2 text-[10px] tracking-[0.2em] text-white/40 border border-white/10 hover:border-white/30 hover:text-white/70 transition-all"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Rôle */}
                    <div className="pt-6 border-t border-white/10">
                      <div className="text-xs tracking-[0.3em] text-white/40 mb-2">RÔLE</div>
                      <div className="text-sm text-white/60">{project.role}</div>
                    </div>

                    {/* Bouton Voir le projet (si déployé) */}
                    {project.link && (
                      <div className="pt-6 mt-6 border-t border-white/10">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative inline-flex items-center gap-3 px-8 py-4 border-2 border-white overflow-hidden transition-all duration-500 hover:gap-4"
                        >
                          <span className="relative z-10 text-xs tracking-[0.35em] text-white group-hover:text-black transition-colors duration-300">
                            VOIR LE PROJET
                          </span>
                          <svg 
                            className="relative z-10 w-4 h-4 text-white group-hover:text-black transition-all duration-300 group-hover:translate-x-1" 
                            fill="none" 
                            stroke="currentColor" 
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                          </svg>
                          {project.deployed && (
                            <span className="absolute top-2 right-2 flex h-2 w-2 z-10">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                          )}
                          <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                          <div className="absolute inset-0 border-2 border-white/50 transform scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-300"></div>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Ligne de progression */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full bg-gradient-to-r from-white via-white/50 to-transparent transition-all duration-1000"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-24 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {[
              { number: '05', label: 'PROJETS', sub: 'Complétés' },
              { number: '09', label: 'TECHNOLOGIES', sub: 'Utilisées' },
              { number: '03', label: 'ENTREPRISES', sub: 'Partenaires' },
              { number: '100%', label: 'SATISFACTION', sub: 'Client' }
            ].map((stat, index) => (
              <div key={index} className="group">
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

      {/* CTA Section */}
      <section className="relative py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-wider mb-8" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
            UN PROJET EN TÊTE ?
          </h2>
          <p className="text-base sm:text-lg text-white/50 mb-12 leading-relaxed">
            Discutons de votre prochain projet et créons quelque chose d'exceptionnel ensemble.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link to="/contact" className="group relative overflow-hidden px-12 py-5 border-2 border-white">
              <span className="relative z-10 text-sm tracking-[0.3em] text-white group-hover:text-black transition-colors duration-300">
                DISCUTONS
              </span>
              <div className="absolute inset-0 bg-white transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </Link>

            <Link to="/about" className="group px-12 py-5 border border-white/20 hover:border-white/40 transition-all">
              <span className="text-sm tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">
                EN SAVOIR PLUS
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

export default Projects