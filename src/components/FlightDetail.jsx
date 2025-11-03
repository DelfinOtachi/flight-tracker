import React from "react";

const FlightDetail = ({ flight }) => {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-semibold text-gray-900 mb-4">
        {flight.flightNumber} - Details
      </h2>
      <div className="bg-white rounded-lg shadow-lg p-6">
        <p className="text-gray-600">Departure: {flight.departureAirport}</p>
        <p className="text-gray-600">Arrival: {flight.arrivalAirport}</p>
        <p className="text-gray-600">Status: {flight.status}</p>
        <p className="text-gray-600">Current Location: {flight.currentLocation}</p>
        <p className="text-gray-600">Estimated Arrival: {flight.estimatedArrival}</p>
        <div className="mt-6">
          <button
            className="bg-blue-500 text-white py-2 px-4 rounded-full hover:bg-blue-600 transition duration-200"
          >
            Track Again
          </button>
        </div>
      </div>
    </div>
  );
};

export default FlightDetail;
