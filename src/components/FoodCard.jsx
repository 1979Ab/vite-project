import React from "react";

function FoodCard({ image, name, description, servings, time, isLoading }) {
  // Ternary operator to check isLoading prop
  if (isLoading) {
    return (
      <div className="food-card loading-skeleton">
        <div className="skeleton-image"></div>
        <div className="food-card-content">
          <div className="skeleton-title"></div>
          <div className="skeleton-text"></div>
          <div className="skeleton-text short"></div>
          <div className="skeleton-button"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="food-card">
      <div className="food-card-image">
        <img src={image} alt={name} />
      </div>
      <div className="food-card-content">
        <h3>{name}</h3>
        <p className="food-description">{description}</p>
        <div className="food-meta">
          <span>⏱️ {time}</span>
          <span>👥 {servings} servings</span>
        </div>
        <button className="recipe-btn">View Recipe</button>
      </div>
    </div>
  );
}

export default FoodCard;
