import React from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import FocusAreas from "./components/FocusAreas";
import SelectedWork from "./components/SelectedWork";
import Tools from "./components/Tools";
import Experience from "./components/Experience";
import Advisory from "./components/Advisory";
import Footer from "./components/Footer";
import "./index.scss";

function App() {
  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <FocusAreas />
        <SelectedWork />
        <Tools />
        <Experience />
        <Advisory />
      </main>
      <Footer />
    </div>
  );
}

export default App;
