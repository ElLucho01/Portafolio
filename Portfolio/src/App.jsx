import './App.css'

import Navbar from "./components/Navbar/Navbar";
import MainView from "./components/Main/Main";
import About from "./components/About/About";

function App() {
  return (
    <>
      <Navbar />
      <MainView id="inicio" classname="inicio" />
      <About id="sobre-mi" classname="sobre-mi" />
    </>
  );
}

export default App;