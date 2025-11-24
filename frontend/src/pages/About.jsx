import React from 'react';
import { 
  MapPinIcon, 
  ClockIcon, 
  CreditCardIcon, 
  ArrowsRightLeftIcon, 
  LanguageIcon, 
  UserGroupIcon, 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon as MapPinnedIcon 
} from '@heroicons/react/24/outline';

const About = () => {
  const features = [
    { icon: MapPinIcon, text: 'Real-time bus tracking with GPS technology' },
    { icon: ClockIcon, text: 'Accurate arrival time predictions' },
    { icon: CreditCardIcon, text: 'Easy online ticket booking and payment' },
    { icon: ArrowsRightLeftIcon, text: 'Route planning and optimization' },
    { icon: LanguageIcon, text: 'Multi-language support' },
    { icon: UserGroupIcon, text: 'Accessible design for all users' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-indigo-600 py-20">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl animate-fade-in">
              About TrackMyBus
            </h1>
            <p className="mt-4 text-xl text-blue-100 max-w-2xl mx-auto">
              Revolutionizing public transportation with real-time tracking and seamless booking
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Introduction Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-blue-100 transform hover:scale-[1.02] transition-transform duration-300">
          <p className="text-lg text-gray-700 leading-relaxed">
            TrackMyBus was founded with a simple mission: to make public transportation more accessible, 
            reliable, and user-friendly for everyone. We believe that efficient public transport is the 
            key to sustainable cities and improved quality of life.
          </p>
        </div>

        {/* Our Story */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded mr-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Our Story
            </h2>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200 shadow-md">
            <p className="text-gray-700 leading-relaxed">
              Born out of the frustration of waiting endlessly at bus stops with no information about 
              arrival times, TrackMyBus started as a small project in 2020. What began as a solution 
              for a few local routes has now grown into a comprehensive platform serving thousands of 
              passengers across multiple cities.
            </p>
          </div>
        </div>

        {/* Our Mission */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-indigo-600 to-blue-600 rounded mr-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-blue-600 bg-clip-text text-transparent">
              Our Mission
            </h2>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-8 border border-indigo-200 shadow-md">
            <p className="text-gray-700 leading-relaxed">
              Our mission is to transform the way people experience public transportation by providing 
              real-time information, seamless booking options, and a user-friendly interface that makes 
              commuting stress-free and predictable.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-16">
          <div className="flex items-center mb-8">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded mr-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Key Features
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const gradients = [
                'from-blue-500 to-cyan-500',
                'from-purple-500 to-pink-500',
                'from-green-500 to-emerald-500',
                'from-orange-500 to-red-500',
                'from-indigo-500 to-purple-500',
                'from-pink-500 to-rose-500'
              ];
              return (
                <div 
                  key={index}
                  className="flex items-start space-x-4 bg-white p-5 rounded-xl shadow-md hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300 border border-gray-100"
                >
                  <div className={`flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-r ${gradients[index]} flex items-center justify-center shadow-md`}>
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-gray-700 pt-1">{feature.text}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Team */}
        <div className="mb-16">
          <div className="flex items-center mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded mr-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Our Team
            </h2>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200 shadow-md">
            <p className="text-gray-700 leading-relaxed">
              Our diverse team of developers, designers, and transportation experts work tirelessly 
              to improve your commuting experience. We collaborate with local transportation authorities 
              to ensure our data is accurate and up-to-date.
            </p>
          </div>
        </div>

        {/* Contact Us */}
        <div className="mb-8">
          <div className="flex items-center mb-6">
            <div className="h-1 w-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded mr-4"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Contact Us
            </h2>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-blue-100">
            <p className="text-gray-700 mb-6 text-lg">
              Have questions or feedback? We'd love to hear from you!
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center shadow-md">
                  <EnvelopeIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Email</p>
                  <p className="text-gray-800">support@trackmybus.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-indigo-100">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-r from-indigo-500 to-blue-500 flex items-center justify-center shadow-md">
                  <PhoneIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Phone</p>
                  <p className="text-gray-800">+1 (555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4 p-4 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg border border-indigo-100">
                <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 flex items-center justify-center shadow-md">
                  <MapPinnedIcon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-600 mb-1">Address</p>
                  <p className="text-gray-800">123 Transit Street, Suite 100<br />City, State 12345</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;