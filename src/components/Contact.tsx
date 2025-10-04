// src/components/Contact.tsx
import React, { useState } from "react";
import "./Contact.css";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    proyecto: "",
    mensaje: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simular envío de formulario
    await new Promise((resolve) => setTimeout(resolve, 2000));

    alert("¡Gracias por tu mensaje! Te contactaremos pronto.");
    setFormData({
      nombre: "",
      email: "",
      telefono: "",
      proyecto: "",
      mensaje: "",
    });
    setIsSubmitting(false);
  };

  const contactInfo = [
    {
      icono: "📍",
      titulo: "Dirección",
      contenido: "Av. Principal 123, Ciudad, País",
      link: "https://maps.google.com",
    },
    {
      icono: "📞",
      titulo: "Teléfono",
      contenido: "+1 (555) 123-4567",
      link: "tel:+15551234567",
    },
    {
      icono: "📧",
      titulo: "Email",
      contenido: "info@constructoraxyz.com",
      link: "mailto:info@constructoraxyz.com",
    },
    {
      icono: "🕒",
      titulo: "Horarios",
      contenido: "Lun - Vie: 8:00 - 18:00",
      link: null,
    },
  ];

  return (
    <section id="contacto" className="contact-section">
      <div className="container">
        <div className="contact-header">
          <h2 className="contact-title">Contáctanos</h2>
          <p className="contact-subtitle">
            ¿Tienes un proyecto en mente? Nos encantaría escucharte y ayudarte a
            hacerlo realidad
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info">
            <div className="contact-info-card">
              <h3>Información de Contacto</h3>
              <p>
                Estamos aquí para ayudarte con tu proyecto. Contáctanos a través
                de cualquiera de estos medios.
              </p>

              <div className="contact-methods">
                {contactInfo.map((info, index) => (
                  <div key={index} className="contact-method">
                    <div className="contact-method-icon">{info.icono}</div>
                    <div className="contact-method-content">
                      <h4>{info.titulo}</h4>
                      {info.link ? (
                        <a
                          href={info.link}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {info.contenido}
                        </a>
                      ) : (
                        <span>{info.contenido}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-social">
                <h4>Síguenos en:</h4>
                <div className="social-links">
                  <a href="#" className="social-link">
                    Facebook
                  </a>
                  <a href="#" className="social-link">
                    Instagram
                  </a>
                  <a href="#" className="social-link">
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-container">
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Solicita una Cotización</h3>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="nombre">Nombre completo *</label>
                  <input
                    type="text"
                    id="nombre"
                    name="nombre"
                    value={formData.nombre}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Correo electrónico *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="telefono">Teléfono</label>
                  <input
                    type="tel"
                    id="telefono"
                    name="telefono"
                    value={formData.telefono}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="proyecto">Tipo de proyecto</label>
                  <select
                    id="proyecto"
                    name="proyecto"
                    value={formData.proyecto}
                    onChange={handleChange}
                    className="form-input"
                  >
                    <option value="">Selecciona una opción</option>
                    <option value="vivienda">Construcción de vivienda</option>
                    <option value="comercial">Obra comercial</option>
                    <option value="remodelacion">Remodelación</option>
                    <option value="consultoria">Consultoría</option>
                    <option value="otro">Otro</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="mensaje">Cuéntanos sobre tu proyecto *</label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={formData.mensaje}
                  onChange={handleChange}
                  className="form-input form-textarea"
                  rows={5}
                  placeholder="Describe tu proyecto, presupuesto estimado, ubicación, fechas..."
                  required
                ></textarea>
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact-submit ${
                  isSubmitting ? "loading" : ""
                }`}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    Enviando...
                  </>
                ) : (
                  <>
                    Enviar solicitud
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M22 2L11 13"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M22 2L15 22L11 13L2 9L22 2Z"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </>
                )}
              </button>

              <p className="form-note">
                * Campos obligatorios. Nos pondremos en contacto contigo en
                menos de 24 horas.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
