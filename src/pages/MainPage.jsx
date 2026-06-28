import React from 'react';
import Home from '../components/sections/Home';
import Stats from '../components/sections/Stats';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';
import ParticleBackground from '../components/layout/ParticleBackground';

const MainPage = () => {
  return (
    <main className="relative">
      <ParticleBackground />
      <div className="relative z-10">
        <Home />
        <Stats />
        <Skills />
        <Experience />
        <Certifications />
        <Contact />
      </div>
    </main>
  );
};

export default MainPage;
