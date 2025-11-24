import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { 
  MapPinIcon,
  PlayIcon,
  StopIcon,
  ClockIcon,
  ArrowPathIcon,
  FunnelIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

// Custom Bus Icon Component
const BusIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

// Fix Leaflet default marker icon issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Create custom bus markers
const createBusIcon = (status) => {
  const color = status === 'moving' ? '#10b981' : status === 'stopped' ? '#ef4444' : '#f59e0b';
  return L.divIcon({
    className: 'custom-bus-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <svg width="18" height="18" fill="white" viewBox="0 0 24 24">
          <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
        </svg>
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
};

// Auto-fit bounds component
const MapBounds = ({ buses }) => {
  const map = useMap();
  
  useEffect(() => {
    if (buses.length > 0) {
      const bounds = L.latLngBounds(buses.map(bus => [bus.coordinates.lat, bus.coordinates.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [buses, map]);
  
  return null;
};

const TrackingManagement = () => {
  const [activeBuses, setActiveBuses] = useState([
    {
      _id: '1',
      busNumber: 'NB-1234',
      busName: 'CityLine Express',
      route: 'Kandy-Colombo',
      driver: 'John Driver',
      currentLocation: 'Kadawatha',
      speed: 45,
      status: 'moving',
      lastUpdate: new Date(),
      coordinates: { lat: 7.001, lng: 79.950 },
      passengers: 32,
      capacity: 40,
      fuel: 75,
      nextStop: 'Kiribathgoda',
      eta: '12 min'
    },
    {
      _id: '2',
      busNumber: 'NB-5678',
      busName: 'Mountain Rider',
      route: 'Kandy-Nuwara Eliya',
      driver: 'Mike Johnson',
      currentLocation: 'Gampola',
      speed: 35,
      status: 'moving',
      lastUpdate: new Date(),
      coordinates: { lat: 7.164, lng: 80.570 },
      passengers: 28,
      capacity: 35,
      fuel: 60,
      nextStop: 'Nuwara Eliya',
      eta: '45 min'
    },
    {
      _id: '3',
      busNumber: 'NB-9012',
      busName: 'Ocean View',
      route: 'Colombo-Galle',
      driver: 'Sarah Wilson',
      currentLocation: 'Kalutara',
      speed: 0,
      status: 'stopped',
      lastUpdate: new Date(),
      coordinates: { lat: 6.583, lng: 79.959 },
      passengers: 25,
      capacity: 28,
      fuel: 40,
      nextStop: 'Panadura',
      eta: 'Stopped'
    },
    {
      _id: '4',
      busNumber: 'NB-2468',
      busName: 'Express Line',
      route: 'Colombo-Kandy',
      driver: 'David Brown',
      currentLocation: 'Kegalle',
      speed: 50,
      status: 'moving',
      lastUpdate: new Date(),
      coordinates: { lat: 7.252, lng: 80.346 },
      passengers: 38,
      capacity: 40,
      fuel: 85,
      nextStop: 'Mawanella',
      eta: '15 min'
    },
    {
      _id: '5',
      busNumber: 'NB-1357',
      busName: 'Coast Runner',
      route: 'Galle-Matara',
      driver: 'Emma Davis',
      currentLocation: 'Hikkaduwa',
      speed: 40,
      status: 'moving',
      lastUpdate: new Date(),
      coordinates: { lat: 6.140, lng: 80.099 },
      passengers: 22,
      capacity: 30,
      fuel: 55,
      nextStop: 'Galle Fort',
      eta: '20 min'
    }
  ]);

  const [selectedBus, setSelectedBus] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAutoRefresh, setIsAutoRefresh] = useState(true);
  const [lastRefresh, setLastRefresh] = useState(new Date());
  const mapRef = useRef(null);

  // Simulate real-time updates
  useEffect(() => {
    if (!isAutoRefresh) return;

    const interval = setInterval(() => {
      setActiveBuses(prevBuses => 
        prevBuses.map(bus => {
          if (bus.status === 'stopped') return bus;

          // Random speed variation
          const speedVariation = Math.random() * 10 - 5;
          const newSpeed = Math.max(0, Math.min(60, bus.speed + speedVariation));

          // Simulate movement (very small changes)
          const latChange = (Math.random() - 0.5) * 0.01;
          const lngChange = (Math.random() - 0.5) * 0.01;

          // Random status change (small probability)
          let newStatus = bus.status;
          if (Math.random() < 0.05) {
            newStatus = newSpeed === 0 ? 'stopped' : 'moving';
          }

          return {
            ...bus,
            speed: Math.round(newSpeed),
            coordinates: {
              lat: bus.coordinates.lat + latChange,
              lng: bus.coordinates.lng + lngChange
            },
            status: newStatus,
            lastUpdate: new Date()
          };
        })
      );
      setLastRefresh(new Date());
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval);
  }, [isAutoRefresh]);

  // Filtered buses with enhanced search
  const filteredBuses = activeBuses.filter(bus => {
    // If no search term, only apply status filter
    if (!searchTerm.trim()) {
      return filterStatus === 'all' || bus.status === filterStatus;
    }

    // Search across multiple fields
    const searchLower = searchTerm.toLowerCase().trim();
    const matchesSearch = 
      bus.busNumber.toLowerCase().includes(searchLower) ||
      bus.busName.toLowerCase().includes(searchLower) ||
      bus.route.toLowerCase().includes(searchLower) ||
      bus.driver.toLowerCase().includes(searchLower) ||
      bus.currentLocation.toLowerCase().includes(searchLower) ||
      bus.nextStop.toLowerCase().includes(searchLower);
    
    const matchesFilter = filterStatus === 'all' || bus.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  // Calculate stats
  const stats = {
    total: activeBuses.length,
    moving: activeBuses.filter(b => b.status === 'moving').length,
    stopped: activeBuses.filter(b => b.status === 'stopped').length,
    delayed: activeBuses.filter(b => b.status === 'delayed').length
  };

  const getTimeSince = (date) => {
    const seconds = Math.floor((new Date() - date) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  const getStatusBadge = (status) => {
    const styles = {
      moving: 'bg-green-100 text-green-800',
      stopped: 'bg-red-100 text-red-800',
      delayed: 'bg-yellow-100 text-yellow-800'
    };
    
    const icons = {
      moving: <PlayIcon className="h-3 w-3 mr-1" />,
      stopped: <StopIcon className="h-3 w-3 mr-1" />,
      delayed: <ClockIcon className="h-3 w-3 mr-1" />
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center ${styles[status]}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Live Tracking</h1>
          <p className="text-gray-600">Real-time bus location tracking</p>
        </div>
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setIsAutoRefresh(!isAutoRefresh)}
            className={`px-4 py-2 rounded-lg transition-colors duration-200 flex items-center ${
              isAutoRefresh ? 'bg-green-600 text-white hover:bg-green-700' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
            }`}
          >
            <ArrowPathIcon className={`h-5 w-5 mr-2 ${isAutoRefresh ? 'animate-spin' : ''}`} />
            {isAutoRefresh ? 'Live' : 'Paused'}
          </button>
          <div className="text-xs text-gray-500">
            Updated {getTimeSince(lastRefresh)}
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by bus number, name, route, driver, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                aria-label="Clear search"
              >
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
          <div className="flex items-center space-x-2">
            <FunnelIcon className="h-5 w-5 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Status</option>
              <option value="moving">Moving</option>
              <option value="stopped">Stopped</option>
              <option value="delayed">Delayed</option>
            </select>
          </div>
        </div>
        {/* Search Results Info */}
        {(searchTerm || filterStatus !== 'all') && (
          <div className="mt-3 text-sm text-gray-600">
            {filteredBuses.length === 0 ? (
              <span className="text-red-600">No buses found matching your criteria</span>
            ) : (
              <span>
                Showing <span className="font-semibold text-blue-600">{filteredBuses.length}</span> of {activeBuses.length} buses
                {searchTerm && <span> matching "{searchTerm}"</span>}
                {filterStatus !== 'all' && <span> with status "{filterStatus}"</span>}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Map and Bus List */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Live Map Section */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Live Map</h3>
            <p className="text-sm text-gray-500">Tracking {filteredBuses.length} buses in real-time</p>
          </div>
          <div style={{ height: '600px' }}>
            <MapContainer
              ref={mapRef}
              center={[7.8731, 80.7718]}
              zoom={8}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapBounds buses={filteredBuses} />
              {filteredBuses.map((bus) => (
                <Marker
                  key={bus._id}
                  position={[bus.coordinates.lat, bus.coordinates.lng]}
                  icon={createBusIcon(bus.status)}
                  eventHandlers={{
                    click: () => setSelectedBus(bus)
                  }}
                >
                  <Popup>
                    <div className="p-2">
                      <h4 className="font-bold text-gray-900">{bus.busNumber}</h4>
                      <p className="text-sm text-gray-600">{bus.busName}</p>
                      <div className="mt-2 space-y-1 text-sm">
                        <p><span className="font-medium">Route:</span> {bus.route}</p>
                        <p><span className="font-medium">Driver:</span> {bus.driver}</p>
                        <p><span className="font-medium">Location:</span> {bus.currentLocation}</p>
                        <p><span className="font-medium">Speed:</span> <span className={bus.speed === 0 ? 'text-red-600' : 'text-green-600'}>{bus.speed} km/h</span></p>
                        <p><span className="font-medium">Passengers:</span> {bus.passengers}/{bus.capacity}</p>
                        <p><span className="font-medium">Next Stop:</span> {bus.nextStop} ({bus.eta})</p>
                      </div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>

        {/* Active Buses List */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">Active Buses</h3>
            <p className="text-xs text-gray-500">{filteredBuses.length} of {activeBuses.length} buses</p>
          </div>
          <div className="p-4 space-y-4 overflow-y-auto" style={{ maxHeight: '600px' }}>
            {filteredBuses.length === 0 ? (
              <div className="text-center py-12">
                <MagnifyingGlassIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-700 mb-2">No buses found</h3>
                <p className="text-sm text-gray-500 mb-4">
                  {searchTerm 
                    ? `No buses match "${searchTerm}"${filterStatus !== 'all' ? ` with status "${filterStatus}"` : ''}` 
                    : `No buses with status "${filterStatus}"`
                  }
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('');
                    setFilterStatus('all');
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              filteredBuses.map((bus) => (
                <div 
                key={bus._id} 
                className={`border rounded-lg p-4 transition-all duration-200 cursor-pointer ${
                  selectedBus?._id === bus._id 
                    ? 'border-blue-500 bg-blue-50 shadow-md' 
                    : 'border-gray-200 hover:border-blue-300 hover:shadow-sm'
                }`}
                onClick={() => setSelectedBus(bus)}
              >
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <BusIcon className="h-6 w-6 text-blue-600 mr-2" />
                    <div>
                      <div className="font-semibold text-gray-900">{bus.busNumber}</div>
                      <div className="text-sm text-gray-500">{bus.busName}</div>
                    </div>
                  </div>
                  {getStatusBadge(bus.status)}
                </div>
                
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route:</span>
                    <span className="font-medium text-gray-900">{bus.route}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Location:</span>
                    <span className="font-medium text-gray-900">{bus.currentLocation}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Speed:</span>
                    <span className={`font-medium ${
                      bus.speed === 0 ? 'text-red-600' : 'text-green-600'
                    }`}>
                      {bus.speed} km/h
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Next Stop:</span>
                    <span className="font-medium text-gray-900">{bus.nextStop}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">ETA:</span>
                    <span className="font-medium text-blue-600">{bus.eta}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fuel:</span>
                    <span className={`font-medium ${
                      bus.fuel < 30 ? 'text-red-600' : bus.fuel < 50 ? 'text-yellow-600' : 'text-green-600'
                    }`}>
                      {bus.fuel}%
                    </span>
                  </div>
                </div>
                
                {/* Passenger capacity bar */}
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>Capacity</span>
                    <span>{bus.passengers}/{bus.capacity}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full ${
                        (bus.passengers / bus.capacity) > 0.9 ? 'bg-red-500' :
                        (bus.passengers / bus.capacity) > 0.7 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${(bus.passengers / bus.capacity) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-500">Updated {getTimeSince(bus.lastUpdate)}</span>
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      Details →
                    </button>
                  </div>
                </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Tracking Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Active</p>
              <p className="text-2xl font-bold text-blue-600">{stats.total}</p>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <BusIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Moving</p>
              <p className="text-2xl font-bold text-green-600">{stats.moving}</p>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <PlayIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Stopped</p>
              <p className="text-2xl font-bold text-red-600">{stats.stopped}</p>
            </div>
            <div className="h-12 w-12 bg-red-100 rounded-full flex items-center justify-center">
              <StopIcon className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Delayed</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.delayed}</p>
            </div>
            <div className="h-12 w-12 bg-yellow-100 rounded-full flex items-center justify-center">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default TrackingManagement;