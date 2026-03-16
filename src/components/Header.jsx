import React from "react";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  return (
    <div>

      {/* TOP BAR */}

      <div className="topbar">
        আমাদের যে কোন পণ্য অর্ডার করতে WhatsApp করুন:
        <span> +8801******** </span>
        | বা কল করুন:
        <span> 09613-*****</span>
      </div>

      {/* MAIN NAVBAR */}

      <div className="navbar">

        {/* LEFT */}

        <div className="nav-left">
          <img src={logo} alt="logo" className="logo"/>

          <div className="nav-links">
            <a href="#">SHOP</a>
            <a href="#">ABOUT</a>
            <a href="#">BLOG</a>
            <a href="#">CONTACT</a>
          </div>
        </div>

        {/* RIGHT */}

        <div className="nav-right">

          <button className="offer-btn">
            📢 OFFER
          </button>

          <div className="search-box">
            <input
              type="text"
              placeholder="Search for products"
            />
            <span className="search-icon">🔍</span>
          </div>

          <span className="account-icon">👤</span>

          <div className="cart">
            🛍️
            <span className="cart-badge">1</span>
            <span className="cart-price">1,800 ৳</span>
          </div>

        </div>

      </div>

    </div>
  );
}