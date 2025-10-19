import React from 'react'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AuthProvider } from '../../src/contexts/AuthContext'
import { LanguageProvider } from '../../src/contexts/LanguageContext'
import Login from '../../src/components/auth/Login'

// Mock the hooks
jest.mock('../../src/contexts/AuthContext', () => ({
  ...jest.requireActual('../../src/contexts/AuthContext'),
  useAuth: () => ({
    login: jest.fn(),
    register: jest.fn()
  })
}))

const renderWithProviders = (component) => {
  return render(
    <LanguageProvider>
      <AuthProvider>
        {component}
      </AuthProvider>
    </LanguageProvider>
  )
}

describe('Login Component', () => {
  test('renders login form', () => {
    renderWithProviders(<Login />)
    
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument()
  })

  test('switches to register mode', () => {
    renderWithProviders(<Login />)
    
    const switchButton = screen.getByText(/don't have an account/i)
    fireEvent.click(switchButton)
    
    expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument()
    expect(screen.getByLabelText(/confirm password/i)).toBeInTheDocument()
  })

  test('validates email format', async () => {
    renderWithProviders(<Login />)
    
    const emailInput = screen.getByLabelText(/email/i)
    const submitButton = screen.getByRole('button', { name: /login/i })
    
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/please enter a valid email/i)).toBeInTheDocument()
    })
  })

  test('validates password length', async () => {
    renderWithProviders(<Login />)
    
    const passwordInput = screen.getByLabelText(/password/i)
    const submitButton = screen.getByRole('button', { name: /login/i })
    
    fireEvent.change(passwordInput, { target: { value: '123' } })
    fireEvent.click(submitButton)
    
    await waitFor(() => {
      expect(screen.getByText(/password must be at least 6 characters/i)).toBeInTheDocument()
    })
  })
})