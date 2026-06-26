// Header.jsx

import React, { useState } from "react";
import "./Header.css";
import logo from "/assets/logo_new.png";

import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";

import { Link, NavLink } from "react-router-dom";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container-fluid">

        {/* LOGO */}
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="REPZO Logo" />
          </Link>
        </div>

        {/* NAVBAR */}
        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
            onClick={() => setMenuOpen(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/categories"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
            onClick={() => setMenuOpen(false)}
          >
            Categories
          </NavLink>

          <NavLink
            to="/collections"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
            onClick={() => setMenuOpen(false)}
          >
            Collections
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? "active" : ""
            }
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </NavLink>

        </nav>

        {/* RIGHT SIDE */}
        <div className="header-right">

          <div className="icons">

            <FaSearch className="icon" />

            <FaUser className="icon" />

            <div className="cart">
              <FaShoppingCart className="icon" />
              <span>3</span>
            </div>

          </div>

          {/* MOBILE MENU */}
          <div
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </div>

        </div>
      </div>
    </header>
  );
}

export default Header;