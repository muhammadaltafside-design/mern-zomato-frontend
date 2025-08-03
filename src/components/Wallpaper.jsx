import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Wallpaper() {
  const [locations, setLocations] = useState([]);
  const [selectedLocation, setSelectedLocation] = useState("");
  const [restaurants, setRestaurants] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState([]);
  const navigate = useNavigate();

  // Mock location fetch (already done)
  useEffect(() => {
    fetch("https://mocki.io/v1/dcecebf1-9228-4f41-a9aa-655ec4795601")
      .then((res) => res.json())
      .then((data) => setLocations(data));
  }, []);

  // Mock restaurant data
  useEffect(() => {
    const mockRestaurants = [
      { id: 1, name: "Saravana Bhavan" },
      { id: 2, name: "Barbeque Nation" },
      { id: 3, name: "Biryani Blues" },
      { id: 4, name: "Burger King" },
      { id: 5, name: "Subway" },
    ];
    setRestaurants(mockRestaurants);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    const suggestions = restaurants.filter((r) =>
      r.name.toLowerCase().includes(value.toLowerCase())
    );
    setFilteredSuggestions(suggestions);
  };

  const handleSelectRestaurant = (id) => {
    navigate(`/details/${id}`);
    setSearchText("");
    setFilteredSuggestions([]);
  };

  return (
    <div className="wallpaper">
      <h1>Find the best restaurants, cafés, and bars</h1>

      <div className="search-box">
        <select
          value={selectedLocation}
          onChange={(e) => setSelectedLocation(e.target.value)}
        >
          <option value="">Select Location</option>
          {locations.map((loc) => (
            <option key={loc.id} value={loc.name}>
              {loc.name}
            </option>
          ))}
        </select>

        {/* Wrap the input and suggestion list */}
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Search for restaurants..."
            value={searchText}
            onChange={handleInputChange}
          />

          {/* Suggestions dropdown */}
          {filteredSuggestions.length > 0 && (
            <ul className="suggestions-list">
              {filteredSuggestions.map((r) => (
                <li key={r.id} onClick={() => handleSelectRestaurant(r.id)}>
                  {r.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button className="btn primary" onClick={() => navigate("/filter")}>
          Search Restaurants
        </button>
      </div>
    </div>
  );
}

export default Wallpaper;
