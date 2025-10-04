// src/components/Navbar.tsx
import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
      <div className="navbar-container">
        <div className="navbar-brand">
          <h1>🏗️ Ocimacs Services</h1>
        </div>

        <ul
          className={`navbar-menu ${
            isMobileMenuOpen ? "navbar-menu-open" : ""
          }`}
        >
          <li className="navbar-item">
            <a href="#inicio" className="navbar-link" onClick={closeMobileMenu}>
              Inicio
            </a>
          </li>
          <li className="navbar-item">
            <a
              href="#servicios"
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Servicios
            </a>
          </li>
          <li className="navbar-item">
            <a
              href="#nosotros"
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Nosotros
            </a>
          </li>
          <li className="navbar-item">
            <a
              href="#contacto"
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Contacto
            </a>
          </li>
          <li className="navbar-item">
            <a
              href="#ferreteria"
              className="navbar-link"
              onClick={closeMobileMenu}
            >
              Ferreteria
            </a>
          </li>
        </ul>

        <button
          className={`navbar-toggle ${
            isMobileMenuOpen ? "navbar-toggle-open" : ""
          }`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
