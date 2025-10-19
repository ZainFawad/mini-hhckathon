export const translations = {
  english: {
    // Common
    welcome: "Welcome",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    create: "Create",
    update: "Update",
    submit: "Submit",
    back: "Back",
    next: "Next",
    previous: "Previous",
    
    // Auth
    login: "Login",
    register: "Register",
    logout: "Logout",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    forgotPassword: "Forgot Password?",
    noAccount: "Don't have an account?",
    hasAccount: "Already have an account?",
    
    // Dashboard
    dashboard: "Dashboard",
    myPitches: "My Pitches",
    createNewPitch: "Create New Pitch",
    noPitches: "No pitches yet",
    recentPitches: "Recent Pitches",
    
    // Pitch
    pitch: "Pitch",
    startupName: "Startup Name",
    tagline: "Tagline",
    elevatorPitch: "Elevator Pitch",
    problem: "Problem",
    solution: "Solution",
    targetAudience: "Target Audience",
    valueProposition: "Value Proposition",
    landingCopy: "Landing Page Copy",
    industry: "Industry",
    tone: "Tone",
    
    // Export
    export: "Export",
    exportAs: "Export As",
    download: "Download",
    copyToClipboard: "Copy to Clipboard",
    
    // Messages
    pitchGenerated: "Pitch generated successfully!",
    pitchSaved: "Pitch saved successfully!",
    pitchDeleted: "Pitch deleted successfully!",
    somethingWentWrong: "Something went wrong. Please try again.",
    
    // Placeholders
    enterStartupIdea: "Describe your startup idea...",
    selectIndustry: "Select industry...",
    selectTone: "Select tone..."
  },
  
  urdu: {
    // Common
    welcome: "Khush Amdeed",
    loading: "Loading...",
    error: "Error",
    success: "Success",
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    edit: "Edit",
    view: "View",
    create: "Create",
    update: "Update",
    submit: "Submit",
    back: "Back",
    next: "Next",
    previous: "Previous",
    
    // Auth
    login: "Login",
    register: "Register",
    logout: "Logout",
    email: "Email",
    password: "Password",
    confirmPassword: "Confirm Password",
    forgotPassword: "Password bhool gaye?",
    noAccount: "Kya aapka account nahi hai?",
    hasAccount: "Kya aapka account hai?",
    
    // Dashboard
    dashboard: "Dashboard",
    myPitches: "Mere Pitches",
    createNewPitch: "Naya Pitch Banayein",
    noPitches: "Abhi koi pitch nahi",
    recentPitches: "Recent Pitches",
    
    // Pitch
    pitch: "Pitch",
    startupName: "Startup Ka Naam",
    tagline: "Tagline",
    elevatorPitch: "Elevator Pitch",
    problem: "Problem",
    solution: "Solution",
    targetAudience: "Target Audience",
    valueProposition: "Value Proposition",
    landingCopy: "Landing Page Copy",
    industry: "Industry",
    tone: "Tone",
    
    // Export
    export: "Export",
    exportAs: "Export As",
    download: "Download",
    copyToClipboard: "Copy to Clipboard",
    
    // Messages
    pitchGenerated: "Pitch successfully generate ho gaya!",
    pitchSaved: "Pitch successfully save ho gaya!",
    pitchDeleted: "Pitch successfully delete ho gaya!",
    somethingWentWrong: "Kuch problem hui. Phir try karein.",
    
    // Placeholders
    enterStartupIdea: "Apna startup idea batayein...",
    selectIndustry: "Industry select karein...",
    selectTone: "Tone select karein..."
  }
}

export const getTranslation = (key, language = 'english') => {
  return translations[language]?.[key] || translations.english[key] || key
}