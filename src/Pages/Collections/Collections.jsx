import React from "react";
import { Link } from "react-router-dom";
import "./Collections.css";
import useReveal from "../../hooks/useReveal";

const collectionsData = [
  {
    id: 1,
    title: "Apparel Collection",
    subtitle: "High-Performance Training Wear",
    desc: "Breathe through the heat with our ultra-lightweight, sweat-wicking premium performance fabrics designed for extreme athletes.",
    buttonText: "Explore Apparel",
    link: "/categories", // We can point to categories page
    image: "https://images.unsplash.com/photo-1483721310020-03333e577078?q=80&w=1200&auto=format&fit=crop",
    tag: "NEW RELEASE",
  },
  {
    id: 2,
    title: "Equipment Collection",
    subtitle: "Professional Strength Gear",
    desc: "Heavy-duty lifting straps, training bars, and power bands built to withstand your most intense workout sessions.",
    buttonText: "Explore Strength Gear",
    link: "/categories",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200&auto=format&fit=crop",
    tag: "PRO SERIES",
  },
  {
    id: 3,
    title: "Supplements Collection",
    subtitle: "Precision-Engineered Formulas",
    desc: "Hydrolyzed whey proteins, ultra-pure micronized creatines, and focus-boosting pre-workouts designed to fuel your peak state.",
    buttonText: "Explore Supplements",
    link: "/categories",
    image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=1200&auto=format&fit=crop",
    tag: "BEST SELLERS",
  },
  {
    id: 4,
    title: "Accessories Collection",
    subtitle: "Training Essentials",
    desc: "Leak-proof protein shakers, gym bags, and joint support sleeves to keep you organized and fully protected during training.",
    buttonText: "Explore Accessories",
    link: "/categories",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=1200&auto=format&fit=crop",
    tag: "ESSENTIALS",
  },
];

function Collections() {
  const [gridRef, gridVisible] = useReveal(0.08);
  return (
    <div className="collections-page">
      {/* HERO SECTION */}
      <section className="collections-hero">
        <div className="collections-hero-overlay"></div>
        <div className="collections-hero-container">
          <span className="hero-tag">ELITE RANGE</span>
          <h1 className="hero-title">AURA Collections</h1>
          <p className="hero-description">
            Discover precision-engineered gear, high-performance wear, and advanced supplements 
            crafted for athletes who push beyond their limits.
          </p>
        </div>
      </section>

      {/* COLLECTIONS GRID */}
      <section
        className={`collections-grid-section ${gridVisible ? 'is-visible' : ''}`}
        ref={gridRef}
      >
        <div className="collections-container">
          <div className="collections-grid">
            {collectionsData.map((item) => (
              <div className="collection-card" key={item.id}>
                
                {/* Image Area */}
                <div className="collection-image-wrapper">
                  <img src={item.image} alt={item.title} />
                  <div className="collection-card-overlay"></div>
                </div>

                {/* Badge Tag */}
                <span className="collection-card-tag">{item.tag}</span>

                {/* Content Area */}
                <div className="collection-card-content">
                  <span className="collection-card-subtitle">{item.subtitle}</span>
                  <h2>{item.title}</h2>
                  <p>{item.desc}</p>
                  
                  <Link to={item.link} className="collection-btn">
                    {item.buttonText}
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Collections;
