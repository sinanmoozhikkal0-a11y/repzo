// Footer.jsx

import React from "react";
import "./Footer.css";

import {
  FaInstagram,
  FaFacebookF,
  FaXTwitter,
  FaArrowUp,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* TOP SECTION */}

        <div className="footer-top">

          <div className="footer-content">

            <span className="footer-tag">
              PREMIUM FITNESS STORE
            </span>

            <h1>
              Build Your
              <br />
              Strongest Version
            </h1>

            <p>
              Premium supplements, gym wear and equipment
              crafted for modern athletes and fitness lovers.
            </p>

            <div className="footer-buttons">

              <button className="primary-btn">
                Explore Collection
              </button>

              <button className="secondary-btn">
                Contact Us
              </button>

            </div>

          </div>

          {/* SCROLL BUTTON */}

          <button
            className="scroll-top-btn"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            <FaArrowUp />
          </button>

        </div>

        {/* FOOTER BOTTOM */}

        <div className="footer-bottom">

          <div className="footer-grid">

            {/* SHOP */}

            <div className="footer-column">

              <h4>Shop</h4>

              <a href="/">Whey Protein</a>
              <a href="/">Creatine</a>
              <a href="/">Gym Wear</a>
              <a href="/">Accessories</a>

            </div>

            {/* COMPANY */}

            <div className="footer-column">

              <h4>Company</h4>

              <a href="/">About</a>
              <a href="/">Collections</a>
              <a href="/">Support</a>
              <a href="/">Contact</a>

            </div>

            {/* SOCIAL */}

            <div className="footer-column">

              <h4>Follow Us</h4>

              <div className="social-icons">

                <a href="/">
                  <FaInstagram />
                </a>

                <a href="/">
                  <FaFacebookF />
                </a>

                <a href="/">
                  <FaXTwitter />
                </a>

              </div>

            </div>

          </div>

          {/* COPYRIGHT */}

          <div className="footer-copy">

            <p>
              © 2026 REPZO — All Rights Reserved
            </p>

            <div className="copy-links">

              <a href="/">Privacy</a>
              <a href="/">Terms</a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;