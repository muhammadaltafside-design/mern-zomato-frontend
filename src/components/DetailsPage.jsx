import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const DetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log(`${import.meta.env.VITE_API_URL}/api/restaurants/${id}`);
    fetch(`${import.meta.env.VITE_API_URL}/api/restaurants/${id}`)
      // fetch("http://localhost:4000/api/restaurants/1")
      .then((res) => res.json())
      .then((data) => {
        setRestaurant(data || null);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch restaurant details", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p style={{ padding: "1rem" }}>Loading...</p>;
  }

  if (!restaurant) {
    return (
      <div style={{ padding: "1rem" }}>
        <h2>Restaurant not found</h2>
        <button onClick={() => navigate("/")}>← Back to Home</button>
      </div>
    );
  }

  return (
    <div style={{ padding: "1rem", maxWidth: "700px", margin: "auto" }}>
      <h2>{restaurant.name}</h2>

      {/* IMAGE */}
      <img
        src={
          restaurant.image
            ? restaurant.image
            : "https://placehold.co/600x300?text=Restaurant+Image"
        }
        alt={restaurant.name}
        style={{ width: "100%", borderRadius: "8px", marginBottom: "1rem" }}
      />

      {/* DESCRIPTION */}
      <p style={{ fontSize: "1rem", lineHeight: "1.6" }}>
        {restaurant.description ||
          "No description available. This is a popular restaurant serving great food and ambience."}
      </p>

      <p>
        <strong>City:</strong> {restaurant.city}
      </p>
      <p>
        <strong>Address:</strong> {restaurant.address}
      </p>
      <p>
        <strong>Cuisine:</strong> {restaurant.cuisine?.join(", ")}
      </p>
      <p>
        <strong>Average Cost for Two:</strong> ₹{restaurant.averageCost}
      </p>
      <p>
        <strong>Rating:</strong> ⭐ {restaurant.rating}
      </p>
      <p>
        <strong>Contact:</strong> {restaurant.contact || "N/A"}
      </p>

      <button onClick={() => navigate("/")}>← Back to Home</button>
    </div>
  );
};

export default DetailsPage;
