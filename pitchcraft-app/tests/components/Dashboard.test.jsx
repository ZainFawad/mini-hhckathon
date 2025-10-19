import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import Dashboard from '../../src/components/pitches/Dashboard'
import { AuthProvider } from '../../src/contexts/AuthContext'
import { LanguageProvider } from '../../src/contexts/LanguageContext'

// Mock the services
jest.mock('../../src/services/firebaseService', () => ({
  getUserPitches: jest.fn(() => Promise.resolve([])),
  deletePitch: jest.fn()
}))

const mockPitches = [
  {
    id: '1',
    startupName: 'Test Startup',
    tagline: 'Test Tagline',
    elevatorPitch: 'This is a test elevator pitch',
    industry: 'technology',
    createdAt: { toDate: () => new Date() }
  }
]

const renderWithProviders = (component) => {
  return render(
    <LanguageProvider>
      <AuthProvider>
        {component}
      </AuthProvider>
    </LanguageProvider>
  )
}

describe('Dashboard Component', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('renders empty state when no pitches', async () => {
    renderWithProviders(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText(/no pitches yet/i)).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /create new pitch/i })).toBeInTheDocument()
    })
  })

  test('renders pitches list', async () => {
    const { getUserPitches } = require('../../src/services/firebaseService')
    getUserPitches.mockResolvedValueOnce(mockPitches)
    
    renderWithProviders(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('Test Startup')).toBeInTheDocument()
      expect(screen.getByText('Test Tagline')).toBeInTheDocument()
    })
  })

  test('handles pitch deletion', async () => {
    const { getUserPitches, deletePitch } = require('../../src/services/firebaseService')
    getUserPitches.mockResolvedValueOnce(mockPitches)
    deletePitch.mockResolvedValueOnce()
    
    renderWithProviders(<Dashboard />)
    
    await waitFor(() => {
      expect(screen.getByText('Test Startup')).toBeInTheDocument()
    })
    
    // Mock window.confirm
    window.confirm = jest.fn(() => true)
    
    const deleteButton = screen.getByText(/delete/i)
    fireEvent.click(deleteButton)
    
    expect(window.confirm).toHaveBeenCalled()
  })
})