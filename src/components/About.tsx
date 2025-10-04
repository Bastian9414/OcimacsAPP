// src/components/About.tsx
import React from "react";
import "./About.css";

const About: React.FC = () => {
  const valores = [
    {
      titulo: "Calidad",
      descripcion:
        "Utilizamos los mejores materiales y técnicas de construcción",
      icono: "🏆",
    },
    {
      titulo: "Innovación",
      descripcion: "Tecnología de vanguardia para proyectos del futuro",
      icono: "💡",
    },
    {
      titulo: "Sostenibilidad",
      descripcion: "Construcciones eco-friendly que respetan el medio ambiente",
      icono: "🌍",
    },
    {
      titulo: "Confianza",
      descripcion: "Más de 15 años cumpliendo sueños y superando expectativas",
      icono: "🤝",
    },
  ];

  const estadisticas = [
    { numero: "15+", label: "Años de experiencia" },
    { numero: "500+", label: "Proyectos completados" },
    { numero: "50+", label: "Profesionales especializados" },
    { numero: "98%", label: "Clientes satisfechos" },
  ];

  return (
    <section id="nosotros" className="about-section">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">Sobre Nosotros</h2>
            <p className="about-description">
              En <strong>Constructora XYZ</strong> somos líderes en el sector de
              la construcción con más de 15 años de experiencia. Nuestro
              compromiso es entregar proyectos de alta calidad, sostenibles y
              con garantía, superando siempre las expectativas de nuestros
              clientes.
            </p>
            <p className="about-description">
              Nos especializamos en construcción residencial, comercial e
              industrial, utilizando las mejores prácticas y tecnologías más
              avanzadas del mercado. Cada proyecto es único y merece atención
              personalizada.
            </p>

            <div className="about-stats">
              {estadisticas.map((stat, index) => (
                <div key={index} className="stat-item">
                  <span className="stat-number">{stat.numero}</span>
                  <span className="stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-image">
            <div className="about-card">
              <div className="about-card-header">
                <h3>Nuestra Misión</h3>
              </div>
              <div className="about-card-content">
                <p>
                  Construir espacios que mejoren la calidad de vida de las
                  personas, utilizando tecnología innovadora y prácticas
                  sostenibles.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="valores-section">
          <h3 className="valores-title">Nuestros Valores</h3>
          <div className="valores-grid">
            {valores.map((valor, index) => (
              <div key={index} className="valor-card">
                <div className="valor-icon">{valor.icono}</div>
                <h4 className="valor-titulo">{valor.titulo}</h4>
                <p className="valor-descripcion">{valor.descripcion}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="about-cta">
          <h3>¿Quieres conocer más sobre nosotros?</h3>
          <p>
            Descarga nuestro portafolio y conoce algunos de nuestros proyectos
            más destacados
          </p>
          <button className="btn btn-primary">
            Descargar portafolio
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M21 15V19C21 19.5304 20.7893 20.0391 20.4142 20.4142C20.0391 20.7893 19.5304 21 19 21H5C4.46957 21 3.96086 20.7893 3.58579 20.4142C3.21071 20.0391 3 19.5304 3 19V15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M7 10L12 15L17 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 15V3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
