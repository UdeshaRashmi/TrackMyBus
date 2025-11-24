import React, { useState } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon,
  MapIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const RouteManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);

  const routeFields = [
    { key: 'routeName', label: 'Route Name', type: 'text', required: true, placeholder: 'e.g., Kandy-Colombo Express' },
    { key: 'startPoint', label: 'Start Point', type: 'text', required: true, placeholder: 'e.g., Kandy' },
    { key: 'endPoint', label: 'End Point', type: 'text', required: true, placeholder: 'e.g., Colombo' },
    { key: 'distance', label: 'Distance', type: 'text', required: true, placeholder: 'e.g., 120 km' },
    { key: 'estimatedTime', label: 'Estimated Time', type: 'text', required: true, placeholder: 'e.g., 3 hrs' },
    { key: 'departureTime', label: 'Departure Time', type: 'time', required: true },
    { key: 'arrivalTime', label: 'Arrival Time', type: 'time', required: true },
    { key: 'fare', label: 'Fare', type: 'text', required: true, placeholder: 'e.g., ₹450' },
    { 
      key: 'status', 
      label: 'Status', 
      type: 'select', 
      required: true,
      options: [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' }
      ]
    }
  ];

  const handleAddRoute = () => {
    setEditingRoute(null);
    setShowForm(true);
  };

  const handleEditRoute = (route) => {
    setEditingRoute(route);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingRoute) {
      setRoutes(routes.map(route => 
        route._id === editingRoute._id 
          ? { ...route, ...formData }
          : route
      ));
    } else {
      const newRoute = {
        _id: String(routes.length + 1),
        ...formData
      };
      setRoutes([...routes, newRoute]);
    }
    setShowForm(false);
    setEditingRoute(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingRoute(null);
  };

  const [routes, setRoutes] = useState([
    {
      _id: '1',
      routeName: 'Kandy-Colombo Express',
      startPoint: 'Kandy',
      endPoint: 'Colombo',
      distance: '120 km',
      estimatedTime: '3 hrs',
      departureTime: '07:00 AM',
      arrivalTime: '10:00 AM',
      fare: '₹450',
      status: 'active'
    },
    {
      _id: '2',
      routeName: 'Mountain Route',
      startPoint: 'Kandy',
      endPoint: 'Nuwara Eliya',
      distance: '75 km',
      estimatedTime: '2.5 hrs',
      departureTime: '08:30 AM',
      arrivalTime: '11:00 AM',
      fare: '₹350',
      status: 'active'
    },
    {
      _id: '3',
      routeName: 'Coastal Line',
      startPoint: 'Colombo',
      endPoint: 'Galle',
      distance: '115 km',
      estimatedTime: '2 hrs',
      departureTime: '06:00 AM',
      arrivalTime: '08:00 AM',
      fare: '₹400',
      status: 'inactive'
    }
  ]);

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-red-100 text-red-800'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {status}
      </span>
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this route?')) {
      setRoutes(routes.filter(route => route._id !== id));
    }
  };

  // Define columns for CRUDTable
  const routeColumns = [
    {
      key: 'routeName',
      label: 'Route Name'
    },
    {
      key: 'startPoint',
      label: 'Start Point'
    },
    {
      key: 'endPoint',
      label: 'End Point'
    },
    {
      key: 'distance',
      label: 'Distance'
    },
    {
      key: 'estimatedTime',
      label: 'Duration'
    },
    {
      key: 'fare',
      label: 'Fare'
    },
    {
      key: 'status',
      label: 'Status',
      render: (route) => getStatusBadge(route.status)
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Route Management</h1>
          <p className="text-gray-600">Manage bus routes and schedules</p>
        </div>
        <button 
          onClick={handleAddRoute}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Route
        </button>
      </div>

      {/* Routes Table */}
      <CRUDTable
        data={routes}
        columns={routeColumns}
        onEdit={handleEditRoute}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingRoute ? 'Edit Route' : 'Add New Route'}
          fields={routeFields}
          initialData={editingRoute || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingRoute ? 'Update' : 'Create'}
        />
      )}
    </div>
  );
};

export default RouteManagement;