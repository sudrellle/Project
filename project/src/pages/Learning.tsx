import React, { useState, useEffect } from 'react'
import { BookOpen, Clock, Star, Play, CheckCircle, Users, Award, ExternalLink } from 'lucide-react'
import { LearningService, Course } from '../services/learningService'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'
import AIMentor from '../components/AIMentor'

const Learning = () => {
  const { user } = useAuth()
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [showMentor, setShowMentor] = useState(false)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const realCourses = await LearningService.getRealCourses()
      setCourses(realCourses)
    } catch (error) {
      console.error('Error fetching courses:', error)
      toast.error('Failed to load courses')
    } finally {
      setLoading(false)
    }
  }

  const handleStartCourse = async (course: Course) => {
    if (!user) {
      toast.error('Please sign in to start learning')
      return
    }

    try {
      // Enregistrer le début du cours dans la base de données
      const { error } = await supabase
        .from('user_progress')
        .upsert([
          {
            user_id: user.id,
            learning_path_id: course.id,
            current_module: 0,
            progress_percentage: 0,
            started_at: new Date().toISOString()
          }
        ])

      if (error) throw error

      toast.success(`Cours "${course.title}" commencé !`)
      
      // Ouvrir le cours dans un nouvel onglet
      window.open(course.url, '_blank', 'noopener,noreferrer')
    } catch (error) {
      console.error('Error starting course:', error)
      toast.error('Failed to start course')
    }
  }

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'beginner':
        return 'bg-green-100 text-green-800'
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800'
      case 'advanced':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredCourses = courses.filter((course) => {
    if (filter === 'all') return true
    if (filter === 'free') return course.isFree
    return course.difficulty === filter
  })

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-lg shadow-md p-6">
              <div className="h-6 bg-gray-200 rounded mb-4"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-3/4"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Learning Paths</h1>
            <p className="text-gray-600">Cours réels et certifiés pour développer vos compétences.</p>
          </div>
          <button
            onClick={() => setShowMentor(!showMentor)}
            className="btn-primary flex items-center space-x-2"
          >
            <BookOpen className="w-4 h-4" />
            <span>{showMentor ? 'Masquer' : 'Mentor IA'}</span>
          </button>
        </div>
      </div>

      {/* AI Mentor */}
      {showMentor && (
        <div className="mb-8">
          <AIMentor />
        </div>
      )}

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Tous les cours ({courses.length})
          </button>
          <button
            onClick={() => setFilter('free')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'free'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Gratuits ({courses.filter(c => c.isFree).length})
          </button>
          <button
            onClick={() => setFilter('beginner')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'beginner'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Débutant
          </button>
          <button
            onClick={() => setFilter('intermediate')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'intermediate'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Intermédiaire
          </button>
          <button
            onClick={() => setFilter('advanced')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'advanced'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Avancé
          </button>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map((course) => (
          <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
            <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
              <img 
                src={course.thumbnail} 
                alt={course.title}
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute top-4 left-4">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(course.difficulty)}`}>
                  {course.difficulty}
                </span>
              </div>
              <div className="absolute top-4 right-4">
                {course.isFree ? (
                  <span className="px-2 py-1 bg-green-500 text-white text-xs rounded-full font-medium">
                    GRATUIT
                  </span>
                ) : (
                  <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full font-medium">
                    ${course.price}
                  </span>
                )}
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-1 text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="text-sm text-gray-600">{course.rating}</span>
                </div>
                <div className="flex items-center space-x-1 text-gray-500">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">{course.studentsCount.toLocaleString()}</span>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">{course.title}</h3>
              <p className="text-gray-600 mb-3 text-sm line-clamp-3">{course.description}</p>
              <p className="text-sm text-gray-500 mb-4">Par {course.instructor}</p>

              <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <BookOpen className="w-4 h-4" />
                  <span>{course.modules.length} modules</span>
                </div>
                {course.certificateAvailable && (
                  <div className="flex items-center space-x-1">
                    <Award className="w-4 h-4" />
                    <span>Certificat</span>
                  </div>
                )}
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Compétences :</h4>
                <div className="flex flex-wrap gap-1">
                  {course.skills.slice(0, 3).map((skill, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {skill}
                    </span>
                  ))}
                  {course.skills.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                      +{course.skills.length - 3} plus
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                <span className="text-sm text-gray-500">{course.category}</span>
                <div className="flex space-x-2">
                  <a
                    href={course.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 p-2"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <button 
                    onClick={() => handleStartCourse(course)}
                    className="btn-primary flex items-center space-x-2 px-4 py-2"
                  >
                    <Play className="w-4 h-4" />
                    <span>Commencer</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun cours trouvé</h3>
          <p className="text-gray-600">Essayez d'ajuster vos filtres pour voir plus de cours.</p>
        </div>
      )}
    </div>
  )
}

export default Learning