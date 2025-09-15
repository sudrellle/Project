import React, { useState, useEffect } from 'react'
import { Calendar, MapPin, Users, Trophy, Clock, ExternalLink, Globe, Search } from 'lucide-react'
import { HackathonService, Hackathon } from '../services/hackathonService'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

const Hackathons = () => {
  const { user } = useAuth()
  const [hackathons, setHackathons] = useState<Hackathon[]>([])
  const [filteredHackathons, setFilteredHackathons] = useState<Hackathon[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [registeredHackathons, setRegisteredHackathons] = useState<string[]>([])

  useEffect(() => {
    fetchHackathons()
    if (user) {
      fetchUserRegistrations()
    }
  }, [user])

  useEffect(() => {
    filterHackathons()
  }, [hackathons, filter, searchQuery])

  const fetchHackathons = async () => {
    try {
      const realHackathons = await HackathonService.fetchRealHackathons()
      setHackathons(realHackathons)
    } catch (error) {
      console.error('Error fetching hackathons:', error)
      toast.error('Échec du chargement des hackathons')
    } finally {
      setLoading(false)
    }
  }

  const fetchUserRegistrations = async () => {
    if (!user) return
    
    try {
      const { data, error } = await supabase
        .from('user_hackathons')
        .select('hackathon_id')
        .eq('user_id', user.id)

      if (error) throw error
      setRegisteredHackathons(data?.map(reg => reg.hackathon_id) || [])
    } catch (error) {
      console.error('Error fetching registrations:', error)
    }
  }

  const filterHackathons = () => {
    let filtered = hackathons

    // Filtrer par recherche
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(hackathon => 
        hackathon.title.toLowerCase().includes(query) ||
        hackathon.description.toLowerCase().includes(query) ||
        hackathon.technologies.some(tech => tech.toLowerCase().includes(query)) ||
        hackathon.organizer.toLowerCase().includes(query)
      )
    }

    // Filtrer par catégorie
    if (filter !== 'all') {
      switch (filter) {
        case 'virtual':
          filtered = filtered.filter(h => h.isVirtual)
          break
        case 'in-person':
          filtered = filtered.filter(h => !h.isVirtual)
          break
        case 'upcoming':
          filtered = filtered.filter(h => h.status === 'upcoming')
          break
        case 'active':
          filtered = filtered.filter(h => h.status === 'active')
          break
        default:
          if (['beginner', 'intermediate', 'advanced'].includes(filter)) {
            filtered = filtered.filter(h => h.difficulty === filter)
          }
      }
    }

    setFilteredHackathons(filtered)
  }

  const handleRegister = async (hackathon: Hackathon) => {
    if (!user) {
      toast.error('Veuillez vous connecter pour vous inscrire aux hackathons')
      return
    }

    try {
      const { error } = await supabase
        .from('user_hackathons')
        .insert([
          {
            user_id: user.id,
            hackathon_id: hackathon.id,
            status: 'registered'
          }
        ])

      if (error) {
        if (error.code === '23505') {
          toast.error('Vous êtes déjà inscrit à ce hackathon')
        } else {
          throw error
        }
      } else {
        toast.success(`Inscription réussie pour ${hackathon.title}!`)
        setRegisteredHackathons(prev => [...prev, hackathon.id])
        
        // Ouvrir le lien d'inscription dans un nouvel onglet
        window.open(hackathon.url, '_blank', 'noopener,noreferrer')
      }
    } catch (error) {
      console.error('Error registering for hackathon:', error)
      toast.error('Échec de l\'inscription au hackathon')
    }
  }

  const formatDate = (dateString: string) => {
    if (!dateString) return 'À déterminer'
    return new Date(dateString).toLocaleDateString('fr-FR', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-blue-100 text-blue-800'
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'completed':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const isRegistrationOpen = (deadline: string) => {
    return new Date(deadline) > new Date()
  }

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
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Hackathons 2025</h1>
        <p className="text-gray-600">Découvrez et participez à de vrais hackathons avec de vrais prix et opportunités.</p>
      </div>

      {/* Barre de recherche */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher par nom, technologie, organisateur..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filtres */}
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
            Tous ({hackathons.length})
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'upcoming'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            À venir ({hackathons.filter(h => h.status === 'upcoming').length})
          </button>
          <button
            onClick={() => setFilter('virtual')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'virtual'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Virtuels ({hackathons.filter(h => h.isVirtual).length})
          </button>
          <button
            onClick={() => setFilter('in-person')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
              filter === 'in-person'
                ? 'bg-orange-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Présentiel ({hackathons.filter(h => !h.isVirtual).length})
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

      {/* Liste des hackathons */}
      <div className="space-y-6">
        {filteredHackathons.map((hackathon) => (
          <div key={hackathon.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-200">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-2xl font-bold text-gray-900">{hackathon.title}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(hackathon.difficulty)}`}>
                    {hackathon.difficulty}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(hackathon.status)}`}>
                    {hackathon.status}
                  </span>
                  {hackathon.isVirtual && (
                    <span className="px-2 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium flex items-center space-x-1">
                      <Globe className="w-3 h-3" />
                      <span>Virtuel</span>
                    </span>
                  )}
                  {registeredHackathons.includes(hackathon.id) && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                      Inscrit ✓
                    </span>
                  )}
                </div>
                <p className="text-gray-600 mb-4">{hackathon.description}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              <div className="flex items-center space-x-2 text-gray-600">
                <Calendar className="w-4 h-4" />
                <span className="text-sm">
                  {formatDate(hackathon.startDate)} - {formatDate(hackathon.endDate)}
                </span>
              </div>
              
              <div className="flex items-center space-x-2 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{hackathon.isVirtual ? 'Virtuel' : hackathon.location}</span>
              </div>

              {hackathon.maxParticipants && (
                <div className="flex items-center space-x-2 text-gray-600">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">
                    {hackathon.currentParticipants || 0}/{hackathon.maxParticipants} participants
                  </span>
                </div>
              )}

              <div className="flex items-center space-x-2 text-gray-600">
                <Clock className="w-4 h-4" />
                <span className="text-sm">
                  Inscription jusqu'au {formatDate(hackathon.registrationDeadline)}
                </span>
              </div>
            </div>

            {hackathon.technologies && hackathon.technologies.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Technologies suggérées :</h4>
                <div className="flex flex-wrap gap-2">
                  {hackathon.technologies.map((tech, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {hackathon.prizes && hackathon.prizes.length > 0 && (
              <div className="mb-4">
                <h4 className="text-sm font-medium text-gray-900 mb-2">Prix :</h4>
                <div className="flex items-center space-x-2">
                  <Trophy className="w-4 h-4 text-yellow-500" />
                  <span className="text-sm text-gray-600">{hackathon.prizes.join(' • ')}</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-500">
                Organisé par {hackathon.organizer}
              </div>
              <div className="flex space-x-3">
                <a
                  href={hackathon.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 flex items-center space-x-1"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Voir détails</span>
                </a>
                {isRegistrationOpen(hackathon.registrationDeadline) && hackathon.status === 'upcoming' ? (
                  <button 
                    onClick={() => handleRegister(hackathon)}
                    disabled={registeredHackathons.includes(hackathon.id)}
                    className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${
                      registeredHackathons.includes(hackathon.id)
                        ? 'bg-green-100 text-green-800 cursor-not-allowed'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    <span>{registeredHackathons.includes(hackathon.id) ? 'Inscrit' : 'S\'inscrire'}</span>
                    {!registeredHackathons.includes(hackathon.id) && <ExternalLink className="w-4 h-4" />}
                  </button>
                ) : (
                  <span className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm">
                    {hackathon.status === 'completed' ? 'Terminé' : 'Inscriptions fermées'}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredHackathons.length === 0 && (
        <div className="text-center py-12">
          <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">Aucun hackathon trouvé</h3>
          <p className="text-gray-600">
            {searchQuery ? 'Essayez d\'ajuster votre recherche' : 'Essayez d\'ajuster vos filtres'} ou revenez plus tard pour de nouveaux hackathons.
          </p>
        </div>
      )}
    </div>
  )
}

export default Hackathons