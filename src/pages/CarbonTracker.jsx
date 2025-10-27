import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

function CarbonTracker() {
  const { api } = useAuth()
  const [activities, setActivities] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    activity_type: 'transport',
    activity_name: '',
    description: '',
    distance: '',
    fuel_type: 'petrol',
    vehicle_type: 'car'
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchActivities()
  }, [])

  const fetchActivities = async () => {
    try {
      const response = await api.get('/carbon/activities')
      setActivities(response.data)
    } catch (error) {
      console.error('Failed to fetch activities:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Calculate carbon emission based on distance and vehicle type
      const distance_km = parseFloat(formData.distance) || 0
      const carbonEmission = calculateCarbon(distance_km, formData.vehicle_type, formData.fuel_type)
      
      const activityData = {
        ...formData,
        carbon_emission_kg: carbonEmission.toFixed(2)
      }
      
      await api.post('/carbon/activities', activityData)
      setShowForm(false)
      setFormData({
        activity_type: 'transport',
        activity_name: '',
        description: '',
        distance: '',
        fuel_type: 'petrol',
        vehicle_type: 'car'
      })
      fetchActivities()
    } catch (error) {
      console.error('Failed to log activity:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateCarbon = (distance_km, vehicle_type, fuel_type) => {
    // Carbon emission factors in kg CO2 per km
    const factors = {
      'car': {
        'petrol': 0.12,
        'diesel': 0.11,
        'electric': 0.05
      },
      'motorcycle': {
        'petrol': 0.11,
        'diesel': 0.10
      },
      'bus': {
        'diesel': 0.09,
        'electric': 0.03
      },
      'train': {
        'electric': 0.04,
        'diesel': 0.06
      },
      'bicycle': {
        'manual': 0.0
      },
      'plane': {
        'jet_fuel': 0.25
      }
    }
    
    const factor = factors[vehicle_type]?.[fuel_type] || 0.12
    return distance_km * factor
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Carbon Tracker 📊</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-eco-green text-white px-6 py-3 rounded-lg font-semibold hover:bg-eco-dark"
        >
          {showForm ? 'Cancel' : '+ Log Activity'}
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4">Log New Activity</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Type
              </label>
              <select
                value={formData.activity_type}
                onChange={(e) => setFormData({ ...formData, activity_type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="transport">Transport</option>
                <option value="food">Food</option>
                <option value="energy">Energy</option>
                <option value="lifestyle">Lifestyle</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Activity Name
              </label>
              <input
                type="text"
                placeholder="e.g., Drive to work"
                value={formData.activity_name}
                onChange={(e) => setFormData({ ...formData, activity_name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Type
              </label>
              <select
                value={formData.vehicle_type}
                onChange={(e) => setFormData({ ...formData, vehicle_type: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
              >
                <option value="car">Car</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="bus">Bus</option>
                <option value="train">Train</option>
                <option value="bicycle">Bicycle</option>
                <option value="plane">Plane</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distance Traveled (km)
              </label>
              <input
                type="number"
                step="0.1"
                placeholder="Enter distance in kilometers"
                value={formData.distance}
                onChange={(e) => setFormData({ ...formData, distance: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                required
              />
            </div>

            {formData.vehicle_type !== 'bicycle' && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fuel Type
                </label>
                <select
                  value={formData.fuel_type}
                  onChange={(e) => setFormData({ ...formData, fuel_type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                >
                  <option value="petrol">Petrol</option>
                  <option value="diesel">Diesel</option>
                  <option value="electric">Electric</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bg-eco-green text-white px-6 py-2 rounded-lg font-semibold hover:bg-eco-dark disabled:opacity-50"
            >
              {loading ? 'Logging...' : 'Log Activity'}
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold mb-4">Recent Activities</h2>
        <div className="space-y-4">
          {activities.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No activities logged yet</p>
          ) : (
            activities.map((activity) => (
              <div key={activity.id} className="border-b pb-4 last:border-b-0">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{activity.activity_name}</h3>
                    <p className="text-sm text-gray-600">{activity.description || 'No description'}</p>
                    {activity.distance && (
                      <p className="text-sm text-gray-600 mt-1">📏 {activity.distance} km traveled</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-red-600">{activity.carbon_emission_kg} kg CO2</p>
                    <p className="text-sm text-gray-500">{new Date(activity.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default CarbonTracker

