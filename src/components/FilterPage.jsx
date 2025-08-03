import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function FilterPage() {
  const navigate = useNavigate();

  const mockRestaurants = [
    { id: 1, name: "Saravana Bhavan", cuisine: "South Indian", cost: 300 },
    { id: 2, name: "Barbeque Nation", cuisine: "North Indian", cost: 800 },
    { id: 3, name: "Biryani Blues", cuisine: "Mughlai", cost: 600 },
    { id: 4, name: "Burger King", cuisine: "Fast Food", cost: 250 },
    { id: 5, name: "Subway", cuisine: "Healthy", cost: 400 },
    { id: 6, name: "Anjappar", cuisine: "South Indian", cost: 550 },
    { id: 7, name: "Mainland China", cuisine: "Chinese", cost: 900 },
    { id: 8, name: "Domino’s", cuisine: "Fast Food", cost: 700 },
  ];

  const [allRestaurants, setAllRestaurants] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selectedCuisine, setSelectedCuisine] = useState([]);
  const [selectedCost, setSelectedCost] = useState("");
  const [sortOrder, setSortOrder] = useState("");

  useEffect(() => {
    setAllRestaurants(mockRestaurants);
    setFiltered(mockRestaurants);
  }, []);

  useEffect(() => {
    let data = [...allRestaurants];

    if (selectedCuisine.length > 0) {
      data = data.filter((r) => selectedCuisine.includes(r.cuisine));
    }

    if (selectedCost === "<500") {
      data = data.filter((r) => r.cost < 500);
    } else if (selectedCost === "500-1000") {
      data = data.filter((r) => r.cost >= 500 && r.cost <= 1000);
    }

    if (sortOrder === "asc") {
      data.sort((a, b) => a.cost - b.cost);
    } else if (sortOrder === "desc") {
      data.sort((a, b) => b.cost - a.cost);
    }

    setFiltered(data);
  }, [selectedCuisine, selectedCost, sortOrder]);

  return (
    <div className="filter-page">
      <h2>Filter Restaurants</h2>

      <button className="btn secondary" onClick={() => navigate("/")}>
        ← Back to Home
      </button>

      <div className="filters">
        <h3>Filter by Cuisine</h3>
        {[
          "South Indian",
          "North Indian",
          "Chinese",
          "Fast Food",
          "Mughlai",
          "Healthy",
        ].map((cuisine) => (
          <label key={cuisine} style={{ display: "block" }}>
            <input
              type="checkbox"
              value={cuisine}
              onChange={(e) => {
                if (e.target.checked) {
                  setSelectedCuisine([...selectedCuisine, cuisine]);
                } else {
                  setSelectedCuisine(
                    selectedCuisine.filter((c) => c !== cuisine)
                  );
                }
              }}
            />
            {cuisine}
          </label>
        ))}

        <h3>Filter by Cost for Two</h3>
        <label>
          <input
            type="radio"
            name="cost"
            value="<500"
            onChange={(e) => setSelectedCost(e.target.value)}
          />{" "}
          Below ₹500
        </label>
        <br />
        <label>
          <input
            type="radio"
            name="cost"
            value="500-1000"
            onChange={(e) => setSelectedCost(e.target.value)}
          />{" "}
          ₹500–₹1000
        </label>

        <h3>Sort</h3>
        <select onChange={(e) => setSortOrder(e.target.value)}>
          <option value="">-- Select --</option>
          <option value="asc">Price Low to High</option>
          <option value="desc">Price High to Low</option>
        </select>
      </div>

      <hr />

      <div className="results">
        <h3>Results:</h3>
        {filtered.length === 0 ? (
          <p>No restaurants match the selected filters.</p>
        ) : (
          filtered.map((r) => (
            <div key={r.id} className="result-card">
              <h4>{r.name}</h4>
              <p>
                {r.cuisine} • ₹{r.cost} for two
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default FilterPage;
