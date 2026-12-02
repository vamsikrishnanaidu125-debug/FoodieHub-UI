
import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-about">
          <h2>🍔 FullStack FoodieHub</h2>
          <p>
            Your favourite food delivery platform.
            Fresh food, fast delivery and amazing taste
            at your doorstep.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#menu">Menu</a>
          <a href="#categories">Categories</a>
          <a href="#offers">Offers</a>
        </div>

        <div className="footer-services">
          <h3>Our Services</h3>
          <p>Online Food Ordering</p>
          <p>Fast Delivery</p>
          <p>Special Offers</p>
          <p>Customer Support</p>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📧 foodiehub@gmail.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 Hyderabad, India</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 FullStack FoodieHub. All Rights Reserved.
        </p>
        <p>Designed with ❤️ for Food Lovers</p>
      </div>

    </footer>
  );
}

export default Footer;
