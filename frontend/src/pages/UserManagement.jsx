import React, { useState } from 'react';
import { 
  PlusIcon, 
  UserGroupIcon,
  UserIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const UserManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // all, passengers, admins
  
  const userFields = [
    { key: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter full name' },
    { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email address' },
    { key: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+94771234567' },
    { 
      key: 'role', 
      label: 'Role', 
      type: 'select', 
      required: true,
      options: [
        { value: 'admin', label: 'Administrator' },
        { value: 'user', label: 'Registered User' },
        { value: 'driver', label: 'Driver' },
        { value: 'passenger', label: 'Passenger' }
      ]
    },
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

  const passengerFields = [
    { key: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter full name' },
    { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email address' },
    { key: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+94771234567' },
    { 
      key: 'role', 
      label: 'Role', 
      type: 'hidden', 
      defaultValue: 'passenger'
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
      defaultValue: 'active'
    }
  ];

  const adminFields = [
    { key: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter full name' },
    { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email address' },
    { key: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+94771234567' },
    { 
      key: 'role', 
      label: 'Role', 
      type: 'hidden', 
      defaultValue: 'admin'
    },
    { 
      key: 'department', 
      label: 'Department', 
      type: 'text', 
      required: true,
      placeholder: 'Enter department'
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
      defaultValue: 'active'
    }
  ];

  const handleAddUser = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleAddPassenger = () => {
    setEditingUser({
      role: 'passenger',
      status: 'active'
    });
    setShowForm(true);
  };

  const handleAddAdmin = () => {
    setEditingUser({
      role: 'admin',
      status: 'active'
    });
    setShowForm(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingUser && editingUser._id) {
      // Update existing user
      setUsers(users.map(user => 
        user._id === editingUser._id 
          ? { ...user, ...formData }
          : user
      ));
    } else {
      // Add new user
      const newUser = {
        _id: String(users.length + 1),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setUsers([...users, newUser]);
    }
    setShowForm(false);
    setEditingUser(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  const [users, setUsers] = useState([
    {
      _id: '1',
      name: 'Udesha Perera',
      email: 'udesha@gmail.com',
      role: 'admin',
      phone: '+94771234567',
      status: 'active',
      department: 'Operations',
      createdAt: '2024-01-15'
    },
    {
      _id: '2',
      name: 'John Driver',
      email: 'john@driver.com',
      role: 'driver',
      phone: '+94771234568',
      status: 'active',
      createdAt: '2024-01-16'
    },
    {
      _id: '3',
      name: 'Sarah Passenger',
      email: 'sarah@passenger.com',
      role: 'passenger',
      phone: '+94771234569',
      status: 'active',
      createdAt: '2024-01-17'
    },
    {
      _id: '4',
      name: 'Michael Admin',
      email: 'michael@admin.com',
      role: 'admin',
      phone: '+94771234570',
      status: 'active',
      department: 'Support',
      createdAt: '2024-01-18'
    },
    {
      _id: '5',
      name: 'Emma Johnson',
      email: 'emma@passenger.com',
      role: 'passenger',
      phone: '+94771234571',
      status: 'active',
      createdAt: '2024-01-19'
    }
  ]);

  const getRoleBadge = (role) => {
    const styles = {
      admin: 'bg-red-100 text-red-800',
      user: 'bg-purple-100 text-purple-800',
      driver: 'bg-blue-100 text-blue-800',
      passenger: 'bg-green-100 text-green-800'
    };
    const labels = {
      admin: 'Administrator',
      user: 'Registered User',
      driver: 'Driver',
      passenger: 'Passenger'
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[role]}`}>
        {labels[role]}
      </span>
    );
  };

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
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user._id !== id));
    }
  };

  // Filter users based on active tab
  const filteredUsers = users.filter(user => {
    if (activeTab === 'all') return true;
    if (activeTab === 'passengers') return user.role === 'passenger';
    if (activeTab === 'admins') return user.role === 'admin';
    return true;
  });

  // Define columns for CRUDTable
  const userColumns = [
    {
      key: 'name',
      label: 'User',
      render: (user) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{user.name}</div>
          <div className="text-sm text-gray-500">{user.email}</div>
        </div>
      )
    },
    {
      key: 'role',
      label: 'Role',
      render: (user) => getRoleBadge(user.role)
    },
    {
      key: 'phone',
      label: 'Phone'
    },
    {
      key: 'status',
      label: 'Status',
      render: (user) => getStatusBadge(user.status)
    },
    {
      key: 'department',
      label: 'Department',
      render: (user) => user.department || '-'
    },
    {
      key: 'createdAt',
      label: 'Created'
    }
  ];

  // Get counts for stats
  const totalUsers = users.length;
  const totalPassengers = users.filter(user => user.role === 'passenger').length;
  const totalAdmins = users.filter(user => user.role === 'admin').length;
  const totalDrivers = users.filter(user => user.role === 'driver').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">User Management</h1>
          <p className="text-gray-600">Manage passengers, administrators, drivers, and registered users</p>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={handleAddPassenger}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200 flex items-center"
          >
            <UserIcon className="h-5 w-5 mr-2" />
            Add Passenger
          </button>
          <button 
            onClick={handleAddAdmin}
            className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center"
          >
            <IdentificationIcon className="h-5 w-5 mr-2" />
            Add Admin
          </button>
          <button 
            onClick={handleAddUser}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add User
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
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All Users
          </button>
          <button
            onClick={() => setActiveTab('passengers')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'passengers'
                ? 'border-green-500 text-green-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Passengers
          </button>
          <button
            onClick={() => setActiveTab('admins')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'admins'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Administrators
          </button>
        </nav>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Users</p>
              <p className="text-xl font-bold text-gray-900">{totalUsers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Administrators</p>
          <p className="text-xl font-bold text-red-600">{totalAdmins}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Drivers</p>
          <p className="text-xl font-bold text-blue-600">{totalDrivers}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Passengers</p>
          <p className="text-xl font-bold text-green-600">{totalPassengers}</p>
        </div>
      </div>

      {/* Users Table */}
      <CRUDTable
        data={filteredUsers}
        columns={userColumns}
        onEdit={handleEditUser}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingUser ? (editingUser._id ? 'Edit User' : `Add New ${editingUser.role === 'passenger' ? 'Passenger' : editingUser.role === 'admin' ? 'Administrator' : 'User'}`) : 'Add New User'}
          fields={editingUser?.role === 'passenger' ? passengerFields : editingUser?.role === 'admin' ? adminFields : userFields}
          initialData={editingUser || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingUser?._id ? 'Update' : 'Create'}
        />
      )}
    </div>
  );
};

export default UserManagement;