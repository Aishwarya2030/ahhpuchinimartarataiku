import React from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Home() {
  const { user } = useAuth()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center py-20">
        <h1 className="text-6xl font-bold text-gray-900 mb-6">
          Turn Your Footprint into
          <span className="text-eco-green"> Power</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Track your carbon emissions, earn EcoPoints, complete challenges, and make real impact 
          through tree planting and green energy projects. Make sustainability fun!
        </p>
        {!user && (
          <div className="space-x-4">
            <Link 
              to="/register"
              className="bg-eco-green text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-eco-dark inline-block"
            >
              Get Started Free
            </Link>
            <Link 
              to="/login"
              className="border-2 border-eco-green text-eco-green px-8 py-4 rounded-lg text-lg font-semibold hover:bg-eco-green hover:text-white inline-block"
            >
              Sign In
            </Link>
          </div>
        )}
        {user && (
          <Link 
            to="/dashboard"
            className="bg-eco-green text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-eco-dark inline-block"
          >
            Go to Dashboard
          </Link>
        )}
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mt-20">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="text-5xl mb-4">📊</div>
          <h3 className="text-2xl font-bold mb-3">AI-Powered Tracker</h3>
          <p className="text-gray-600">
            Track emissions from travel, food, and lifestyle with intelligent recommendations.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="text-5xl mb-4">🎮</div>
          <h3 className="text-2xl font-bold mb-3">Gamification</h3>
          <p className="text-gray-600">
            Earn EcoPoints, level up, unlock badges, and compete with friends.
          </p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow-lg">
          <div className="text-5xl mb-4">🌱</div>
          <h3 className="text-2xl font-bold mb-3">Real Impact</h3>
          <p className="text-gray-600">
            Redeem points to plant trees or support verified green energy projects.
          </p>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="mt-20 bg-gradient-to-r from-eco-green to-eco-dark text-white rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Eco Journey?</h2>
          <p className="text-xl mb-8">Join thousands of eco-warriors making a difference</p>
          <Link 
            to="/register"
            className="bg-white text-eco-green px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 inline-block"
          >
            Create Free Account
          </Link>
        </div>
      )}
    </div>
  )
}

export default Home

