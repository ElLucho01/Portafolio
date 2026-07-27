import "./Projects.css";

import {
    FaGithub,
    FaExternalLinkAlt
} from "react-icons/fa";

import projects from "../data/projects.js";

function Projects() {

    return (

        <section id="proyectos" className="projects">

            <div className="container">

                <div className="text-center mb-5">

                    <h2 className="section-title">
                        Proyectos
                    </h2>

                    <p className="projects-description">
                        Algunos de los proyectos en los que he trabajado,
                        abarcando desarrollo web, inteligencia artificial,
                        software empresarial y videojuegos.
                    </p>

                </div>

                <div className="row g-4">

                    {projects.map((project) => (

                        <div
                            className="col-lg-6"
                            key={project.id}
                        >

                            <div className="project-card">

                                {/* Imagen */}

                                <div className="project-image-container">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="project-image"
                                    />

                                    <div className="project-overlay">

                                        <FaExternalLinkAlt className="overlay-icon" />

                                        <span>Ver proyecto</span>

                                    </div>

                                </div>

                                {/* Contenido */}

                                <div className="project-content">

                                    <h3 className="project-title">
                                        {project.title}
                                    </h3>

                                    <p className="project-description">
                                        {project.description}
                                    </p>

                                    <div className="project-technologies">

                                        {project.technologies.map((tech, index) => (

                                            <span
                                                key={index}
                                                className="technology-badge"
                                            >
                                                {tech}
                                            </span>

                                        ))}

                                    </div>

                                    <div className="project-buttons">

                                        {project.github && (

                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-outline-light"
                                            >
                                                <FaGithub className="me-2" />
                                                GitHub
                                            </a>

                                        )}

                                        {project.demo && (

                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="btn btn-primary"
                                            >
                                                <FaExternalLinkAlt className="me-2" />
                                                Demo
                                            </a>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    );

}

export default Projects;