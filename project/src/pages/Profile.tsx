import React, { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { User, Mail, Calendar, Award, Trophy, BookOpen, Search, Edit, Save, X, TrendingUp } from 'lucide-react'
import { supabase } from '../lib/supabase'
import toast from 'react-hot-toast'

const Profile = () => {
  const { user } = useAuth()
  const [profile, setProfile] = useState<any>(null)
  const [badges, setBadges] = useState([])
  const [hackathons, setHackathons] = useState([])
  const [searches, setSearches] = useState([])
  const [stats, setStats] = useState({
    totalSearches: 0,
    totalHackathons: 0,
    totalBadges: 0,
    totalPoints: 0
  })
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    full_name: '',
    age_range: '',
    education_level: '',
    interests: [] as string[]
  })

  const interestOptions = [
    'Web Development', 'Mobile Development', 'AI/ML', 'Data Science',
    'Blockchain', 'IoT', 'Cybersecurity', 'Game Development',
    'DevOps', 'UI/UX Design', 'Cloud Computing', 'AR/VR'
  ]

  useEffect(() => {
    if (user) {
      fetchProfile()
      fetchUserBadges()
      fetchUserHackathons()
      fetchUserSearches()
      fetchUserStats()
    }
  }, [user])

  const fetchProfile = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user?.id)
        .single()

      if (error && error.code !== 'PGRST116') {
        throw error
      }
      
      const profileData = data || {
        id: user?.id,
        email: user?.email,
        full_name: '',
        age_range: '',
        education_level: '',
        interests: [],
        role: 'user',
        total_searches: 0,
        total_points: 0
      }
      
      setProfile(profileData)
      setEditForm({
        full_name: profileData.full_name || '',
        age_range: profileData.age_range || '',
        education_level: profileData.education_level || '',
        interests: profileData.interests || []
      })
    } catch (error) {
      console.error('Error fetching profile:', error)
      toast.error('Échec du chargement du profil')
    }
  }

  const fetchUserBadges = async () => {
    try {
      const { data, error } = await supabase
        .from('user_badges')
        .select(`
          *,
          badges (*)
        `)
        .eq('user_id', user?.id)

      if (error) throw error
      setBadges(data || [])
    } catch (error) {
      console.error('Error fetching badges:', error)
    }
  }

  const fetchUserHackathons = async () => {
    try {
      const { data, error } = await supabase
        .from('user_hackathons')
        .select(`
          *,
          hackathons (*)
        `)
        .eq('user_id', user?.id)

      if (error) throw error
      setHackathons(data || [])
    } catch (error) {
      console.error('Error fetching hackathons:', error)
    }
  }

  const fetchUserSearches = async () => {
    try {
      const { data, error } = await supabase
        .from('user_searches')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })
        .limit(10)

      if (error) throw error
      setSearches(data || [])
    } catch (error) {
      console.error('Error fetching searches:', error)
    }
  }

  const fetchUserStats = async () => {
    try {
      // Compter les recherches réelles
      const { data: searchData, error: searchError } = await supabase
        .from('user_searches')
        .select('id')
        .eq('user_id', user?.id)

      if (searchError) throw searchError

      // Compter les hackathons
      const { data: hackathonData, error: hackathonError } = await supabase
        .from('user_hackathons')
        .select('id')
        .eq('user_id', user?.id)

      if (hackathonError) throw hackathonError

      // Compter les badges
      const { data: badgeData, error: badgeError } = await supabase
        .from('user_badges')
        .select('badges(points_value)')
        .eq('user_id', user?.id)

      if (badgeError) throw badgeError

      const totalPoints = badgeData?.reduce((sum, item) => sum + (item.badges?.points_value || 0), 0) || 0

      setStats({
        totalSearches: searchData?.length || 0,
        totalHackathons: hackathonData?.length || 0,
        totalBadges: badgeData?.length || 0,
        totalPoints
      })

      // Mettre à jour le profil avec les vraies statistiques
      if (profile) {
        await supabase
          .from('users')
          .update({
            total_searches: searchData?.length || 0,
            total_points: totalPoints
          })
          .eq('id', user?.id)
      }

    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveProfile = async () => {
    try {
      const { error } = await supabase
        .from('users')
        .upsert([
          {
            id: user?.id,
            email: user?.email,
            ...editForm,
            updated_at: new Date().toISOString()
          }
        ])

      if (error) throw error

      setProfile(prev => ({ ...prev, ...editForm }))
      setEditing(false)
      toast.success('Profil mis à jour avec succès!')
    } catch (error) {
      console.error('Error updating profile:', error)
      toast.error('Échec de la mise à jour du profil')
    }
  }

  const handleInterestToggle = (interest: string) => {
    setEditForm(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common':
        return 'bg-gray-100 text-gray-800 border-gray-300'
      case 'rare':
        return 'bg-blue-100 text-blue-800 border-blue-300'
      case 'epic':
        return 'bg-purple-100 text-purple-800 border-purple-300'
      case 'legendary':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getAgeRangeDisplay = (ageRange: string) => {
    switch (ageRange) {
      case '13-17': return '13-17 ans'
      case '18-25': return '18-25 ans'
      case '26-35': return '26-35 ans'
      case '36-50': return '36-50 ans'
      case '50+': return '50+ ans'
      default: return 'Non spécifié'
    }
  }

  const getEducationLevelDisplay = (level: string) => {
    switch (level) {
      case 'beginner': return 'Débutant'
      case 'intermediate': return 'Intermédiaire'
      case 'advanced': return 'Avancé'
      case 'expert': return 'Expert'
      default: return 'Non spécifié'
    }
  }

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Veuillez vous connecter pour voir votre profil</h1>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="animate-pulse space-y-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="h-8 bg-gray-200 rounded mb-4"></div>
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* En-tête du profil */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-6">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <User className="w-10 h-10 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {profile?.full_name || 'Utilisateur Anonyme'}
              </h1>
              <div className="flex items-center space-x-4 text-gray-600">
                <div className="flex items-center space-x-1">
                  <Mail className="w-4 h-4" />
                  <span>{user.email}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar className="w-4 h-4" />
                  <span>Inscrit le {new Date(user.created_at).toLocaleDateString('fr-FR')}</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={() => setEditing(!editing)}
            className="btn-secondary flex items-center space-x-2"
          >
            {editing ? <X className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
            <span>{editing ? 'Annuler' : 'Modifier'}</span>
          </button>
        </div>

        {editing && (
          <div className="border-t pt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={editForm.full_name}
                  onChange={(e) => setEditForm(prev => ({ ...prev, full_name: e.target.value }))}
                  className="input-field"
                  placeholder="Votre nom complet"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tranche d'âge
                </label>
                <select
                  value={editForm.age_range}
                  onChange={(e) => setEditForm(prev => ({ ...prev, age_range: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Sélectionner</option>
                  <option value="13-17">13-17 ans</option>
                  <option value="18-25">18-25 ans</option>
                  <option value="26-35">26-35 ans</option>
                  <option value="36-50">36-50 ans</option>
                  <option value="50+">50+ ans</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Niveau d'éducation
                </label>
                <select
                  value={editForm.education_level}
                  onChange={(e) => setEditForm(prev => ({ ...prev, education_level: e.target.value }))}
                  className="input-field"
                >
                  <option value="">Sélectionner</option>
                  <option value="beginner">Débutant</option>
                  <option value="intermediate">Intermédiaire</option>
                  <option value="advanced">Avancé</option>
                  <option value="expert">Expert</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Centres d'intérêt
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {interestOptions.map((interest) => (
                    <label key={interest} className="flex items-center">
                      <input
                        type="checkbox"
                        checked={editForm.interests.includes(interest)}
                        onChange={() => handleInterestToggle(interest)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{interest}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <button
                onClick={handleSaveProfile}
                className="btn-primary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Sauvegarder</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Cartes de statistiques */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6 text-blue-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalSearches}</div>
          <div className="text-sm text-gray-600">Recherches effectuées</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Trophy className="w-6 h-6 text-green-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalHackathons}</div>
          <div className="text-sm text-gray-600">Hackathons rejoints</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-purple-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalBadges}</div>
          <div className="text-sm text-gray-600">Badges gagnés</div>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6 text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-orange-600" />
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalPoints}</div>
          <div className="text-sm text-gray-600">Points totaux</div>
        </div>
      </div>

      {/* Détails du profil */}
      <div className="grid md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Informations personnelles</h2>
          <div className="space-y-3">
            <div>
              <label className="text-sm font-medium text-gray-700">Tranche d'âge</label>
              <p className="text-gray-900">{getAgeRangeDisplay(profile?.age_range)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Niveau d'éducation</label>
              <p className="text-gray-900">{getEducationLevelDisplay(profile?.education_level)}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Rôle</label>
              <p className="text-gray-900 capitalize">{profile?.role || 'Utilisateur'}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Centres d'intérêt</h2>
          {profile?.interests && profile.interests.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest: string, index: number) => (
                <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {interest}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">Aucun centre d'intérêt spécifié</p>
          )}
        </div>
      </div>

      {/* Recherches récentes */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recherches récentes ({searches.length})</h2>
        {searches.length > 0 ? (
          <div className="space-y-3">
            {searches.map((search: any) => (
              <div key={search.id} className="border border-gray-200 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{search.query}</h3>
                    <p className="text-sm text-gray-600">
                      Type: {search.search_type} • Résultats: {search.results_count || 0}
                    </p>
                  </div>
                  <span className="text-xs text-gray-500">
                    {new Date(search.created_at).toLocaleDateString('fr-FR')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Search className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Aucune recherche effectuée. Commencez à explorer pour voir votre historique !</p>
          </div>
        )}
      </div>

      {/* Section badges */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Badges ({badges.length})</h2>
        {badges.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {badges.map((userBadge: any) => (
              <div
                key={userBadge.id}
                className={`p-4 rounded-lg border-2 text-center ${getRarityColor(userBadge.badges.rarity)}`}
              >
                <div className="text-2xl mb-2">{userBadge.badges.icon || '🏆'}</div>
                <h3 className="font-medium text-sm">{userBadge.badges.name}</h3>
                <p className="text-xs mt-1 opacity-75">{userBadge.badges.description}</p>
                <div className="text-xs mt-2 font-medium">
                  +{userBadge.badges.points_value} points
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Aucun badge gagné pour le moment. Participez à des hackathons et effectuez des recherches pour gagner vos premiers badges !</p>
          </div>
        )}
      </div>

      {/* Hackathons récents */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Participation aux hackathons ({hackathons.length})</h2>
        {hackathons.length > 0 ? (
          <div className="space-y-4">
            {hackathons.map((participation: any) => (
              <div key={participation.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{participation.hackathons?.title || 'Hackathon inconnu'}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    participation.status === 'completed' ? 'bg-green-100 text-green-800' :
                    participation.status === 'participating' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {participation.status}
                  </span>
                </div>
                {participation.team_name && (
                  <p className="text-sm text-gray-600 mb-1">Équipe: {participation.team_name}</p>
                )}
                {participation.project_title && (
                  <p className="text-sm text-gray-600 mb-1">Projet: {participation.project_title}</p>
                )}
                {participation.final_rank && (
                  <p className="text-sm text-gray-600">Classement: #{participation.final_rank}</p>
                )}
                <p className="text-xs text-gray-500 mt-2">
                  Inscrit le: {new Date(participation.registration_date).toLocaleDateString('fr-FR')}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Trophy className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">Aucune participation à des hackathons pour le moment. Consultez notre page hackathons pour commencer !</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Profile