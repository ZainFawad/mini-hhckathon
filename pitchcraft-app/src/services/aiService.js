import { generateContent } from '../config/gemini'

const translations = {
  english: {
    professional: "professional and business-oriented",
    casual: "casual and friendly",
    creative: "creative and innovative"
  },
  urdu: {
    professional: "professional aur business-oriented",
    casual: "casual aur friendly", 
    creative: "creative aur innovative"
  }
}

export const generatePitch = async (idea, industry, tone, language = 'english') => {
  try {
    const toneDescription = translations[language]?.[tone] || translations.english[tone]

    const prompt = `
      Create a comprehensive startup pitch based on this idea: "${idea}"
      Industry: ${industry}
      Tone: ${toneDescription}
      Language: ${language}

      Please provide a structured response with these sections:
      
      Startup Name: [Creative and memorable name]
      Tagline: [Catchy one-liner]
      Elevator Pitch: [2-3 sentence compelling summary]
      Problem: [Clear problem statement]
      Solution: [How this idea solves the problem]
      Target Audience: [Specific audience description]
      Value Proposition: [Unique value and differentiation]
      Landing Copy: [Compelling text for a website hero section]

      Format the response as valid JSON.
    `

    const response = await generateContent(prompt)
    
    // Parse JSON response
    let pitchData
    try {
      // Extract JSON from response if it's wrapped in markdown
      const jsonMatch = response.match(/\{[\s\S]*\}/)
      if (jsonMatch) {
        pitchData = JSON.parse(jsonMatch[0])
      } else {
        pitchData = JSON.parse(response)
      }
    } catch (parseError) {
      // Fallback to mock data if parsing fails
      console.warn('Failed to parse AI response, using mock data:', parseError)
      pitchData = getMockPitchData(idea, industry, tone, language)
    }

    return pitchData
  } catch (error) {
    console.error('Error in generatePitch:', error)
    // Return mock data as fallback
    return getMockPitchData(idea, industry, tone, language)
  }
}

// Mock data fallback
const getMockPitchData = (idea, industry, tone, language) => {
  const mockData = {
    professional: {
      startupName: "InnovateSphere",
      tagline: "Transforming Ideas into Impact",
      elevatorPitch: "A cutting-edge platform that bridges the gap between innovative concepts and real-world implementation, empowering creators to bring their visions to life through AI-powered tools and expert guidance.",
      problem: "Many brilliant ideas never see the light of day due to lack of resources, guidance, and proper tools for development and implementation.",
      solution: "We provide an all-in-one platform with AI-assisted development tools, mentorship matching, and resource allocation to help innovators turn their concepts into viable products.",
      targetAudience: "Aspiring entrepreneurs, startup founders, product developers, and innovation teams in established companies looking to validate and develop new ideas.",
      valueProposition: "Our unique combination of AI-powered ideation tools, expert network, and development resources creates an unparalleled ecosystem for innovation success.",
      landingCopy: "Join thousands of innovators who are transforming their ideas into reality. Start your journey today with our AI-powered platform and bring your vision to life."
    },
    casual: {
      startupName: "IdeaBuddy",
      tagline: "Your Ideas, Our Magic",
      elevatorPitch: "Think of us as your friendly neighborhood idea workshop! We take your cool concepts and help you shape them into something amazing with fun tools and helpful guidance.",
      problem: "Great ideas often get stuck in our heads because figuring out where to start can be overwhelming and confusing.",
      solution: "We break down the innovation process into simple, fun steps with AI helpers and friendly mentors to guide you every step of the way.",
      targetAudience: "Anyone with a spark of an idea - students, creators, side-hustlers, or anyone who wants to make their creative concepts real.",
      valueProposition: "We make innovation accessible and fun with our friendly approach, simple tools, and supportive community that celebrates every step of your journey.",
      landingCopy: "Got an idea? Let's make it happen together! Join our community of creators and start building something awesome today."
    },
    creative: {
      startupName: "DreamWeave",
      tagline: "Where Imagination Meets Creation",
      elevatorPitch: "Step into a world where your wildest ideas come alive! We're the creative playground that turns your imagination into tangible innovations through magical AI tools and artistic collaboration.",
      problem: "Creative minds often struggle to translate their vivid imagination into concrete plans and executable projects.",
      solution: "Our platform acts as a creative translator, using AI to understand your vision and provide the tools, resources, and connections to make it real.",
      targetAudience: "Artists, designers, storytellers, inventors, and anyone who sees the world through a creative lens and wants to build something extraordinary.",
      valueProposition: "We celebrate creativity in all its forms and provide the magical bridge between imagination and reality that traditional tools can't offer.",
      landingCopy: "Unleash your inner creator! Dive into our world of possibilities and watch your imagination take shape. The only limit is what you can dream."
    }
  }

  return mockData[tone] || mockData.professional
}