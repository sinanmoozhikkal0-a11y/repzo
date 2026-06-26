// Catogery.jsx

import React from "react";
import "./Catogery.css";
import useReveal from "../../hooks/useReveal";

const catogeryData = [
  {
    id: 1,
    title: "Protein",
    image: "/assets/protein.jpg",
  },

  {
    id: 2,
    title: "Creatine",
    image: "/assets/creatine.jpg",
  },

  {
    id: 3,
    title: "Gym Wear",
    image: "/assets/Gym Wear.jpg",
  },

  {
    id: 4,
    title: "Equipment",
    image: "/assets/eq.jpg",
  },

  {
    id: 5,
    title: "Vitamins",
    image: "/assets/vitamin.jpg",
  },

  {
    id: 6,
    title: "Accessories",
    image: "/assets/Accecceries.jpg",
  },
];

function Catogery() {
  const [sectionRef, isVisible] = useReveal(0.1);
  return (
    <section
      className={`catogery-section ${isVisible ? 'is-visible' : ''}`}
      ref={sectionRef}
    >

      <div className="container">

        {/* TOP SECTION */}

        <div className="category-top">

          <div>

            <span className="mini-title">
              SHOP BY CATEGORY
            </span>

            <h2 className="section-title">
              Premium Categories
            </h2>

          </div>

          <button className="browse-btn">
            Browse All
          </button>

        </div>

        {/* CATEGORY GRID */}

        <div className="category-grid">

          {catogeryData.map((item) => (

            <div
              className="catogery-card"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.title}
              />

              <div className="overlay"></div>

              <div className="card-content">

                <h3>
                  {item.title}
                </h3>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Catogery;