import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <h2 className="logo">
        FullStack Foodie<span>Hub.</span>
      </h2>

      <nav>
        <a href="#home">Home</a>
        <a href="#menu">Menu</a>
        <a href="#offers">Offers</a>
        <a href="#about">About</a>
      </nav>

      <button className="login-btn">Login</button>
    </header>
  );
}

export default Navbar;