import React from "react";
import "./FoodCard.css";

function FoodCard({ dish }) {
  if (!dish) return null;

  return (
    <div className="food-card">

      <img src={dish.image} alt={dish.name} />

      <div className="food-info">
        <h3>{dish.name}</h3>
        <p>{dish.description}</p>
        <p><b>Price:</b> {dish.price}</p>
        <p>⭐ {dish.rating}</p>
        <p>⏰ {dish.time}</p>

        <button className="order-btn">
          Order Now
        </button>
      </div>

    </div>
  );
}

export default FoodCard;
