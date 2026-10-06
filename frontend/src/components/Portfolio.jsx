import React from 'react';
import Header from './Header';
import Hero from './Hero';
import InterestsBand from './InterestsBand';
import About from './About';
import Projects from './Projects';
import ServicesTeaser from './ServicesTeaser';
import Contact from './Contact';
import Footer from './Footer';
import Seo from './Seo';

export default function Portfolio() {
  return (
    <>
      <Seo />
      <Header />
      <main>
        <Hero />
        <InterestsBand />
        <About />
        <ServicesTeaser />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
