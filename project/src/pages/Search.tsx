import React, { useState } from 'react'
import { Search as SearchIcon, Filter, BookOpen, Video, FileText, Code, Lightbulb, Map } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { SearchService, ProjectIdea, LearningPath } from '../services/searchService'
import toast from 'react-hot-toast'

const Search = () => {
  const { user } = useAuth()
  const [query, setQuery] = useState('')
  const [searchType, setSearchType] = useState<'general' | 'hackathon' | 'learning' | 'project'>('general')
  const [results, setResults] = useState([])
  const [projectIdeas, setProjectIdeas] = useState<ProjectIdea[]>([])
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null)
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) {
      toast.error('Veuillez entrer une requête de recherche')
      return
    }

    setLoading(true)
    
    try {
      // Sauvegarder la recherche dans la base de données
      let searchId = null
      if (user) {
        const { data, error } = await supabase
          .from('user_searches')
          .insert([
            {
              user_id: user.id,
              query: query.trim(),
              search_type: searchType,
              results_count: 0
            }
          ])
          .select()
          .single()

        if (error) {
          console.error('Erreur sauvegarde recherche:', error)
          // Ne pas bloquer la recherche si la sauvegarde échoue
        } else {
          searchId = data?.id
        }
      }

      // Effectuer la recherche selon le type
      if (searchType === 'project') {
        const ideas = await SearchService.getProjectIdeas(query)
        setProjectIdeas(ideas)
        setResults([])
        setLearningPath(null)
        
        // Mettre à jour le nombre de résultats
        if (user && searchId) {
          await supabase
            .from('user_searches')
            .update({ results_count: ideas.length })
            .eq('id', searchId)
        }
      } else if (searchType === 'learning') {
        const path = await SearchService.getLearningPath(query)
        setLearningPath(path)
        setResults([])
        setProjectIdeas([])
        
        // Mettre à jour le nombre de résultats
        if (user && searchId) {
          await supabase
            .from('user_searches')
            .update({ results_count: path.steps.length })
            .eq('id', searchId)
        }
      } else {
        const searchResults = await SearchService.searchContent(query, searchType)
        setResults(searchResults)
        setProjectIdeas([])
        setLearningPath(null)
        
        // Mettre à jour le nombre de résultats
        if (user && searchId) {
          await supabase
            .from('user_searches')
            .update({ results_count: searchResults.length })
            .eq('id', searchId)
        }
      }

      toast.success(`${searchType === 'project' ? projectIdeas.length || 'Plusieurs' : searchType === 'learning' ? '1 parcours' : results.length || 'Plusieurs'} résultat(s) trouvé(s)!`)
    } catch (error) {
      console.error('Erreur lors de la recherche:', error)
      toast.error('Erreur lors de la recherche. Veuillez réessayer.')
    } finally {
      setLoading(false)
    }
  }

  const handleResultClick = async (result: any) => {
    if (user) {
      try {
        // Suivre les résultats cliqués
        await supabase
          .from('user_searches')
          .update({ 
            clicked_results: [result.title] 
          })
          .eq('user_id', user.id)
          .eq('query', query.trim())
          .order('created_at', { ascending: false })
          .limit(1)
      } catch (error) {
        console.error('Erreur lors du suivi du clic:', error)
      }
    }
    
    // Ouvrir le résultat dans un nouvel onglet
    window.open(result.url, '_blank', 'noopener,noreferrer')
  }

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-5 h-5" />
      case 'course':
        return <BookOpen className="w-5 h-5" />
      case 'tutorial':
        return <Code className="w-5 h-5" />
      default:
        return <FileText className="w-5 h-5" />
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

  const getSearchTypeDescription = () => {
    switch (searchType) {
      case 'general':
        return 'Recherche générale de ressources d\'apprentissage (cours, tutoriels, documentation)'
      case 'hackathon':
        return 'Ressources spécialisées pour préparer et réussir des hackathons'
      case 'learning':
        return 'Parcours d\'apprentissage structuré avec étapes et ressources organisées'
      case 'project':
        return 'Idées de projets pratiques avec technologies et fonctionnalités détaillées'
      default:
        return 'Recherche de ressources'
    }
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Recherche de Ressources d'Apprentissage</h1>
        <p className="text-gray-600">Trouvez des tutoriels, cours, parcours d'apprentissage et idées de projets pour maîtriser de nouvelles technologies.</p>
      </div>

      {/* Formulaire de recherche */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ex: React, Python, Machine Learning, Web Development..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="md:w-64">
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value as any)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="general">📚 Général</option>
                <option value="hackathon">🏆 Préparation Hackathon</option>
                <option value="learning">🗺️ Parcours d'Apprentissage</option>
                <option value="project">💡 Idées de Projets</option>
              </select>
            </div>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-8 py-3 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  <span>Recherche...</span>
                </>
              ) : (
                <>
                  <SearchIcon className="w-4 h-4" />
                  <span>Rechercher</span>
                </>
              )}
            </button>
          </div>
          <p className="text-sm text-gray-500 flex items-center space-x-1">
            <span>💡</span>
            <span>{getSearchTypeDescription()}</span>
          </p>
        </form>
      </div>

      {/* Résultats de recherche générale */}
      {results.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900">Résultats de Recherche</h2>
            <span className="text-gray-600">{results.length} résultats trouvés</span>
          </div>

          <div className="space-y-4">
            {results.map((result: any) => (
              <div key={result.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-blue-500">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getContentIcon(result.content_type)}
                    <h3 
                      className="text-xl font-semibold text-gray-900 hover:text-blue-600 cursor-pointer"
                      onClick={() => handleResultClick(result)}
                    >
                      {result.title}
                    </h3>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(result.difficulty_level)}`}>
                      {result.difficulty_level}
                    </span>
                    <span className="text-sm text-gray-500">
                      {Math.round(result.relevance_score * 100)}% pertinent
                    </span>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">{result.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500 font-medium">{result.source}</span>
                  <button
                    onClick={() => handleResultClick(result)}
                    className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
                  >
                    <span>Voir la Ressource</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Idées de projets */}
      {projectIdeas.length > 0 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Lightbulb className="w-6 h-6 text-yellow-500" />
              <span>Idées de Projets</span>
            </h2>
            <span className="text-gray-600">{projectIdeas.length} projets suggérés</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectIdeas.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200 border-l-4 border-yellow-500">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-gray-900">{project.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(project.difficulty)}`}>
                    {project.difficulty}
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{project.description}</p>
                
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Technologies :</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-900 mb-2">Fonctionnalités principales :</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    {project.features.slice(0, 4).map((feature, index) => (
                      <li key={index} className="flex items-center space-x-2">
                        <span className="w-1 h-1 bg-blue-600 rounded-full"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                    {project.features.length > 4 && (
                      <li className="text-xs text-gray-500">+ {project.features.length - 4} autres fonctionnalités</li>
                    )}
                  </ul>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-500">⏱️ {project.estimatedTime}</span>
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 font-medium flex items-center space-x-1"
                    >
                      <span>Voir Exemples</span>
                      <span>→</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Parcours d'apprentissage */}
      {learningPath && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
              <Map className="w-6 h-6 text-green-500" />
              <span>Parcours d'Apprentissage</span>
            </h2>
            <span className="text-gray-600">📅 {learningPath.totalDuration}</span>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-2xl font-bold text-gray-900">{learningPath.title}</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getDifficultyColor(learningPath.difficulty)}`}>
                  {learningPath.difficulty}
                </span>
              </div>
              <p className="text-gray-600">{learningPath.description}</p>
            </div>

            <div className="space-y-6">
              {learningPath.steps.map((step, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow duration-200">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="text-lg font-semibold text-gray-900">{step.title}</h4>
                    <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">⏱️ {step.estimatedTime}</span>
                  </div>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  
                  <div>
                    <h5 className="text-sm font-medium text-gray-900 mb-2">📚 Ressources recommandées :</h5>
                    <div className="grid md:grid-cols-2 gap-2">
                      {step.resources.map((resource, resourceIndex) => (
                        <a
                          key={resourceIndex}
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm p-2 rounded hover:bg-blue-50 transition-colors duration-200"
                        >
                          {getContentIcon(resource.type)}
                          <span className="truncate">{resource.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* État vide */}
      {results.length === 0 && projectIdeas.length === 0 && !learningPath && !loading && (
        <div className="text-center py-12">
          <SearchIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Commencez Votre Recherche</h3>
          <p className="text-gray-600 mb-4">Entrez un sujet ou une technologie que vous souhaitez apprendre.</p>
          <div className="flex flex-wrap justify-center gap-2 text-sm">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full">React</span>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full">Python</span>
            <span className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full">Machine Learning</span>
            <span className="px-3 py-1 bg-orange-100 text-orange-800 rounded-full">Web Development</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Search