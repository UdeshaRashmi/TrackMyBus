import React, { useState } from 'react';
import { 
  PlusIcon, 
  UserGroupIcon,
  UserIcon,
  ArrowDownTrayIcon,
  ChartBarIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const PassengerManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingPassenger, setEditingPassenger] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // all, active, inactive
  
  const passengerFields = [
    { 
      key: 'name', 
      label: 'Full Name', 
      type: 'text', 
      required: true, 
      placeholder: 'Enter full name',
      helpText: 'Passenger\'s full legal name'
    },
    { 
      key: 'email', 
      label: 'Email', 
      type: 'email', 
      required: true, 
      placeholder: 'Enter email address',
      helpText: 'Used for account notifications and booking confirmations'
    },
    { 
      key: 'phone', 
      label: 'Phone', 
      type: 'tel', 
      required: true, 
      placeholder: '+94771234567',
      helpText: 'Primary contact number'
    },
    { 
      key: 'gender', 
      label: 'Gender', 
      type: 'select', 
      required: true,
      options: [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
        { value: 'other', label: 'Other' }
      ],
      helpText: 'Used for demographic statistics'
    },
    { 
      key: 'dob', 
      label: 'Date of Birth', 
      type: 'date', 
      required: false,
      helpText: 'Used for age verification and special offers'
    },
    { 
      key: 'status', 
      label: 'Status', 
      type: 'select', 
      required: true,
      options: [
        { value: 'active', label: 'Active' },
        { value: 'inactive', label: 'Inactive' }
      ],
      defaultValue: 'active',
      helpText: 'Account status'
    },
    { 
      key: 'address', 
      label: 'Address', 
      type: 'textarea', 
      placeholder: 'Enter passenger address',
      rows: 2,
      helpText: 'Home or primary residence address'
    },
    { 
      key: 'emergencyContact', 
      label: 'Emergency Contact', 
      type: 'text', 
      placeholder: 'Emergency contact person name',
      helpText: 'Person to contact in case of emergency'
    },
    { 
      key: 'emergencyPhone', 
      label: 'Emergency Phone', 
      type: 'tel', 
      placeholder: 'Emergency contact phone',
      helpText: 'Phone number for emergency contact'
    }
  ];

  const handleAddPassenger = () => {
    setEditingPassenger(null);
    setShowForm(true);
  };

  const handleEditPassenger = (passenger) => {
    setEditingPassenger(passenger);
    setShowForm(true);
  };

  const handleViewPassenger = (passenger) => {
    setEditingPassenger(passenger);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingPassenger && editingPassenger._id) {
      // Update existing passenger
      setPassengers(passengers.map(passenger => 
        passenger._id === editingPassenger._id 
          ? { ...passenger, ...formData }
          : passenger
      ));
    } else {
      // Add new passenger
      const newPassenger = {
        _id: String(passengers.length + 1),
        role: 'passenger',
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setPassengers([...passengers, newPassenger]);
    }
    setShowForm(false);
    setEditingPassenger(null);
  };

  

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingPassenger(null);
  };

  const exportPassengersData = () => {
    // Create CSV content
    const headers = ['Name', 'Email', 'Phone', 'Gender', 'DOB', 'Status', 'Address', 'Emergency Contact', 'Emergency Phone', 'Created At', 'Total Bookings'];
    const csvContent = [
      headers.join(','),
      ...passengers.map(passenger => [
        passenger.name,
        passenger.email,
        passenger.phone,
        passenger.gender,
        passenger.dob,
        passenger.status,
        `'${passenger.address || ''}'`,
        passenger.emergencyContact,
        passenger.emergencyPhone,
        passenger.createdAt,
        passenger.totalBookings || 0
      ].map(field => `"${(field || '').toString().replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `passengers_${new Date().toISOString().slice(0, 10)}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleImportPassengers = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const csv = e.target.result;
        const lines = csv.split('\n');
        const headers = lines[0].split(',').map(h => h.replace(/"/g, '').trim());
        
        // Skip header row and process data rows
        const newPassengers = [];
        for (let i = 1; i < lines.length; i++) {
          if (!lines[i].trim()) continue;
          
          const values = lines[i].split(',').map(v => {
            // Remove quotes and trim
            return v.replace(/^"|"$/g, '').trim();
          });
          
          if (values.length === headers.length) {
            const passenger = {};
            headers.forEach((header, index) => {
              const key = header.toLowerCase().replace(/ /g, '');
              passenger[key] = values[index];
            });
            
            // Add required fields
            passenger._id = String(passengers.length + newPassengers.length + 1);
            passenger.role = 'passenger';
            passenger.createdAt = new Date().toISOString().split('T')[0];
            
            newPassengers.push(passenger);
          }
        }
        
        // Add new passengers to existing list
        setPassengers([...passengers, ...newPassengers]);
        alert(`Successfully imported ${newPassengers.length} passengers`);
      } catch (error) {
        console.error('Error importing passengers:', error);
        alert('Error importing passengers. Please check the file format.');
      }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
  };

  const [passengers, setPassengers] = useState([
    {
      _id: '1',
      name: 'Sarah Passenger',
      email: 'sarah@passenger.com',
      phone: '+94771234569',
      gender: 'female',
      dob: '1990-05-15',
      status: 'active',
      address: '123 Main Street, Colombo',
      emergencyContact: 'John Passenger',
      emergencyPhone: '+94779876543',
      createdAt: '2024-01-17',
      totalBookings: 12,
      lastBooking: '2024-01-15'
    },
    {
      _id: '2',
      name: 'Emma Johnson',
      email: 'emma@passenger.com',
      phone: '+94771234571',
      gender: 'female',
      dob: '1985-09-22',
      status: 'active',
      address: '456 Park Avenue, Kandy',
      emergencyContact: 'Michael Johnson',
      emergencyPhone: '+94778765432',
      createdAt: '2024-01-19',
      totalBookings: 8,
      lastBooking: '2024-01-10'
    },
    {
      _id: '3',
      name: 'Michael Brown',
      email: 'michael@passenger.com',
      phone: '+94771234572',
      gender: 'male',
      dob: '1992-12-03',
      status: 'inactive',
      address: '789 Beach Road, Galle',
      emergencyContact: 'Sarah Brown',
      emergencyPhone: '+94777654321',
      createdAt: '2024-01-20',
      totalBookings: 5,
      lastBooking: '2023-12-20'
    },
    {
      _id: '4',
      name: 'Jennifer Davis',
      email: 'jennifer@passenger.com',
      phone: '+94771234573',
      gender: 'female',
      dob: '1988-07-18',
      status: 'active',
      address: '101 Hill Street, Jaffna',
      emergencyContact: 'Robert Davis',
      emergencyPhone: '+94776543210',
      createdAt: '2024-01-21',
      totalBookings: 15,
      lastBooking: '2024-01-18'
    },
    {
      _id: '5',
      name: 'Robert Wilson',
      email: 'robert@passenger.com',
      phone: '+94771234574',
      gender: 'male',
      dob: '1995-03-27',
      status: 'active',
      address: '202 Lake View, Nuwara Eliya',
      emergencyContact: 'Jennifer Wilson',
      emergencyPhone: '+94775432109',
      createdAt: '2024-01-22',
      totalBookings: 3,
      lastBooking: '2024-01-05'
    }
  ]);

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this passenger?')) {
      setPassengers(passengers.filter(passenger => passenger._id !== id));
    }
  };

  const handleSendNotification = (passenger) => {
    const message = prompt(`Enter notification message for ${passenger.name}:`);
    if (message) {
      // In a real app, this would connect to a notification service
      alert(`Notification sent to ${passenger.name} (${passenger.email})`);
      console.log(`Notification to ${passenger.name}: ${message}`);
    }
  };

  // Filter passengers based on active tab
  const filteredPassengers = passengers.filter(passenger => {
    if (activeTab === 'all') return true;
    if (activeTab === 'male' || activeTab === 'female') {
      return passenger.gender === activeTab;
    }
    return passenger.status === activeTab;
  });

  // Define columns for CRUDTable
  const passengerColumns = [
    {
      key: 'name',
      label: 'Passenger',
      render: (passenger) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{passenger.name}</div>
          <div className="text-sm text-gray-500">{passenger.email}</div>
        </div>
      )
    },
    {
      key: 'phone',
      label: 'Phone'
    },
    {
      key: 'gender',
      label: 'Gender',
      render: (passenger) => (
        <span className="text-sm capitalize">
          {passenger.gender || '-'}
        </span>
      )
    },
    {
      key: 'totalBookings',
      label: 'Bookings',
      render: (passenger) => (
        <span className={`text-sm font-medium ${passenger.totalBookings > 10 ? 'text-green-600 font-bold' : passenger.totalBookings > 5 ? 'text-blue-600' : 'text-gray-600'}`}>
          {passenger.totalBookings || 0}
          {passenger.totalBookings > 10 && <span className="ml-1">★</span>}
        </span>
      )
    },
    {
      key: 'address',
      label: 'Address',
      render: (passenger) => (
        <div className="max-w-xs truncate" title={passenger.address}>
          {passenger.address || '-'}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (passenger) => getStatusBadge(passenger.status)
    },
    {
      key: 'createdAt',
      label: 'Joined'
    }
  ];

  // Get counts for stats
  const totalPassengersCount = passengers.length;
  const activePassengers = passengers.filter(p => p.status === 'active').length;
  const inactivePassengers = passengers.filter(p => p.status === 'inactive').length;
  const malePassengers = passengers.filter(p => p.gender === 'male').length;
  const femalePassengers = passengers.filter(p => p.gender === 'female').length;
  const totalBookings = passengers.reduce((sum, p) => sum + (p.totalBookings || 0), 0);
  const averageBookings = totalPassengersCount > 0 ? totalBookings / totalPassengersCount : 0;
  
  // Calculate age groups
  const getAge = (dob) => {
    if (!dob) return null;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };
  
  const ageGroups = passengers.reduce((groups, passenger) => {
    const age = getAge(passenger.dob);
    if (age === null) return groups;
    
    if (age < 18) groups.under18++;
    else if (age < 30) groups['18-29']++;
    else if (age < 50) groups['30-49']++;
    else groups['50+']++;
    
    return groups;
  }, { under18: 0, '18-29': 0, '30-49': 0, '50+': 0 });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Passenger Management</h1>
          <p className="text-gray-600">Manage registered passengers and their information</p>
        </div>
        <div className="flex space-x-2">
          <label className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 flex items-center cursor-pointer">
            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
            Import
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              onChange={handleImportPassengers}
            />
          </label>
          <button 
            onClick={() => exportPassengersData()}
            className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 transition-colors duration-200 flex items-center"
          >
            <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
            Export
          </button>
          <button 
            onClick={handleAddPassenger}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add New Passenger
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'all'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All Passengers
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'active'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Active
          </button>
          <button
            onClick={() => setActiveTab('inactive')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'inactive'
                ? 'border-gray-500 text-gray-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Inactive
          </button>
          <button
            onClick={() => setActiveTab('male')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'male'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Male
          </button>
          <button
            onClick={() => setActiveTab('female')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'female'
                ? 'border-pink-500 text-pink-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Female
          </button>
        </nav>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Passengers</p>
              <p className="text-xl font-bold text-gray-900">{totalPassengersCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Active Passengers</p>
          <p className="text-xl font-bold text-green-600">{activePassengers}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Inactive Passengers</p>
          <p className="text-xl font-bold text-gray-600">{inactivePassengers}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Avg. Bookings</p>
          <p className="text-xl font-bold text-blue-600">{averageBookings.toFixed(1)}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Male/Female</p>
          <p className="text-xl font-bold text-purple-600">{malePassengers}/{femalePassengers}</p>
        </div>
      </div>
      
      {/* Age Group Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Under 18</p>
          <p className="text-xl font-bold text-indigo-600">{ageGroups.under18}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">18-29</p>
          <p className="text-xl font-bold text-indigo-600">{ageGroups['18-29']}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">30-49</p>
          <p className="text-xl font-bold text-indigo-600">{ageGroups['30-49']}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">50+</p>
          <p className="text-xl font-bold text-indigo-600">{ageGroups['50+']}</p>
        </div>
      </div>

      {/* Passengers Table */}
      <CRUDTable
        data={filteredPassengers}
        columns={passengerColumns}
        onEdit={handleEditPassenger}
        onView={handleViewPassenger}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingPassenger ? 'Edit Passenger' : 'Add New Passenger'}
          fields={passengerFields}
          initialData={editingPassenger || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingPassenger?._id ? 'Update' : 'Create'}
        />
      )}
      {!showForm && editingPassenger && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Passenger Details</h2>
              <button
                onClick={handleFormCancel}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Full Name</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Email</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.email}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Phone</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.phone}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Gender</label>
                      <p className="mt-1 text-sm text-gray-900 capitalize">{editingPassenger.gender || '-'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Date of Birth</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.dob || '-'}</p>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Additional Information</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Status</label>
                      <div className="mt-1">
                        {getStatusBadge(editingPassenger.status)}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Address</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.address || '-'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Emergency Contact</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.emergencyContact || '-'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Emergency Phone</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.emergencyPhone || '-'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Member Since</label>
                      <p className="mt-1 text-sm text-gray-900">{editingPassenger.createdAt}</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Booking Statistics</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-sm text-blue-700">Total Bookings</p>
                    <p className="text-2xl font-bold text-blue-900">{editingPassenger.totalBookings || 0}</p>
                  </div>
                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-sm text-green-700">Last Booking</p>
                    <p className="text-2xl font-bold text-green-900">{editingPassenger.lastBooking || '-'}</p>
                  </div>
                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-purple-700">Member Status</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {editingPassenger.totalBookings > 10 ? 'VIP' : editingPassenger.totalBookings > 5 ? 'Regular' : 'New'}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-6 mt-6 border-t border-gray-200">
                <button
                  onClick={handleFormCancel}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                >
                  Close
                </button>
                <button
                  onClick={() => handleSendNotification(editingPassenger)}
                  className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-md hover:bg-purple-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                >
                  Send Notification
                </button>
                <button
                  onClick={() => {
                    setShowForm(true);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Edit Passenger
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassengerManagement;