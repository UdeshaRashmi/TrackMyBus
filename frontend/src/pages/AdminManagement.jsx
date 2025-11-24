import React, { useState } from 'react';
import { 
  PlusIcon, 
  UserGroupIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const AdminManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingAdmin, setEditingAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState('all'); // all, active, inactive
  
  const adminFields = [
    { key: 'name', label: 'Full Name', type: 'text', required: true, placeholder: 'Enter full name' },
    { key: 'email', label: 'Email', type: 'email', required: true, placeholder: 'Enter email address' },
    { key: 'phone', label: 'Phone', type: 'tel', required: true, placeholder: '+94771234567' },
    { 
      key: 'department', 
      label: 'Department', 
      type: 'text', 
      required: true,
      placeholder: 'Enter department'
    },
    { 
      key: 'role', 
      label: 'Admin Role', 
      type: 'select', 
      required: true,
      options: [
        { value: 'super_admin', label: 'Super Administrator' },
        { value: 'admin', label: 'Administrator' },
        { value: 'support', label: 'Support Admin' }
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
      ],
      defaultValue: 'active'
    }
  ];

  const handleAddAdmin = () => {
    setEditingAdmin(null);
    setShowForm(true);
  };

  const handleEditAdmin = (admin) => {
    setEditingAdmin(admin);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingAdmin && editingAdmin._id) {
      // Update existing admin
      setAdmins(admins.map(admin => 
        admin._id === editingAdmin._id 
          ? { ...admin, ...formData }
          : admin
      ));
    } else {
      // Add new admin
      const newAdmin = {
        _id: String(admins.length + 1),
        role: 'admin',
        ...formData,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setAdmins([...admins, newAdmin]);
    }
    setShowForm(false);
    setEditingAdmin(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingAdmin(null);
  };

  const [admins, setAdmins] = useState([
    {
      _id: '1',
      name: 'Udesha Rashmi',
      email: 'udesha@gmail.com',
      phone: '+94771234567',
      department: 'Operations',
      role: 'super_admin',
      status: 'active',
      createdAt: '2024-01-15'
    },
    {
      _id: '2',
      name: 'Michael Admin',
      email: 'michael@admin.com',
      phone: '+94771234570',
      department: 'Support',
      role: 'admin',
      status: 'active',
      createdAt: '2024-01-18'
    },
    {
      _id: '3',
      name: 'Jennifer Support',
      email: 'jennifer@support.com',
      phone: '+94771234575',
      department: 'Customer Support',
      role: 'support',
      status: 'active',
      createdAt: '2024-01-23'
    },
    {
      _id: '4',
      name: 'Robert Operations',
      email: 'robert@ops.com',
      phone: '+94771234576',
      department: 'Operations',
      role: 'admin',
      status: 'inactive',
      createdAt: '2024-01-24'
    }
  ]);

  const getRoleBadge = (role) => {
    const styles = {
      super_admin: 'bg-red-100 text-red-800',
      admin: 'bg-purple-100 text-purple-800',
      support: 'bg-blue-100 text-blue-800'
    };
    const labels = {
      super_admin: 'Super Admin',
      admin: 'Administrator',
      support: 'Support Admin'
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
    if (window.confirm('Are you sure you want to delete this administrator?')) {
      setAdmins(admins.filter(admin => admin._id !== id));
    }
  };

  // Filter admins based on active tab
  const filteredAdmins = admins.filter(admin => {
    if (activeTab === 'all') return true;
    return admin.status === activeTab;
  });

  // Define columns for CRUDTable
  const adminColumns = [
    {
      key: 'name',
      label: 'Administrator',
      render: (admin) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{admin.name}</div>
          <div className="text-sm text-gray-500">{admin.email}</div>
        </div>
      )
    },
    {
      key: 'department',
      label: 'Department'
    },
    {
      key: 'role',
      label: 'Role',
      render: (admin) => getRoleBadge(admin.role)
    },
    {
      key: 'phone',
      label: 'Phone'
    },
    {
      key: 'status',
      label: 'Status',
      render: (admin) => getStatusBadge(admin.status)
    },
    {
      key: 'createdAt',
      label: 'Joined'
    }
  ];

  // Get counts for stats
  const totalAdminsCount = admins.length;
  const activeAdmins = admins.filter(a => a.status === 'active').length;
  const inactiveAdmins = admins.filter(a => a.status === 'inactive').length;
  const superAdmins = admins.filter(a => a.role === 'super_admin').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Administrator Management</h1>
          <p className="text-gray-600">Manage system administrators and their permissions</p>
        </div>
        <button 
          onClick={handleAddAdmin}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          Add New Admin
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('all')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'all'
                ? 'border-red-500 text-red-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All Admins
          </button>
          <button
            onClick={() => setActiveTab('active')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'active'
                ? 'border-red-500 text-red-600'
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
        </nav>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <IdentificationIcon className="h-8 w-8 text-red-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Admins</p>
              <p className="text-xl font-bold text-gray-900">{totalAdminsCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Active Admins</p>
          <p className="text-xl font-bold text-red-600">{activeAdmins}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Inactive Admins</p>
          <p className="text-xl font-bold text-gray-600">{inactiveAdmins}</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Super Admins</p>
          <p className="text-xl font-bold text-purple-600">{superAdmins}</p>
        </div>
      </div>

      {/* Admins Table */}
      <CRUDTable
        data={filteredAdmins}
        columns={adminColumns}
        onEdit={handleEditAdmin}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingAdmin ? 'Edit Administrator' : 'Add New Administrator'}
          fields={adminFields}
          initialData={editingAdmin || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingAdmin?._id ? 'Update' : 'Create'}
        />
      )}
    </div>
  );
};

export default AdminManagement;