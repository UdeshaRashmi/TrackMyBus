import React, { useState } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  QueueListIcon,
  UserIcon 
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const SeatManagement = () => {
  const [selectedBus, setSelectedBus] = useState('NB-1234');
  const [seats, setSeats] = useState(generateSeatLayout(40));
  const [showForm, setShowForm] = useState(false);
  const [editingBus, setEditingBus] = useState(null);
  const [showBusConfig, setShowBusConfig] = useState(false);

  function generateSeatLayout(totalSeats) {
    const layout = [];
    for (let i = 1; i <= totalSeats; i++) {
      layout.push({
        id: i,
        number: i,
        status: Math.random() > 0.3 ? 'available' : 'booked',
        passenger: Math.random() > 0.7 ? 'Udesha Perera' : null,
        type: i <= 4 ? 'premium' : 'standard'
      });
    }
    return layout;
  }

  const buses = [
    { id: 'NB-1234', name: 'CityLine Express', capacity: 40 },
    { id: 'NB-5678', name: 'Mountain Rider', capacity: 35 },
    { id: 'NB-9012', name: 'Ocean View', capacity: 28 }
  ];

  const busConfigFields = [
    { key: 'id', label: 'Bus ID', type: 'text', required: true, placeholder: 'e.g., NB-1234' },
    { key: 'name', label: 'Bus Name', type: 'text', required: true, placeholder: 'e.g., CityLine Express' },
    { key: 'capacity', label: 'Total Seats', type: 'number', required: true, placeholder: 'e.g., 40' }
  ];

  const handleConfigureLayout = () => {
    setShowBusConfig(true);
  };

  const handleAddBus = () => {
    setEditingBus(null);
    setShowForm(true);
  };

  const handleEditBus = (bus) => {
    setEditingBus(bus);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    console.log('Bus configuration updated:', formData);
    // In a real app, you would update the bus configuration here
    setShowForm(false);
    setEditingBus(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBus(null);
  };

  const getSeatStatus = (seat) => {
    const styles = {
      available: 'bg-green-500 hover:bg-green-600',
      booked: 'bg-red-500 cursor-not-allowed',
      selected: 'bg-blue-500'
    };
    
    return styles[seat.status] || styles.available;
  };

  const getSeatType = (seat) => {
    return seat.type === 'premium' ? 'border-yellow-400 border-2' : '';
  };

  const handleSeatClick = (seatId) => {
    if (seats.find(seat => seat.id === seatId)?.status === 'available') {
      setSeats(seats.map(seat => 
        seat.id === seatId 
          ? { ...seat, status: 'selected' }
          : seat
      ));
    }
  };

  const handleBusChange = (busId) => {
    setSelectedBus(busId);
    const bus = buses.find(b => b.id === busId);
    setSeats(generateSeatLayout(bus.capacity));
  };

  const handleDeleteBus = (id) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      // In a real app, you would delete the bus here
      console.log('Bus deleted:', id);
    }
  };

  // Define columns for CRUDTable
  const busColumns = [
    {
      key: 'id',
      label: 'Bus ID'
    },
    {
      key: 'name',
      label: 'Bus Name'
    },
    {
      key: 'capacity',
      label: 'Total Seats'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Seat Management</h1>
          <p className="text-gray-600">Manage seat layout and availability</p>
        </div>
        <div className="flex space-x-3">
          <select 
            value={selectedBus}
            onChange={(e) => handleBusChange(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {buses.map(bus => (
              <option key={bus.id} value={bus.id}>
                {bus.name} ({bus.id})
              </option>
            ))}
          </select>
          <button 
            onClick={handleConfigureLayout}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Configure Layout
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <QueueListIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Seats</p>
              <p className="text-xl font-bold text-gray-900">40</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <div>
              <p className="text-sm text-gray-600">Available</p>
              <p className="text-xl font-bold text-green-600">28</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <div>
              <p className="text-sm text-gray-600">Booked</p>
              <p className="text-xl font-bold text-red-600">12</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2"></div>
            <div>
              <p className="text-sm text-gray-600">Premium</p>
              <p className="text-xl font-bold text-yellow-600">4</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bus Configuration Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Bus Configuration</h3>
          <button 
            onClick={handleAddBus}
            className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center text-sm"
          >
            <PlusIcon className="h-4 w-4 mr-1" />
            Add Bus
          </button>
        </div>
        
        <CRUDTable
          data={buses}
          columns={busColumns}
          onEdit={handleEditBus}
          onDelete={handleDeleteBus}
          searchable={true}
          sortable={true}
        />
      </div>

      {/* Seat Layout */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            Seat Layout - {buses.find(b => b.id === selectedBus)?.name}
          </h3>
          <div className="flex space-x-4 text-sm">
            <div className="flex items-center">
              <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
              <span>Available</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
              <span>Booked</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
              <span>Selected</span>
            </div>
            <div className="flex items-center">
              <div className="w-3 h-3 bg-yellow-400 rounded-full mr-2 border border-yellow-500"></div>
              <span>Premium</span>
            </div>
          </div>
        </div>

        {/* Driver's Cabin */}
        <div className="text-center mb-8">
          <div className="bg-gray-200 rounded-lg py-3 mx-auto max-w-xs">
            <span className="text-sm font-medium text-gray-700">Driver's Cabin</span>
          </div>
        </div>

        {/* Seats Grid */}
        <div className="grid grid-cols-4 md:grid-cols-10 gap-3 mx-auto max-w-4xl">
          {seats.map((seat) => (
            <button
              key={seat.id}
              onClick={() => handleSeatClick(seat.id)}
              disabled={seat.status === 'booked'}
              className={`
                h-12 rounded-lg flex items-center justify-center text-white font-medium text-sm
                ${getSeatStatus(seat)}
                ${getSeatType(seat)}
                transition-colors duration-200
              `}
            >
              {seat.number}
              {seat.passenger && (
                <UserIcon className="h-3 w-3 ml-1 text-white" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingBus ? 'Edit Bus' : 'Add New Bus'}
          fields={busConfigFields}
          initialData={editingBus || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingBus ? 'Update' : 'Create'}
        />
      )}

      {/* Bus Configuration Modal */}
      {showBusConfig && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Configure Seat Layout</h3>
                <button 
                  onClick={() => setShowBusConfig(false)}
                  className="text-gray-400 hover:text-gray-500"
                >
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <p className="text-gray-600 mb-6">Select a bus to configure its seat layout</p>
              
              <div className="space-y-3">
                {buses.map(bus => (
                  <div 
                    key={bus.id}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors duration-200 ${
                      selectedBus === bus.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      setSelectedBus(bus.id);
                      setShowBusConfig(false);
                    }}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <h4 className="font-medium text-gray-900">{bus.name}</h4>
                        <p className="text-sm text-gray-600">ID: {bus.id} | Capacity: {bus.capacity} seats</p>
                      </div>
                      {selectedBus === bus.id && (
                        <div className="h-5 w-5 text-blue-500">
                          <svg fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SeatManagement;