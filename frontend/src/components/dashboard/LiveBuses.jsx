import React from 'react';
import { 
  MapPinIcon,
  PlayIcon,
  StopIcon,
  SignalIcon 
} from '@heroicons/react/24/outline';

// Custom Bus Icon Component
const BusIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

const LiveBuses = () => {
  const liveBuses = [
    {
      id: '1',
      busNumber: 'NB-1234',
      busName: 'CityLine Express',
      route: 'Kandy → Colombo',
      driver: 'John Driver',
      location: 'Kadawatha',
      speed: '45 km/h',
      status: 'moving',
      delay: 'On time',
      passengers: '32/40',
      lastUpdate: '2 min ago'
    },
    {
      id: '2',
      busNumber: 'NB-5678',
      busName: 'Mountain Rider',
      route: 'Kandy → Nuwara Eliya',
      driver: 'Mike Johnson',
      location: 'Gampola',
      speed: '35 km/h',
      status: 'moving',
      delay: '+5 min',
      passengers: '28/35',
      lastUpdate: '5 min ago'
    },
    {
      id: '3',
      busNumber: 'NB-9012',
      busName: 'Ocean View',
      route: 'Colombo → Galle',
      driver: 'Sarah Wilson',
      location: 'Kalutara',
      speed: '0 km/h',
      status: 'stopped',
      delay: '+15 min',
      passengers: '25/28',
      lastUpdate: '10 min ago'
    },
    {
      id: '4',
      busNumber: 'NB-2468',
      busName: 'Express Line',
      route: 'Colombo → Kandy',
      driver: 'David Brown',
      location: 'Kegalle',
      speed: '50 km/h',
      status: 'moving',
      delay: 'On time',
      passengers: '38/40',
      lastUpdate: '1 min ago'
    }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'moving':
        return <PlayIcon className="h-4 w-4 text-green-500" />;
      case 'stopped':
        return <StopIcon className="h-4 w-4 text-red-500" />;
      default:
        return <SignalIcon className="h-4 w-4 text-yellow-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'moving':
        return 'text-green-700 bg-green-50 border-green-200';
      case 'stopped':
        return 'text-red-700 bg-red-50 border-red-200';
      default:
        return 'text-yellow-700 bg-yellow-50 border-yellow-200';
    }
  };

  const getDelayColor = (delay) => {
    if (delay === 'On time') return 'text-green-600';
    if (delay.startsWith('+')) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Live Buses</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <div className="flex items-center">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
            <span>Moving</span>
          </div>
          <div className="flex items-center">
            <div className="w-2 h-2 bg-red-500 rounded-full mr-1"></div>
            <span>Stopped</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {liveBuses.map((bus) => (
          <div 
            key={bus.id}
            className="p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all duration-200"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <BusIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="text-sm font-semibold text-gray-900">
                      {bus.busNumber}
                    </h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border flex items-center space-x-1 ${getStatusColor(bus.status)}`}>
                      {getStatusIcon(bus.status)}
                      <span>{bus.status}</span>
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{bus.busName}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-sm font-medium ${getDelayColor(bus.delay)}`}>
                  {bus.delay}
                </p>
                <p className="text-xs text-gray-500">{bus.lastUpdate}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <MapPinIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{bus.location}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">Route:</span>
                  <span className="font-medium">{bus.route}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-gray-600">Driver:</span>
                  <span className="font-medium">{bus.driver}</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Speed:</span>
                  <span className={`font-medium ${
                    bus.speed === '0 km/h' ? 'text-red-600' : 'text-green-600'
                  }`}>
                    {bus.speed}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Passengers:</span>
                  <span className="font-medium">{bus.passengers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Status:</span>
                  <span className={`font-medium ${getDelayColor(bus.delay)}`}>
                    {bus.delay}
                  </span>
                </div>
              </div>
            </div>

            {/* Progress bar for passengers */}
            <div className="mt-3">
              <div className="flex justify-between text-xs text-gray-600 mb-1">
                <span>Capacity</span>
                <span>{bus.passengers}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="h-2 rounded-full bg-blue-500"
                  style={{ 
                    width: `${(parseInt(bus.passengers.split('/')[0]) / parseInt(bus.passengers.split('/')[1])) * 100}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-600">Active</p>
          </div>
          <div>
            <p className="text-lg font-bold text-green-600">8</p>
            <p className="text-xs text-gray-600">On Time</p>
          </div>
          <div>
            <p className="text-lg font-bold text-yellow-600">3</p>
            <p className="text-xs text-gray-600">Delayed</p>
          </div>
          <div>
            <p className="text-lg font-bold text-red-600">1</p>
            <p className="text-xs text-gray-600">Stopped</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveBuses;