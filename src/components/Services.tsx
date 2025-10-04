// src/components/Services.tsx
import React from "react";
import "./Services.css";

const Services: React.FC = () => {
  const servicios = [
    {
      titulo: "Construcción de Viviendas",
      descripcion:
        "Casas modernas y seguras adaptadas a tus necesidades y presupuesto.",
      icono: "🏠",
      caracteristicas: [
        "Diseño personalizado",
        "Materiales de calidad",
        "Garantía extendida",
      ],
    },
    {
      titulo: "Obras Comerciales",
      descripcion:
        "Diseño y ejecución de proyectos empresariales con estándares profesionales.",
      icono: "🏢",
      caracteristicas: [
        "Proyectos corporativos",
        "Entrega puntual",
        "Certificaciones",
      ],
    },
    {
      titulo: "Remodelaciones",
      descripcion:
        "Transformamos tus espacios existentes con calidad y eficiencia.",
      icono: "🔨",
      caracteristicas: [
        "Renovación completa",
        "Diseño interior",
        "Optimización espacial",
      ],
    },
    {
      titulo: "Instalaciones Especializadas",
      descripcion:
        "Sistemas eléctricos, plomería y climatización para tu proyecto.",
      icono: "⚡",
      caracteristicas: [
        "Sistemas modernos",
        "Eficiencia energética",
        "Mantenimiento incluido",
      ],
    },
    {
      titulo: "Consultoría Técnica",
      descripcion:
        "Asesoramiento profesional para planificar y ejecutar tu proyecto.",
      icono: "📋",
      caracteristicas: [
        "Análisis de viabilidad",
        "Presupuestos detallados",
        "Gestión de permisos",
      ],
    },
    {
      titulo: "Construcción Sostenible",
      descripcion:
        "Proyectos ecológicos con tecnologías verdes y materiales sustentables.",
      icono: "🌱",
      caracteristicas: [
        "Materiales eco-friendly",
        "Ahorro energético",
        "Certificación verde",
      ],
    },
  ];

  return (
    <section id="servicios" className="services-section">
      <div className="container">
        <div className="services-header">
          <h2 className="services-title">Nuestros Servicios</h2>
          <p className="services-subtitle">
            Ofrecemos soluciones integrales para todos tus proyectos de
            construcción
          </p>
        </div>

        <div className="services-grid">
          {servicios.map((servicio, index) => (
            <div key={index} className="service-card">
              <div className="service-icon">{servicio.icono}</div>
              <div className="service-content">
                <h3 className="service-title">{servicio.titulo}</h3>
                <p className="service-description">{servicio.descripcion}</p>

                <ul className="service-features">
                  {servicio.caracteristicas.map((caracteristica, idx) => (
                    <li key={idx} className="service-feature">
                      <span className="feature-check">✓</span>
                      {caracteristica}
                    </li>
                  ))}
                </ul>

                <button className="service-btn">
                  Más información
                  <svg
                    width="16"
                    height="16"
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
              </div>
            </div>
          ))}
        </div>

        <div className="services-cta">
          <h3>¿No encuentras lo que necesitas?</h3>
          <p>Contáctanos para proyectos personalizados y soluciones a medida</p>
          <button className="btn btn-secondary">Consulta personalizada</button>
        </div>
      </div>
    </section>
  );
};

export default Services;
