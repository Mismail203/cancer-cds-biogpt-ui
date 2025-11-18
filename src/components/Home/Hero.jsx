import React from "react";
import hero from "../../images/hero.png";
import "../../styles/Home/hero.css";

export default function Hero() {
  return (
    <section className="hero-banner">
      <div className="hero-content">

        {/* LEFT — IMAGE */}
        <div className="hero-media">
          <img src={hero} alt="" className="hero-img" />
        </div>

        {/* RIGHT — TEXT */}
        <div className="hero-text">
          <h1>
            AI-Driven Clinical Decision Support <br />
            <span className="highlight">Powered by BioGPT</span>
          </h1>
          <p>
            Real-time interpretation of genomic variants, clinical notes,
            and biomedical evidence to support personalised cancer therapy
            decisions.
          </p>

          <div className="hero-actions">
            <a href="/register" className="hero-btn hero-btn-primary">Get Started</a>
            <a href="/about" className="hero-btn hero-btn-ghost">Learn More</a>
          </div>
        </div>

      </div>
    </section>
  );
}
