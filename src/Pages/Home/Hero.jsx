// Hero.jsx

import React from "react";
import "./Hero.css";

const HERO_IMAGE = "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop";

function Hero() {
  return (
    <section className="hero">

      {/* BACKGROUND IMAGE */}

      <div
        className="hero-bg-image"
        style={{ backgroundImage: `url(${HERO_IMAGE})` }}
      />

      {/* OVERLAY */}

      <div className="hero-overlay"></div>

      {/* CONTENT */}

      <div className="hero-content">

        <span className="hero-mini-title">
          PREMIUM FITNESS CLUB
        </span>

        <h1 className="hero-title">
          Train Like A
          <br />
          Champion
        </h1>

        <p className="hero-description">
          Elevate your fitness journey with elite coaching,
          premium equipment, powerful workouts, and a
          professional environment designed for champions.
        </p>

        {/* BUTTONS */}

        <div className="hero-buttons">

          <button className="btn-primary">
            Get Started
          </button>

          <button className="btn-secondary">
            Explore Programs
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;