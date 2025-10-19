import React, { useRef } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { exportAsPDF, exportAsText, copyToClipboard } from '../../services/exportService'
import { getTranslation } from '../../utils/translations'
import Navbar from '../common/Navbar'
import Footer from '../common/Footer'
import LoadingSpinner from '../common/LoadingSpinner'
import { ArrowLeft, Download, Copy, FileText, FileImage, CheckCircle } from 'lucide-react'

const ExportPage = ({ pitch }) => {
  const { language } = useLanguage()
  const pitchRef = useRef(null)
  const [exporting, setExporting] = useState(false)
  const [exported, setExported] = useState(false)

  const handleBack = () => {
    window.location.href = `/pitch/${pitch.id}`
  }

  const handleExportPDF = async () => {
    if (!pitchRef.current) return
    
    setExporting(true)
    try {
      await exportAsPDF(pitchRef.current, `pitchcraft-${pitch.startupName}`)
      setExported(true)
    } catch (error) {
      console.error('PDF export error:', error)
      alert(language === 'urdu' ? 'PDF export mein problem hui' : 'PDF export failed')
    } finally {
      setExporting(false)
    }
  }

  const handleExportText = async () => {
    setExporting(true)
    try {
      await exportAsText(pitch, `pitchcraft-${pitch.startupName}`)
      setExported(true)
    } catch (error) {
      console.error('Text export error:', error)
      alert(language === 'urdu' ? 'Text export mein problem hui' : 'Text export failed')
    } finally {
      setExporting(false)
    }
  }

  const handleCopy = async () => {
    try {
      await copyToClipboard(pitch)
      setExported(true)
      setTimeout(() => setExported(false), 2000)
    } catch (error) {
      console.error('Copy error:', error)
      alert(language === 'urdu' ? 'Copy nahi ho saka' : 'Copy failed')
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
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={handleBack}
              className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{getTranslation('back', language)}</span>
            </button>
            
            <h1 className="text-3xl font-bold text-gray-900">
              {getTranslation('export', language)}
            </h1>
          </div>

          {/* Success Message */}
          {exported && (
            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
              <CheckCircle className="w-5 h-5 text-green-600" />
              <p className="text-green-800 text-sm">
                {language === 'urdu' ? 'Successfully export ho gaya!' : 'Successfully exported!'}
              </p>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Export Options */}
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">
                  {getTranslation('exportAs', language)}
                </h2>
                
                <div className="space-y-4">
                  {/* PDF Export */}
                  <button
                    onClick={handleExportPDF}
                    disabled={exporting}
                    className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                        <FileImage className="w-5 h-5 text-red-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">PDF</div>
                        <div className="text-sm text-gray-500">
                          {language === 'urdu' ? 'High-quality document' : 'High-quality document'}
                        </div>
                      </div>
                    </div>
                    <Download className="w-5 h-5 text-gray-400" />
                  </button>

                  {/* Text Export */}
                  <button
                    onClick={handleExportText}
                    disabled={exporting}
                    className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">
                          {getTranslation('text', language)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {language === 'urdu' ? 'Plain text format' : 'Plain text format'}
                        </div>
                      </div>
                    </div>
                    <Download className="w-5 h-5 text-gray-400" />
                  </button>

                  {/* Copy to Clipboard */}
                  <button
                    onClick={handleCopy}
                    className="w-full flex items-center justify-between p-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <Copy className="w-5 h-5 text-green-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-medium text-gray-900">
                          {getTranslation('copyToClipboard', language)}
                        </div>
                        <div className="text-sm text-gray-500">
                          {language === 'urdu' ? 'Text copy karein' : 'Copy text to clipboard'}
                        </div>
                      </div>
                    </div>
                    <Copy className="w-5 h-5 text-gray-400" />
                  </button>
                </div>

                {/* Loading State */}
                {exporting && (
                  <div className="mt-4 flex items-center justify-center space-x-2 text-gray-600">
                    <LoadingSpinner size="small" />
                    <span className="text-sm">
                      {language === 'urdu' ? 'Export ho raha hai...' : 'Exporting...'}
                    </span>
                  </div>
                )}
              </div>

              {/* Tips */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-blue-900 mb-2">
                  {language === 'urdu' ? 'Export Tips' : 'Export Tips'}
                </h3>
                <ul className="text-blue-800 text-sm space-y-1">
                  <li>• {language === 'urdu' ? 'PDF professional presentations ke liye behtreen hai' : 'PDF is best for professional presentations'}</li>
                  <li>• {language === 'urdu' ? 'Text format email aur messaging ke liye aasan hai' : 'Text format is easy for email and messaging'}</li>
                  <li>• {language === 'urdu' ? 'Clipboard copy quick sharing ke liye useful hai' : 'Clipboard copy is useful for quick sharing'}</li>
                </ul>
              </div>
            </div>

            {/* Preview */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                {language === 'urdu' ? 'Preview' : 'Preview'}
              </h2>
              
              <div ref={pitchRef} className="space-y-6 max-h-96 overflow-y-auto p-4 border border-gray-200 rounded-lg">
                {/* Preview Content */}
                <div className="text-center border-b border-gray-200 pb-4 mb-4">
                  <h1 className="text-2xl font-bold text-gray-900">{pitch.startupName}</h1>
                  <p className="text-lg text-gray-600 italic">"{pitch.tagline}"</p>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {getTranslation('elevatorPitch', language)}
                  </h3>
                  <p className="text-gray-700 text-sm">{pitch.elevatorPitch}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {getTranslation('problem', language)}
                    </h3>
                    <p className="text-gray-700 text-sm">{pitch.problem}</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">
                      {getTranslation('solution', language)}
                    </h3>
                    <p className="text-gray-700 text-sm">{pitch.solution}</p>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {getTranslation('targetAudience', language)}
                  </h3>
                  <p className="text-gray-700 text-sm">{pitch.targetAudience}</p>
                </div>

                <div className="text-xs text-gray-500 text-center border-t border-gray-200 pt-4 mt-4">
                  {language === 'urdu' 
                    ? 'Generated by PitchCraft - AI Startup Partner'
                    : 'Generated by PitchCraft - AI Startup Partner'
                  }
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

export default ExportPage