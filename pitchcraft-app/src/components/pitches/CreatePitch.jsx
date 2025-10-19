import React, { useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { generatePitch } from '../../services/aiService'
import { savePitch } from '../../services/firebaseService'
import { getTranslation } from '../../utils/translations'
import { validatePitchIdea } from '../../utils/validators'
import { INDUSTRIES, TONES } from '../../utils/constants'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'
import LoadingSpinner from '../common/LoadingSpinner'
import { ArrowLeft, Sparkles, AlertCircle } from 'lucide-react'

const CreatePitch = () => {
  const { language } = useLanguage()
  const [formData, setFormData] = useState({
    idea: '',
    industry: '',
    tone: 'professional'
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear errors when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setSuccess('')

    // Validate input
    const validation = validatePitchIdea(formData.idea, language)
    if (!validation.isValid) {
      setErrors(validation.errors)
      setLoading(false)
      return
    }

    try {
      // Generate pitch using AI
      const pitchData = await generatePitch(
        formData.idea,
        formData.industry,
        formData.tone,
        language
      )

      // Save pitch to database
      const savedPitch = await savePitch({
        ...pitchData,
        originalIdea: formData.idea,
        industry: formData.industry,
        tone: formData.tone
      })

      setSuccess(getTranslation('pitchGenerated', language))
      
      // Redirect to view pitch after a short delay
      setTimeout(() => {
        window.location.href = `/pitch/${savedPitch.id}`
      }, 1500)

    } catch (error) {
      console.error('Error creating pitch:', error)
      setErrors({
        submit: error.message || getTranslation('somethingWentWrong', language)
      })
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    window.location.href = '/dashboard'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{getTranslation('back', language)}</span>
          </button>

          {/* Main Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-indigo-600" />
              </div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {getTranslation('createNewPitch', language)}
              </h1>
              <p className="text-gray-600">
                {language === 'urdu'
                  ? 'Apna startup idea batayein aur AI aapke liye perfect pitch banaye'
                  : 'Describe your startup idea and let AI craft your perfect pitch'
                }
              </p>
            </div>

            {/* Success Message */}
            {success && (
              <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-green-600" />
                <p className="text-green-800 text-sm">{success}</p>
              </div>
            )}

            {/* Error Message */}
            {errors.submit && (
              <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-center space-x-3">
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="text-red-800 text-sm">{errors.submit}</p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Idea Input */}
              <div>
                <label htmlFor="idea" className="block text-sm font-medium text-gray-700 mb-2">
                  {language === 'urdu' ? 'Aapka Startup Idea' : 'Your Startup Idea'}
                  <span className="text-red-500 ml-1">*</span>
                </label>
                <textarea
                  id="idea"
                  name="idea"
                  rows="6"
                  className={`w-full px-3 py-2 border ${
                    errors.idea ? 'border-red-300' : 'border-gray-300'
                  } rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none`}
                  placeholder={
                    language === 'urdu'
                      ? 'Apna startup idea detail mein batayein...\n\nMisaal ke taur par:\n"Main ek aisa app banana chahta hun jo students ko mentors se connect kare..."'
                      : 'Describe your startup idea in detail...\n\nFor example:\n"I want to build an app that connects students with mentors..."'
                  }
                  value={formData.idea}
                  onChange={handleChange}
                  disabled={loading}
                />
                {errors.idea && (
                  <p className="mt-1 text-sm text-red-600">{errors.idea}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  {formData.idea.length}/1000 {language === 'urdu' ? 'characters' : 'characters'}
                </p>
              </div>

              {/* Industry Selection */}
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
                  {getTranslation('industry', language)}
                </label>
                <select
                  id="industry"
                  name="industry"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  value={formData.industry}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">
                    {getTranslation('selectIndustry', language)}
                  </option>
                  {INDUSTRIES.map(industry => (
                    <option key={industry.value} value={industry.value}>
                      {industry.label[language]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Tone Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {getTranslation('tone', language)}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {TONES.map(tone => (
                    <label
                      key={tone.value}
                      className={`flex items-center p-3 border rounded-lg cursor-pointer transition-colors ${
                        formData.tone === tone.value
                          ? 'border-indigo-500 bg-indigo-50'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="tone"
                        value={tone.value}
                        checked={formData.tone === tone.value}
                        onChange={handleChange}
                        className="sr-only"
                        disabled={loading}
                      />
                      <div className="flex items-center space-x-2">
                        <div className={`w-4 h-4 rounded-full border-2 ${
                          formData.tone === tone.value
                            ? 'border-indigo-500 bg-indigo-500'
                            : 'border-gray-300'
                        }`}></div>
                        <span className="text-sm font-medium">
                          {tone.label[language]}
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading || !formData.idea.trim()}
                className="w-full bg-indigo-600 text-white py-3 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
              >
                {loading ? (
                  <LoadingSpinner size="small" />
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>{getTranslation('generate', language)} Pitch</span>
                  </>
                )}
              </button>

              {/* Disclaimer */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800 text-sm text-center">
                  {language === 'urdu'
                    ? 'AI-generated content ideas ke liye hai - final business decisions ke liye professional advice len.'
                    : 'AI-generated content is for idea generation only - seek professional advice for final business decisions.'
                  }
                </p>
              </div>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default CreatePitch