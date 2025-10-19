import React from 'react'
import { AuthProvider } from './contexts/AuthContext'
import { LanguageProvider } from './contexts/LanguageContext'
import AppRouter from './components/common/AppRouter'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <div className="app-container">
          <AppRouter />
        </div>
      </AuthProvider>
    </LanguageProvider>
  )
}

export default App