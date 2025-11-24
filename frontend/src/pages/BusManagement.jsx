import React, { useState } from 'react';
import { 
  PlusIcon, 
  TrashIcon
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

// Custom Bus Icon Component
const BusIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

const BusManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingBus, setEditingBus] = useState(null);

  const busFields = [
    { key: 'busNumber', label: 'Bus Number', type: 'text', required: true, placeholder: 'e.g., NB-1234' },
    { key: 'busName', label: 'Bus Name', type: 'text', required: true, placeholder: 'e.g., CityLine Express' },
    { 
      key: 'type', 
      label: 'Bus Type', 
      type: 'select', 
      required: true,
      options: [
        { value: 'AC', label: 'AC' },
        { value: 'Non-AC', label: 'Non-AC' },
        { value: 'Luxury', label: 'Luxury' }
      ]
    },
    { key: 'capacity', label: 'Capacity', type: 'number', required: true, placeholder: 'e.g., 40' },
    { key: 'driver', label: 'Driver Name', type: 'text', required: true, placeholder: 'Driver name' },
    { key: 'currentRoute', label: 'Current Route', type: 'text', required: true, placeholder: 'e.g., Kandy-Colombo' },
    { 
      key: 'status', 
      label: 'Status', 
      type: 'select', 
      required: true,
      options: [
        { value: 'active', label: 'Active' },
        { value: 'maintenance', label: 'Maintenance' },
        { value: 'inactive', label: 'Inactive' }
      ]
    }
  ];

  const handleAddBus = () => {
    setEditingBus(null);
    setShowForm(true);
  };

  const handleEditBus = (bus) => {
    setEditingBus(bus);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingBus) {
      setBuses(buses.map(bus => 
        bus._id === editingBus._id 
          ? { ...bus, ...formData }
          : bus
      ));
    } else {
      const newBus = {
        _id: String(buses.length + 1),
        ...formData
      };
      setBuses([...buses, newBus]);
    }
    setShowForm(false);
    setEditingBus(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBus(null);
  };

  const [buses, setBuses] = useState([
    {
      _id: '1',
      busNumber: 'NB-1234',
      busName: 'CityLine Express',
      type: 'AC',
      capacity: 40,
      driver: 'John Driver',
      status: 'active',
      currentRoute: 'Kandy-Colombo'
    },
    {
      _id: '2',
      busNumber: 'NB-5678',
      busName: 'Mountain Rider',
      type: 'Non-AC',
      capacity: 35,
      driver: 'Mike Johnson',
      status: 'active',
      currentRoute: 'Kandy-Nuwara Eliya'
    },
    {
      _id: '3',
      busNumber: 'NB-9012',
      busName: 'Ocean View',
      type: 'Luxury',
      capacity: 28,
      driver: 'Sarah Wilson',
      status: 'maintenance',
      currentRoute: 'Colombo-Galle'
    }
  ]);

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      maintenance: 'bg-yellow-100 text-yellow-800',
      inactive: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const styles = {
      'AC': 'bg-blue-100 text-blue-800',
      'Non-AC': 'bg-gray-100 text-gray-800',
      'Luxury': 'bg-purple-100 text-purple-800'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[type]}`}>
        {type}
      </span>
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this bus?')) {
      setBuses(buses.filter(bus => bus._id !== id));
    }
  };

  // Define columns for CRUDTable
  const busColumns = [
    {
      key: 'busNumber',
      label: 'Bus Number',
      render: (bus) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{bus.busNumber}</div>
          <div className="text-sm text-gray-500">{bus.busName}</div>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Type',
      render: (bus) => getTypeBadge(bus.type)
    },
    {
      key: 'capacity',
      label: 'Capacity'
    },
    {
      key: 'driver',
      label: 'Driver'
    },
    {
      key: 'currentRoute',
      label: 'Route'
    },
    {
      key: 'status',
      label: 'Status',
      render: (bus) => getStatusBadge(bus.status)
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bus Management</h1>
          <p className="text-gray-600">Manage your fleet of buses and vehicles</p>
        </div>
        <button 
          onClick={handleAddBus}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Bus
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <BusIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Buses</p>
              <p className="text-xl font-bold text-gray-900">45</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Active</p>
          <p className="text-xl font-bold text-green-600">38</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Maintenance</p>
          <p className="text-xl font-bold text-yellow-600">5</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Available</p>
          <p className="text-xl font-bold text-blue-600">32</p>
        </div>
      </div>

      {/* Buses Table */}
      <CRUDTable
        data={buses}
        columns={busColumns}
        onEdit={handleEditBus}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingBus ? 'Edit Bus' : 'Add New Bus'}
          fields={busFields}
          initialData={editingBus || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingBus ? 'Update' : 'Create'}
        />
      )}
    </div>
  );
};

export default BusManagement;