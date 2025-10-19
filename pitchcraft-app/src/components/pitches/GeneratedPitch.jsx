import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../utils/translations'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'
import { ArrowLeft, Download, Copy, Edit3, Share2 } from 'lucide-react'

const GeneratedPitch = ({ pitch }) => {
  const { language } = useLanguage()

  const handleBack = () => {
    window.location.href = '/dashboard'
  }

  const handleExport = () => {
    window.location.href = `/export/${pitch.id}`
  }

  const handleCopyToClipboard = async () => {
    try {
      const pitchText = `
${getTranslation('startupName', language)}: ${pitch.startupName}
${getTranslation('tagline', language)}: "${pitch.tagline}"

${getTranslation('elevatorPitch', language)}:
${pitch.elevatorPitch}

${getTranslation('problem', language)}:
${pitch.problem}

${getTranslation('solution', language)}:
${pitch.solution}

${getTranslation('targetAudience', language)}:
${pitch.targetAudience}

${getTranslation('valueProposition', language)}:
${pitch.valueProposition}

${getTranslation('landingCopy', language)}:
${pitch.landingCopy}
      `.trim()

      await navigator.clipboard.writeText(pitchText)
      alert(language === 'urdu' ? 'Clipboard par copy ho gaya!' : 'Copied to clipboard!')
    } catch (error) {
      console.error('Failed to copy:', error)
      alert(language === 'urdu' ? 'Copy nahi ho saka' : 'Failed to copy')
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: pitch.startupName,
          text: `${pitch.startupName} - ${pitch.tagline}\n\n${pitch.elevatorPitch}`,
          url: window.location.href,
        })
      } catch (error) {
        console.error('Error sharing:', error)
      }
    } else {
      handleCopyToClipboard()
    }
  }

  if (!pitch) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <div className="container mx-auto px-4 py-8 text-center">
          <p>{getTranslation('somethingWentWrong', language)}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col">
      <Navbar />
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header with Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{getTranslation('back', language)}</span>
            </button>
            
            <div className="flex items-center space-x-3">
              <button
                onClick={handleCopyToClipboard}
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Copy className="w-4 h-4" />
                <span className="text-sm">{getTranslation('copyToClipboard', language)}</span>
              </button>
              
              <button
                onClick={handleShare}
                className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span className="text-sm">{getTranslation('share', language)}</span>
              </button>
              
              <button
                onClick={handleExport}
                className="flex items-center space-x-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm">{getTranslation('export', language)}</span>
              </button>
            </div>
          </div>

          {/* Pitch Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white">
              <h1 className="text-4xl font-bold mb-2">{pitch.startupName}</h1>
              <p className="text-xl opacity-90 italic">"{pitch.tagline}"</p>
            </div>

            {/* Pitch Content */}
            <div className="p-8 space-y-8">
              {/* Elevator Pitch */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {getTranslation('elevatorPitch', language)}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {pitch.elevatorPitch}
                </p>
              </section>

              {/* Problem & Solution */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {getTranslation('problem', language)} & {getTranslation('solution', language)}
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                    <h3 className="font-semibold text-red-900 mb-3 text-lg">
                      {getTranslation('problem', language)}
                    </h3>
                    <p className="text-red-800 leading-relaxed">
                      {pitch.problem}
                    </p>
                  </div>
                  <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-900 mb-3 text-lg">
                      {getTranslation('solution', language)}
                    </h3>
                    <p className="text-green-800 leading-relaxed">
                      {pitch.solution}
                    </p>
                  </div>
                </div>
              </section>

              {/* Target Audience */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {getTranslation('targetAudience', language)}
                </h2>
                <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                  <p className="text-blue-800 leading-relaxed">
                    {pitch.targetAudience}
                  </p>
                </div>
              </section>

              {/* Value Proposition */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {getTranslation('valueProposition', language)}
                </h2>
                <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                  <p className="text-purple-800 leading-relaxed">
                    {pitch.valueProposition}
                  </p>
                </div>
              </section>

              {/* Landing Copy */}
              <section>
                <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                  {getTranslation('landingCopy', language)}
                </h2>
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                  <p className="text-gray-700 leading-relaxed">
                    {pitch.landingCopy}
                  </p>
                </div>
              </section>

              {/* Original Idea (if available) */}
              {pitch.originalIdea && (
                <section>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                    {language === 'urdu' ? 'Original Idea' : 'Original Idea'}
                  </h2>
                  <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                    <p className="text-yellow-800 leading-relaxed italic">
                      "{pitch.originalIdea}"
                    </p>
                  </div>
                </section>
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-8 py-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
                <p className="text-sm text-gray-600">
                  {language === 'urdu'
                    ? 'Generated by PitchCraft - Aapka AI Startup Partner'
                    : 'Generated by PitchCraft - Your AI Startup Partner'
                  }
                </p>
                <div className="flex items-center space-x-4">
                  {pitch.industry && (
                    <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-sm rounded-full capitalize">
                      {pitch.industry}
                    </span>
                  )}
                  {pitch.tone && (
                    <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full capitalize">
                      {pitch.tone}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default GeneratedPitch