import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPinIcon, 
  TicketIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

// Create a custom BusIcon component since it's not available in HeroIcons
const BusIcon = () => (
  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
    <path d="M17 20H7V21C7 21.5523 6.55228 22 6 22H5C4.44772 22 4 21.5523 4 21V20H3V12H2V8H3V5C3 3.89543 3.89543 3 5 3H19C20.1046 3 21 3.89543 21 5V8H22V12H21V20H20V21C20 21.5523 19.5523 22 19 22H18C17.4477 22 17 21.5523 17 21V20ZM5 5V14H19V5H5ZM5 16V18H9V16H5ZM15 16V18H19V16H15ZM11 16V18H13V16H11ZM7 7H9V9H7V7ZM11 7H13V9H11V7ZM15 7H17V9H15V7Z" />
  </svg>
);

const BusTrackingIllustration = () => (
  <svg viewBox="0 0 400 300" className="w-full h-full">
    <defs>
      <linearGradient id="mapGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#E0F2FE', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#BAE6FD', stopOpacity: 1 }} />
      </linearGradient>
      <linearGradient id="busGradient" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" style={{ stopColor: '#1D4ED8', stopOpacity: 1 }} />
        <stop offset="100%" style={{ stopColor: '#1E40AF', stopOpacity: 1 }} />
      </linearGradient>
    </defs>
    
    <rect width="400" height="300" fill="url(#mapGradient)" />
    
    <path d="M 50 150 Q 120 120, 200 140 T 350 150" stroke="#7DD3C0" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.6" />
    
    <circle cx="50" cy="150" r="8" fill="#059669" />
    <circle cx="200" cy="140" r="6" fill="#0891B2" />
    <circle cx="350" cy="150" r="8" fill="#DC2626" />
    
    <g transform="translate(120, 100)">
      <rect width="80" height="45" rx="5" fill="url(#busGradient)" />
      <circle cx="15" cy="40" r="6" fill="#374151" />
      <circle cx="65" cy="40" r="6" fill="#374151" />
      <rect x="8" y="10" width="10" height="12" fill="#93C5FD" />
      <rect x="28" y="10" width="10" height="12" fill="#93C5FD" />
      <rect x="48" y="10" width="10" height="12" fill="#93C5FD" />
      <rect x="68" y="10" width="8" height="12" fill="#93C5FD" />
    </g>
    
    <g opacity="0.5">
      <circle cx="140" cy="80" r="20" fill="none" stroke="#3B82F6" strokeWidth="2" />
      <circle cx="140" cy="80" r="14" fill="none" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="140" cy="80" r="8" fill="none" stroke="#3B82F6" strokeWidth="1" />
    </g>
    
    <text x="200" y="270" fontSize="16" fontWeight="bold" fill="#1F2937" textAnchor="middle">
      Real-time Bus Tracking
    </text>
  </svg>
);

const HomePage = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: BusIcon,
      title: 'Real-time Tracking',
      description: 'Track your bus location in real-time with our advanced GPS system'
    },
    {
      icon: MapPinIcon,
      title: 'Route Planning',
      description: 'Find the best routes and estimated arrival times for your journey'
    },
    {
      icon: TicketIcon,
      title: 'Easy Booking',
      description: 'Book your tickets online with just a few clicks'
    },
    {
      icon: UserGroupIcon,
      title: 'Passenger Safety',
      description: 'Ensuring safe and comfortable travel for all passengers'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure System',
      description: 'Your data and transactions are protected with advanced security'
    }
  ];

  const handleGetStarted = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-gradient-to-br from-blue-50 to-indigo-100 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                  <span className="block">Welcome to</span>
                  <span className="block text-blue-600">TrackMyBus</span>
                </h1>
                <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Your reliable bus tracking solution. Track buses in real-time, plan your routes, and book tickets seamlessly. 
                  Experience hassle-free public transportation like never before.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button
                      onClick={handleGetStarted}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                    >
                      Get started
                      <ArrowRightIcon className="ml-2 -mr-1 h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button
                      onClick={() => navigate('/about')}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 md:py-4 md:text-lg md:px-10"
                    >
                      Learn more
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
          <div className="h-56 w-full sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
            <BusTrackingIllustration />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:text-center">
            <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Everything you need for smooth travel
            </p>
            <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
              Our platform provides all the tools you need to make your bus travel experience exceptional.
            </p>
          </div>

          <div className="mt-10">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, index) => (
                <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div className="mt-5">
                    <h3 className="text-lg font-medium text-gray-900">{feature.title}</h3>
                    <p className="mt-2 text-base text-gray-500">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-700">
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            <span className="block">Ready to get started?</span>
            <span className="block text-blue-200">Sign up today and track your buses.</span>
          </h2>
          <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
            <div className="inline-flex rounded-md shadow">
              <button
                onClick={handleGetStarted}
                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50"
              >
                Sign up now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;