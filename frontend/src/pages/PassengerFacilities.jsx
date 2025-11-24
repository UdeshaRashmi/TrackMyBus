import React from 'react';
import { 
  WifiIcon, 
  TvIcon, 
  BoltIcon, 
  ArrowsPointingOutIcon,
  ArrowLeftIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const PassengerFacilities = () => {
  const facilities = [
    {
      id: 1,
      title: "Free WiFi",
      description: "High-speed internet access throughout the journey",
      icon: WifiIcon,
      available: true
    },
    {
      id: 2,
      title: "Entertainment System",
      description: "Individual screens with movies, music, and games",
      icon: TvIcon,
      available: true
    },
    {
      id: 3,
      title: "Charging Points",
      description: "USB and power outlets at every seat",
      icon: BoltIcon,
      available: true
    },
    {
      id: 4,
      title: "Extra Legroom",
      description: "Premium seats with additional space",
      icon: ArrowsPointingOutIcon,
      available: true
    },
    {
      id: 5,
      title: "Air Conditioning",
      description: "Climate-controlled environment for comfort",
      icon: ArrowsPointingOutIcon,
      available: true
    },
    {
      id: 6,
      title: "Onboard Restroom",
      description: "Clean and maintained facilities",
      icon: ArrowsPointingOutIcon,
      available: true
    },
    {
      id: 7,
      title: "Snack Service",
      description: "Complimentary refreshments during long journeys",
      icon: ArrowsPointingOutIcon,
      available: false
    },
    {
      id: 8,
      title: "Blankets & Pillows",
      description: "Provided for overnight journeys",
      icon: ArrowsPointingOutIcon,
      available: false
    }
  ];

  const busTypes = [
    {
      id: 1,
      name: "Standard Bus",
      description: "Comfortable seating with basic amenities",
      facilities: ["Free WiFi", "Air Conditioning", "Charging Points"],
      price: "Starting at ₹500"
    },
    {
      id: 2,
      name: "Premium Bus",
      description: "Enhanced comfort with additional amenities",
      facilities: ["Free WiFi", "Entertainment System", "Charging Points", "Extra Legroom", "Air Conditioning"],
      price: "Starting at ₹800"
    },
    {
      id: 3,
      name: "Luxury Bus",
      description: "Maximum comfort with all amenities",
      facilities: ["Free WiFi", "Entertainment System", "Charging Points", "Extra Legroom", "Air Conditioning", "Onboard Restroom", "Snack Service", "Blankets & Pillows"],
      price: "Starting at ₹1200"
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center">
        <button 
          onClick={() => window.history.back()}
          className="flex items-center text-blue-600 hover:text-blue-800 mr-4"
        >
          <ArrowLeftIcon className="h-5 w-5 mr-1" />
          Back
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Onboard Facilities</h1>
          <p className="text-gray-600">Explore the amenities available on our buses</p>
        </div>
      </div>

      {/* Facilities Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Available Facilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {facilities.map((facility) => (
            <div 
              key={facility.id}
              className={`border rounded-lg p-5 transition-all duration-200 ${
                facility.available 
                  ? 'border-green-200 bg-green-50 hover:bg-green-100' 
                  : 'border-gray-200 bg-gray-50 opacity-70'
              }`}
            >
              <div className="flex items-center mb-3">
                <div className={`p-2 rounded-lg ${
                  facility.available 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  <facility.icon className="h-6 w-6" />
                </div>
                <div className="ml-3">
                  <h3 className="font-medium text-gray-900">{facility.title}</h3>
                  {facility.available ? (
                    <div className="flex items-center text-green-600 text-sm">
                      <CheckCircleIcon className="h-4 w-4 mr-1" />
                      Available
                    </div>
                  ) : (
                    <span className="text-gray-500 text-sm">Coming Soon</span>
                  )}
                </div>
              </div>
              <p className="text-sm text-gray-600">{facility.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bus Types */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Bus Types & Amenities</h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {busTypes.map((busType) => (
            <div 
              key={busType.id}
              className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-200"
            >
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-5 text-white">
                <h3 className="text-xl font-bold">{busType.name}</h3>
                <p className="text-blue-100 mt-1">{busType.description}</p>
                <div className="mt-3 text-2xl font-bold">{busType.price}</div>
              </div>
              <div className="p-5">
                <h4 className="font-medium text-gray-900 mb-3">Included Facilities</h4>
                <ul className="space-y-2">
                  {busType.facilities.map((facility, index) => (
                    <li key={index} className="flex items-center">
                      <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{facility}</span>
                    </li>
                  ))}
                </ul>
                <button className="mt-5 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Policies */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Our Policies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-gray-200 rounded-lg p-5">
            <h3 className="font-medium text-gray-900 mb-2">Baggage Policy</h3>
            <p className="text-sm text-gray-600">
              Passengers are allowed one carry-on bag and one checked bag. 
              Additional baggage may incur extra charges.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-5">
            <h3 className="font-medium text-gray-900 mb-2">Cancellation Policy</h3>
            <p className="text-sm text-gray-600">
              Full refund for cancellations made 24 hours before departure. 
              50% refund for cancellations made 12 hours before departure.
            </p>
          </div>
          <div className="border border-gray-200 rounded-lg p-5">
            <h3 className="font-medium text-gray-900 mb-2">Boarding Policy</h3>
            <p className="text-sm text-gray-600">
              Boarding begins 30 minutes before departure. 
              Please arrive at least 15 minutes prior to boarding time.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PassengerFacilities;