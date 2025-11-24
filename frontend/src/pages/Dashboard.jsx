import React from 'react';
import { 
  UsersIcon, 
  TicketIcon, 
  CurrencyDollarIcon,
  UserGroupIcon,
  IdentificationIcon
} from '@heroicons/react/24/outline';
import StatsCard from '../components/dashboard/StatsCard';
import RecentBookings from '../components/dashboard/RecentBookings';
import LiveBuses from '../components/dashboard/LiveBuses';

// Custom Bus Icon Component
const BusIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

const Dashboard = () => {
  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      change: '+12%',
      changeType: 'positive',
      icon: UsersIcon,
      color: 'blue'
    },
    {
      title: 'Active Buses',
      value: '45',
      change: '+5%',
      changeType: 'positive',
      icon: BusIcon,
      color: 'green'
    },
    {
      title: 'Daily Bookings',
      value: '289',
      change: '+8%',
      changeType: 'positive',
      icon: TicketIcon,
      color: 'purple'
    },
    {
      title: 'Revenue Today',
      value: '₹45,670',
      change: '+15%',
      changeType: 'positive',
      icon: CurrencyDollarIcon,
      color: 'orange'
    },
    {
      title: 'Passengers',
      value: '1,177',
      change: '+18%',
      changeType: 'positive',
      icon: UserGroupIcon,
      color: 'green'
    },
    {
      title: 'Administrators',
      value: '12',
      change: '+2%',
      changeType: 'positive',
      icon: IdentificationIcon,
      color: 'red'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your buses today.</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      {/* Charts and tables grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentBookings />
        <LiveBuses />
      </div>
    </div>
  );
};

export default Dashboard;