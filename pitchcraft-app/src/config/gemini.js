import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY)

export const getGeminiModel = () => {
  return genAI.getGenerativeModel({ model: "gemini-pro" })
}

export const generateContent = async (prompt) => {
  try {
    const model = getGeminiModel()
    const result = await model.generateContent(prompt)
    const response = await result.response
    return response.text()
  } catch (error) {
    console.error('Error generating content with Gemini:', error)
    throw new Error('Failed to generate content. Please try again.')
  }
}