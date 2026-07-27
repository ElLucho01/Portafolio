import "./About.css";

import {
    FaLaptopCode,
    FaBrain,
    FaCode,
    FaMapMarkerAlt,
    FaBriefcase,
    FaEnvelope
} from "react-icons/fa";

function About() {

    return (

        <section id="sobre-mi" className="about">

            <div className="container">

                <div className="row align-items-center">

                    {/* Tarjeta de presentación */}

                    <div className="col-lg-4 mb-5 mb-lg-0">

                        <div className="profile-card">

                            <img
                                src="/images/profile.png"
                                alt="Luis San Martín"
                                className="profile-image"
                            />

                            <h3 className="profile-name">
                                Luis San Martín
                            </h3>

                            <p className="profile-role">
                                Ingeniero Civil en Informática
                            </p>

                            <hr />

                            <div className="profile-info">

                                <p>
                                    <FaMapMarkerAlt className="me-2" />
                                    Chile
                                </p>

                                <p>
                                    <FaBriefcase className="me-2" />
                                    Desarrollador Full Stack
                                </p>

                                <p>
                                    <FaEnvelope className="me-2" />
                                    luissanmartin0201@gmail.com
                                </p>

                            </div>

                            <div className="tech-stack">

                                <span>React</span>
                                <span>Spring Boot</span>
                                <span>Python</span>
                                <span>PostgreSQL</span>
                                <span>Java</span>
                                <span>Odoo</span>

                            </div>

                        </div>

                    </div>

                    {/* Contenido */}

                    <div className="col-lg-8">

                        <h2 className="section-title">
                            Sobre mí
                        </h2>

                        <p className="about-text">
                            Soy Ingeniero Civil en Informática apasionado por el desarrollo de software y la creación de soluciones tecnológicas que generen valor. Disfruto participar en todas las etapas del desarrollo de un proyecto, desde el análisis y diseño hasta la implementación y despliegue de aplicaciones.
                        </p>

                        <p className="about-text">
                            A lo largo de mi trayectoria he trabajado con tecnologías como React, Spring Boot, Python, PostgreSQL y Odoo, desarrollando aplicaciones web, sistemas empresariales y proyectos relacionados con inteligencia artificial. Mi objetivo es seguir creciendo profesionalmente, aprendiendo nuevas tecnologías y construyendo software de alta calidad.
                        </p>

                        {/* Cards */}

                        <div className="row g-4 mt-4">

                            <div className="col-md-4">

                                <div className="about-card">

                                    <FaLaptopCode className="about-icon" />

                                    <h3>Desarrollo Full Stack</h3>

                                    <p>
                                        Desarrollo de aplicaciones web modernas utilizando React, Spring Boot, PostgreSQL y otras tecnologías actuales.
                                    </p>

                                </div>

                            </div>

                            <div className="col-md-4">

                                <div className="about-card">

                                    <FaBrain className="about-icon" />

                                    <h3>Inteligencia Artificial</h3>

                                    <p>
                                        Desarrollo de soluciones con modelos de lenguaje, procesamiento de datos y aprendizaje automático.
                                    </p>

                                </div>

                            </div>

                            <div className="col-md-4">

                                <div className="about-card">

                                    <FaCode className="about-icon" />

                                    <h3>Desarrollo de Software</h3>

                                    <p>
                                        Diseño de software aplicando buenas prácticas, arquitectura limpia y código mantenible.
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default About;