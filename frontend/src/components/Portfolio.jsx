import React from 'react';
import Header from './Header';
import Hero from './Hero';
import Interests from './Interests';
import About from './About';
import Projects from './Projects';
import ServicesTeaser from './ServicesTeaser';
import Contact from './Contact';
import Footer from './Footer';

export default function Portfolio() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Interests />
        <ServicesTeaser />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
