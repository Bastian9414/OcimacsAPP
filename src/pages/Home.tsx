// src/pages/Home.tsx
import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import About from "../components/About";
import Contact from "../components/Contact";

const Home: React.FC = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <About />
      <Contact />
    </>
  );
};

export default Home;
