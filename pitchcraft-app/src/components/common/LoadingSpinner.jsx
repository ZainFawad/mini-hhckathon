import React from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { getTranslation } from '../../utils/translations'

const LoadingSpinner = ({ size = 'medium', text = null }) => {
  const { language } = useLanguage()
  
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-10 h-10',
    large: 'w-16 h-16'
  }

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div className={`animate-spin rounded-full border-4 border-gray-300 border-t-indigo-600 ${sizeClasses[size]}`}></div>
      {text && (
        <p className="mt-2 text-sm text-gray-600">
          {getTranslation(text, language)}
        </p>
      )}
    </div>
  )
}

export default LoadingSpinner