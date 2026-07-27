import './App.css'

import Navbar from "./components/Navbar/Navbar";
import MainView from "./components/Main/Main";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Projects from "./components/Projects/projects.jsx";
import Contact from "./components/Contacto/Contact";

function App() {
  return (
    <>
      <Navbar />
      <MainView id="inicio" classname="inicio" />
      <About id="sobre-mi" classname="sobre-mi" />
      <Skills id="skills" classname="skills" />
      <Projects id="projects" classname="projects" />
      <Contact id="contacto" classname="contact" />
    </>
  );
}

export default App;