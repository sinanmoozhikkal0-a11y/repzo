import React, { useState, useEffect, useRef } from "react";
import C1 from "./C1";
import "./Category.css";
import useReveal from "../../../hooks/useReveal";
import { FaShoppingCart, FaChevronDown, FaStar } from "react-icons/fa";

// PRODUCT DATABASE
const productList = [
  {
    id: 1,
    name: "Aura Iso-Whey Gold",
    category: "Protein",
    goal: "Muscle Builder",
    price: 89.0,
    rating: 5.0,
    reviews: 56,
    image: "/assets/aura_iso_whey.png",
    description: "Hydrolyzed Isolate, 25g Protein",
    badge: "BEST SELLER",
  },
  {
    id: 2,
    name: "Micronized Creatine",
    category: "Creatine",
    goal: "Muscle Builder",
    price: 45.0,
    rating: 5.0,
    reviews: 42,
    image: "/assets/micronized_creatine.png",
    description: "Ultra-Pure ATP Catalyst",
    badge: "HOT SELLER",
  },
  {
    id: 3,
    name: "Ignite Pre-Workout",
    category: "Pre-Workout",
    goal: "Energy & Focus",
    price: 62.0,
    rating: 4.9,
    reviews: 71,
    image: "/assets/ignite_pre_workout.png",
    description: "Nitric Oxide & Focus Matrix",
    badge: "",
  },
  {
    id: 4,
    name: "Aura Recovery BCAA",
    category: "Recovery",
    goal: "Recovery",
    price: 49.0,
    rating: 4.8,
    reviews: 39,
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop",
    description: "Fermented 2:1:1 Complex",
    badge: "NEW",
  },
  {
    id: 5,
    name: "Elite Multi-Vitamin",
    category: "Vitamins",
    goal: "Health & Wellness",
    price: 38.0,
    rating: 5.0,
    reviews: 62,
    image: "https://images.unsplash.com/photo-1616679911721-fe6eec10fcd5?q=80&w=600&auto=format&fit=crop",
    description: "Full Spectrum Micronutrients",
    badge: "",
  },
  {
    id: 6,
    name: "Night-Phase Casein",
    category: "Protein",
    goal: "Muscle Builder",
    price: 74.0,
    rating: 4.9,
    reviews: 45,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=600&auto=format&fit=crop",
    description: "Slow-Release Micellar Matrix",
    badge: "",
  },
  {
    id: 7,
    name: "Aura Hydrate+",
    category: "Hydration",
    goal: "Health & Wellness",
    price: 32.0,
    rating: 4.8,
    reviews: 81,
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop",
    description: "Advanced Electrolyte Bio-Match",
    badge: "",
  },
  {
    id: 8,
    name: "Test-Alpha Support",
    category: "Test Booster",
    goal: "Muscle Builder",
    price: 95.0,
    rating: 4.9,
    reviews: 54,
    image: "https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=600&auto=format&fit=crop",
    description: "Natural Anabolic Optimizer",
    badge: "",
  },
  {
    id: 9,
    name: "Shaker Cup Elite",
    category: "Accessories",
    goal: "Health & Wellness",
    price: 19.0,
    rating: 4.7,
    reviews: 120,
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=600&auto=format&fit=crop",
    description: "Leak-Proof 700ml Blender Cup",
    badge: "ESSENTIAL",
  },
  {
    id: 10,
    name: "Lifting Straps Pro",
    category: "Accessories",
    goal: "Muscle Builder",
    price: 25.0,
    rating: 4.9,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
    description: "Heavy-Duty Neoprene Padded Straps",
    badge: "",
  },
  {
    id: 11,
    name: "Amino Boost Energy",
    category: "Recovery",
    goal: "Energy & Focus",
    price: 55.0,
    rating: 4.8,
    reviews: 64,
    image: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop",
    description: "Intra-Workout Aminos + Caffeine",
    badge: "",
  },
  {
    id: 12,
    name: "Ultra Joint Shield",
    category: "Vitamins",
    goal: "Health & Wellness",
    price: 42.0,
    rating: 5.0,
    reviews: 37,
    image: "https://images.unsplash.com/photo-1616679911721-fe6eec10fcd5?q=80&w=600&auto=format&fit=crop",
    description: "Glucosamine & Chondroitin Complex",
    badge: "NEW",
  },
];

// FILTER DICTIONARIES
const goals = [
  { value: "all", label: "Goal: All" },
  { value: "Muscle Builder", label: "Muscle Builder" },
  { value: "Energy & Focus", label: "Energy & Focus" },
  { value: "Recovery", label: "Recovery" },
  { value: "Health & Wellness", label: "Health & Wellness" },
];

const types = [
  { value: "all", label: "Type: All" },
  { value: "Protein", label: "Protein" },
  { value: "Creatine", label: "Creatine" },
  { value: "Pre-Workout", label: "Pre-Workout" },
  { value: "Recovery", label: "Recovery" },
  { value: "Vitamins", label: "Vitamins" },
];

const prices = [
  { value: "all", label: "Price: All" },
  { value: "under-50", label: "Under $50" },
  { value: "50-80", label: "$50 to $80" },
  { value: "over-80", label: "Over $80" },
];

const sortOptions = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating-desc", label: "Rating: High to Low" },
];

function Category() {
  // Filtering States
  const [goalFilter, setGoalFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Dropdown Open States
  const [openDropdown, setOpenDropdown] = useState(null);

  // Refs for closing dropdowns on outside click
  const dropdownRef = useRef(null);

  // Newsletter Form State
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  // Scroll-reveal hooks
  const [productsRef, productsVisible] = useReveal(0.05);
  const [newsletterRef, newsletterVisible] = useReveal(0.1);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter & Sort Logic
  const filteredProducts = productList
    .filter((product) => {
      // Goal Filter
      if (goalFilter !== "all" && product.goal !== goalFilter) return false;
      // Type Filter
      if (typeFilter !== "all" && product.category !== typeFilter) return false;
      // Price Filter
      if (priceFilter !== "all") {
        if (priceFilter === "under-50" && product.price >= 50) return false;
        if (priceFilter === "50-80" && (product.price < 50 || product.price > 80)) return false;
        if (priceFilter === "over-80" && product.price <= 80) return false;
      }
      return true;
    })
    .sort((a, b) => {
      // Sort Logic
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating-desc") return b.rating - a.rating;
      return a.id - b.id; // Featured
    });

  // Pagination Logic
  const totalItems = filteredProducts.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  // Reset page to 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [goalFilter, typeFilter, priceFilter, sortBy]);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleDropdownSelect = (type, value) => {
    if (type === "goal") setGoalFilter(value);
    if (type === "type") setTypeFilter(value);
    if (type === "price") setPriceFilter(value);
    if (type === "sort") setSortBy(value);
    setOpenDropdown(null);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim() !== "") {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  // Helper to render stars
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar
          key={i}
          style={{
            color: i < fullStars ? "var(--primary)" : "rgba(255,255,255,0.15)",
          }}
        />
      );
    }
    return stars;
  };

  return (
    <div className="category-page">
      {/* HERO SECTION */}
      <C1 />

      {/* FILTER & SORTING BAR */}
      <div className="filter-bar">
        <div className="category-container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          
          {/* Filters on Left */}
          <div className="filters-left" ref={dropdownRef}>
            
            {/* Goal Dropdown */}
            <div className="custom-dropdown">
              <button
                className={`dropdown-trigger ${openDropdown === "goal" ? "active" : ""}`}
                onClick={() => toggleDropdown("goal")}
              >
                {goals.find((g) => g.value === goalFilter)?.label}
                <FaChevronDown className="dropdown-arrow" />
              </button>
              {openDropdown === "goal" && (
                <div className="dropdown-menu">
                  {goals.map((option) => (
                    <div
                      key={option.value}
                      className={`dropdown-option ${goalFilter === option.value ? "selected" : ""}`}
                      onClick={() => handleDropdownSelect("goal", option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Type Dropdown */}
            <div className="custom-dropdown">
              <button
                className={`dropdown-trigger ${openDropdown === "type" ? "active" : ""}`}
                onClick={() => toggleDropdown("type")}
              >
                {types.find((t) => t.value === typeFilter)?.label}
                <FaChevronDown className="dropdown-arrow" />
              </button>
              {openDropdown === "type" && (
                <div className="dropdown-menu">
                  {types.map((option) => (
                    <div
                      key={option.value}
                      className={`dropdown-option ${typeFilter === option.value ? "selected" : ""}`}
                      onClick={() => handleDropdownSelect("type", option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Price Dropdown */}
            <div className="custom-dropdown">
              <button
                className={`dropdown-trigger ${openDropdown === "price" ? "active" : ""}`}
                onClick={() => toggleDropdown("price")}
              >
                {prices.find((p) => p.value === priceFilter)?.label}
                <FaChevronDown className="dropdown-arrow" />
              </button>
              {openDropdown === "price" && (
                <div className="dropdown-menu">
                  {prices.map((option) => (
                    <div
                      key={option.value}
                      className={`dropdown-option ${priceFilter === option.value ? "selected" : ""}`}
                      onClick={() => handleDropdownSelect("price", option.value)}
                    >
                      {option.label}
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Dynamic product count & sorting on Right */}
          <div className="filters-right">
            <span className="product-count">
              Showing {totalItems} Products
            </span>

            <div className="sort-container">
              <div className="custom-dropdown">
                <button
                  className={`dropdown-trigger ${openDropdown === "sort" ? "active" : ""}`}
                  onClick={() => toggleDropdown("sort")}
                >
                  {sortOptions.find((s) => s.value === sortBy)?.label}
                  <FaChevronDown className="dropdown-arrow" />
                </button>
                {openDropdown === "sort" && (
                  <div className="dropdown-menu" style={{ left: "auto", right: 0 }}>
                    {sortOptions.map((option) => (
                      <div
                        key={option.value}
                        className={`dropdown-option ${sortBy === option.value ? "selected" : ""}`}
                        onClick={() => handleDropdownSelect("sort", option.value)}
                      >
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* PRODUCTS GRID */}
      <section
        className={`products-grid-section ${productsVisible ? 'is-visible' : ''}`}
        ref={productsRef}
      >
        <div className="category-container">
          <div className="products-grid">
            {currentItems.length > 0 ? (
              currentItems.map((product) => (
                <div className="product-card" key={product.id}>
                  {product.badge && (
                    <div className="card-badge">{product.badge}</div>
                  )}

                  <div className="card-img-wrapper">
                    <img src={product.image} alt={product.name} />
                  </div>

                  <div className="card-details">
                    <div className="card-rating">
                      <div className="stars-list">
                        {renderStars(product.rating)}
                      </div>
                      <span className="review-count">({product.reviews})</span>
                    </div>

                    <h3>{product.name}</h3>
                    <p className="product-desc">{product.description}</p>

                    <div className="card-footer">
                      <span className="product-price">
                        ${product.price.toFixed(2)}
                      </span>
                      <button className="buy-btn" aria-label="Add to cart">
                        <FaShoppingCart />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try modifying your filter selections to see other options.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* PAGINATION SECTION */}
      {totalPages > 1 && (
        <section className="pagination-section">
          <div className="pagination-container">
            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              aria-label="Previous Page"
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, index) => (
              <button
                key={index + 1}
                className={`page-btn ${currentPage === index + 1 ? "active" : ""}`}
                onClick={() => setCurrentPage(index + 1)}
              >
                {index + 1}
              </button>
            ))}
            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              aria-label="Next Page"
            >
              &gt;
            </button>
          </div>
        </section>
      )}

      {/* JOIN AURA PROTOCOL NEWSLETTER */}
      <section
        className={`newsletter-section ${newsletterVisible ? 'is-visible' : ''}`}
        ref={newsletterRef}
      >
        <div className="category-container">
          <div className="newsletter-grid">
            
            <div className="newsletter-content">
              <h2>Join the Aura Protocol</h2>
              <p>
                Receive exclusive scientific insights, performance protocols, and
                early access to limited edition supplement drops.
              </p>
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe
                </button>
              </form>
              {subscribed && (
                <div className="subscription-success">
                  Welcome to the Protocol. Check your inbox for verification.
                </div>
              )}
            </div>

            <div className="newsletter-stats">
              <div className="news-stat-item">
                <h3>100%</h3>
                <p>LAB TESTED INTEGRITY</p>
              </div>
              <div className="news-stat-item">
                <h3>GLOBAL</h3>
                <p>FAST-TRACK SHIPPING</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Category;