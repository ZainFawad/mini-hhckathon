export const APP_CONFIG = {
  name: 'PitchCraft',
  version: '1.0.0',
  description: 'AI Startup Pitch Generator'
}

export const INDUSTRIES = [
  { value: 'technology', label: { english: 'Technology', urdu: 'Technology' } },
  { value: 'healthcare', label: { english: 'Healthcare', urdu: 'Healthcare' } },
  { value: 'education', label: { english: 'Education', urdu: 'Education' } },
  { value: 'finance', label: { english: 'Finance', urdu: 'Finance' } },
  { value: 'ecommerce', label: { english: 'E-commerce', urdu: 'E-commerce' } },
  { value: 'entertainment', label: { english: 'Entertainment', urdu: 'Entertainment' } },
  { value: 'realestate', label: { english: 'Real Estate', urdu: 'Real Estate' } },
  { value: 'transportation', label: { english: 'Transportation', urdu: 'Transportation' } },
  { value: 'food', label: { english: 'Food & Beverage', urdu: 'Food & Beverage' } },
  { value: 'other', label: { english: 'Other', urdu: 'Other' } }
]

export const TONES = [
  { value: 'professional', label: { english: 'Professional', urdu: 'Professional' } },
  { value: 'casual', label: { english: 'Casual/Friendly', urdu: 'Casual/Friendly' } },
  { value: 'creative', label: { english: 'Creative/Playful', urdu: 'Creative/Playful' } }
]

export const EXPORT_FORMATS = [
  { value: 'pdf', label: { english: 'PDF', urdu: 'PDF' }, extension: '.pdf' },
  { value: 'text', label: { english: 'Text', urdu: 'Text' }, extension: '.txt' }
]