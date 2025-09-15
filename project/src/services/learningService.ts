// Service pour les cours réels
export interface Course {
  id: string
  title: string
  description: string
  instructor: string
  duration: string
  difficulty: 'beginner' | 'intermediate' | 'advanced'
  category: string
  modules: Module[]
  skills: string[]
  rating: number
  studentsCount: number
  price: number
  isFree: boolean
  certificateAvailable: boolean
  url: string
  thumbnail: string
}

export interface Module {
  id: string
  title: string
  description: string
  duration: string
  videoUrl?: string
  resources: Array<{
    title: string
    url: string
    type: 'pdf' | 'link' | 'code'
  }>
  completed: boolean
}

export class LearningService {
  static async getRealCourses(): Promise<Course[]> {
    try {
      // Vrais cours populaires avec liens réels
      const realCourses: Course[] = [
        {
          id: 'course-1',
          title: 'Complete Web Development Bootcamp 2024',
          description: 'Apprenez le développement web complet avec HTML, CSS, JavaScript, React, Node.js, et MongoDB. Plus de 50 projets pratiques inclus.',
          instructor: 'Dr. Angela Yu',
          duration: '65 heures',
          difficulty: 'beginner',
          category: 'Web Development',
          rating: 4.7,
          studentsCount: 842000,
          price: 89.99,
          isFree: false,
          certificateAvailable: true,
          url: 'https://www.udemy.com/course/the-complete-web-development-bootcamp/',
          thumbnail: 'https://images.pexels.com/photos/270348/pexels-photo-270348.jpeg',
          skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Express'],
          modules: [
            {
              id: 'mod-1-1',
              title: 'Introduction au développement web',
              description: 'Comprendre les bases du web et configurer votre environnement de développement',
              duration: '2h 30min',
              videoUrl: 'https://www.youtube.com/watch?v=UB1O30fR-EE',
              resources: [
                { title: 'Guide d\'installation', url: 'https://code.visualstudio.com/docs/setup/setup-overview', type: 'link' },
                { title: 'Code de démarrage', url: 'https://github.com/microsoft/vscode', type: 'code' }
              ],
              completed: false
            },
            {
              id: 'mod-1-2',
              title: 'HTML5 et structure web',
              description: 'Maîtriser HTML5 et créer des structures web sémantiques',
              duration: '4h 15min',
              videoUrl: 'https://www.youtube.com/watch?v=pQN-pnXPaVg',
              resources: [
                { title: 'Référence HTML5', url: 'https://developer.mozilla.org/en-US/docs/Web/HTML', type: 'link' }
              ],
              completed: false
            }
          ]
        },
        {
          id: 'course-2',
          title: 'Machine Learning A-Z: Python & R in Data Science',
          description: 'Cours complet de Machine Learning avec Python et R. Apprenez tous les algorithmes ML avec des projets réels.',
          instructor: 'Kirill Eremenko, Hadelin de Ponteves',
          duration: '44 heures',
          difficulty: 'intermediate',
          category: 'Data Science',
          rating: 4.5,
          studentsCount: 1200000,
          price: 94.99,
          isFree: false,
          certificateAvailable: true,
          url: 'https://www.udemy.com/course/machinelearning/',
          thumbnail: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg',
          skills: ['Python', 'R', 'Machine Learning', 'Data Science', 'TensorFlow', 'Scikit-learn'],
          modules: [
            {
              id: 'mod-2-1',
              title: 'Introduction au Machine Learning',
              description: 'Comprendre les concepts fondamentaux du ML',
              duration: '3h 00min',
              videoUrl: 'https://www.youtube.com/watch?v=aircAruvnKk',
              resources: [
                { title: 'Datasets du cours', url: 'https://www.kaggle.com/datasets', type: 'link' }
              ],
              completed: false
            }
          ]
        },
        {
          id: 'course-3',
          title: 'React - The Complete Guide 2024',
          description: 'Maîtrisez React avec hooks, context, Redux, et Next.js. Projets pratiques inclus.',
          instructor: 'Maximilian Schwarzmüller',
          duration: '48 heures',
          difficulty: 'intermediate',
          category: 'Frontend',
          rating: 4.6,
          studentsCount: 650000,
          price: 84.99,
          isFree: false,
          certificateAvailable: true,
          url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/',
          thumbnail: 'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg',
          skills: ['React', 'Redux', 'Next.js', 'TypeScript', 'Testing'],
          modules: [
            {
              id: 'mod-3-1',
              title: 'React Fundamentals',
              description: 'Components, JSX, Props et State',
              duration: '5h 00min',
              videoUrl: 'https://www.youtube.com/watch?v=Ke90Tje7VS0',
              resources: [
                { title: 'React Docs', url: 'https://react.dev', type: 'link' }
              ],
              completed: false
            }
          ]
        },
        {
          id: 'course-4',
          title: 'Python for Everybody Specialization',
          description: 'Apprenez Python depuis zéro. Parfait pour les débutants en programmation.',
          instructor: 'Charles Severance',
          duration: '32 heures',
          difficulty: 'beginner',
          category: 'Programming',
          rating: 4.8,
          studentsCount: 2100000,
          price: 0,
          isFree: true,
          certificateAvailable: true,
          url: 'https://www.coursera.org/specializations/python',
          thumbnail: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg',
          skills: ['Python', 'Programming Basics', 'Data Structures', 'Web Scraping'],
          modules: [
            {
              id: 'mod-4-1',
              title: 'Getting Started with Python',
              description: 'Installation et premiers pas avec Python',
              duration: '4h 00min',
              videoUrl: 'https://www.youtube.com/watch?v=8DvywoWv6fI',
              resources: [
                { title: 'Python.org', url: 'https://www.python.org', type: 'link' }
              ],
              completed: false
            }
          ]
        },
        {
          id: 'course-5',
          title: 'AWS Cloud Practitioner Essentials',
          description: 'Découvrez les services AWS et préparez-vous à la certification Cloud Practitioner.',
          instructor: 'AWS Training',
          duration: '6 heures',
          difficulty: 'beginner',
          category: 'Cloud Computing',
          rating: 4.4,
          studentsCount: 450000,
          price: 0,
          isFree: true,
          certificateAvailable: true,
          url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/',
          thumbnail: 'https://images.pexels.com/photos/1181298/pexels-photo-1181298.jpeg',
          skills: ['AWS', 'Cloud Computing', 'EC2', 'S3', 'Lambda'],
          modules: [
            {
              id: 'mod-5-1',
              title: 'Introduction to AWS',
              description: 'Vue d\'ensemble des services AWS',
              duration: '1h 30min',
              videoUrl: 'https://www.youtube.com/watch?v=3hLmDS179YE',
              resources: [
                { title: 'AWS Documentation', url: 'https://docs.aws.amazon.com', type: 'link' }
              ],
              completed: false
            }
          ]
        },
        {
          id: 'course-6',
          title: 'Full Stack Open 2024',
          description: 'Cours universitaire gratuit sur le développement web moderne avec React, Node.js, et GraphQL.',
          instructor: 'University of Helsinki',
          duration: '200+ heures',
          difficulty: 'advanced',
          category: 'Full Stack',
          rating: 4.9,
          studentsCount: 180000,
          price: 0,
          isFree: true,
          certificateAvailable: true,
          url: 'https://fullstackopen.com/en/',
          thumbnail: 'https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg',
          skills: ['React', 'Node.js', 'Express', 'MongoDB', 'GraphQL', 'TypeScript'],
          modules: [
            {
              id: 'mod-6-1',
              title: 'Introduction to React',
              description: 'Fundamentals of React development',
              duration: '15h 00min',
              videoUrl: 'https://www.youtube.com/watch?v=1wZoGFF_oi4',
              resources: [
                { title: 'Course Material', url: 'https://fullstackopen.com/en/part1', type: 'link' }
              ],
              completed: false
            }
          ]
        }
      ]

      return realCourses
    } catch (error) {
      console.error('Error fetching courses:', error)
      return []
    }
  }

  static async startCourse(courseId: string, userId: string): Promise<boolean> {
    try {
      // Ici on enregistrerait le début du cours dans la base de données
      console.log(`Starting course ${courseId} for user ${userId}`)
      return true
    } catch (error) {
      console.error('Error starting course:', error)
      return false
    }
  }
}