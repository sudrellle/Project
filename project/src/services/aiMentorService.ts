// Service pour le mentor IA
export interface MentorResponse {
  message: string
  suggestions: string[]
  resources: Array<{
    title: string
    url: string
    type: 'article' | 'video' | 'course' | 'documentation'
  }>
}

export class AIMentorService {
  private static readonly API_ENDPOINT = 'https://api.openai.com/v1/chat/completions'
  
  static async askMentor(question: string, context?: string): Promise<MentorResponse> {
    try {
      // Simuler une réponse de mentor IA intelligente
      const responses = this.generateMentorResponse(question, context)
      return responses
    } catch (error) {
      console.error('Error asking AI mentor:', error)
      return {
        message: "Je suis désolé, je rencontre des difficultés techniques. Pouvez-vous reformuler votre question ?",
        suggestions: [],
        resources: []
      }
    }
  }

  private static generateMentorResponse(question: string, context?: string): MentorResponse {
    const lowerQuestion = question.toLowerCase()
    
    if (lowerQuestion.includes('react') || lowerQuestion.includes('frontend')) {
      return {
        message: "React est un excellent choix pour le développement frontend ! Voici ce que je recommande pour votre apprentissage :",
        suggestions: [
          "Commencez par maîtriser les hooks (useState, useEffect, useContext)",
          "Apprenez les patterns de gestion d'état avec Redux ou Zustand",
          "Pratiquez avec des projets concrets comme un e-commerce ou un dashboard",
          "Explorez Next.js pour le rendu côté serveur"
        ],
        resources: [
          {
            title: "React Documentation Officielle",
            url: "https://react.dev",
            type: "documentation"
          },
          {
            title: "React Hooks in Action",
            url: "https://www.youtube.com/watch?v=O6P86uwfdR0",
            type: "video"
          },
          {
            title: "Complete React Course 2024",
            url: "https://www.udemy.com/course/react-the-complete-guide",
            type: "course"
          }
        ]
      }
    }
    
    if (lowerQuestion.includes('hackathon') || lowerQuestion.includes('competition')) {
      return {
        message: "Excellente question sur les hackathons ! Voici mes conseils pour réussir :",
        suggestions: [
          "Formez une équipe équilibrée (développeur, designer, business)",
          "Choisissez un problème que vous comprenez bien",
          "Préparez un MVP fonctionnel plutôt qu'une solution complexe",
          "Pratiquez votre pitch - la présentation est cruciale",
          "Utilisez des technologies que vous maîtrisez déjà"
        ],
        resources: [
          {
            title: "Guide complet des hackathons",
            url: "https://hackathon.guide",
            type: "article"
          },
          {
            title: "Comment gagner un hackathon",
            url: "https://www.youtube.com/watch?v=hackathon-tips",
            type: "video"
          }
        ]
      }
    }
    
    if (lowerQuestion.includes('ai') || lowerQuestion.includes('machine learning') || lowerQuestion.includes('ml')) {
      return {
        message: "L'IA et le Machine Learning sont des domaines passionnants ! Voici un parcours structuré :",
        suggestions: [
          "Maîtrisez Python et les bibliothèques NumPy, Pandas",
          "Apprenez les bases des statistiques et des mathématiques",
          "Commencez par des projets simples (classification, régression)",
          "Explorez TensorFlow ou PyTorch pour le deep learning",
          "Participez à des compétitions Kaggle"
        ],
        resources: [
          {
            title: "Machine Learning Course - Andrew Ng",
            url: "https://www.coursera.org/learn/machine-learning",
            type: "course"
          },
          {
            title: "Python for Data Science",
            url: "https://www.kaggle.com/learn/python",
            type: "course"
          },
          {
            title: "TensorFlow Documentation",
            url: "https://www.tensorflow.org/learn",
            type: "documentation"
          }
        ]
      }
    }
    
    // Réponse générale
    return {
      message: "C'est une excellente question ! Voici quelques conseils généraux pour votre parcours de développement :",
      suggestions: [
        "Définissez clairement vos objectifs d'apprentissage",
        "Pratiquez régulièrement avec des projets concrets",
        "Rejoignez des communautés de développeurs",
        "Participez à des hackathons pour acquérir de l'expérience",
        "Restez à jour avec les dernières technologies"
      ],
      resources: [
        {
          title: "FreeCodeCamp",
          url: "https://www.freecodecamp.org",
          type: "course"
        },
        {
          title: "MDN Web Docs",
          url: "https://developer.mozilla.org",
          type: "documentation"
        },
        {
          title: "GitHub Learning Lab",
          url: "https://lab.github.com",
          type: "course"
        }
      ]
    }
  }
}