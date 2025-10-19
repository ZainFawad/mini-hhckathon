import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../utils/translations'

const Footer = () => {
  const { language } = useLanguage()

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm text-gray-600">
              {getTranslation('welcome', language)} to PitchCraft - {language === 'urdu' ? 'Aapka AI Startup Partner' : 'Your AI Startup Partner'}
            </p>
          </div>
          
          <div className="text-center md:text-right">
            <p className="text-xs text-gray-500">
              {language === 'urdu' ? 'AI sirf madad ke liye hai, final faisla aapka apna hai.' : 'AI is for assistance only, final decision is yours.'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer