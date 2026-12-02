
import React from "react";
import "./Banner.css";

function Banner() {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-text">
          <p className="eyebrow">GOOD FOOD, GOOD MOOD</p>

          <h1>
            Delicious food,
            <br />
            delivered to your
            <br />
            door!
          </h1>

          <p>
            Discover your favourite meals from the
            best restaurants around you.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search your favourite food..."
            />
            <button>Search</button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900"
            alt="Pizza"
          />
        </div>
      </div>
    </section>
  );
}

export default Banner;
