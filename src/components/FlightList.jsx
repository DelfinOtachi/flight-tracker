import React from "react";

const FlightList = ({ flights }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-semibold text-gray-900 mb-6">Live Flight Tracker</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {flights.map((flight, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-lg p-6 hover:bg-blue-50 transition duration-300 ease-in-out"
          >
            <h3 className="text-xl font-semibold text-gray-800">{flight.flightNumber}</h3>
            <p className="text-gray-600 mt-2">Departure: {flight.departureAirport}</p>
            <p className="text-gray-600 mt-1">Arrival: {flight.arrivalAirport}</p>
            <p className="text-gray-600 mt-1">Status: {flight.status}</p>
            <div className="mt-4">
              <button
                className="bg-blue-500 text-white py-2 px-4 rounded-full hover:bg-blue-600 transition duration-200"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FlightList;
