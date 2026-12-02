
import React from "react";
import "./Categories.css";

function Categories() {
  const categories = [
    { icon: "🍕", name: "Pizza" },
    { icon: "🍔", name: "Burgers" },
    { icon: "🍱", name: "Biryani" },
    { icon: "🍰", name: "Desserts" }
  ];

  return (
    <section className="categories-section" id="categories">

      <div className="categories-heading">
        <div>
          <p className="category-label">EXPLORE</p>
          <h2>Browse by category</h2>
        </div>

        <p className="category-description">
          Something delicious for every craving.
        </p>
      </div>

      <div className="categories-grid">
        {categories.map((category, index) => (
          <div className="category-card" key={index}>
            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Categories;
