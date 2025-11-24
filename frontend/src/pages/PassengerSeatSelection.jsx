import React, { useState } from 'react';
import { 
  ArrowLeftIcon, 
  InformationCircleIcon,
  CheckCircleIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const PassengerSeatSelection = () => {
  const [selectedBus, setSelectedBus] = useState('NB-1234');
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [seats, setSeats] = useState(generateSeatLayout(40));
  const [bookingStep, setBookingStep] = useState(1); // 1: Select seat, 2: Confirm booking

  function generateSeatLayout(totalSeats) {
    const layout = [];
    for (let i = 1; i <= totalSeats; i++) {
      layout.push({
        id: i,
        number: i,
        status: Math.random() > 0.3 ? 'available' : 'booked',
        passenger: Math.random() > 0.7 ? 'Udesha Perera' : null,
        type: i <= 4 ? 'premium' : 'standard'
      });
    }
    return layout;
  }

  const buses = [
    { id: 'NB-1234', name: 'CityLine Express', capacity: 40, departure: '08:00 AM', arrival: '12:00 PM', fare: '₹900' },
    { id: 'NB-5678', name: 'Mountain Rider', capacity: 35, departure: '09:30 AM', arrival: '02:30 PM', fare: '₹750' },
    { id: 'NB-9012', name: 'Ocean View', capacity: 28, departure: '11:00 AM', arrival: '04:00 PM', fare: '₹1200' }
  ];

  const selectedBusData = buses.find(b => b.id === selectedBus);

  const getSeatStatus = (seat) => {
    const styles = {
      available: 'bg-green-500 hover:bg-green-600',
      booked: 'bg-red-500 cursor-not-allowed',
      selected: 'bg-blue-500'
    };
    
    return styles[seat.status] || styles.available;
  };

  const getSeatType = (seat) => {
    return seat.type === 'premium' ? 'border-yellow-400 border-2' : '';
  };

  const handleSeatClick = (seatId) => {
    const seat = seats.find(s => s.id === seatId);
    if (seat && seat.status === 'available') {
      // Deselect if clicking the same seat
      if (selectedSeat === seatId) {
        setSelectedSeat(null);
        setSeats(seats.map(s => 
          s.id === seatId ? { ...s, status: 'available' } : s
        ));
      } else {
        // Select new seat and deselect previous
        setSelectedSeat(seatId);
        setSeats(seats.map(s => 
          s.id === seatId 
            ? { ...s, status: 'selected' } 
            : s.id === selectedSeat 
              ? { ...s, status: 'available' } 
              : s
        ));
      }
    }
  };

  const handleConfirmBooking = () => {
    if (selectedSeat) {
      alert(`Seat ${selectedSeat} booked successfully!`);
      // In a real app, you would process the booking here
      setBookingStep(1);
      setSelectedSeat(null);
      setSeats(seats.map(s => 
        s.id === selectedSeat ? { ...s, status: 'booked' } : s
      ));
    }
  };

  const handleBusChange = (busId) => {
    setSelectedBus(busId);
    const bus = buses.find(b => b.id === busId);
    setSeats(generateSeatLayout(bus.capacity));
    setSelectedSeat(null);
  };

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
          <h1 className="text-2xl font-bold text-gray-900">Seat Selection</h1>
          <p className="text-gray-600">Choose your preferred seat for the journey</p>
        </div>
      </div>

      {/* Bus Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Select Bus</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {buses.map(bus => (
            <div 
              key={bus.id}
              className={`p-4 rounded-lg border cursor-pointer transition-colors duration-200 ${
                selectedBus === bus.id 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-200 hover:bg-gray-50'
              }`}
              onClick={() => handleBusChange(bus.id)}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-gray-900">{bus.name}</h3>
                  <p className="text-sm text-gray-600">ID: {bus.id}</p>
                  <div className="flex justify-between mt-2 text-sm">
                    <span>{bus.departure} → {bus.arrival}</span>
                    <span className="font-medium">{bus.fare}</span>
                  </div>
                </div>
                {selectedBus === bus.id && (
                  <div className="h-5 w-5 text-blue-500">
                    <CheckCircleIcon className="h-5 w-5" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Steps */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-center mb-6">
          <div className={`flex items-center ${bookingStep >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
              bookingStep >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}>
              1
            </div>
            <span className="ml-2 font-medium">Select Seat</span>
          </div>
          <div className="h-px w-16 bg-gray-300 mx-2"></div>
          <div className={`flex items-center ${bookingStep >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
            <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
              bookingStep >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'
            }`}>
              2
            </div>
            <span className="ml-2 font-medium">Confirm Booking</span>
          </div>
        </div>

        {bookingStep === 1 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Select Your Seat - {selectedBusData?.name}
            </h2>
            
            {/* Legend */}
            <div className="flex flex-wrap gap-4 mb-6 text-sm">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-green-500 rounded mr-2"></div>
                <span>Available</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-red-500 rounded mr-2"></div>
                <span>Booked</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
                <span>Selected</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-yellow-400 rounded mr-2 border border-yellow-500"></div>
                <span>Premium</span>
              </div>
            </div>

            {/* Driver's Cabin */}
            <div className="text-center mb-8">
              <div className="bg-gray-200 rounded-lg py-3 mx-auto max-w-xs">
                <span className="text-sm font-medium text-gray-700">Driver's Cabin</span>
              </div>
            </div>

            {/* Seats Grid */}
            <div className="grid grid-cols-4 md:grid-cols-10 gap-3 mx-auto max-w-4xl mb-8">
              {seats.map((seat) => (
                <button
                  key={seat.id}
                  onClick={() => handleSeatClick(seat.id)}
                  disabled={seat.status === 'booked'}
                  className={`
                    h-12 rounded-lg flex items-center justify-center text-white font-medium text-sm
                    ${getSeatStatus(seat)}
                    ${getSeatType(seat)}
                    transition-colors duration-200
                  `}
                >
                  {seat.number}
                  {seat.passenger && (
                    <UserIcon className="h-3 w-3 ml-1 text-white" />
                  )}
                </button>
              ))}
            </div>

            {/* Action Button */}
            <div className="flex justify-center">
              <button
                onClick={() => selectedSeat && setBookingStep(2)}
                disabled={!selectedSeat}
                className={`px-6 py-3 rounded-lg font-medium ${
                  selectedSeat 
                    ? 'bg-blue-600 text-white hover:bg-blue-700' 
                    : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                }`}
              >
                Continue to Confirmation
              </button>
            </div>
          </div>
        )}

        {bookingStep === 2 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Confirm Your Booking</h2>
            
            <div className="bg-blue-50 rounded-lg p-6 mb-6">
              <div className="flex items-start">
                <InformationCircleIcon className="h-6 w-6 text-blue-500 mr-2 flex-shrink-0" />
                <div>
                  <h3 className="font-medium text-gray-900">Booking Summary</h3>
                  <p className="text-sm text-gray-700 mt-1">
                    You have selected seat number <span className="font-semibold">{selectedSeat}</span> on the{' '}
                    <span className="font-semibold">{selectedBusData?.name}</span> bus.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Journey Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bus:</span>
                    <span className="font-medium">{selectedBusData?.name} ({selectedBusData?.id})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Departure:</span>
                    <span className="font-medium">{selectedBusData?.departure}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Arrival:</span>
                    <span className="font-medium">{selectedBusData?.arrival}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Date:</span>
                    <span className="font-medium">2024-01-25</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-3">Booking Details</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seat Number:</span>
                    <span className="font-medium">{selectedSeat}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Seat Type:</span>
                    <span className="font-medium">
                      {seats.find(s => s.id === selectedSeat)?.type === 'premium' ? 'Premium' : 'Standard'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fare:</span>
                    <span className="font-medium">{selectedBusData?.fare}</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-2 mt-2">
                    <span className="text-gray-600 font-medium">Total:</span>
                    <span className="font-bold text-lg">{selectedBusData?.fare}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-center space-x-4">
              <button
                onClick={() => setBookingStep(1)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300"
              >
                Back to Seats
              </button>
              <button
                onClick={handleConfirmBooking}
                className="px-6 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PassengerSeatSelection;