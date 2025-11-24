import React from 'react';
import { 
  CheckCircleIcon, 
  ClockIcon, 
  XCircleIcon,
  EyeIcon 
} from '@heroicons/react/24/outline';

const RecentBookings = () => {
  const recentBookings = [
    {
      id: 'BK001',
      passenger: 'Udaya Perea',
      bus: 'NB-1234',
      route: 'Kandy → Colombo',
      seats: '12, 13',
      time: '2 min ago',
      status: 'confirmed',
      amount: '₹900'
    },
    {
      id: 'BK002',
      passenger: 'John Smith',
      bus: 'NB-5678',
      route: 'Kandy → Nuwara Eliya',
      seats: '5',
      time: '5 min ago',
      status: 'pending',
      amount: '₹350'
    },
    {
      id: 'BK003',
      passenger: 'Sarah Johnson',
      bus: 'NB-9012',
      route: 'Colombo → Galle',
      seats: '8',
      time: '10 min ago',
      status: 'confirmed',
      amount: '₹400'
    },
    {
      id: 'BK004',
      passenger: 'Mike Wilson',
      bus: 'NB-1234',
      route: 'Kandy → Colombo',
      seats: '15',
      time: '15 min ago',
      status: 'cancelled',
      amount: '₹1,350'
    },
    {
      id: 'BK005',
      passenger: 'Emma Davis',
      bus: 'NB-5678',
      route: 'Kandy → Nuwara Eliya',
      seats: '3',
      time: '20 min ago',
      status: 'confirmed',
      amount: '₹1,050'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircleIcon className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <ClockIcon className="h-4 w-4 text-yellow-500" />;
      case 'cancelled':
        return <XCircleIcon className="h-4 w-4 text-red-500" />;
      default:
        return <ClockIcon className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-700 bg-green-50 border-green-200';
      case 'pending':
        return 'text-yellow-700 bg-yellow-50 border-yellow-200';
      case 'cancelled':
        return 'text-red-700 bg-red-50 border-red-200';
      default:
        return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Bookings</h3>
        <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recentBookings.map((booking) => (
          <div 
            key={booking.id}
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="flex-shrink-0">
                {getStatusIcon(booking.status)}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {booking.passenger}
                  </p>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getStatusColor(booking.status)}`}>
                    {booking.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 space-y-1">
                  <p>{booking.route}</p>
                  <div className="flex items-center space-x-4 text-xs">
                    <span>Bus: {booking.bus}</span>
                    <span>Seats: {booking.seats}</span>
                    <span className="font-medium text-green-600">{booking.amount}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-xs text-gray-500 whitespace-nowrap">
                {booking.time}
              </span>
              <button className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
                <EyeIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-green-600">12</p>
            <p className="text-xs text-gray-600">Today</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-blue-600">89</p>
            <p className="text-xs text-gray-600">This Week</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600">324</p>
            <p className="text-xs text-gray-600">This Month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecentBookings;