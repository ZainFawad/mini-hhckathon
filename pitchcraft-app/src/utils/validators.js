export const validatePitchIdea = (idea, language = 'english') => {
  const errors = {}

  if (!idea || idea.trim().length === 0) {
    errors.idea = language === 'urdu' 
      ? 'Startup idea zaroori hai' 
      : 'Startup idea is required'
  } else if (idea.trim().length < 10) {
    errors.idea = language === 'urdu'
      ? 'Idea kam az kam 10 characters ka hona chahiye'
      : 'Idea must be at least 10 characters long'
  } else if (idea.trim().length > 1000) {
    errors.idea = language === 'urdu'
      ? 'Idea 1000 characters se zyada nahi ho sakta'
      : 'Idea cannot exceed 1000 characters'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

export const validateUserInput = (email, password, language = 'english') => {
  const errors = {}

  // Email validation
  if (!email) {
    errors.email = language === 'urdu' ? 'Email zaroori hai' : 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = language === 'urdu' ? 'Sahi email darj karein' : 'Please enter a valid email'
  }

  // Password validation
  if (!password) {
    errors.password = language === 'urdu' ? 'Password zaroori hai' : 'Password is required'
  } else if (password.length < 6) {
    errors.password = language === 'urdu' 
      ? 'Password kam az kam 6 characters ka hona chahiye' 
      : 'Password must be at least 6 characters long'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}