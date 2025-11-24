import React from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import {
  HomeIcon,
  UsersIcon,
  UserGroupIcon,
  IdentificationIcon,
  MapIcon,
  TicketIcon,
  MapPinIcon,
  QueueListIcon
} from '@heroicons/react/24/outline';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';

// Custom Bus Icon Component
const BusIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

// Navigation items by role
const adminNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'User Management', href: '/users', icon: UsersIcon },
  { name: 'Passengers', href: '/passengers', icon: UserGroupIcon },
  { name: 'Administrators', href: '/admins', icon: IdentificationIcon },
  { name: 'Bus Management', href: '/buses', icon: BusIcon },
  { name: 'Route Management', href: '/routes', icon: MapIcon },
  { name: 'Booking Management', href: '/bookings', icon: TicketIcon },
  { name: 'Live Tracking', href: '/tracking', icon: MapPinIcon },
  { name: 'Seat Management', href: '/seats', icon: QueueListIcon },
];

const passengerNavigation = [
  { name: 'Dashboard', href: '/passenger-dashboard', icon: HomeIcon },
  { name: 'My Bookings', href: '/bookings', icon: TicketIcon },
  { name: 'Seat Selection', href: '/passenger-seat-selection', icon: QueueListIcon },
  { name: 'Facilities', href: '/passenger-facilities', icon: MapIcon },
  { name: 'Live Tracking', href: '/tracking', icon: MapPinIcon },
];

const driverNavigation = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
  { name: 'Live Tracking', href: '/tracking', icon: MapPinIcon },
  { name: 'My Routes', href: '/routes', icon: MapIcon },
];

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user } = useAuth();
  
  // Get navigation items based on user role
  const getNavigationItems = () => {
    if (!user) return adminNavigation; // Default to admin if no user
    
    switch (user.role) {
      case 'admin':
      case 'super_admin':
        return adminNavigation;
      case 'passenger':
        return passengerNavigation;
      case 'driver':
        return driverNavigation;
      default:
        return adminNavigation;
    }
  };
  
  const navigationItems = getNavigationItems();
  
  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user || !user.name) return 'U';
    return user.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
  };
  
  // Get display name (truncate if too long)
  const getDisplayName = () => {
    if (!user || !user.name) return 'User';
    return user.name.length > 15 ? user.name.substring(0, 15) + '...' : user.name;
  };
  
  return (
    <>
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 flex z-40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
        </div>
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 flex flex-col z-50 w-64 bg-gradient-to-b from-blue-800 to-blue-900 transform transition duration-300 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0
      `}>
        {/* Logo and close button */}
        <div className="flex items-center justify-between h-16 px-4 bg-blue-900">
          <div className="flex items-center">
            <svg className="h-8 w-8 text-white mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
            </svg>
            <span className="text-xl font-bold text-white">TrackMyBus</span>
          </div>
          <button
            className="md:hidden text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-4 space-y-2">
          {navigationItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-lg'
                    : 'text-blue-100 hover:bg-blue-700 hover:text-white'
                }`
              }
            >
              <item.icon className="mr-3 h-5 w-5" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Sidebar footer */}
        <div className="flex-shrink-0 p-4 border-t border-blue-700">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white font-medium">{getUserInitials()}</span>
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-white">{getDisplayName()}</p>
              <p className="text-xs font-medium text-blue-200 capitalize">{user?.role || 'User'}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;