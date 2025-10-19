import React, { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getUserPitches, deletePitch } from '../../services/firebaseService'
import { getTranslation } from '../../utils/translations'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'
import LoadingSpinner from '../common/LoadingSpinner'
import PitchCard from './PitchCard'
import { Plus, FileText, AlertCircle } from 'lucide-react'

const Dashboard = () => {
  const { language } = useLanguage()
  const [pitches, setPitches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    loadPitches()
  }, [])

  const loadPitches = async () => {
    try {
      setLoading(true)
      const userPitches = await getUserPitches()
      setPitches(userPitches)
    } catch (error) {
      console.error('Error loading pitches:', error)
      setError(getTranslation('somethingWentWrong', language))
    } finally {
      setLoading(false)
    }
  }

  const handleDeletePitch = async (pitchId) => {
    try {
      await deletePitch(pitchId)
      setPitches(pitches.filter(pitch => pitch.id !== pitchId))
    } catch (error) {
      console.error('Error deleting pitch:', error)
      setError(getTranslation('somethingWentWrong', language))
    }
  }

  const handleCreateNew = () => {
    // This will be handled by the parent router
    window.location.href = '/create'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="container mx-auto px-4 py-8">
          <LoadingSpinner size="large" text="loading" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {getTranslation('myPitches', language)}
            </h1>
            <p className="text-gray-600">
              {language === 'urdu' 
                ? 'Apne tamam generated startup pitches ek jagah' 
                : 'All your generated startup pitches in one place'
              }
            </p>
          </div>
          
          <button
            onClick={handleCreateNew}
            className="mt-4 sm:mt-0 flex items-center space-x-2 bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            <Plus className="w-5 h-5" />
            <span>{getTranslation('createNewPitch', language)}</span>
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* Pitches Grid */}
        {pitches.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <div className="max-w-md mx-auto">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {getTranslation('noPitches', language)}
              </h3>
              <p className="text-gray-600 mb-6">
                {language === 'urdu'
                  ? 'Apni pehli AI-generated pitch banakar shuru karein!'
                  : 'Start by creating your first AI-generated pitch!'
                }
              </p>
              <button
                onClick={handleCreateNew}
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition-colors"
              >
                {getTranslation('createNewPitch', language)}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pitches.map((pitch) => (
              <PitchCard
                key={pitch.id}
                pitch={pitch}
                onDelete={handleDeletePitch}
                language={language}
              />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard