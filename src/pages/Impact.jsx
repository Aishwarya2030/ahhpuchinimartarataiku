import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function Impact() {
  const { user, api } = useAuth()
  const [projects, setProjects] = useState([])
  const [history, setHistory] = useState([])

  useEffect(() => {
    fetchProjects()
    fetchHistory()
  }, [])

  const fetchProjects = async () => {
    try {
      const response = await api.get('/donations/projects')
      setProjects(response.data)
    } catch (error) {
      console.error('Failed to fetch projects:', error)
    }
  }

  const fetchHistory = async () => {
    try {
      const response = await api.get('/donations/history')
      setHistory(response.data)
    } catch (error) {
      console.error('Failed to fetch history:', error)
    }
  }

  const makeDonation = async (project) => {
    const ecopoints_spent = project.ecopoints_required

    if (user.total_ecopoints < ecopoints_spent) {
      alert('Not enough EcoPoints!')
      return
    }

    if (!window.confirm(`Donate ${ecopoints_spent} EcoPoints to ${project.name}?`)) {
      return
    }

    try {
      await api.post('/donations/donate', {
        project_name: project.name,
        donation_type: project.type,
        ecopoints_spent: ecopoints_spent,
        carbon_offset_kg: project.carbon_offset_kg,
        impact_description: project.description
      })
      alert('Donation successful! 🌱')
      fetchHistory()
      window.location.reload() // Refresh to update user points
    } catch (error) {
      console.error('Failed to make donation:', error)
      alert('Donation failed. Please try again.')
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Make an Impact 🌱</h1>
        <p className="text-xl text-gray-600">
          Use your <span className="font-bold text-eco-green">{user?.total_ecopoints || 0} EcoPoints</span> to support real environmental projects
        </p>
      </div>

      {/* Available Projects */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Available Projects</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.id} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="mb-4 space-y-2">
                <p className="text-sm">
                  <span className="font-semibold">Cost:</span> {project.ecopoints_required} EcoPoints
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Impact:</span> {project.carbon_offset_kg} kg CO2 offset
                </p>
              </div>
              <button
                onClick={() => makeDonation(project)}
                disabled={user?.total_ecopoints < project.ecopoints_required}
                className="w-full bg-eco-green text-white py-2 rounded-lg font-semibold hover:bg-eco-dark disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {user?.total_ecopoints >= project.ecopoints_required
                  ? 'Donate Now'
                  : 'Not Enough Points'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Donation History */}
      {history.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">Your Impact History</h2>
          <div className="space-y-4">
            {history.map((donation) => (
              <div key={donation.id} className="bg-white rounded-xl shadow-lg p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{donation.project_name}</h3>
                    <p className="text-gray-600">{donation.impact_description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-eco-green">{donation.ecopoints_spent} EcoPoints</p>
                    <p className="text-sm text-gray-500">
                      {donation.carbon_offset_kg} kg offset
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(donation.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default Impact

