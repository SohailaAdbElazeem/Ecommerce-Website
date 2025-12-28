import React from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import { FaSearch } from "react-icons/fa";
import { FaRegHeart, FaShoppingCart } from "react-icons/fa";
import "./header.css";
export default function Topheader() {
  return (
    <div className="top-header">
      <div className="container">
        <Link to="/" className="logo">
          <img src={logo} alt="this is logo" />
        </Link>

        <form className="search-box">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search for Product"
          />
          <button type="submit">
            <FaSearch />
          </button>
        </form>

        <div className="header-icons">
          <div className="icon">
            <FaRegHeart />
            <span className="count">0</span>
          </div>
          <div className="icon">
            <FaShoppingCart />
            <span className="count">0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
