import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function Dashboard() {
  const { user, api } = useAuth()
  const [stats, setStats] = useState({ total_emissions_kg: 0, weekly_emissions_kg: 0, total_activities: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await api.get('/carbon/stats')
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const chartData = [
    { name: 'Transport', emissions: 45 },
    { name: 'Food', emissions: 30 },
    { name: 'Energy', emissions: 25 }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">Welcome back, {user?.username}! 🌱</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-2">⚡</div>
          <h3 className="text-2xl font-bold text-eco-green">{user?.total_ecopoints || 0}</h3>
          <p className="text-gray-600">Total EcoPoints</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-2">📊</div>
          <h3 className="text-2xl font-bold text-orange-500">{stats.total_emissions_kg} kg</h3>
          <p className="text-gray-600">Total Emissions</p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-2">🎯</div>
          <h3 className="text-2xl font-bold text-blue-500">Level {user?.level || 1}</h3>
          <p className="text-gray-600">Your Rank</p>
        </div>
      </div>

      {/* Chart */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Weekly Carbon Breakdown</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="emissions" fill="#22c55e" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-r from-eco-green to-eco-dark text-white rounded-xl p-6">
          <h3 className="text-2xl font-bold mb-2">Ready for a Challenge?</h3>
          <p className="mb-4">Earn extra EcoPoints by completing weekly challenges</p>
          <a href="/challenges" className="bg-white text-eco-green px-6 py-2 rounded-lg font-semibold inline-block hover:bg-gray-100">
            View Challenges →
          </a>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl p-6">
          <h3 className="text-2xl font-bold mb-2">Make an Impact</h3>
          <p className="mb-4">Use your EcoPoints to fund real environmental projects</p>
          <a href="/impact" className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold inline-block hover:bg-gray-100">
            Donate Now →
          </a>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

