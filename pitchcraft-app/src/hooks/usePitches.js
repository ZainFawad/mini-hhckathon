import { useState, useEffect } from 'react'
import { getUserPitches } from '../services/firebaseService'

export const usePitches = () => {
  const [pitches, setPitches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadPitches()
  }, [])

  const loadPitches = async () => {
    try {
      setLoading(true)
      setError(null)
      const userPitches = await getUserPitches()
      setPitches(userPitches)
    } catch (err) {
      setError(err.message)
      console.error('Error loading pitches:', err)
    } finally {
      setLoading(false)
    }
  }

  const refreshPitches = () => {
    loadPitches()
  }

  return {
    pitches,
    loading,
    error,
    refreshPitches
  }
}