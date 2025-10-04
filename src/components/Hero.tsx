// src/components/Hero.tsx
import React from "react";
import "./Hero.css";

const Hero: React.FC = () => {
  const scrollToContact = () => {
    document.getElementById("contacto")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToServices = () => {
    document
      .getElementById("servicios")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="inicio" className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <div className="hero-pattern"></div>
      </div>

      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Construimos tu <span className="hero-highlight">futuro</span>
          </h1>
          <p className="hero-subtitle">
            Somos expertos en proyectos de construcción innovadores y
            sostenibles. Tu hogar, nuestro compromiso.
          </p>

          <div className="hero-stats">
            <div className="hero-stat">
              <span className="hero-stat-number">15+</span>
              <span className="hero-stat-label">Años de experiencia</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">500+</span>
              <span className="hero-stat-label">Proyectos completados</span>
            </div>
            <div className="hero-stat">
              <span className="hero-stat-number">100%</span>
              <span className="hero-stat-label">Satisfacción garantizada</span>
            </div>
          </div>

          <div className="hero-actions">
            <button
              className="btn btn-primary hero-btn"
              onClick={scrollToContact}
            >
              <span>Contáctanos</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 17L17 7M17 7H7M17 7V17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="btn btn-outline hero-btn"
              onClick={scrollToServices}
            >
              Ver servicios
            </button>
          </div>
        </div>

        <div className="hero-image">
          <div className="hero-card">
            <div className="hero-card-content">
              <div className="hero-card-icon">🏗️</div>
              <h3>Proyectos innovadores</h3>
              <p>Tecnología de vanguardia para construcciones del futuro</p>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="hero-scroll-indicator">
          <span>Descubre más</span>
          <div className="hero-scroll-arrow">↓</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
