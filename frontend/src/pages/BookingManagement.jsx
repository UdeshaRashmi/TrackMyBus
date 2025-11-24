import React, { useState } from 'react';
import { 
  PlusIcon, 
  EyeIcon,
  TrashIcon,
  TicketIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon 
} from '@heroicons/react/24/outline';
import CRUDForm from '../components/crud/CRUDForm';
import CRUDTable from '../components/crud/CRUDTable';

const BookingManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);

  const bookingFields = [
    { key: 'bookingId', label: 'Booking ID', type: 'text', required: true, placeholder: 'e.g., BK001' },
    { key: 'passengerName', label: 'Passenger Name', type: 'text', required: true, placeholder: 'Full name' },
    { key: 'busNumber', label: 'Bus Number', type: 'text', required: true, placeholder: 'e.g., NB-1234' },
    { key: 'route', label: 'Route', type: 'text', required: true, placeholder: 'e.g., Kandy-Colombo' },
    { key: 'seatNumber', label: 'Seat Number(s)', type: 'text', required: true, placeholder: 'e.g., 12, 13' },
    { key: 'journeyDate', label: 'Journey Date', type: 'date', required: true },
    { key: 'bookingDate', label: 'Booking Date', type: 'date', required: true },
    { key: 'fare', label: 'Fare', type: 'text', required: true, placeholder: 'e.g., ₹900' },
    { 
      key: 'status', 
      label: 'Status', 
      type: 'select', 
      required: true,
      options: [
        { value: 'confirmed', label: 'Confirmed' },
        { value: 'pending', label: 'Pending' },
        { value: 'cancelled', label: 'Cancelled' }
      ]
    }
  ];

  const handleAddBooking = () => {
    setEditingBooking(null);
    setShowForm(true);
  };

  const handleEditBooking = (booking) => {
    setEditingBooking(booking);
    setShowForm(true);
  };

  const handleFormSubmit = (formData) => {
    if (editingBooking) {
      setBookings(bookings.map(booking => 
        booking._id === editingBooking._id 
          ? { ...booking, ...formData }
          : booking
      ));
    } else {
      const newBooking = {
        _id: String(bookings.length + 1),
        ...formData
      };
      setBookings([...bookings, newBooking]);
    }
    setShowForm(false);
    setEditingBooking(null);
  };

  const handleFormCancel = () => {
    setShowForm(false);
    setEditingBooking(null);
  };

  const [bookings, setBookings] = useState([
    {
      _id: '1',
      bookingId: 'BK001',
      passengerName: 'Udesha Perera',
      busNumber: 'NB-1234',
      route: 'Kandy-Colombo',
      seatNumber: '12, 13',
      journeyDate: '2024-01-20',
      bookingDate: '2024-01-15',
      fare: '₹900',
      status: 'confirmed'
    },
    {
      _id: '2',
      bookingId: 'BK002',
      passengerName: 'John Smith',
      busNumber: 'NB-5678',
      route: 'Kandy-Nuwara Eliya',
      seatNumber: '5',
      journeyDate: '2024-01-21',
      bookingDate: '2024-01-16',
      fare: '₹350',
      status: 'pending'
    },
    {
      _id: '3',
      bookingId: 'BK003',
      passengerName: 'Sarah Johnson',
      busNumber: 'NB-9012',
      route: 'Colombo-Galle',
      seatNumber: '8, 9',
      journeyDate: '2024-01-22',
      bookingDate: '2024-01-17',
      fare: '₹800',
      status: 'cancelled'
    }
  ]);

  const getStatusBadge = (status) => {
    const styles = {
      confirmed: 'bg-green-100 text-green-800',
      pending: 'bg-yellow-100 text-yellow-800',
      cancelled: 'bg-red-100 text-red-800'
    };
    
    const icons = {
      confirmed: <CheckCircleIcon className="h-4 w-4 mr-1" />,
      pending: <ClockIcon className="h-4 w-4 mr-1" />,
      cancelled: <XCircleIcon className="h-4 w-4 mr-1" />
    };

    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full flex items-center ${styles[status]}`}>
        {icons[status]}
        {status}
      </span>
    );
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      setBookings(bookings.filter(booking => booking._id !== id));
    }
  };

  // Define columns for CRUDTable
  const bookingColumns = [
    {
      key: 'bookingId',
      label: 'Booking ID'
    },
    {
      key: 'passengerName',
      label: 'Passenger'
    },
    {
      key: 'busNumber',
      label: 'Bus & Route',
      render: (booking) => (
        <div>
          <div className="text-sm font-medium text-gray-900">{booking.busNumber}</div>
          <div className="text-sm text-gray-500">{booking.route}</div>
        </div>
      )
    },
    {
      key: 'seatNumber',
      label: 'Seats'
    },
    {
      key: 'journeyDate',
      label: 'Dates',
      render: (booking) => (
        <div>
          <div className="text-sm text-gray-900">{booking.journeyDate}</div>
          <div className="text-xs text-gray-500">Booked: {booking.bookingDate}</div>
        </div>
      )
    },
    {
      key: 'fare',
      label: 'Fare'
    },
    {
      key: 'status',
      label: 'Status',
      render: (booking) => getStatusBadge(booking.status)
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Booking Management</h1>
          <p className="text-gray-600">Manage ticket bookings and reservations</p>
        </div>
        <button 
          onClick={handleAddBooking}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center"
        >
          <PlusIcon className="h-5 w-5 mr-2" />
          New Booking
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center">
            <TicketIcon className="h-8 w-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total Bookings</p>
              <p className="text-xl font-bold text-gray-900">1,289</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Confirmed</p>
          <p className="text-xl font-bold text-green-600">1,150</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Pending</p>
          <p className="text-xl font-bold text-yellow-600">89</p>
        </div>
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
          <p className="text-sm text-gray-600">Cancelled</p>
          <p className="text-xl font-bold text-red-600">50</p>
        </div>
      </div>

      {/* Bookings Table */}
      <CRUDTable
        data={bookings}
        columns={bookingColumns}
        onEdit={handleEditBooking}
        onDelete={handleDelete}
        searchable={true}
        sortable={true}
      />

      {/* CRUD Form Modal */}
      {showForm && (
        <CRUDForm
          title={editingBooking ? 'Edit Booking' : 'New Booking'}
          fields={bookingFields}
          initialData={editingBooking || {}}
          onSubmit={handleFormSubmit}
          onCancel={handleFormCancel}
          submitText={editingBooking ? 'Update' : 'Create'}
        />
      )}
    </div>
  );
};

export default BookingManagement;