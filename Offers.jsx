
import React from "react";
import "./Offers.css";

function Offers() {
  const offers = [
    {
      title: "Pizza Special",
      discount: "50% OFF",
      code: "PIZZA50",
      description: "Get 50% off on delicious pizzas"
    },
    {
      title: "Burger Deal",
      discount: "30% OFF",
      code: "BURGER30",
      description: "Enjoy tasty burgers at a lower price"
    },
    {
      title: "Biryani Offer",
      discount: "20% OFF",
      code: "BIRYANI20",
      description: "Save more on your favourite biryani"
    }
  ];

  return (
    <section className="offers-section">
      <h2>Special Offers 🎉</h2>

      <div className="offers-container">
        {offers.map((offer) => (
          <div className="offer-card" key={offer.code}>
            <h3>{offer.title}</h3>
            <h2>{offer.discount}</h2>
            <p>{offer.description}</p>
            <span>Use Code: {offer.code}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Offers;
