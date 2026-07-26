import './App.css'

import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <section id="inicio" className="section hero-section"></section>

      <section id="about" className="section about-section"></section>

      <section id="skills" className="section skills-section"></section>

      <section id="projects" className="section projects-section"></section>

      <section id="contact" className="section contact-section"></section>
    </>
  );
}

export default App;