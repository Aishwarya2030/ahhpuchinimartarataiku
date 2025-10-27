import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-3xl">🌱</span>
              <span className="text-2xl font-bold text-eco-green">EcoQuest</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <Link to="/dashboard" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Dashboard
                </Link>
                <Link to="/tracker" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Tracker
                </Link>
                <Link to="/challenges" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Challenges
                </Link>
                <Link to="/impact" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Impact
                </Link>
                <Link to="/leaderboard" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Leaderboard
                </Link>
                <div className="flex items-center space-x-2 px-3 py-2 bg-eco-light rounded-lg">
                  <span className="text-sm font-medium text-eco-dark">⚡ {user.total_ecopoints || 0}</span>
                  <span className="text-sm text-gray-600">Lv.{user.level || 1}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  className="bg-eco-green text-white px-4 py-2 rounded-lg hover:bg-eco-dark"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-eco-green px-3 py-2 rounded-md">
                  Login
                </Link>
                <Link to="/register" className="bg-eco-green text-white px-4 py-2 rounded-lg hover:bg-eco-dark">
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-eco-green"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && user && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
            <Link to="/dashboard" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Dashboard
            </Link>
            <Link to="/tracker" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Tracker
            </Link>
            <Link to="/challenges" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Challenges
            </Link>
            <Link to="/impact" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Impact
            </Link>
            <Link to="/leaderboard" className="block px-3 py-2 text-gray-700 hover:bg-gray-100">
              Leaderboard
            </Link>
            <button 
              onClick={handleLogout}
              className="block w-full text-left px-3 py-2 text-red-600 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

