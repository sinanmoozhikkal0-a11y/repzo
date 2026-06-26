// Second.jsx

import React from "react";
import "./Second.css";
import useReveal from "../../hooks/useReveal";

const secondData = [
  {
    id: 1,
    title: "Summer Collection",
    description:
      "Breathe through the heat with our ultra-lightweight premium performance wear.",
    button: "Explore Series",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: 2,
    title: "Gym Essentials",
    description:
      "Elite training gear and equipment built for powerful daily workouts.",
    button: "Shop Essentials",
    image:
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1400&auto=format&fit=crop",
  },
];

function Second() {
  const [sectionRef, isVisible] = useReveal(0.1);
  return (
    <section
      className={`second-section ${isVisible ? 'is-visible' : ''}`}
      ref={sectionRef}
    >

      <div className="container">

        <div className="second-grid">

          {secondData.map((item) => (

            <div
              className="second-card"
              key={item.id}
            >

              {/* IMAGE */}

              <img
                src={item.image}
                alt={item.title}
              />

              {/* OVERLAY */}

              <div className="second-overlay"></div>

              {/* CONTENT */}

              <div className="second-content">

                <span className="second-tag">
                  PREMIUM COLLECTION
                </span>

                <h2>
                  {item.title}
                </h2>

                <p>
                  {item.description}
                </p>

                <button>
                  {item.button}
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Second;