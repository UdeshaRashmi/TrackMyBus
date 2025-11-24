import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { useAuth } from './hooks/useAuth';

// Layout Components
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';

// Pages
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import About from './pages/About';
import Contact from './pages/Contact';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import PassengerManagement from './pages/PassengerManagement';
import AdminManagement from './pages/AdminManagement';
import BusManagement from './pages/BusManagement';
import RouteManagement from './pages/RouteManagement';
import BookingManagement from './pages/BookingManagement';
import TrackingManagement from './pages/TrackingManagement';
import SeatManagement from './pages/SeatManagement';
import PassengerDashboard from './pages/PassengerDashboard';
import PassengerSeatSelection from './pages/PassengerSeatSelection';
import PassengerFacilities from './pages/PassengerFacilities';
import Profile from './pages/Profile';

console.log('App.jsx loaded')

// Simple 404 Not Found page
const NotFound = () => {
  console.log('Rendering NotFound component')
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-5xl font-bold text-blue-600 mb-4">404</h1>
      <p className="text-gray-700 text-lg mb-6">Oops! The page you're looking for doesn't exist.</p>
      <Link
        to="/home"
        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
      >
        Go Back Home
      </Link>
    </div>
  )
}

// Reusable loading spinner
const Loader = () => {
  console.log('Rendering Loader component')
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  )
}

// Public Navbar (for unauthenticated users)
const PublicNavbar = () => {
  console.log('Rendering PublicNavbar component')
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <svg className="h-8 w-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
            </svg>
            <span className="ml-2 text-xl font-bold text-gray-900">TrackMyBus</span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/home" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
              Home
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
              About
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
              Contact
            </Link>
            <Link to="/login" className="text-gray-700 hover:text-blue-600 text-sm font-medium">
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-blue-700"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Reusable layout for public pages
const PublicLayout = ({ children }) => {
  console.log('Rendering PublicLayout component')
  return (
    <>
      <PublicNavbar />
      {children}
      <Footer />
    </>
  )
}

// Protected route wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth()
  console.log('Rendering ProtectedRoute component', { user, loading })

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace />

  return children
}

// Public route wrapper
const PublicRoute = ({ children }) => {
  const { user, loading } = useAuth()
  console.log('Rendering PublicRoute component', { user, loading })

  if (loading) return <Loader />

  if (user) {
    switch (user.role) {
      case 'admin':
      case 'super_admin':
        return <Navigate to="/dashboard" replace />
      case 'passenger':
        return <Navigate to="/passenger-dashboard" replace />
      case 'driver':
        return <Navigate to="/tracking" replace />
      default:
        return <Navigate to="/dashboard" replace />
    }
  }

  return children
}

// Main content for authenticated users
const AppContent = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { logout } = useAuth()
  console.log('Rendering AppContent component')

  const handleLogout = () => logout()

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden md:ml-64">
        <Navbar setSidebarOpen={setSidebarOpen} onLogout={handleLogout} />

        <main className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-50">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/passenger-dashboard" element={<PassengerDashboard />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/passengers" element={<PassengerManagement />} />
            <Route path="/admins" element={<AdminManagement />} />
            <Route path="/buses" element={<BusManagement />} />
            <Route path="/routes" element={<RouteManagement />} />
            <Route path="/bookings" element={<BookingManagement />} />
            <Route path="/tracking" element={<TrackingManagement />} />
            <Route path="/seats" element={<SeatManagement />} />
            <Route path="/passenger-seat-selection" element={<PassengerSeatSelection />} />
            <Route path="/passenger-facilities" element={<PassengerFacilities />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </div>
  )
}

// Main App component
function App() {
  const [error, setError] = useState(null)
  console.log('Rendering App component')

  useEffect(() => {
    // Add error boundary handling
    const handleError = (event) => {
      console.error('App error:', event.error)
      setError(event.error)
    }

    window.addEventListener('error', handleError)
    return () => window.removeEventListener('error', handleError)
  }, [])

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-red-50 p-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Application Error</h2>
          <p className="text-gray-700 mb-4">
            Something went wrong with the application. Please try refreshing the page.
          </p>
          <details className="bg-gray-100 p-4 rounded mb-4">
            <summary className="font-medium text-gray-700 cursor-pointer">Error Details</summary>
            <pre className="mt-2 text-sm text-gray-600 overflow-auto">{error.toString()}</pre>
          </details>
          <button
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition"
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  return (
    <AuthProvider>
      <Router>
        <Routes>
        {/* Redirect root to home */}
        <Route path="/" element={<Navigate to="/home" replace />} />

        {/* Public routes */}
        <Route
          path="/home"
          element={
            <PublicRoute>
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            </PublicRoute>
          }
        />
        <Route
          path="/about"
          element={
            <PublicRoute>
              <PublicLayout>
                <About />
              </PublicLayout>
            </PublicRoute>
          }
        />
        <Route
          path="/contact"
          element={
            <PublicRoute>
              <PublicLayout>
                <Contact />
              </PublicLayout>
            </PublicRoute>
          }
        />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <PublicNavbar />
                <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicRoute>
              <PublicNavbar />
                <Signup />
            </PublicRoute>
          }
        />

        {/* Protected routes */}
        <Route
          path="*"
          element={
            <ProtectedRoute>
              <AppContent />
            </ProtectedRoute>
          }
        />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App