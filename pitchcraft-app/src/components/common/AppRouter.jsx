import React from 'react'
import { useAuth } from '../../contexts/AuthContext'
import Login from '../auth/Login'
import Dashboard from '../pitches/Dashboard'

const AppRouter = () => {
  const { user } = useAuth()

  return user ? <Dashboard /> : <Login />
}

export default AppRouter