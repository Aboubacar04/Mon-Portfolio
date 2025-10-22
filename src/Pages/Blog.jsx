import { useEffect, useState, useRef } from 'react'
import { Link } from 'react-router-dom'

function Blog() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isLoaded, setIsLoaded] = useState(false)
  const [scrollY, setScrollY] = useState(0)
  const [visibleSections, setVisibleSections] = useState(new Set())
  const [selectedFilter, setSelectedFilter] = useState('TOUS')
  const [expandedArticle, setExpandedArticle] = useState(null) // 🆕 Article ouvert
  const sectionRefs = useRef([])

  useEffect(() => {
    setTimeout(() => setIsLoaded(true), 100)
  }, [])

  // 🆕 Scroll en haut quand un article s'ouvre
  useEffect(() => {
    if (expandedArticle) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [expandedArticle])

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

  const articles = [
    {
      id: 1,
      title: 'Architecture d\'une Application E-commerce avec Laravel et Angular',
      slug: 'architecture-ecommerce-laravel-angular',
      category: 'FULLSTACK',
      date: '15 Janvier 2025',
      readTime: '8 min',
      excerpt: 'Découvrez comment structurer une application e-commerce moderne en combinant la puissance de Laravel pour le backend et la réactivité d\'Angular pour le frontend. Nous explorons l\'architecture, les patterns et les meilleures pratiques.',
      tags: ['Laravel', 'Angular', 'E-commerce', 'Architecture'],
      featured: true
    },
    {
      id: 2,
      title: 'Sécuriser votre API REST avec JWT et Spring Boot',
      slug: 'securiser-api-jwt-spring-boot',
      category: 'BACKEND',
      date: '10 Janvier 2025',
      readTime: '6 min',
      excerpt: 'Guide complet sur l\'implémentation de l\'authentification JWT avec Spring Boot. Apprenez à sécuriser vos endpoints, gérer les tokens et implémenter un système de refresh token robuste.',
      tags: ['Spring Boot', 'JWT', 'Sécurité', 'API REST'],
      featured: true
    },
    {
      id: 3,
      title: 'Gestion d\'État Avancée avec RxJS dans Angular',
      slug: 'gestion-etat-rxjs-angular',
      category: 'FRONTEND',
      date: '5 Janvier 2025',
      readTime: '7 min',
      excerpt: 'RxJS est au cœur d\'Angular. Maîtrisez les opérateurs, les subjects et les patterns pour gérer l\'état de vos applications de manière élégante et performante.',
      tags: ['Angular', 'RxJS', 'State Management', 'TypeScript'],
      featured: false
    },
    {
      id: 4,
      title: 'Optimisation de Requêtes MySQL : De 2s à 50ms',
      slug: 'optimisation-requetes-mysql',
      category: 'BACKEND',
      date: '28 Décembre 2024',
      readTime: '10 min',
      excerpt: 'Techniques avancées d\'optimisation MySQL : indexation intelligente, requêtes N+1, analyse EXPLAIN, et stratégies de cache. Cas pratiques avec Laravel Eloquent.',
      tags: ['MySQL', 'Optimisation', 'Performance', 'Database'],
      featured: false
    },
    {
      id: 5,
      title: 'Déployer une Application Full Stack sur un VPS',
      slug: 'deployer-fullstack-vps',
      category: 'DEVOPS',
      date: '20 Décembre 2024',
      readTime: '12 min',
      excerpt: 'Guide pas à pas pour déployer votre application Spring Boot/Angular ou Laravel/Angular sur un VPS. Configuration Nginx, SSL, CI/CD avec GitHub Actions.',
      tags: ['DevOps', 'Déploiement', 'Nginx', 'VPS'],
      featured: true
    },
    {
      id: 6,
      title: 'Créer une API REST Complète avec Laravel 10',
      slug: 'api-rest-laravel-10',
      category: 'BACKEND',
      date: '15 Décembre 2024',
      readTime: '9 min',
      excerpt: 'De zéro à production : construisez une API REST professionnelle avec Laravel 10. Authentification, validation, versioning, documentation Swagger et tests automatisés.',
      tags: ['Laravel', 'API REST', 'Backend', 'PHP'],
      featured: false
    },
    {
      id: 7,
      title: 'Clean Code en TypeScript : Principes SOLID',
      slug: 'clean-code-typescript-solid',
      category: 'FRONTEND',
      date: '8 Décembre 2024',
      readTime: '11 min',
      excerpt: 'Appliquez les principes SOLID à vos projets TypeScript et Angular. Exemples concrets, refactoring et patterns pour un code maintenable et testable.',
      tags: ['TypeScript', 'Clean Code', 'SOLID', 'Best Practices'],
      featured: false
    },
    {
      id: 8,
      title: 'Retour d\'Expérience : Khadija Store en Production',
      slug: 'retour-experience-khadija-store',
      category: 'FULLSTACK',
      date: '1 Décembre 2024',
      readTime: '8 min',
      excerpt: 'Les défis techniques et les leçons apprises lors du développement et du déploiement de Khadija Store. Architecture, choix techniques, et résolution de problèmes réels.',
      tags: ['Spring Boot', 'Angular', 'Retour d\'expérience', 'Production'],
      featured: true
    }
  ]

  // 🆕 CONTENU COMPLET DES ARTICLES
  const articleContents = {
    'architecture-ecommerce-laravel-angular': {
      introduction: "Dans le développement d'applications e-commerce modernes, le choix de l'architecture et des technologies est crucial pour garantir scalabilité, performance et maintenabilité. La combinaison de Laravel pour le backend et Angular pour le frontend représente une solution robuste qui a fait ses preuves dans de nombreux projets de production.",
      sections: [
        {
          title: "1. Architecture Backend avec Laravel",
          content: "Laravel offre une structure MVC élégante qui facilite l'organisation du code backend. Pour une application e-commerce, nous structurons notre API autour de plusieurs modules clés : gestion des produits, système de panier, traitement des commandes, et gestion des utilisateurs. L'utilisation des Services et Repositories permet de séparer la logique métier de l'accès aux données, rendant le code testable et maintenable. Les Resources Laravel transforment les modèles Eloquent en réponses JSON structurées, offrant un contrôle précis sur les données exposées à l'API."
        },
        {
          title: "2. Architecture Frontend avec Angular",
          content: "Angular brille par son architecture modulaire et ses outils robustes. Nous organisons l'application en feature modules (produits, panier, commandes) et shared modules (composants réutilisables, services communs). L'utilisation de RxJS pour la gestion d'état permet de créer une expérience utilisateur fluide et réactive. Les Guards protègent les routes sensibles, tandis que les Interceptors gèrent uniformément l'authentification et les erreurs HTTP. Le lazy loading des modules optimise les temps de chargement initiaux."
        },
        {
          title: "3. Communication API et Authentification",
          content: "La communication entre Angular et Laravel se fait via une API REST sécurisée. Nous implémentons l'authentification JWT avec un système de refresh token pour maintenir les sessions utilisateur de manière sécurisée. Les requêtes sont interceptées côté Angular pour ajouter automatiquement le token d'authentification. Laravel Sanctum ou Passport peuvent être utilisés selon les besoins spécifiques du projet. La validation des données est effectuée des deux côtés pour garantir l'intégrité."
        },
        {
          title: "4. Gestion du Panier et des Commandes",
          content: "Le système de panier combine stockage local (LocalStorage) pour la persistance côté client et synchronisation avec le backend pour les utilisateurs authentifiés. Les webhooks Stripe ou PayPal sont intégrés pour le traitement des paiements. Le système de commandes utilise des transactions de base de données pour garantir la cohérence des données. Les notifications en temps réel via Laravel Echo et WebSockets informent les utilisateurs de l'état de leurs commandes."
        },
        {
          title: "5. Performance et Optimisation",
          content: "Les performances sont optimisées à plusieurs niveaux : cache Redis pour les données fréquemment accédées, optimisation des requêtes Eloquent avec eager loading, pagination des listes de produits, et lazy loading des images. Côté Angular, nous utilisons OnPush change detection, virtual scrolling pour les longues listes, et le build en mode production avec optimisations AOT. Les CDN servent les assets statiques pour réduire la latence."
        },
        {
          title: "6. Tests et Déploiement",
          content: "Une couverture de tests complète garantit la fiabilité : tests unitaires avec PHPUnit pour Laravel et Jasmine/Karma pour Angular, tests d'intégration pour les endpoints API, et tests E2E avec Cypress. Le déploiement s'effectue via CI/CD avec GitHub Actions : build automatique, exécution des tests, et déploiement sur un VPS ou service cloud. Les migrations de base de données sont versionnées et exécutées automatiquement."
        }
      ],
      conclusion: "L'architecture Laravel/Angular pour une application e-commerce offre un équilibre parfait entre robustesse backend et expérience utilisateur moderne. Cette stack permet de créer des applications scalables, maintenables et performantes. Les défis principaux résident dans la gestion de l'état côté frontend et l'optimisation des performances, mais les outils et patterns disponibles facilitent grandement leur résolution. Cette architecture a été éprouvée dans de nombreux projets de production et continue de démontrer sa pertinence."
    },
    
    'securiser-api-jwt-spring-boot': {
      introduction: "La sécurité est un aspect fondamental de toute application moderne. JSON Web Tokens (JWT) offrent une solution élégante pour l'authentification stateless dans les API REST. Spring Security, couplé à JWT, permet de créer un système d'authentification robuste et scalable.",
      sections: [
        {
          title: "1. Comprendre JWT et son Fonctionnement",
          content: "Un JWT est composé de trois parties : header, payload et signature. Le header contient le type de token et l'algorithme de signature. Le payload contient les claims (informations sur l'utilisateur). La signature garantit l'intégrité du token. Contrairement aux sessions traditionnelles, JWT est stateless : le serveur n'a pas besoin de stocker les sessions. Chaque requête contient toutes les informations nécessaires à l'authentification. Cette approche facilite le scaling horizontal et réduit la charge serveur."
        },
        {
          title: "2. Configuration de Spring Security",
          content: "Spring Security fournit une architecture de filtres pour sécuriser les endpoints. Nous configurons un filtre personnalisé qui intercepte chaque requête et valide le JWT. La configuration commence par désactiver CSRF (non nécessaire pour les API stateless) et configurer la politique de session en STATELESS. Nous définissons ensuite les endpoints publics (login, register) et les endpoints protégés. La classe SecurityFilterChain permet une configuration fluide et typée."
        },
        {
          title: "3. Génération et Validation des Tokens",
          content: "La génération de JWT utilise la bibliothèque jjwt. Nous créons un JwtUtil service qui génère des tokens avec une durée de vie configurable (typiquement 1 heure pour l'access token). Les claims incluent le username, les roles, et des informations supplémentaires selon les besoins. La validation vérifie la signature, la date d'expiration, et extrait les informations de l'utilisateur. Le secret utilisé pour signer les tokens doit être robuste et stocké de manière sécurisée (variables d'environnement, vault)."
        },
        {
          title: "4. Système de Refresh Token",
          content: "Les access tokens ayant une durée de vie courte pour limiter les risques, nous implémentons un système de refresh token. Le refresh token a une durée de vie plus longue (7-30 jours) et est stocké de manière sécurisée côté client (httpOnly cookie). Un endpoint dédié permet d'obtenir un nouveau access token en présentant un refresh token valide. Les refresh tokens sont stockés en base de données pour permettre leur révocation. Cette approche équilibre sécurité et expérience utilisateur."
        },
        {
          title: "5. Gestion des Rôles et Permissions",
          content: "Spring Security intègre naturellement la gestion des autorités (roles et permissions). Nous définissons les roles dans une table dédiée (USER, ADMIN, MANAGER). Les annotations @PreAuthorize sur les méthodes de controller permettent de restreindre l'accès basé sur les roles. Le payload JWT contient les roles de l'utilisateur, évitant une requête base de données à chaque appel API. Pour des besoins complexes, nous implémentons des permissions granulaires avec un système RBAC (Role-Based Access Control)."
        },
        {
          title: "6. Sécurité Avancée et Bonnes Pratiques",
          content: "Au-delà de l'implémentation basique, plusieurs mesures renforcent la sécurité : rotation régulière des secrets de signature, blacklist des tokens compromis, limitation du taux de requêtes (rate limiting), logs détaillés des tentatives d'authentification, utilisation de HTTPS obligatoire, et headers de sécurité (CORS configuré strictement, X-Frame-Options, Content-Security-Policy). Les mots de passe sont hashés avec BCrypt et salés. Les tokens ne contiennent jamais d'informations sensibles en clair."
        }
      ],
      conclusion: "L'authentification JWT avec Spring Boot offre une solution moderne, scalable et sécurisée pour les API REST. La combinaison de access tokens et refresh tokens équilibre sécurité et expérience utilisateur. Spring Security fournit un framework robuste qui, bien configuré, protège efficacement les applications. La vigilance sur les bonnes pratiques de sécurité et la mise à jour régulière des dépendances restent essentielles pour maintenir un niveau de sécurité optimal."
    },

    'gestion-etat-rxjs-angular': {
      introduction: "RxJS (Reactive Extensions for JavaScript) est au cœur du framework Angular. Cette bibliothèque de programmation réactive transforme la manière dont nous gérons les flux de données asynchrones et l'état des applications. Maîtriser RxJS est essentiel pour créer des applications Angular performantes et maintenables.",
      sections: [
        {
          title: "1. Les Fondamentaux de RxJS",
          content: "RxJS repose sur le pattern Observable. Un Observable est un flux de données dans le temps auquel on peut souscrire pour recevoir les valeurs émises. Contrairement aux Promises qui émettent une seule valeur, les Observables peuvent émettre plusieurs valeurs. Les opérateurs RxJS permettent de transformer, filtrer et combiner ces flux. Les concepts clés incluent : hot vs cold observables, subscription et unsubscription, et la gestion du cycle de vie. La compréhension de ces fondamentaux est cruciale avant d'aborder des patterns plus avancés."
        },
        {
          title: "2. Les Subjects pour la Communication",
          content: "Les Subjects sont des observables spéciaux qui peuvent à la fois émettre et recevoir des valeurs. Ils servent de pont entre le code impératif et réactif. Le BehaviorSubject stocke la dernière valeur émise et la fournit immédiatement aux nouveaux subscribers. Le ReplaySubject garde un historique des N dernières valeurs. L'AsyncSubject n'émet que la dernière valeur au moment du complete. Ces différents types de subjects répondent à des besoins spécifiques en gestion d'état. Par exemple, un BehaviorSubject est parfait pour gérer l'état de connexion d'un utilisateur."
        },
        {
          title: "3. Opérateurs Essentiels",
          content: "Les opérateurs RxJS se divisent en plusieurs catégories. Les opérateurs de transformation (map, switchMap, mergeMap, concatMap) modifient les valeurs émises. Les opérateurs de filtrage (filter, debounceTime, distinctUntilChanged) contrôlent quelles valeurs sont propagées. Les opérateurs de combinaison (combineLatest, forkJoin, zip) assemblent plusieurs observables. Choisir le bon opérateur impacte directement les performances. Par exemple, switchMap cancelle les requêtes en cours lors d'une nouvelle émission, idéal pour les recherches autocomplete."
        },
        {
          title: "4. Pattern Service avec RxJS",
          content: "Dans Angular, les services utilisent RxJS pour exposer les données. Un pattern courant est de créer un service d'état avec des BehaviorSubjects privés et des observables publics. Les méthodes du service modifient les subjects, tandis que les composants s'abonnent aux observables. Ce pattern garantit l'encapsulation : les composants ne peuvent pas modifier directement l'état. La méthode select permet d'exposer des vues spécifiques de l'état. Les selectors peuvent être mémoïsés pour optimiser les recalculs."
        },
        {
          title: "5. Gestion des Erreurs et Retry",
          content: "La gestion d'erreurs robuste est cruciale dans les applications réactives. L'opérateur catchError intercepte les erreurs et permet de les gérer ou de renvoyer une valeur de fallback. L'opérateur retry tente automatiquement de réexécuter l'observable en cas d'erreur, utile pour les requêtes réseau transitoirement échouées. RetryWhen offre un contrôle plus fin avec une logique de backoff exponentiel. L'opérateur finalize s'exécute toujours, que l'observable complète avec succès ou erreur, parfait pour nettoyer les ressources ou masquer un loader."
        },
        {
          title: "6. Performance et Bonnes Pratiques",
          content: "L'optimisation des performances passe par plusieurs pratiques : utiliser shareReplay pour partager le résultat d'une requête HTTP coûteuse entre plusieurs subscribers, unsubscribe correctement pour éviter les fuites mémoire (takeUntil pattern, async pipe), éviter les nested subscriptions en utilisant les opérateurs de higher-order, utiliser OnPush change detection avec les observables. Le pattern OnPush + async pipe est particulièrement performant : Angular ne vérifie les changements que lorsque l'observable émet. Les marble diagrams aident à visualiser et déboguer les flux RxJS complexes."
        }
      ],
      conclusion: "RxJS transforme Angular en une plateforme puissante pour les applications réactives. La courbe d'apprentissage peut sembler abrupte, mais l'investissement en vaut la peine. Les patterns présentés ici forment une base solide pour gérer l'état complexe et les flux asynchrones. La communauté Angular offre de nombreuses ressources pour approfondir. Avec la pratique, la pensée réactive devient naturelle et le code plus élégant et performant."
    },

    'optimisation-requetes-mysql': {
      introduction: "Les performances de base de données sont souvent le goulot d'étranglement des applications web. Une requête mal optimisée peut transformer une application rapide en expérience frustrante pour l'utilisateur. Ce guide explore des techniques concrètes pour optimiser MySQL, avec des exemples pratiques utilisant Laravel Eloquent.",
      sections: [
        {
          title: "1. Diagnostic avec EXPLAIN",
          content: "EXPLAIN est l'outil principal pour analyser les requêtes MySQL. Il révèle comment MySQL exécute une requête : les tables parcourues, les index utilisés, le nombre de lignes examinées. Les colonnes clés à surveiller : 'type' (ALL indique un full table scan, à éviter), 'key' (l'index utilisé), et 'rows' (estimation du nombre de lignes examinées). Un type 'ref' ou 'eq_ref' avec peu de rows est idéal. EXPLAIN FORMAT=JSON fournit encore plus de détails. Laravel permet d'utiliser EXPLAIN facilement avec DB::listen() pour logger toutes les requêtes en développement."
        },
        {
          title: "2. Indexation Intelligente",
          content: "Les index sont essentiels pour les performances, mais trop d'index ralentissent les écritures. Règles pour les index : créer des index sur les colonnes utilisées dans WHERE, JOIN, et ORDER BY. Les index composites doivent respecter la règle du préfixe : l'ordre des colonnes compte. Par exemple, un index (user_id, created_at) accélère les requêtes filtrant sur user_id seul ou user_id + created_at, mais pas created_at seul. Les colonnes avec haute cardinalité (beaucoup de valeurs uniques) bénéficient le plus des index. Laravel simplifie la création d'index dans les migrations avec index(), unique(), et composite()."
        },
        {
          title: "3. Le Problème N+1 avec Eloquent",
          content: "Le problème N+1 est courant avec les ORM. Exemple : charger 100 posts puis accéder à leur auteur génère 101 requêtes (1 pour les posts + 100 pour chaque auteur). La solution : eager loading avec Eloquent. Post::with('author')->get() charge les auteurs en 2 requêtes seulement. Pour des relations plus profondes, utilisez with('author.profile'). Le lazy eager loading avec load() permet de charger des relations après la requête initiale. L'option withCount() compte les relations sans les charger. Laravel Debugbar visualise clairement les requêtes N+1."
        },
        {
          title: "4. Optimisation des Requêtes Complexes",
          content: "Les requêtes complexes nécessitent des techniques avancées. Utilisez select() pour ne charger que les colonnes nécessaires, réduisant le transfert de données. Les subqueries peuvent être plus performantes que les joins multiples. L'opérateur whereHas() peut être lent sur de grandes tables ; préférez whereIn() avec une sous-requête. Pour les agrégations sur de grandes tables, envisagez des tables matérialisées ou des colonnes calculées. Le chunking avec chunk() traite de grands datasets sans saturer la mémoire. Les cursors de Laravel 10 offrent une alternative plus efficace pour itérer sur des millions de lignes."
        },
        {
          title: "5. Stratégies de Cache",
          content: "Le cache réduit drastiquement la charge base de données. Laravel offre plusieurs niveaux : cache de requêtes avec remember(), cache de modèles complets, cache de relations. Redis est idéal pour le cache d'application. Pour les données rarement modifiées (catégories, configurations), un cache long terme (24h+) est approprié. Les tags de cache permettent d'invalider des groupes de clés ensemble. Le cache doit être invalidé intelligemment lors des modifications. Le pattern cache-aside (lazy loading) est simple et efficace : vérifier le cache, sinon charger de DB et mettre en cache."
        },
        {
          title: "6. Monitoring et Maintenance",
          content: "Le monitoring continu identifie les régressions de performance. Laravel Telescope enregistre les requêtes lentes en développement. En production, activez le slow query log MySQL pour identifier les requêtes prenant plus de 1-2 secondes. Les outils APM comme New Relic ou Scout APM fournissent des insights détaillés. La maintenance régulière est cruciale : ANALYZE TABLE met à jour les statistiques des index, OPTIMIZE TABLE défragmente. Les index inutilisés doivent être supprimés. Surveillez la taille des tables et l'usage des index avec information_schema."
        }
      ],
      conclusion: "L'optimisation MySQL est un processus itératif. Commencez par identifier les goulots d'étranglement avec des outils de profiling, puis appliquez les techniques appropriées. L'indexation intelligente et l'élimination du problème N+1 apportent souvent les gains les plus significatifs. Le cache réduit la charge pour les données lues fréquemment. Avec Laravel Eloquent, ces optimisations se font élégamment tout en maintenant un code lisible. Une application bien optimisée offre une expérience utilisateur fluide même sous charge importante."
    },

    'deployer-fullstack-vps': {
      introduction: "Déployer une application full stack sur un VPS offre un contrôle total et des coûts prévisibles. Ce guide couvre le déploiement complet d'une stack Laravel/Angular ou Spring Boot/Angular sur un serveur Linux, avec toutes les configurations nécessaires pour un environnement de production robuste et sécurisé.",
      sections: [
        {
          title: "1. Préparation du Serveur VPS",
          content: "Commencez avec un VPS Ubuntu 22.04 LTS chez un fournisseur fiable (DigitalOcean, Linode, Hetzner). La première étape critique est la sécurisation : créer un utilisateur non-root avec privilèges sudo, configurer SSH avec authentification par clé (désactiver password auth), installer et configurer un firewall (ufw) en n'autorisant que les ports nécessaires (80, 443, 22). Mettez à jour le système (apt update && apt upgrade) et configurez les timezone et locale correctement. Installez les dépendances de base : nginx, nodejs/npm, et selon votre stack : PHP 8.2+ avec extensions, MySQL/PostgreSQL, ou Java JDK pour Spring Boot."
        },
        {
          title: "2. Configuration Nginx",
          content: "Nginx sert de reverse proxy et web server. Pour une application Angular avec API Laravel/Spring Boot, créez deux blocs server : un pour le frontend (root pointant vers dist/), un pour l'API (proxy_pass vers localhost:8000 ou 8080). Activez gzip pour compresser les assets. Configurez le cache des fichiers statiques avec des headers appropriés. Pour Angular routing, ajoutez try_files $uri $uri/ /index.html pour gérer les routes client-side. Le fichier de configuration se place dans /etc/nginx/sites-available/ et se lie vers sites-enabled/. Testez avec nginx -t avant de reload."
        },
        {
          title: "3. SSL avec Let's Encrypt",
          content: "HTTPS est indispensable en production. Certbot de Let's Encrypt automatise l'obtention et le renouvellement des certificats SSL gratuits. Installez certbot et le plugin nginx, exécutez certbot --nginx -d votredomaine.com. Certbot modifie automatiquement votre configuration nginx pour rediriger HTTP vers HTTPS et configurer SSL. Les certificats se renouvellent automatiquement via un cron job. Vérifiez la configuration SSL avec SSL Labs (A+ rating idéal). Activez HTTP/2 et HSTS pour renforcer la sécurité. Les certificats wildcard nécessitent une validation DNS."
        },
        {
          title: "4. Build et Déploiement de l'Application",
          content: "Pour Laravel : configurez les variables d'environnement dans .env (DB credentials, APP_KEY, APP_ENV=production). Exécutez composer install --optimize-autoloader --no-dev, php artisan migrate --force, php artisan config:cache et route:cache. Configurez le supervisor pour gérer les queues workers. Pour Angular : npm install et ng build --configuration production génère les fichiers optimisés dans dist/. Configurez les API URLs selon l'environnement. Pour Spring Boot : mvn clean package -DskipTests génère le JAR exécutable. Créez un service systemd pour démarrer l'application au boot et la redémarrer en cas de crash."
        },
        {
          title: "5. CI/CD avec GitHub Actions",
          content: "Automatisez le déploiement avec GitHub Actions. Créez un workflow qui se déclenche sur push vers main : exécution des tests, build de l'application, connexion SSH au VPS, pull du code, rebuild et restart des services. Stockez les credentials sensibles (SSH keys, DB passwords) dans les secrets GitHub. Pour Laravel, le workflow exécute composer install, migrations et clear cache. Pour Angular, il build et copie dist/ vers le serveur. Le déploiement zero-downtime utilise des techniques comme blue-green deployment. Les notifications Slack ou Discord informent l'équipe du statut des déploiements."
        },
        {
          title: "6. Monitoring et Maintenance",
          content: "Le monitoring garantit la disponibilité. Installez un monitoring de ressources (netdata ou grafana). Configurez des alertes pour CPU/RAM élevé et disk space faible. Pour le monitoring applicatif, Laravel Telescope ou Spring Boot Actuator fournissent des insights. Configurez la rotation des logs (logrotate) pour éviter la saturation du disque. Les backups automatiques de la base de données sont critiques : scripts cron pour mysqldump/pg_dump vers un stockage distant (S3). Documentez les procédures de rollback. Maintenez le serveur à jour avec les security patches. Un plan de disaster recovery définit les étapes en cas de panne majeure."
        }
      ],
      conclusion: "Déployer sur un VPS demande plus d'efforts initial qu'un PaaS, mais offre contrôle total et coûts optimisés. La configuration Nginx + SSL + CI/CD crée un pipeline de déploiement professionnel. Le monitoring et les backups protègent contre les incidents. Cette infrastructure supporte facilement des milliers d'utilisateurs avec les bonnes optimisations. L'expérience acquise en gérant un VPS est inestimable pour comprendre le DevOps et les architectures cloud."
    },

    'api-rest-laravel-10': {
      introduction: "Laravel est un framework PHP élégant qui excelle dans la création d'API REST. Laravel 10 apporte des améliorations de performance et des fonctionnalités modernes qui simplifient le développement d'API professionnelles. Ce guide couvre tout le cycle, de l'initialisation du projet au déploiement en production.",
      sections: [
        {
          title: "1. Architecture et Structure du Projet",
          content: "Commencez avec laravel new nom-projet ou composer create-project. Structurez l'API en modules logiques : User, Product, Order, etc. Utilisez les API Resources pour transformer les modèles en réponses JSON structurées. Les Resources offrent un contrôle précis sur les données exposées et permettent d'inclure ou exclure des champs selon le contexte. Créez des FormRequests pour la validation centralisée des entrées. Les Services contiennent la logique métier, les Controllers orchestrent, les Repositories gèrent l'accès aux données. Cette séparation des responsabilités rend le code testable et maintenable."
        },
        {
          title: "2. Authentification avec Sanctum",
          content: "Laravel Sanctum est parfait pour les API. Il offre deux types de tokens : API tokens pour les applications mobiles (token stocké côté client) et SPA authentication pour les applications web (session + CSRF). Pour l'API authentication, installez sanctum via composer, publiez les migrations, et ajoutez HasApiTokens au modèle User. La route /login retourne un token après vérification des credentials. Les routes protégées utilisent le middleware auth:sanctum. Sanctum gère automatiquement l'expiration des tokens et permet des abilities (permissions) spécifiques par token. Les tokens peuvent être révoqués individuellement."
        },
        {
          title: "3. Validation et Gestion des Erreurs",
          content: "Laravel offre une validation puissante. Les FormRequest classes centralisent les règles de validation : required, email, unique, confirmed, etc. Les messages d'erreur sont customisables. La méthode authorize() contrôle qui peut faire la requête. Laravel retourne automatiquement des réponses 422 avec les erreurs en JSON. Pour une gestion d'erreurs cohérente, personnalisez Handler.php pour intercepter les exceptions et retourner des réponses JSON standardisées. Utilisez les exceptions custom pour les erreurs métier. Le middleware HandleCors configure les headers CORS pour permettre les requêtes cross-origin."
        },
        {
          title: "4. Versioning et Documentation",
          content: "Le versioning d'API est crucial pour l'évolution sans breaking changes. Approches : versioning dans l'URL (/api/v1/users, /api/v2/users) ou dans les headers. Laravel facilite le versioning via les groupes de routes. Chaque version a ses controllers et resources. Maintenez plusieurs versions en parallèle avec un plan de dépréciation. Pour la documentation, Laravel intègre Swagger/OpenAPI via des packages comme l-5-swagger. Annotez les controllers avec des docblocks spéciaux qui génèrent automatiquement la documentation interactive. Une doc à jour est essentielle pour les consommateurs de l'API."
        },
        {
          title: "5. Performance et Optimisation",
          content: "Optimisez dès le départ : utilisez API Resources avec lazy loading des relations pour éviter N+1. Le rate limiting protège contre les abus (60 requêtes/minute par défaut). Laravel Cache stocke les réponses des endpoints peu changeants. Query optimization : select() pour charger seulement les colonnes nécessaires, pagination pour limiter les résultats. Les responses sont compressées avec gzip. Laravel Horizon gère les queues pour les tâches asynchrones (envoi d'emails, traitement de fichiers). Monitoring avec Telescope en développement, Scout APM en production."
        },
        {
          title: "6. Tests et Déploiement",
          content: "Les tests garantissent la fiabilité. Laravel simplifie les tests avec PHPUnit. Les tests de features testent les endpoints complets : authentification, autorisation, validation, réponses. Les tests unitaires isolent la logique métier. Laravel fournit des helpers : $this->postJson(), assertStatus(), assertJson(). Les factories et seeders créent des données de test. Configurez GitHub Actions pour exécuter les tests automatiquement. Pour le déploiement : utilisez Laravel Forge pour une expérience simplifiée, ou déployez manuellement sur VPS avec les étapes : composer install, migrations, cache, supervisor pour les queues."
        }
      ],
      conclusion: "Laravel 10 offre tous les outils pour créer des API REST de qualité production. L'architecture proposée équilibre simplicité et scalabilité. Sanctum simplifie l'authentification, les Resources standardisent les réponses, la validation protège les données. Avec les bonnes pratiques de testing et déploiement, vous créez des API robustes et maintenables. La communauté Laravel est active et les ressources abondantes pour approfondir chaque aspect."
    },

    'clean-code-typescript-solid': {
      introduction: "Les principes SOLID, formulés par Robert C. Martin, constituent la base du Clean Code orienté objet. Appliqués à TypeScript et Angular, ces principes créent un code maintenable, testable et évolutif. TypeScript, avec son typage statique, facilite l'application de SOLID en détectant les violations dès la compilation.",
      sections: [
        {
          title: "1. Single Responsibility Principle (SRP)",
          content: "Chaque classe ne doit avoir qu'une seule raison de changer. En Angular, ce principe se manifeste par la séparation des responsabilités : les composants gèrent la vue, les services gèrent la logique métier et l'état, les pipes transforment les données, les directives modifient le DOM. Un composant trop chargé viole SRP. Exemple : un composant UserProfile ne devrait pas gérer l'authentification, les requêtes API et la validation de formulaire. Créez AuthService, UserApiService, et UserValidator. Cette séparation facilite les tests unitaires : chaque classe peut être testée isolément."
        },
        {
          title: "2. Open/Closed Principle (OCP)",
          content: "Les entités doivent être ouvertes à l'extension mais fermées à la modification. En TypeScript, utilisez l'abstraction via interfaces et classes abstraites. Exemple : une classe Logger peut avoir plusieurs implémentations (ConsoleLogger, FileLogger, RemoteLogger) sans modifier le code client. Le pattern Strategy illustre OCP : définissez une interface PaymentStrategy, créez des implémentations concrètes (CreditCardPayment, PayPalPayment). Le client utilise PaymentStrategy sans connaître l'implémentation concrète. Angular facilite ceci avec l'injection de dépendances : injectez l'interface, fournissez l'implémentation via les providers."
        },
        {
          title: "3. Liskov Substitution Principle (LSP)",
          content: "Les sous-types doivent être substituables à leurs types de base sans altérer le comportement. En TypeScript, les classes dérivées ne doivent pas violer les contrats des classes parentes. Exemple problématique : une classe Rectangle avec setWidth/setHeight, et Square qui hérite mais force largeur = hauteur, viole LSP. Solution : utilisez des interfaces séparées ou évitez l'héritage inapproprié. En Angular, les composants enfants ne devraient pas surprendre en modifiant radicalement le comportement parent. LSP guide vers une hiérarchie d'héritage cohérente où les sous-classes respectent les attentes établies par les classes parentes."
        },
        {
          title: "4. Interface Segregation Principle (ISP)",
          content: "Les clients ne doivent pas dépendre d'interfaces qu'ils n'utilisent pas. Créez des interfaces spécifiques et ciblées plutôt qu'une interface générique massive. Exemple : au lieu d'une interface User avec 20 méthodes, créez UserProfile, UserAuthentication, UserSettings. Chaque service dépend uniquement des interfaces nécessaires. En Angular, injectez les services spécifiques plutôt qu'un God Service. ISP encourage la composition : combinez des petites interfaces pour créer des contrats plus complexes. TypeScript facilite ceci avec les types union et intersection."
        },
        {
          title: "5. Dependency Inversion Principle (DIP)",
          content: "Les modules de haut niveau ne doivent pas dépendre des modules de bas niveau. Les deux doivent dépendre d'abstractions. Angular implémente DIP nativement via son système d'injection de dépendances. Définissez des interfaces/tokens abstraits, injectez-les dans vos composants/services. Les implémentations concrètes sont fournies via providers. Exemple : au lieu qu'un composant dépende directement de HttpClient, injectez un UserRepository. L'implémentation concrète (HttpUserRepository) est fournie, mais le composant dépend de l'abstraction. Cela facilite les tests : mockez UserRepository facilement."
        },
        {
          title: "6. Application Pratique en Angular",
          content: "Appliquons SOLID à un cas réel : un système de notification. Créez NotificationService (abstraction) avec des méthodes notify(). Implémentez EmailNotification, SmsNotification, PushNotification. Le composant injecte NotificationService et utilise notify() sans connaître l'implémentation. SRP : chaque notification dans sa classe. OCP : ajoutez WhatsAppNotification sans modifier l'existant. LSP : toutes les notifications respectent le contrat. ISP : interfaces ciblées pour chaque type. DIP : dépendance sur l'abstraction. Ce design est testable (mockez facilement), maintenable (changements localisés), et extensible (nouvelles notifications sans refactoring)."
        }
      ],
      conclusion: "Les principes SOLID transforment le code spaghetti en architecture élégante. TypeScript et Angular fournissent les outils pour appliquer SOLID naturellement. L'investissement initial en réflexion sur l'architecture paie énormément à long terme : bugs réduits, features plus rapides à implémenter, tests simplifiés. SOLID n'est pas dogmatique : adaptez selon le contexte. Avec la pratique, ces principes deviennent instinctifs et guident vers un code de qualité professionnelle."
    },

    'retour-experience-khadija-store': {
      introduction: "Khadija Store est une plateforme e-commerce complète développée avec Spring Boot pour le backend et Angular pour le frontend. Ce retour d'expérience partage les défis rencontrés, les solutions trouvées, et les leçons apprises lors du développement et du déploiement de ce projet en production.",
      sections: [
        {
          title: "1. Choix Techniques et Architecture",
          content: "Le choix de Spring Boot et Angular s'est imposé pour leur robustesse et leur écosystème mature. L'architecture microservices a été envisagée mais écartée pour la complexité initiale non justifiée. Nous avons opté pour une architecture monolithique modulaire : modules séparés pour Product, Order, User, Payment. Spring Data JPA simplifie l'accès aux données, Hibernate gère l'ORM. Angular modulaire avec lazy loading optimise les performances. La séparation stricte frontend/backend via API REST facilite l'évolution indépendante des deux parties. PostgreSQL a été choisi pour ses fonctionnalités avancées (jsonb, full-text search)."
        },
        {
          title: "2. Gestion du Catalogue Produits",
          content: "Le catalogue comportait des défis : gestion de milliers de produits, recherche performante, gestion des variantes (taille, couleur), stock temps réel. Solutions implémentées : indexation Elasticsearch pour la recherche full-text avec filtres (prix, catégorie, marque), cache Redis pour les produits populaires, système de variantes flexible avec attributs dynamiques. L'upload d'images utilise AWS S3 avec CDN CloudFront pour servir les images rapidement. La synchronisation du stock entre commandes et inventaire utilise des transactions de base de données et des événements pour notifier les changements."
        },
        {
          title: "3. Processus de Commande et Paiement",
          content: "Le tunnel de commande est critique. Implémentation : panier persisté en session Redis pour les utilisateurs anonymes, synchronisé avec DB pour les utilisateurs connectés. Le processus de checkout utilise une state machine pour gérer les étapes : validation panier, informations livraison, choix paiement, confirmation. L'intégration Stripe gère les paiements par carte avec 3D Secure. Les webhooks Stripe notifient l'application du statut des paiements. Les transactions de base de données garantissent la cohérence : réduction du stock et création de commande sont atomiques. Les commandes échouées sont retentées automatiquement avec backoff exponentiel."
        },
        {
          title: "4. Déploiement et Infrastructure",
          content: "Le déploiement utilise Docker et Docker Compose pour l'environnement local. En production : backend Spring Boot sur AWS Elastic Beanstalk, frontend Angular sur S3 + CloudFront, base de données RDS PostgreSQL, Redis sur ElastiCache. La CI/CD avec GitHub Actions automatise : tests unitaires et d'intégration, build Docker image, push vers ECR, déploiement sur Elastic Beanstalk. Le certificat SSL via AWS Certificate Manager, le DNS via Route 53. Les logs centralisés dans CloudWatch, alertes configurées pour les erreurs 500 et temps de réponse élevés. Les backups automatiques de la base de données s'effectuent quotidiennement."
        },
        {
          title: "5. Défis et Solutions",
          content: "Plusieurs défis majeurs rencontrés : gestion de la montée en charge lors des promotions (solution : auto-scaling et rate limiting), bugs de concurrence lors de ventes flash (solution : locks optimistes et queues), lenteur des recherches sur le catalogue (solution : migration vers Elasticsearch), problèmes CORS complexes avec cookies (solution : configuration précise des credentials et origins). Le debugging des problèmes en production nécessite des logs détaillés mais pas excessifs. Les tests de charge avec Gatling ont révélé des goulots d'étranglement précocement."
        },
        {
          title: "6. Métriques et Leçons Apprises",
          content: "Après 6 mois en production : +5000 utilisateurs enregistrés, +200 commandes/jour en moyenne, temps de réponse API moyen 150ms, disponibilité 99.8%. Leçons majeures : investir dans les tests automatisés dès le début (réduction drastique des bugs), le monitoring est crucial (détection précoce des problèmes), la documentation technique économise du temps (onboarding facile), le refactoring continu évite la dette technique, l'UX compte autant que les performances techniques. Le projet continue d'évoluer : ajout de recommandations ML, notifications push, programme de fidélité. Cette expérience a solidifié mes compétences full stack et DevOps."
        }
      ],
      conclusion: "Développer et déployer Khadija Store a été une expérience formatrice intense. Les défis rencontrés et surmontés ont construit une expertise solide en développement full stack et DevOps. Spring Boot et Angular ont prouvé leur valeur pour des applications complexes en production. Les choix architecturaux ont permis une évolution fluide du projet. Cette expérience démontre qu'avec les bonnes technologies, une architecture réfléchie et une exécution rigoureuse, on peut créer des applications robustes et scalables."
    }
  }

  const filters = ['TOUS', 'FULLSTACK', 'FRONTEND', 'BACKEND', 'DEVOPS']

  const filteredArticles = selectedFilter === 'TOUS' 
    ? articles 
    : articles.filter(a => a.category === selectedFilter)

  const featuredArticles = articles.filter(a => a.featured)

  // 🆕 Fonction pour ouvrir/fermer un article
  const handleReadArticle = (articleSlug) => {
    console.log('🔍 Clic sur article:', articleSlug)
    console.log('📌 État actuel:', expandedArticle)
    
    if (expandedArticle === articleSlug) {
      console.log('❌ Fermeture de l\'article')
      setExpandedArticle(null) // Fermer l'article
    } else {
      console.log('✅ Ouverture de l\'article')
      setExpandedArticle(articleSlug) // Ouvrir l'article (le scroll se fait dans useEffect)
    }
  }

  // 🆕 Obtenir l'article actuellement ouvert
  const currentArticle = expandedArticle 
    ? articles.find(a => a.slug === expandedArticle)
    : null

  const currentContent = expandedArticle 
    ? articleContents[expandedArticle]
    : null

  console.log('🎯 Article ouvert:', expandedArticle)
  console.log('📄 Current article:', currentArticle)
  console.log('📝 Current content:', currentContent)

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
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              animation: `float-particle ${20 + Math.random() * 20}s linear infinite`,
              animationDelay: `${Math.random() * 10}s`
            }}
          ></div>
        ))}
      </div>

      {/* Header */}
      <header className="relative border-b border-white/10 backdrop-blur-sm z-40">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link 
              to="/" 
              className="group flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 border border-white/30 flex items-center justify-center group-hover:border-white/60 transition-colors">
                <span className="text-xs font-light tracking-wider">AS</span>
              </div>
              <span className="text-sm tracking-[0.3em] text-white/60">BLOG</span>
            </Link>

            <div className="flex items-center gap-8">
              <Link 
                to="/" 
                className="text-xs tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >
                ACCUEIL
              </Link>
              <Link 
                to="/projets" 
                className="text-xs tracking-[0.3em] text-white/40 hover:text-white transition-colors"
              >
                PROJETS
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {/* 🆕 AFFICHAGE CONDITIONNEL : Article complet OU Liste d'articles */}
      {expandedArticle && currentArticle && currentContent ? (
        // 🔥 ARTICLE COMPLET OUVERT
        <section className="relative py-24 min-h-screen">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Bouton Fermer */}
            <button
              onClick={() => handleReadArticle(expandedArticle)}
              className="group mb-12 flex items-center gap-3 text-white/60 hover:text-white transition-all"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-xs tracking-[0.3em]">RETOUR AU BLOG</span>
            </button>

            {/* En-tête de l'article */}
            <div className="border-b border-white/10 pb-8 mb-12">
              <div className="flex items-center gap-4 mb-6">
                <span className="px-4 py-2 text-xs tracking-[0.3em] text-white/60 border border-white/20">
                  {currentArticle.category}
                </span>
                <span className="text-sm text-white/40">{currentArticle.date}</span>
                <span className="flex items-center gap-2 text-sm text-white/40">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {currentArticle.readTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wide mb-6" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
                {currentArticle.title}
              </h1>

              <div className="flex flex-wrap gap-3">
                {currentArticle.tags.map((tag, i) => (
                  <span key={i} className="text-xs text-white/40 tracking-wider">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Contenu de l'article */}
            <article className="prose prose-invert prose-lg max-w-none">
              {/* Introduction */}
              <div className="mb-12">
                <p className="text-lg text-white/70 leading-relaxed">
                  {currentContent.introduction}
                </p>
              </div>

              {/* Sections */}
              {currentContent.sections.map((section, idx) => (
                <div key={idx} className="mb-10">
                  <h2 className="text-2xl font-light tracking-wide text-white mb-4 mt-8">
                    {section.title}
                  </h2>
                  <p className="text-white/60 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              ))}

              {/* Conclusion */}
              <div className="mt-16 pt-8 border-t border-white/10">
                <h2 className="text-2xl font-light tracking-wide text-white mb-4">
                  Conclusion
                </h2>
                <p className="text-white/60 leading-relaxed">
                  {currentContent.conclusion}
                </p>
              </div>
            </article>

            {/* Bouton Fermer en bas */}
            <div className="mt-16 pt-8 border-t border-white/10 flex justify-center">
              <button
                onClick={() => handleReadArticle(expandedArticle)}
                className="group px-8 py-4 border border-white/20 hover:border-white/40 transition-all"
              >
                <span className="text-xs tracking-[0.3em] text-white/60 group-hover:text-white transition-colors">
                  FERMER L'ARTICLE
                </span>
              </button>
            </div>

          </div>
        </section>
      ) : (
        // 📋 LISTE D'ARTICLES (Vue normale)
        <>
          {/* Hero Section */}
          <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
            <div className={`text-center z-10 transition-all duration-1500 ${isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-white/30"></div>
                <div className="w-2 h-2 border border-white/50 rotate-45"></div>
                <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-white/30"></div>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-7xl font-extralight tracking-[0.3em] mb-6" style={{ textShadow: '0 0 100px rgba(255,255,255,0.1)' }}>
                BLOG
              </h1>

              <p className="text-sm sm:text-base text-white/50 max-w-2xl mx-auto px-4 tracking-wide">
                Réflexions techniques, retours d'expérience et guides pratiques sur le développement full stack
              </p>
            </div>

            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
              <span className="text-[10px] tracking-[0.3em] text-white/60">SCROLL</span>
              <div className="w-[1px] h-12 bg-gradient-to-b from-white/40 to-transparent animate-pulse"></div>
            </div>
          </section>

          {/* Articles en vedette */}
          <section ref={el => sectionRefs.current[0] = el} id="featured" className="relative py-24 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`text-center mb-16 transition-all duration-1500 ${visibleSections.has('featured') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
                  ARTICLES EN VEDETTE
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredArticles.map((article, index) => (
                  <div
                    key={article.id}
                    className={`group relative border border-white/10 hover:border-white/30 p-8 transition-all duration-700 ${visibleSections.has('featured') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                    style={{ transitionDelay: `${index * 150}ms` }}
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                    
                    <div className="relative z-10">
                      {/* Badge et temps de lecture */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 text-[10px] tracking-[0.25em] text-white/50 border border-white/20">
                          {article.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-white/40">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {article.readTime}
                        </span>
                      </div>

                      {/* Titre */}
                      <h3 className="text-xl sm:text-2xl font-light tracking-wide text-white mb-4 group-hover:text-white/90 transition-colors">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-sm text-white/50 leading-relaxed mb-6">
                        {article.excerpt}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {article.tags.map((tag, i) => (
                          <span key={i} className="text-[10px] text-white/30 tracking-wider">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-6 border-t border-white/10">
                        <span className="text-xs text-white/40">{article.date}</span>
                        <button 
                          onClick={() => handleReadArticle(article.slug)}
                          className="group/btn relative overflow-hidden px-6 py-2 border border-white/20 hover:border-white/40 transition-all"
                        >
                          <span className="relative z-10 text-[10px] tracking-[0.3em] text-white/60 group-hover/btn:text-white transition-colors">
                            LIRE
                          </span>
                        </button>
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

          {/* Filtres */}
          <section className="relative py-12 border-t border-white/10">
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

          {/* Tous les Articles */}
          <section ref={el => sectionRefs.current[1] = el} id="articles" className="relative py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className={`text-center mb-16 transition-all duration-1500 ${visibleSections.has('articles') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-extralight tracking-wider" style={{ textShadow: '0 0 60px rgba(255,255,255,0.1)' }}>
                  TOUS LES ARTICLES
                </h2>
                <p className="text-sm text-white/50 mt-4">
                  {filteredArticles.length} article{filteredArticles.length > 1 ? 's' : ''}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.map((article, index) => (
                  <div
                    key={article.id}
                    className={`group border border-white/10 hover:border-white/30 p-6 transition-all duration-700 ${visibleSections.has('articles') ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
                    
                    <div className="relative z-10">
                      {/* Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="px-3 py-1 text-[10px] tracking-[0.25em] text-white/50 border border-white/20">
                          {article.category}
                        </span>
                        <span className="flex items-center gap-1 text-xs text-white/40">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          {article.readTime}
                        </span>
                      </div>

                      {/* Titre */}
                      <h3 className="text-lg font-light tracking-wide text-white mb-3 line-clamp-2 group-hover:text-white/90 transition-colors">
                        {article.title}
                      </h3>

                      {/* Excerpt */}
                      <p className="text-xs text-white/50 leading-relaxed mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <span className="text-[10px] text-white/40">{article.date}</span>
                        <button 
                          onClick={() => handleReadArticle(article.slug)}
                          className="text-[10px] tracking-[0.3em] text-white/60 hover:text-white transition-colors"
                        >
                          LIRE →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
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
        </>
      )}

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

export default Blog