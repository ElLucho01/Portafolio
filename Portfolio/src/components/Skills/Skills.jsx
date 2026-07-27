import "./Skills.css";

import {
    FaReact,
    FaPython,
    FaJava,
    FaGitAlt,
    FaDocker,
    FaLinux,
    FaHtml5,
    FaCss3Alt,
    FaJs
} from "react-icons/fa";

import {
    SiSpringboot,
    SiPostgresql,
    SiMysql,
    SiFlask,
    SiOdoo,
    SiUnity,
    SiJira,
    SiTensorflow
} from "react-icons/si";

function Skills() {

    return (

        <section id="habilidades" className="skills">

            <div className="container">

                <h2 className="section-title text-center">
                    Habilidades
                </h2>

                <p className="skills-description text-center">
                    Tecnologías y herramientas que utilizo para desarrollar
                    aplicaciones web, software empresarial e inteligencia artificial.
                </p>

                {/* ========================= */}
                {/* Tecnologías principales */}
                {/* ========================= */}

                <div className="skill-section">

                    <h3>Tecnologías principales</h3>

                    <div className="skill-grid">

                        <div className="skill-item">
                            <FaReact />
                            <span>React</span>
                        </div>

                        <div className="skill-item">
                            <SiSpringboot />
                            <span>Spring Boot</span>
                        </div>

                        <div className="skill-item">
                            <FaPython />
                            <span>Python</span>
                        </div>

                        <div className="skill-item">
                            <SiPostgresql />
                            <span>PostgreSQL</span>
                        </div>

                    </div>

                </div>

                {/* ========================= */}
                {/* Experiencia profesional */}
                {/* ========================= */}

                <div className="skill-section">

                    <h3>Experiencia profesional</h3>

                    <div className="skill-grid">

                        <div className="skill-item">
                            <FaJava />
                            <span>Java</span>
                        </div>

                        <div className="skill-item">
                            <SiFlask />
                            <span>Flask</span>
                        </div>

                        <div className="skill-item">
                            <SiOdoo />
                            <span>Odoo</span>
                        </div>

                        <div className="skill-item">
                            <FaGitAlt />
                            <span>Git</span>
                        </div>

                        <div className="skill-item">
                            <FaDocker />
                            <span>Docker</span>
                        </div>

                        <div className="skill-item">
                            <SiJira />
                            <span>Jira</span>
                        </div>

                    </div>

                </div>

                {/* ========================= */}
                {/* Conocimientos adicionales */}
                {/* ========================= */}

                <div className="skill-section">

                    <h3>Conocimientos adicionales</h3>

                    <div className="skill-grid">

                        <div className="skill-item">
                            <FaHtml5 />
                            <span>HTML5</span>
                        </div>

                        <div className="skill-item">
                            <FaCss3Alt />
                            <span>CSS3</span>
                        </div>

                        <div className="skill-item">
                            <FaJs />
                            <span>JavaScript</span>
                        </div>

                        <div className="skill-item">
                            <SiMysql />
                            <span>MySQL</span>
                        </div>

                        <div className="skill-item">
                            <FaLinux />
                            <span>Linux</span>
                        </div>

                        <div className="skill-item">
                            <SiUnity />
                            <span>Unity</span>
                        </div>

                        <div className="skill-item">
                            <SiTensorflow />
                            <span>TensorFlow</span>
                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Skills;