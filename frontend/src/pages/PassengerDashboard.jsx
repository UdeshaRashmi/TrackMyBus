import React from 'react';
import { 
  TicketIcon, 
  MapPinIcon, 
  QueueListIcon,
  InformationCircleIcon,
  CalendarIcon,
  UserIcon
} from '@heroicons/react/24/outline';
import { Link } from 'react-router-dom';

const PassengerDashboard = () => {
  // Mock data for upcoming trips
  const upcomingTrips = [
    {
      id: '1',
      route: 'Colombo to Kandy',
      bus: 'NB-1234 CityLine Express',
      date: '2024-01-25',
      time: '08:00 AM',
      seat: '12A',
      status: 'confirmed'
    },
    {
      id: '2',
      route: 'Kandy to Nuwara Eliya',
      bus: 'NB-5678 Mountain Rider',
      date: '2024-01-28',
      time: '09:30 AM',
      seat: '5B',
      status: 'pending'
    }
  ];

  // Mock data for recent activity
  const recentActivity = [
    {
      id: '1',
      action: 'Booking confirmed',
      description: 'Your booking for Colombo to Kandy has been confirmed',
      time: '2 hours ago',
      icon: TicketIcon
    },
    {
      id: '2',
      action: 'Seat selected',
      description: 'You selected seat 12A for your upcoming journey',
      time: '1 day ago',
      icon: QueueListIcon
    },
    {
      id: '3',
      action: 'New route added',
      description: 'Route Colombo to Galle is now available',
      time: '2 days ago',
      icon: MapPinIcon
    }
  ];

  // Stats data
  const stats = [
    {
      title: 'Total Bookings',
      value: '12',
      change: '+2',
      changeType: 'positive',
      icon: TicketIcon,
      color: 'blue'
    },
    {
      title: 'Upcoming Trips',
      value: '2',
      change: '+1',
      changeType: 'positive',
      icon: CalendarIcon,
      color: 'green'
    },
    {
      title: 'Points Earned',
      value: '450',
      change: '+50',
      changeType: 'positive',
      icon: UserIcon,
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Sarah!</h1>
        <p className="text-gray-600">Here's what's happening with your trips today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                  {stat.change && (
                    <span className={`ml-2 text-sm font-medium ${stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.changeType === 'positive' ? '+' : ''}{stat.change}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Link 
            to="/passenger-seat-selection"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <QueueListIcon className="h-8 w-8 text-blue-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Select Seat</span>
          </Link>
          <Link 
            to="/bookings"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <TicketIcon className="h-8 w-8 text-green-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">My Bookings</span>
          </Link>
          <Link 
            to="/passenger-facilities"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <InformationCircleIcon className="h-8 w-8 text-purple-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Facilities</span>
          </Link>
          <Link 
            to="/tracking"
            className="flex flex-col items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors duration-200"
          >
            <MapPinIcon className="h-8 w-8 text-red-600 mb-2" />
            <span className="text-sm font-medium text-gray-900">Live Tracking</span>
          </Link>
        </div>
      </div>

      {/* Upcoming Trips */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Trips</h2>
          <Link to="/bookings" className="text-blue-600 hover:text-blue-800 text-sm font-medium">
            View all
          </Link>
        </div>
        {upcomingTrips.length > 0 ? (
          <div className="space-y-4">
            {upcomingTrips.map((trip) => (
              <div key={trip.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50">
                <div className="flex justify-between">
                  <div>
                    <h3 className="font-medium text-gray-900">{trip.route}</h3>
                    <p className="text-sm text-gray-600">{trip.bus}</p>
                    <div className="flex items-center mt-2 text-sm">
                      <CalendarIcon className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-gray-600">{trip.date} at {trip.time}</span>
                      <span className="mx-2">•</span>
                      <span className="text-gray-600">Seat: {trip.seat}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      trip.status === 'confirmed' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                    </span>
                    <button className="mt-2 text-blue-600 hover:text-blue-800 text-sm font-medium">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <CalendarIcon className="h-12 w-12 text-gray-400 mx-auto" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No upcoming trips</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by booking your first trip.</p>
            <div className="mt-4">
              <Link 
                to="/passenger-seat-selection"
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
              >
                Book a Trip
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="flow-root">
          <ul className="divide-y divide-gray-200">
            {recentActivity.map((activity) => (
              <li key={activity.id} className="py-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                      <activity.icon className="h-4 w-4 text-blue-600" />
                    </div>
                  </div>
                  <div className="ml-3 min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-sm text-gray-500">{activity.description}</p>
                  </div>
                  <div className="ml-4 flex-shrink-0 text-right">
                    <p className="text-sm text-gray-500">{activity.time}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PassengerDashboard;