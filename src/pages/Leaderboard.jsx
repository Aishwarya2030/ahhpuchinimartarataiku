import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Leaderboard() {
  const { user, api } = useAuth()
  const [leaderboard, setLeaderboard] = useState([])

  useEffect(() => {
    fetchLeaderboard()
  }, [])

  const fetchLeaderboard = async () => {
    try {
      const response = await api.get('/points/leaderboard')
      setLeaderboard(response.data)
    } catch (error) {
      console.error('Failed to fetch leaderboard:', error)
    }
  }

  const getRankEmoji = (index) => {
    if (index === 0) return '🥇'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'
    return `#${index + 1}`
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Leaderboard 🏆</h1>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="divide-y divide-gray-200">
          {leaderboard.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No data available yet
            </div>
          ) : (
            leaderboard.map((userData, index) => (
              <div
                key={userData.id}
                className={`px-6 py-4 flex items-center justify-between ${
                  user?.id === userData.id
                    ? 'bg-eco-light border-l-4 border-eco-green'
                    : ''
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="text-2xl font-bold w-12 text-center">
                    {getRankEmoji(index)}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-lg">{userData.username}</span>
                      {user?.id === userData.id && (
                        <span className="text-xs bg-eco-green text-white px-2 py-1 rounded">You</span>
                      )}
                    </div>
                    <span className="text-sm text-gray-500">Level {userData.level}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-eco-green">{userData.total_ecopoints}</div>
                  <span className="text-sm text-gray-500">EcoPoints</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Leaderboard

