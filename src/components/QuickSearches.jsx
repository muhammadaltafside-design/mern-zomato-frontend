import { useEffect, useState } from "react";

function QuickSearches() {
  const [mealTypes, setMealTypes] = useState([]);

  useEffect(() => {
    fetch("https://mocki.io/v1/b3e518ab-3da6-4fc7-9871-2d1b56ad6162") // Replace with your real URL
      .then((res) => res.json())
      .then((data) => setMealTypes(data))
      .catch((err) => console.log("Error fetching meal types", err));
  }, []);

  return (
    <div className="quick-searches">
      <h2>Quick Searches</h2>
      <p>Discover restaurants by type of meal</p>
      <div className="meal-grid">
        {mealTypes.map((meal) => (
          <div key={meal.id} className="meal-card">
            <h4>{meal.name}</h4>
            <p>{meal.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default QuickSearches;
