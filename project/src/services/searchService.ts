// Service de recherche fonctionnel avec données simulées réalistes
export interface SearchResult {
  id: string
  title: string
  description: string
  url: string
  content_type: 'article' | 'video' | 'course' | 'tutorial' | 'documentation'
  difficulty_level: 'beginner' | 'intermediate' | 'advanced'
  relevance_score: number
  source: string
  thumbnail?: string
}

export interface ProjectIdea {
  id: string
  title: string
  description: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  technologies: string[]
  estimatedTime: string
  features: string[]
  githubUrl?: string
}

export interface LearningPath {
  id: string
  title: string
  description: string
  steps: Array<{
    title: string
    description: string
    resources: Array<{
      title: string
      url: string
      type: 'course' | 'article' | 'video' | 'practice'
    }>
    estimatedTime: string
  }>
  totalDuration: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
}

export class SearchService {
  static async searchContent(query: string, type: 'general' | 'hackathon' | 'learning' | 'project'): Promise<SearchResult[]> {
    // Simuler un délai de recherche réaliste
    await new Promise(resolve => setTimeout(resolve, 800))
    
    try {
      switch (type) {
        case 'general':
          return this.searchGeneral(query)
        case 'hackathon':
          return this.searchHackathonPrep(query)
        case 'learning':
          return this.searchLearningResources(query)
        case 'project':
          return this.searchProjectIdeas(query)
        default:
          return this.searchGeneral(query)
      }
    } catch (error) {
      console.error('Search error:', error)
      throw new Error('Erreur lors de la recherche')
    }
  }

  private static searchGeneral(query: string): SearchResult[] {
    const results: SearchResult[] = []
    
    // Documentation MDN pour les technologies web
    if (this.isWebTechnology(query)) {
      results.push({
        id: 'mdn-' + Date.now(),
        title: `${query} - MDN Web Docs`,
        description: `Documentation complète sur ${query} par Mozilla Developer Network. Guide officiel avec exemples pratiques et références complètes.`,
        url: `https://developer.mozilla.org/en-US/search?q=${encodeURIComponent(query)}`,
        content_type: 'documentation',
        difficulty_level: 'intermediate',
        relevance_score: 0.95,
        source: 'MDN Web Docs'
      })
    }

    // Cours freeCodeCamp
    results.push({
      id: 'fcc-' + Date.now(),
      title: `Apprendre ${query} - freeCodeCamp`,
      description: `Cours gratuit et interactif sur ${query}. Apprenez en construisant des projets réels avec des certifications gratuites reconnues dans l'industrie.`,
      url: `https://www.freecodecamp.org/learn`,
      content_type: 'course',
      difficulty_level: 'beginner',
      relevance_score: 0.90,
      source: 'freeCodeCamp'
    })

    // Tutoriels YouTube
    results.push({
      id: 'yt-' + Date.now(),
      title: `${query} - Tutoriel Complet 2025`,
      description: `Tutoriel vidéo complet et à jour sur ${query}. Apprenez étape par étape avec des exemples pratiques et des projets concrets.`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + ' tutorial 2025')}`,
      content_type: 'video',
      difficulty_level: 'beginner',
      relevance_score: 0.85,
      source: 'YouTube'
    })

    // Ressources GitHub
    results.push({
      id: 'gh-' + Date.now(),
      title: `Awesome ${query} - Ressources GitHub`,
      description: `Collection curatée de ressources, outils, bibliothèques et projets liés à ${query}. Code source et exemples pratiques.`,
      url: `https://github.com/search?q=${encodeURIComponent('awesome ' + query)}`,
      content_type: 'tutorial',
      difficulty_level: 'intermediate',
      relevance_score: 0.80,
      source: 'GitHub'
    })

    // Cours Coursera/edX
    results.push({
      id: 'coursera-' + Date.now(),
      title: `Spécialisation ${query} - Coursera`,
      description: `Cours universitaire certifié sur ${query}. Enseigné par des professeurs d'universités prestigieuses avec projet final.`,
      url: `https://www.coursera.org/search?query=${encodeURIComponent(query)}`,
      content_type: 'course',
      difficulty_level: 'advanced',
      relevance_score: 0.88,
      source: 'Coursera'
    })

    return results
  }

  private static searchHackathonPrep(query: string): SearchResult[] {
    const results: SearchResult[] = []

    results.push({
      id: 'hack-prep-1',
      title: `Guide Hackathon ${query} - Stratégies Gagnantes`,
      description: `Guide complet pour préparer un hackathon sur ${query}. Stratégies éprouvées, outils recommandés et exemples de projets gagnants des derniers hackathons.`,
      url: `https://devpost.com/hackathons/search?search=${encodeURIComponent(query)}`,
      content_type: 'article',
      difficulty_level: 'intermediate',
      relevance_score: 0.95,
      source: 'DevPost'
    })

    results.push({
      id: 'hack-prep-2',
      title: `Starter Kit ${query} pour Hackathons`,
      description: `Kit de démarrage complet avec templates, boilerplates, APIs et ressources pour créer rapidement un projet ${query} en hackathon.`,
      url: `https://github.com/search?q=${encodeURIComponent(query + ' hackathon starter kit')}`,
      content_type: 'tutorial',
      difficulty_level: 'beginner',
      relevance_score: 0.88,
      source: 'GitHub'
    })

    results.push({
      id: 'hack-prep-3',
      title: `Projets ${query} Gagnants - Analyse`,
      description: `Analyse détaillée de projets hackathon gagnants utilisant ${query}. Découvrez les patterns de succès et les techniques qui font la différence.`,
      url: `https://devpost.com/software/search?search=${encodeURIComponent(query)}`,
      content_type: 'article',
      difficulty_level: 'advanced',
      relevance_score: 0.82,
      source: 'DevPost'
    })

    results.push({
      id: 'hack-prep-4',
      title: `APIs et Outils ${query} pour Hackathons`,
      description: `Liste curatée d'APIs, services et outils ${query} parfaits pour les hackathons. Intégration rapide et documentation complète.`,
      url: `https://github.com/public-apis/public-apis`,
      content_type: 'tutorial',
      difficulty_level: 'intermediate',
      relevance_score: 0.85,
      source: 'GitHub'
    })

    return results
  }

  private static searchLearningResources(query: string): SearchResult[] {
    const results: SearchResult[] = []

    results.push({
      id: 'learn-1',
      title: `Parcours ${query} - Coursera Spécialisé`,
      description: `Parcours d'apprentissage structuré pour maîtriser ${query}. Cours universitaires avec certificats reconnus par l'industrie et projets pratiques.`,
      url: `https://www.coursera.org/search?query=${encodeURIComponent(query)}`,
      content_type: 'course',
      difficulty_level: 'intermediate',
      relevance_score: 0.95,
      source: 'Coursera'
    })

    results.push({
      id: 'learn-2',
      title: `Maîtriser ${query} - Udemy Complet`,
      description: `Cours pratique complet sur ${query}. Plus de 40 heures de contenu, projets réels, exercices pratiques et support de l'instructeur inclus.`,
      url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent(query)}`,
      content_type: 'course',
      difficulty_level: 'beginner',
      relevance_score: 0.90,
      source: 'Udemy'
    })

    results.push({
      id: 'learn-3',
      title: `Roadmap ${query} - Parcours Structuré`,
      description: `Feuille de route complète pour apprendre ${query}. Étapes structurées, ressources recommandées et timeline réaliste pour la maîtrise.`,
      url: `https://roadmap.sh`,
      content_type: 'tutorial',
      difficulty_level: 'beginner',
      relevance_score: 0.85,
      source: 'Roadmap.sh'
    })

    results.push({
      id: 'learn-4',
      title: `${query} Bootcamp - Formation Intensive`,
      description: `Formation intensive ${query} style bootcamp. Apprentissage accéléré avec mentorat, projets en équipe et préparation à l'emploi.`,
      url: `https://www.edx.org/search?q=${encodeURIComponent(query)}`,
      content_type: 'course',
      difficulty_level: 'advanced',
      relevance_score: 0.87,
      source: 'edX'
    })

    return results
  }

  private static searchProjectIdeas(query: string): SearchResult[] {
    const results: SearchResult[] = []

    results.push({
      id: 'project-1',
      title: `30+ Idées Projets ${query} - Tous Niveaux`,
      description: `Collection complète de 30+ idées de projets ${query} avec descriptions détaillées, technologies requises et niveau de difficulté pour chaque projet.`,
      url: `https://github.com/search?q=${encodeURIComponent(query + ' project ideas')}`,
      content_type: 'tutorial',
      difficulty_level: 'beginner',
      relevance_score: 0.95,
      source: 'GitHub'
    })

    results.push({
      id: 'project-2',
      title: `Construire des Projets ${query} - Tutoriels`,
      description: `Série de tutoriels détaillés pour construire des projets ${query} du début à la fin. Code source complet, déploiement et bonnes pratiques inclus.`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + ' projects tutorial')}`,
      content_type: 'video',
      difficulty_level: 'intermediate',
      relevance_score: 0.88,
      source: 'YouTube'
    })

    results.push({
      id: 'project-3',
      title: `Projets Portfolio ${query} - Impressionnez`,
      description: `Projets ${query} spécialement conçus pour votre portfolio. Impressionnez les recruteurs avec ces réalisations concrètes et professionnelles.`,
      url: `https://dev.to/search?q=${encodeURIComponent(query + ' portfolio projects')}`,
      content_type: 'article',
      difficulty_level: 'intermediate',
      relevance_score: 0.82,
      source: 'Dev.to'
    })

    results.push({
      id: 'project-4',
      title: `Projets ${query} Open Source - Contribuez`,
      description: `Projets open source ${query} où vous pouvez contribuer. Gagnez de l'expérience réelle et construisez votre réputation dans la communauté.`,
      url: `https://github.com/search?q=${encodeURIComponent(query + ' open source projects')}`,
      content_type: 'tutorial',
      difficulty_level: 'advanced',
      relevance_score: 0.80,
      source: 'GitHub'
    })

    return results
  }

  static async getProjectIdeas(query: string): Promise<ProjectIdea[]> {
    // Simuler un délai de recherche
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const projectIdeas: ProjectIdea[] = []
    const lowerQuery = query.toLowerCase()

    // Projets Web Development
    if (this.isWebTechnology(query)) {
      projectIdeas.push(
        {
          id: 'web-1',
          title: `Plateforme E-commerce ${query}`,
          description: `Créez une plateforme e-commerce complète avec ${query}. Gestion des produits, panier d'achat, paiements sécurisés et interface d'administration.`,
          difficulty: 'intermediate',
          technologies: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'JWT', 'Redux'],
          estimatedTime: '4-6 semaines',
          features: [
            'Authentification utilisateur complète',
            'Catalogue produits avec recherche et filtres',
            'Panier d\'achat et wishlist',
            'Paiement sécurisé avec Stripe',
            'Panel d\'administration',
            'Gestion des commandes et livraisons',
            'Système de reviews et ratings',
            'Notifications en temps réel'
          ],
          githubUrl: 'https://github.com/search?q=ecommerce+react+nodejs'
        },
        {
          id: 'web-2',
          title: `Dashboard Analytics ${query}`,
          description: `Tableau de bord d'analytics en temps réel avec visualisations interactives et rapports personnalisables.`,
          difficulty: 'advanced',
          technologies: ['React', 'D3.js', 'Express', 'PostgreSQL', 'Redis', 'WebSocket'],
          estimatedTime: '6-8 semaines',
          features: [
            'Visualisations de données interactives',
            'Rapports personnalisables',
            'Données en temps réel',
            'Export PDF/Excel',
            'Alertes automatiques',
            'Multi-tenancy',
            'API REST complète'
          ],
          githubUrl: 'https://github.com/search?q=analytics+dashboard+react'
        },
        {
          id: 'web-3',
          title: `App Gestion de Tâches ${query}`,
          description: `Application collaborative de gestion de tâches avec notifications en temps réel et intégrations.`,
          difficulty: 'beginner',
          technologies: ['React', 'Firebase', 'Material-UI', 'PWA'],
          estimatedTime: '2-3 semaines',
          features: [
            'Gestion de tâches et projets',
            'Collaboration en équipe',
            'Notifications push',
            'Calendrier intégré',
            'Mode hors-ligne (PWA)',
            'Intégrations (Slack, Google Calendar)'
          ],
          githubUrl: 'https://github.com/search?q=task+management+react+firebase'
        },
        {
          id: 'web-4',
          title: `Réseau Social ${query}`,
          description: `Mini réseau social avec posts, commentaires, likes et messagerie en temps réel.`,
          difficulty: 'advanced',
          technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Cloudinary'],
          estimatedTime: '8-10 semaines',
          features: [
            'Profils utilisateurs personnalisables',
            'Posts avec images/vidéos',
            'Système de likes et commentaires',
            'Messagerie en temps réel',
            'Stories temporaires',
            'Système de followers',
            'Notifications push'
          ],
          githubUrl: 'https://github.com/search?q=social+network+react+nodejs'
        }
      )
    }

    // Projets IA/ML
    if (lowerQuery.includes('ai') || lowerQuery.includes('machine learning') || lowerQuery.includes('python') || lowerQuery.includes('intelligence artificielle')) {
      projectIdeas.push(
        {
          id: 'ai-1',
          title: `Chatbot IA ${query}`,
          description: `Développez un chatbot intelligent capable de comprendre et répondre en langage naturel avec apprentissage continu.`,
          difficulty: 'intermediate',
          technologies: ['Python', 'TensorFlow', 'NLTK', 'Flask', 'OpenAI API', 'Rasa'],
          estimatedTime: '3-4 semaines',
          features: [
            'Traitement du langage naturel avancé',
            'Apprentissage continu des conversations',
            'Interface web responsive',
            'Intégrations multiples (Slack, Discord)',
            'Analytics des conversations',
            'Support multilingue'
          ],
          githubUrl: 'https://github.com/search?q=ai+chatbot+python+nlp'
        },
        {
          id: 'ai-2',
          title: `Système Reconnaissance d'Images ${query}`,
          description: `Système de reconnaissance d'images avec classification automatique, détection d'objets et analyse de sentiments visuels.`,
          difficulty: 'advanced',
          technologies: ['Python', 'OpenCV', 'TensorFlow', 'Keras', 'FastAPI', 'Docker'],
          estimatedTime: '5-7 semaines',
          features: [
            'Classification d\'images multi-classes',
            'Détection et localisation d\'objets',
            'Reconnaissance faciale',
            'Analyse de sentiments visuels',
            'API REST scalable',
            'Interface web pour upload',
            'Traitement par lots'
          ],
          githubUrl: 'https://github.com/search?q=image+recognition+tensorflow+opencv'
        },
        {
          id: 'ai-3',
          title: `Prédicteur de Prix ${query}`,
          description: `Modèle de machine learning pour prédire les prix (immobilier, actions, crypto) avec interface web.`,
          difficulty: 'intermediate',
          technologies: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'APIs financières'],
          estimatedTime: '3-4 semaines',
          features: [
            'Modèles de prédiction multiples',
            'Visualisations interactives',
            'Données en temps réel',
            'Backtesting des modèles',
            'Interface utilisateur intuitive',
            'Alertes de prix'
          ],
          githubUrl: 'https://github.com/search?q=price+prediction+machine+learning'
        }
      )
    }

    // Projets Mobile
    if (lowerQuery.includes('mobile') || lowerQuery.includes('app') || lowerQuery.includes('react native') || lowerQuery.includes('flutter')) {
      projectIdeas.push(
        {
          id: 'mobile-1',
          title: `App Fitness Tracker ${query}`,
          description: `Application mobile complète de suivi fitness avec objectifs personnalisés, statistiques et gamification.`,
          difficulty: 'intermediate',
          technologies: ['React Native', 'Firebase', 'HealthKit', 'Google Fit', 'Charts'],
          estimatedTime: '4-5 semaines',
          features: [
            'Suivi automatique des activités',
            'Objectifs personnalisés et adaptatifs',
            'Statistiques et graphiques détaillés',
            'Système de récompenses',
            'Défis entre amis',
            'Intégration wearables',
            'Notifications motivationnelles'
          ],
          githubUrl: 'https://github.com/search?q=fitness+tracker+react+native'
        },
        {
          id: 'mobile-2',
          title: `App Gestion Finances ${query}`,
          description: `Application de gestion financière personnelle avec budgets, catégorisation automatique et insights IA.`,
          difficulty: 'advanced',
          technologies: ['React Native', 'Plaid API', 'Chart.js', 'SQLite', 'Biometrics'],
          estimatedTime: '6-8 semaines',
          features: [
            'Connexion comptes bancaires sécurisée',
            'Catégorisation automatique des dépenses',
            'Budgets intelligents et alertes',
            'Insights IA sur les habitudes',
            'Objectifs d\'épargne',
            'Authentification biométrique',
            'Rapports financiers détaillés'
          ],
          githubUrl: 'https://github.com/search?q=finance+app+react+native'
        }
      )
    }

    // Projets Blockchain/Web3
    if (lowerQuery.includes('blockchain') || lowerQuery.includes('web3') || lowerQuery.includes('crypto') || lowerQuery.includes('nft')) {
      projectIdeas.push(
        {
          id: 'blockchain-1',
          title: `Marketplace NFT ${query}`,
          description: `Plateforme complète de création, achat et vente de NFTs avec fonctionnalités sociales.`,
          difficulty: 'advanced',
          technologies: ['Solidity', 'React', 'Web3.js', 'IPFS', 'MetaMask', 'Hardhat'],
          estimatedTime: '8-10 semaines',
          features: [
            'Smart contracts sécurisés',
            'Création de NFTs simplifiée',
            'Marketplace avec enchères',
            'Profils d\'artistes',
            'Système de royalties',
            'Intégration portefeuilles crypto',
            'Analytics de marché'
          ],
          githubUrl: 'https://github.com/search?q=nft+marketplace+solidity+react'
        },
        {
          id: 'blockchain-2',
          title: `DeFi Yield Farming ${query}`,
          description: `Protocole DeFi pour le yield farming avec pools de liquidité et gouvernance décentralisée.`,
          difficulty: 'advanced',
          technologies: ['Solidity', 'React', 'Web3.js', 'Chainlink', 'OpenZeppelin'],
          estimatedTime: '10-12 semaines',
          features: [
            'Pools de liquidité automatisés',
            'Calcul de rendements en temps réel',
            'Token de gouvernance',
            'Staking et rewards',
            'Oracles de prix sécurisés',
            'Interface utilisateur intuitive',
            'Audits de sécurité'
          ],
          githubUrl: 'https://github.com/search?q=defi+yield+farming+solidity'
        }
      )
    }

    // Si aucune catégorie spécifique, projets génériques
    if (projectIdeas.length === 0) {
      projectIdeas.push(
        {
          id: 'general-1',
          title: `Application ${query} Complète`,
          description: `Développez une application complète utilisant ${query} avec toutes les fonctionnalités modernes.`,
          difficulty: 'intermediate',
          technologies: [query, 'Database', 'API', 'Frontend', 'Backend'],
          estimatedTime: '4-6 semaines',
          features: [
            'Interface utilisateur moderne',
            'Base de données optimisée',
            'API REST complète',
            'Authentification sécurisée',
            'Tests automatisés',
            'Déploiement cloud'
          ],
          githubUrl: `https://github.com/search?q=${encodeURIComponent(query + ' project')}`
        },
        {
          id: 'general-2',
          title: `Outil ${query} pour Développeurs`,
          description: `Créez un outil utile pour la communauté des développeurs utilisant ${query}.`,
          difficulty: 'beginner',
          technologies: [query, 'CLI', 'Documentation', 'Testing'],
          estimatedTime: '2-3 semaines',
          features: [
            'Interface en ligne de commande',
            'Documentation complète',
            'Tests unitaires',
            'Package manager ready',
            'Configuration flexible',
            'Exemples d\'utilisation'
          ],
          githubUrl: `https://github.com/search?q=${encodeURIComponent(query + ' developer tool')}`
        }
      )
    }

    return projectIdeas.slice(0, 6) // Limiter à 6 projets pour une meilleure UX
  }

  static async getLearningPath(query: string): Promise<LearningPath> {
    // Simuler un délai de recherche
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const lowerQuery = query.toLowerCase()

    // Parcours Web Development
    if (this.isWebTechnology(query)) {
      return {
        id: 'web-dev-path',
        title: 'Parcours Développement Web Full-Stack',
        description: 'Devenez développeur web full-stack professionnel en 6 mois avec ce parcours structuré et progressif.',
        totalDuration: '6 mois (20h/semaine)',
        difficulty: 'beginner',
        steps: [
          {
            title: '1. Fondamentaux HTML/CSS/JavaScript',
            description: 'Maîtrisez les technologies de base du web moderne avec HTML5, CSS3 et JavaScript ES6+',
            estimatedTime: '4-5 semaines',
            resources: [
              { title: 'HTML/CSS Course - freeCodeCamp', url: 'https://www.freecodecamp.org/learn/responsive-web-design/', type: 'course' },
              { title: 'JavaScript Course - freeCodeCamp', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/', type: 'course' },
              { title: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web', type: 'article' },
              { title: 'JavaScript30 - 30 Day Challenge', url: 'https://javascript30.com/', type: 'practice' }
            ]
          },
          {
            title: '2. Framework Frontend (React)',
            description: 'Apprenez React pour créer des interfaces utilisateur modernes et interactives',
            estimatedTime: '5-6 semaines',
            resources: [
              { title: 'React Official Tutorial', url: 'https://react.dev/learn', type: 'course' },
              { title: 'React Course - Scrimba', url: 'https://scrimba.com/learn/learnreact', type: 'course' },
              { title: 'React Hooks in Depth', url: 'https://www.youtube.com/results?search_query=react+hooks+tutorial', type: 'video' },
              { title: 'Build React Projects', url: 'https://github.com/search?q=react+projects+beginner', type: 'practice' }
            ]
          },
          {
            title: '3. Backend avec Node.js',
            description: 'Développez des APIs robustes et des serveurs avec Node.js et Express',
            estimatedTime: '4-5 semaines',
            resources: [
              { title: 'Node.js Course - freeCodeCamp', url: 'https://www.freecodecamp.org/learn/back-end-development-and-apis/', type: 'course' },
              { title: 'Express.js Guide Complet', url: 'https://expressjs.com/en/guide/routing.html', type: 'article' },
              { title: 'Build REST APIs with Node.js', url: 'https://www.youtube.com/results?search_query=nodejs+rest+api+tutorial', type: 'video' },
              { title: 'Node.js Best Practices', url: 'https://github.com/goldbergyoni/nodebestpractices', type: 'article' }
            ]
          },
          {
            title: '4. Bases de Données',
            description: 'Maîtrisez MongoDB (NoSQL) et PostgreSQL (SQL) pour la persistance des données',
            estimatedTime: '3-4 semaines',
            resources: [
              { title: 'MongoDB University', url: 'https://university.mongodb.com/', type: 'course' },
              { title: 'PostgreSQL Tutorial', url: 'https://www.postgresqltutorial.com/', type: 'course' },
              { title: 'Database Design Principles', url: 'https://www.youtube.com/results?search_query=database+design+tutorial', type: 'video' },
              { title: 'SQL Practice - HackerRank', url: 'https://www.hackerrank.com/domains/sql', type: 'practice' }
            ]
          },
          {
            title: '5. Outils et DevOps',
            description: 'Apprenez Git, Docker, CI/CD et le déploiement d\'applications',
            estimatedTime: '3-4 semaines',
            resources: [
              { title: 'Git Tutorial Complet', url: 'https://www.atlassian.com/git/tutorials', type: 'course' },
              { title: 'Docker pour Développeurs', url: 'https://www.docker.com/101-tutorial', type: 'course' },
              { title: 'CI/CD avec GitHub Actions', url: 'https://docs.github.com/en/actions', type: 'article' },
              { title: 'Déploiement sur Vercel/Netlify', url: 'https://vercel.com/docs', type: 'article' }
            ]
          },
          {
            title: '6. Projet Final Full-Stack',
            description: 'Construisez une application complète intégrant toutes vos compétences',
            estimatedTime: '4-6 semaines',
            resources: [
              { title: 'Idées de Projets Full-Stack', url: 'https://github.com/search?q=fullstack+project+ideas', type: 'article' },
              { title: 'Portfolio de Développeur', url: 'https://www.youtube.com/results?search_query=developer+portfolio+tutorial', type: 'video' },
              { title: 'Code Review Best Practices', url: 'https://google.github.io/eng-practices/review/', type: 'article' },
              { title: 'Préparer les Entretiens Tech', url: 'https://leetcode.com/', type: 'practice' }
            ]
          }
        ]
      }
    }

    // Parcours IA/ML
    if (lowerQuery.includes('ai') || lowerQuery.includes('machine learning') || lowerQuery.includes('intelligence artificielle')) {
      return {
        id: 'ai-ml-path',
        title: 'Parcours Intelligence Artificielle et Machine Learning',
        description: 'Devenez expert en IA et ML avec ce parcours complet couvrant la théorie et la pratique.',
        totalDuration: '8 mois (15h/semaine)',
        difficulty: 'intermediate',
        steps: [
          {
            title: '1. Mathématiques et Statistiques',
            description: 'Fondamentaux mathématiques essentiels pour comprendre les algorithmes de ML',
            estimatedTime: '6-8 semaines',
            resources: [
              { title: 'Linear Algebra - Khan Academy', url: 'https://www.khanacademy.org/math/linear-algebra', type: 'course' },
              { title: 'Statistics Course - Coursera', url: 'https://www.coursera.org/learn/basic-statistics', type: 'course' },
              { title: 'Calculus for ML', url: 'https://www.youtube.com/results?search_query=calculus+machine+learning', type: 'video' },
              { title: 'Math for ML - Practice', url: 'https://github.com/dair-ai/Mathematics-for-ML', type: 'practice' }
            ]
          },
          {
            title: '2. Python pour Data Science',
            description: 'Maîtrisez Python et les bibliothèques essentielles (NumPy, Pandas, Matplotlib)',
            estimatedTime: '4-5 semaines',
            resources: [
              { title: 'Python for Data Science - Coursera', url: 'https://www.coursera.org/learn/python-data-analysis', type: 'course' },
              { title: 'Pandas Tutorial Complet', url: 'https://pandas.pydata.org/docs/user_guide/', type: 'article' },
              { title: 'NumPy Fundamentals', url: 'https://numpy.org/learn/', type: 'article' },
              { title: 'Data Visualization with Python', url: 'https://www.kaggle.com/learn/data-visualization', type: 'practice' }
            ]
          },
          {
            title: '3. Machine Learning Fondamentaux',
            description: 'Apprenez les algorithmes de ML supervisé et non-supervisé',
            estimatedTime: '6-8 semaines',
            resources: [
              { title: 'ML Course - Andrew Ng', url: 'https://www.coursera.org/learn/machine-learning', type: 'course' },
              { title: 'Scikit-learn Tutorial', url: 'https://scikit-learn.org/stable/tutorial/', type: 'article' },
              { title: 'ML Algorithms Explained', url: 'https://www.youtube.com/results?search_query=machine+learning+algorithms+explained', type: 'video' },
              { title: 'Kaggle Learn ML', url: 'https://www.kaggle.com/learn/intro-to-machine-learning', type: 'practice' }
            ]
          },
          {
            title: '4. Deep Learning',
            description: 'Plongez dans les réseaux de neurones et le deep learning avec TensorFlow/PyTorch',
            estimatedTime: '8-10 semaines',
            resources: [
              { title: 'Deep Learning Specialization', url: 'https://www.coursera.org/specializations/deep-learning', type: 'course' },
              { title: 'TensorFlow Tutorial', url: 'https://www.tensorflow.org/learn', type: 'article' },
              { title: 'PyTorch Tutorials', url: 'https://pytorch.org/tutorials/', type: 'article' },
              { title: 'Deep Learning Projects', url: 'https://github.com/search?q=deep+learning+projects', type: 'practice' }
            ]
          },
          {
            title: '5. Spécialisations IA',
            description: 'Choisissez votre spécialisation : NLP, Computer Vision, ou Reinforcement Learning',
            estimatedTime: '6-8 semaines',
            resources: [
              { title: 'NLP with Python', url: 'https://www.nltk.org/book/', type: 'course' },
              { title: 'Computer Vision Course', url: 'https://www.coursera.org/learn/convolutional-neural-networks', type: 'course' },
              { title: 'Reinforcement Learning', url: 'https://www.youtube.com/results?search_query=reinforcement+learning+course', type: 'video' },
              { title: 'Hugging Face Transformers', url: 'https://huggingface.co/course/', type: 'practice' }
            ]
          },
          {
            title: '6. Projets et Déploiement',
            description: 'Construisez et déployez des modèles IA en production',
            estimatedTime: '4-6 semaines',
            resources: [
              { title: 'MLOps Course', url: 'https://www.coursera.org/learn/introduction-to-machine-learning-in-production', type: 'course' },
              { title: 'Model Deployment with Flask', url: 'https://www.youtube.com/results?search_query=ml+model+deployment+flask', type: 'video' },
              { title: 'Docker for ML', url: 'https://github.com/search?q=docker+machine+learning', type: 'article' },
              { title: 'Kaggle Competitions', url: 'https://www.kaggle.com/competitions', type: 'practice' }
            ]
          }
        ]
      }
    }

    // Parcours Mobile Development
    if (lowerQuery.includes('mobile') || lowerQuery.includes('react native') || lowerQuery.includes('flutter')) {
      return {
        id: 'mobile-dev-path',
        title: 'Parcours Développement Mobile Cross-Platform',
        description: 'Maîtrisez le développement d\'applications mobiles avec React Native et Flutter.',
        totalDuration: '5 mois (18h/semaine)',
        difficulty: 'intermediate',
        steps: [
          {
            title: '1. Fondamentaux Mobile',
            description: 'Comprenez les spécificités du développement mobile et les plateformes',
            estimatedTime: '2-3 semaines',
            resources: [
              { title: 'Mobile Development Basics', url: 'https://developer.android.com/guide', type: 'article' },
              { title: 'iOS Human Interface Guidelines', url: 'https://developer.apple.com/design/human-interface-guidelines/', type: 'article' },
              { title: 'Mobile UX Design', url: 'https://www.youtube.com/results?search_query=mobile+ux+design', type: 'video' },
              { title: 'Mobile Performance Best Practices', url: 'https://web.dev/mobile/', type: 'article' }
            ]
          },
          {
            title: '2. React Native Fundamentals',
            description: 'Apprenez React Native pour développer des apps iOS et Android',
            estimatedTime: '6-8 semaines',
            resources: [
              { title: 'React Native Tutorial', url: 'https://reactnative.dev/docs/tutorial', type: 'course' },
              { title: 'React Native Course - Udemy', url: 'https://www.udemy.com/courses/search/?q=react+native', type: 'course' },
              { title: 'Navigation in React Native', url: 'https://reactnavigation.org/docs/getting-started/', type: 'article' },
              { title: 'React Native Projects', url: 'https://github.com/search?q=react+native+projects', type: 'practice' }
            ]
          },
          {
            title: '3. State Management et APIs',
            description: 'Gérez l\'état de vos apps et intégrez des APIs externes',
            estimatedTime: '3-4 semaines',
            resources: [
              { title: 'Redux for React Native', url: 'https://redux.js.org/tutorials/fundamentals/part-1-overview', type: 'course' },
              { title: 'Context API Tutorial', url: 'https://www.youtube.com/results?search_query=react+context+api+tutorial', type: 'video' },
              { title: 'REST APIs in React Native', url: 'https://reactnative.dev/docs/network', type: 'article' },
              { title: 'AsyncStorage Guide', url: 'https://react-native-async-storage.github.io/async-storage/', type: 'article' }
            ]
          },
          {
            title: '4. Fonctionnalités Natives',
            description: 'Accédez aux fonctionnalités natives du téléphone (caméra, GPS, etc.)',
            estimatedTime: '4-5 semaines',
            resources: [
              { title: 'React Native Camera', url: 'https://github.com/react-native-camera/react-native-camera', type: 'article' },
              { title: 'Geolocation in React Native', url: 'https://github.com/react-native-geolocation/react-native-geolocation', type: 'article' },
              { title: 'Push Notifications', url: 'https://www.youtube.com/results?search_query=react+native+push+notifications', type: 'video' },
              { title: 'Native Modules Tutorial', url: 'https://reactnative.dev/docs/native-modules-intro', type: 'practice' }
            ]
          },
          {
            title: '5. Tests et Performance',
            description: 'Testez vos applications et optimisez les performances',
            estimatedTime: '3-4 semaines',
            resources: [
              { title: 'Testing React Native Apps', url: 'https://reactnative.dev/docs/testing-overview', type: 'course' },
              { title: 'Jest and Detox Tutorial', url: 'https://www.youtube.com/results?search_query=react+native+testing+jest+detox', type: 'video' },
              { title: 'Performance Optimization', url: 'https://reactnative.dev/docs/performance', type: 'article' },
              { title: 'Debugging React Native', url: 'https://reactnative.dev/docs/debugging', type: 'article' }
            ]
          },
          {
            title: '6. Publication et Déploiement',
            description: 'Publiez vos apps sur les stores et gérez les mises à jour',
            estimatedTime: '2-3 semaines',
            resources: [
              { title: 'Publishing to App Store', url: 'https://reactnative.dev/docs/publishing-to-app-store', type: 'course' },
              { title: 'Publishing to Google Play', url: 'https://reactnative.dev/docs/signed-apk-android', type: 'course' },
              { title: 'CodePush for Updates', url: 'https://github.com/microsoft/react-native-code-push', type: 'article' },
              { title: 'App Store Optimization', url: 'https://www.youtube.com/results?search_query=app+store+optimization', type: 'video' }
            ]
          }
        ]
      }
    }

    // Parcours par défaut
    return {
      id: 'general-path',
      title: `Parcours d'apprentissage ${query}`,
      description: `Parcours personnalisé pour maîtriser ${query} étape par étape avec des ressources de qualité.`,
      totalDuration: '3-4 mois (12h/semaine)',
      difficulty: 'beginner',
      steps: [
        {
          title: `1. Introduction à ${query}`,
          description: `Découvrez les concepts fondamentaux et l'écosystème de ${query}`,
          estimatedTime: '2-3 semaines',
          resources: [
            { title: `${query} Documentation Officielle`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' official documentation')}`, type: 'article' },
            { title: `${query} Tutorial pour Débutants`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + ' tutorial beginner')}`, type: 'video' },
            { title: `Cours ${query} - Coursera`, url: `https://www.coursera.org/search?query=${encodeURIComponent(query)}`, type: 'course' },
            { title: `${query} Cheat Sheet`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' cheat sheet')}`, type: 'article' }
          ]
        },
        {
          title: `2. Pratique avec ${query}`,
          description: `Mettez en pratique vos connaissances avec des exercices et mini-projets`,
          estimatedTime: '3-4 semaines',
          resources: [
            { title: `${query} Exercices Pratiques`, url: `https://github.com/search?q=${encodeURIComponent(query + ' exercises')}`, type: 'practice' },
            { title: `${query} Coding Challenges`, url: `https://www.hackerrank.com/domains`, type: 'practice' },
            { title: `${query} Mini-Projets`, url: `https://github.com/search?q=${encodeURIComponent(query + ' mini projects')}`, type: 'practice' },
            { title: `${query} Best Practices`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' best practices')}`, type: 'article' }
          ]
        },
        {
          title: `3. Concepts Avancés ${query}`,
          description: `Approfondissez vos connaissances avec des concepts plus complexes`,
          estimatedTime: '4-5 semaines',
          resources: [
            { title: `${query} Avancé - Cours`, url: `https://www.udemy.com/courses/search/?q=${encodeURIComponent('advanced ' + query)}`, type: 'course' },
            { title: `${query} Design Patterns`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' design patterns')}`, type: 'article' },
            { title: `${query} Performance`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + ' performance optimization')}`, type: 'video' },
            { title: `${query} Architecture`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' architecture patterns')}`, type: 'article' }
          ]
        },
        {
          title: `4. Projet Final ${query}`,
          description: `Construisez un projet complet pour démontrer votre maîtrise`,
          estimatedTime: '4-6 semaines',
          resources: [
            { title: `${query} Project Ideas`, url: `https://github.com/search?q=${encodeURIComponent(query + ' project ideas')}`, type: 'article' },
            { title: `${query} Portfolio Projects`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' portfolio projects')}`, type: 'article' },
            { title: `Code Review ${query}`, url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query + ' code review')}`, type: 'video' },
            { title: `${query} Testing`, url: `https://www.google.com/search?q=${encodeURIComponent(query + ' testing tutorial')}`, type: 'practice' }
          ]
        }
      ]
    }
  }

  private static isWebTechnology(query: string): boolean {
    const webTechs = ['javascript', 'react', 'vue', 'angular', 'html', 'css', 'node', 'express', 'web', 'frontend', 'backend', 'fullstack']
    return webTechs.some(tech => query.toLowerCase().includes(tech))
  }
}