import "./Contact.css";

import {
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaFileDownload,
    FaMapMarkerAlt
} from "react-icons/fa";

function Contact() {

    return (

        <section id="contacto" className="contact">

            <div className="container">

                <div className="text-center">

                    <h2 className="section-title">
                        Contacto
                    </h2>

                    <p className="contact-description">
                        Actualmente me encuentro disponible para nuevas
                        oportunidades profesionales y proyectos de desarrollo
                        Full Stack.
                    </p>

                </div>

                <div className="contact-card">

                    <FaEnvelope className="contact-icon" />

                    <h3>
                        ¿Trabajamos juntos?
                    </h3>

                    <p>
                        Si deseas ponerte en contacto conmigo puedes escribirme
                        por correo o visitar mis perfiles profesionales.
                    </p>

                    <a
                        href="mailto:correo@correo.com"
                        className="email"
                    >
                        correo@correo.com
                    </a>

                    <div className="contact-buttons">

                        <a
                            href="https://github.com/tuusuario"
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-outline-light"
                        >
                            <FaGithub className="me-2" />
                            GitHub
                        </a>

                        <a
                            href="https://linkedin.com/in/tuusuario"
                            target="_blank"
                            rel="noreferrer"
                            className="btn btn-primary"
                        >
                            <FaLinkedin className="me-2" />
                            LinkedIn
                        </a>

                        <a
                            href="/CV.pdf"
                            download
                            className="btn btn-success"
                        >
                            <FaFileDownload className="me-2" />
                            Descargar CV
                        </a>

                    </div>

                    <div className="location">

                        <FaMapMarkerAlt />

                        <span>Chile</span>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Contact;