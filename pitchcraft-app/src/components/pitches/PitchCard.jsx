import React from 'react'
import { getTranslation } from '../../utils/translations'
import { formatDate, truncateText } from '../../utils/helpers'
import { Eye, Trash2, Calendar, Building2 } from 'lucide-react'

const PitchCard = ({ pitch, onDelete, language }) => {
  const handleView = () => {
    // Navigate to pitch view
    window.location.href = `/pitch/${pitch.id}`
  }

  const handleDelete = () => {
    if (window.confirm(
      language === 'urdu' 
        ? 'Kya aap ye pitch delete karna chahte hain?'
        : 'Are you sure you want to delete this pitch?'
    )) {
      onDelete(pitch.id)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow card-hover">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-4 text-white">
        <h3 className="text-lg font-semibold truncate">{pitch.startupName}</h3>
        <p className="text-indigo-100 text-sm italic truncate">"{pitch.tagline}"</p>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Elevator Pitch Preview */}
        <p className="text-gray-700 text-sm leading-relaxed">
          {truncateText(pitch.elevatorPitch, 120)}
        </p>

        {/* Metadata */}
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-4">
            {pitch.industry && (
              <div className="flex items-center space-x-1">
                <Building2 className="w-3 h-3" />
                <span className="capitalize">{pitch.industry}</span>
              </div>
            )}
            {pitch.createdAt && (
              <div className="flex items-center space-x-1">
                <Calendar className="w-3 h-3" />
                <span>{formatDate(pitch.createdAt, language)}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="bg-gray-50 px-4 py-3 flex justify-between border-t border-gray-200">
        <button
          onClick={handleView}
          className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors"
        >
          <Eye className="w-4 h-4" />
          <span>{getTranslation('view', language)}</span>
        </button>
        
        <button
          onClick={handleDelete}
          className="flex items-center space-x-2 text-red-600 hover:text-red-800 font-medium text-sm transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          <span>{getTranslation('delete', language)}</span>
        </button>
      </div>
    </div>
  )
}

export default PitchCard