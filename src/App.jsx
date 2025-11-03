import React, { useState, useEffect } from "react";
import FlightList from "./components/FlightList";
import SearchBar from "./components/SearchBar";
import FlightDetail from "./components/FlightDetail";

const App = () => {
  const [flights, setFlights] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [selectedFlight, setSelectedFlight] = useState(null);

  useEffect(() => {
    // Example of fetching data
    // Replace with API call to your backend
    const fetchedFlights = [
      {
        flightNumber: "AA123",
        departureAirport: "JFK",
        arrivalAirport: "LAX",
        status: "On Time",
        currentLocation: "40.7128° N, 74.0060° W",
        estimatedArrival: "14:30",
      },
      // Add more flights...
    ];
    setFlights(fetchedFlights);
  }, []);

  const handleSearch = (query) => {
    const results = flights.filter(
      (flight) =>
        flight.flightNumber.toLowerCase().includes(query.toLowerCase()) ||
        flight.departureAirport.toLowerCase().includes(query.toLowerCase()) ||
        flight.arrivalAirport.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(results);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SearchBar onSearch={handleSearch} />
      <div>
        {selectedFlight ? (
          <FlightDetail flight={selectedFlight} />
        ) : (
          <FlightList flights={searchResults.length > 0 ? searchResults : flights} />
        )}
      </div>
    </div>
  );
};

export default App;
