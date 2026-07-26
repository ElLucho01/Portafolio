import "./Main.css";

import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function MainView() {
    return (
        <main id="inicio" className="main">
            <div className="container">
                <div className="row align-items-center">

                    <div className="col-lg-6">

                        <span className="main-subtitle">
                            Hola, soy
                        </span>

                        <h1 className="main-title">
                            Luis San Martín Avendaño
                        </h1>

                        <h2 className="main-job">
                            Desarrollador Full-Stack
                        </h2>

                        <p className="main-description">
                            Ingeniero Civil en Informática,
                            apasionado por el desarrollo de software,
                            inteligencia artificial y tecnologías web.
                        </p>

                        <div className="main-social">

                            <a
                                href="https://github.com/ElLucho01"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="GitHub"
                            >
                                <FaGithub />
                            </a>

                            <a
                                href="https://www.linkedin.com/in/luis-san-martin-562994255/"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FaLinkedin />
                            </a>

                            <a
                                href="mailto:luissanmartin0201@gmail.com"
                                aria-label="Correo electrónico"
                            >
                                <FaEnvelope />
                            </a>

                        </div>

                    </div>

                    <div className="col-lg-6 text-center">

                        <img
                            src="/images/image.png"
                            alt="Foto de perfil"
                            className="main-image"
                        />

                    </div>

                </div>
            </div>
        </main>
    );
}

export default MainView;