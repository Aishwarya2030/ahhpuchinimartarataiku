import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Challenges() {
  const { api } = useAuth()
  const [available, setAvailable] = useState([])
  const [active, setActive] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchChallenges()
  }, [])

  const fetchChallenges = async () => {
    try {
      const [availableRes, activeRes] = await Promise.all([
        api.get('/challenges/available'),
        api.get('/challenges/active')
      ])
      setAvailable(availableRes.data)
      setActive(activeRes.data)
    } catch (error) {
      console.error('Failed to fetch challenges:', error)
    }
  }

  const joinChallenge = async (challenge) => {
    setLoading(true)
    try {
      await api.post('/challenges/join', challenge)
      fetchChallenges()
    } catch (error) {
      console.error('Failed to join challenge:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Challenges 🎯</h1>

      {/* Active Challenges */}
      {active.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Active Challenges</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {active.map((challenge) => (
              <div key={challenge.id} className="bg-white rounded-xl shadow-lg p-6">
                <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
                <p className="text-gray-600 mb-4">{challenge.description}</p>
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-2">
                    <span>Progress</span>
                    <span>{challenge.current_progress} / {challenge.target_value}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-eco-green h-2 rounded-full"
                      style={{ width: `${(challenge.current_progress / challenge.target_value) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-eco-green font-semibold">+{challenge.reward_ecopoints} EcoPoints</span>
                  <span className="text-sm text-gray-500">
                    {challenge.is_completed ? 'Completed ✓' : 'In Progress'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Available Challenges */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Available Challenges</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {available.map((challenge) => (
            <div key={challenge.id} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-2">{challenge.title}</h3>
              <p className="text-gray-600 mb-4">{challenge.description}</p>
              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  Target: {challenge.target_value} | Timeframe: {challenge.timeframe_days} days
                </p>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-eco-green font-semibold">+{challenge.reward_ecopoints} EcoPoints</span>
                <button
                  onClick={() => joinChallenge(challenge)}
                  disabled={loading}
                  className="bg-eco-green text-white px-4 py-2 rounded-lg font-semibold hover:bg-eco-dark disabled:opacity-50"
                >
                  Join Challenge
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Challenges

