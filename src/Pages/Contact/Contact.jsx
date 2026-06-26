// Contact.jsx

import React, { useState } from "react";
import "./Contact.css";
import useReveal from "../../hooks/useReveal";
import {
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhoneAlt,
  FaInstagram,
  FaFacebookF,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

const infoCards = [
  {
    id: 1,
    icon: <FaMapMarkerAlt />,
    title: "Visit Us",
    line1: "Floor 12, Aura Tower",
    line2: "Dubai, UAE",
  },
  {
    id: 2,
    icon: <FaEnvelope />,
    title: "Email Us",
    line1: "support@repzo.com",
    line2: "sales@repzo.com",
  },
  {
    id: 3,
    icon: <FaPhoneAlt />,
    title: "Call Us",
    line1: "+971 4 000 1234",
    line2: "Mon – Sat, 9am – 6pm",
  },
];

function Contact() {
  const [infoRef, infoVisible] = useReveal(0.05);
  const [formRef, formVisible] = useReveal(0.05);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(form.email))
      newErrors.email = "Enter a valid email.";
    if (!form.subject.trim()) newErrors.subject = "Subject is required.";
    if (!form.message.trim()) newErrors.message = "Message cannot be empty.";
    return newErrors;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSent(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <div className="contact-page">

      {/* ── HERO ── */}
      <section className="contact-hero">
        <div className="contact-hero-overlay" />
        <div className="contact-hero-container">
          <span className="contact-hero-tag">GET IN TOUCH</span>
          <h1 className="contact-hero-title">Contact Repzo</h1>
          <p className="contact-hero-desc">
            Have a question, partnership idea, or just want to talk performance?
            Our team is ready to respond.
          </p>
        </div>
      </section>

      {/* ── INFO CARDS ── */}
      <section className={`contact-info-section ${infoVisible ? "is-visible" : ""}`} ref={infoRef}>
        <div className="contact-container">
          <div className="contact-info-grid">
            {infoCards.map((card) => (
              <div className="contact-info-card" key={card.id}>
                <div className="info-icon">{card.icon}</div>
                <h3>{card.title}</h3>
                <p>{card.line1}</p>
                <p>{card.line2}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FORM + SOCIAL SECTION ── */}
      <section className={`contact-form-section ${formVisible ? "is-visible" : ""}`} ref={formRef}>
        <div className="contact-container">
          <div className="contact-layout">

            {/* LEFT — FORM */}
            <div className="contact-form-wrapper">
              <span className="form-mini-label">SEND A MESSAGE</span>
              <h2 className="form-heading">We'd Love to Hear From You</h2>
              <p className="form-subtext">
                Fill in the form below and a member of the Repzo team will
                respond within 24 hours.
              </p>

              {sent && (
                <div className="success-banner" role="alert">
                  ✅ Message sent! We'll be in touch within 24 hours.
                </div>
              )}

              <form
                className="contact-form"
                onSubmit={handleSubmit}
                noValidate
              >
                {/* ROW 1 — Name + Email */}
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      placeholder="John Carter"
                      value={form.name}
                      onChange={handleChange}
                      className={errors.name ? "input-error" : ""}
                    />
                    {errors.name && (
                      <span className="field-error">{errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-email">Email Address</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      placeholder="john@example.com"
                      value={form.email}
                      onChange={handleChange}
                      className={errors.email ? "input-error" : ""}
                    />
                    {errors.email && (
                      <span className="field-error">{errors.email}</span>
                    )}
                  </div>
                </div>

                {/* ROW 2 — Subject */}
                <div className="form-group">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    placeholder="e.g. Partnership Inquiry"
                    value={form.subject}
                    onChange={handleChange}
                    className={errors.subject ? "input-error" : ""}
                  />
                  {errors.subject && (
                    <span className="field-error">{errors.subject}</span>
                  )}
                </div>

                {/* ROW 3 — Message */}
                <div className="form-group">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className={errors.message ? "input-error" : ""}
                  />
                  {errors.message && (
                    <span className="field-error">{errors.message}</span>
                  )}
                </div>

                <button type="submit" className="submit-btn" id="contact-submit">
                  Send Message
                </button>
              </form>
            </div>

            {/* RIGHT — DECORATIVE PANEL */}
            <div className="contact-side-panel">

              <div className="side-panel-inner">

                <div className="side-badge">REPZO COMMUNITY</div>

                <h3>Join the Elite Network</h3>
                <p>
                  Follow us for exclusive drops, training protocols,
                  and performance tips delivered straight to your feed.
                </p>

                <div className="side-socials">
                  <a
                    href="https://instagram.com"
                    className="social-pill"
                    target="_blank"
                    rel="noreferrer"
                    id="contact-instagram"
                    aria-label="Instagram"
                  >
                    <FaInstagram />
                    <span>Instagram</span>
                  </a>
                  <a
                    href="https://facebook.com"
                    className="social-pill"
                    target="_blank"
                    rel="noreferrer"
                    id="contact-facebook"
                    aria-label="Facebook"
                  >
                    <FaFacebookF />
                    <span>Facebook</span>
                  </a>
                  <a
                    href="https://twitter.com"
                    className="social-pill"
                    target="_blank"
                    rel="noreferrer"
                    id="contact-twitter"
                    aria-label="Twitter / X"
                  >
                    <FaXTwitter />
                    <span>Twitter / X</span>
                  </a>
                </div>

                <div className="side-stats">
                  <div className="side-stat">
                    <span className="side-stat-num">50K+</span>
                    <span className="side-stat-label">Happy Customers</span>
                  </div>
                  <div className="side-stat">
                    <span className="side-stat-num">24h</span>
                    <span className="side-stat-label">Response Time</span>
                  </div>
                  <div className="side-stat">
                    <span className="side-stat-num">98%</span>
                    <span className="side-stat-label">Satisfaction Rate</span>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default Contact;
