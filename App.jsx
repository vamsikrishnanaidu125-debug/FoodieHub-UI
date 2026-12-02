// import React from "react";
// import Navbar from "./Navbar";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <h1>FoodieHub Website</h1>
//     </>
//   );
// }

// export default App;

// import React from "react";
// import Navbar from "./Navbar";
// import Banner from "./Banner";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Banner />
//     </>
//   );
// }

// export default App;


// import React from "react";

// import Navbar from "./Navbar";
// import Banner from "./Banner";
// import Categories from "./Categories";

// import "./App.css";

// function App() {
//   return (
//     <>
//       <Navbar />
//       <Banner />
//       <Categories />
//     </>
//   );
// }

// export default App;





import React from "react";

import Navbar from "./Navbar";
import Banner from "./Banner";
import Categories from "./Categories";
import FoodCard from "./FoodCard";
import Offers from "./Offers";
import Footer from "./Footer";

import "./App.css";

function App() {

  const dishes = [
    {
      name: "Margherita Pizza",
      description: "Classic cheese & tomato",
      price: "₹249",
      rating: "4.5",
      time: "25–30 min",
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600"
    },
    {
      name: "Cheese Burger",
      description: "Juicy and full of flavour",
      price: "₹149",
      rating: "4.3",
      time: "20–25 min",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
    },
    {
      name: "Chicken Biryani",
      description: "Aromatic dum biryani",
      price: "₹299",
      rating: "4.8",
      time: "30–35 min",
      image: "https://media.istockphoto.com/id/1345624336/photo/chicken-biriyani.webp?a=1&b=1&s=612x612&w=0&k=20&c=a8j_p9BkWtsSX7WkcqeetigH8PYWXGayIGto9GiehNY="
    },
    {
      name: "Chocolate Brownie",
      description: "Rich and fudgy delight",
      price: "₹99",
      rating: "4.6",
      time: "15–20 min",
      image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600"
    }
  ];

  return (
    <>
      {/* Navbar */}
      <Navbar />

      {/* Banner */}
      <Banner />

      {/* Categories */}
      <Categories />

      {/* Popular Dishes */}
      <section className="popular-section">

        <div className="popular-heading">
          <div>
            <p className="section-label">CUSTOMER FAVOURITES</p>
            <h2>Popular dishes</h2>
          </div>

          <p className="section-description">
            Fresh picks, loved by everyone.
          </p>
        </div>

        <div className="food-grid">
          {dishes.map((dish) => (
            <FoodCard
              key={dish.name}
              dish={dish}
            />
          ))}
        </div>

      </section>

      {/* Offers AFTER Popular Dishes */}
      <Offers />

      {/* Footer */}
      <Footer />
    </>
  );
}

export default App;
