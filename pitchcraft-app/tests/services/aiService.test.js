import { generatePitch } from '../../src/services/aiService'

// Mock the Gemini config
jest.mock('../../src/config/gemini', () => ({
  generateContent: jest.fn()
}))

describe('AI Service', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  test('generates pitch with valid input', async () => {
    const { generateContent } = require('../../src/config/gemini')
    const mockResponse = JSON.stringify({
      startupName: 'Test Startup',
      tagline: 'Test Tagline',
      elevatorPitch: 'Test pitch content',
      problem: 'Test problem',
      solution: 'Test solution',
      targetAudience: 'Test audience',
      valueProposition: 'Test value',
      landingCopy: 'Test landing copy'
    })
    
    generateContent.mockResolvedValueOnce(mockResponse)

    const result = await generatePitch(
      'Test idea',
      'technology',
      'professional',
      'english'
    )

    expect(result).toHaveProperty('startupName')
    expect(result).toHaveProperty('tagline')
    expect(result).toHaveProperty('elevatorPitch')
    expect(generateContent).toHaveBeenCalledWith(expect.stringContaining('Test idea'))
  })

  test('handles AI service errors gracefully', async () => {
    const { generateContent } = require('../../src/config/gemini')
    generateContent.mockRejectedValueOnce(new Error('AI service unavailable'))

    const result = await generatePitch(
      'Test idea',
      'technology',
      'professional',
      'english'
    )

    // Should return mock data as fallback
    expect(result).toHaveProperty('startupName')
    expect(result).toHaveProperty('tagline')
  })

  test('handles invalid JSON response', async () => {
    const { generateContent } = require('../../src/config/gemini')
    generateContent.mockResolvedValueOnce('Invalid JSON response')

    const result = await generatePitch(
      'Test idea',
      'technology',
      'professional',
      'english'
    )

    // Should return mock data as fallback
    expect(result).toHaveProperty('startupName')
    expect(result).toHaveProperty('tagline')
  })
})