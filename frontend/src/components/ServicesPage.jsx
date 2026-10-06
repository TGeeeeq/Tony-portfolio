import React, { useEffect } from 'react';
import Header from './Header';
import Services from './Services';
import Footer from './Footer';
import Seo from './Seo';
import { useLang } from '../contexts/LanguageContext';

const SEO = {
  cs: {
    title: 'Služby — tvorba a správa webů pro neziskovky a malé podniky | Antonín Figueroa',
    description: 'Tvorba webu od návrhu po spuštění, správa, hosting, doména, e-mail i obsah na jednom místě. Pro neziskovky, spolky a malé podniky. Cena po domluvě, platba i výměnným obchodem.',
  },
  en: {
    title: 'Services — website design and care for nonprofits and small businesses | Antonín Figueroa',
    description: 'Website design, care, hosting, domain, email and content in one place. For nonprofits, clubs and small businesses. Price by agreement, barter welcome.',
  },
};

export default function ServicesPage() {
  const { lang } = useLang();
  // Always land at top when opening the services page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <>
      <Seo {...(lang === 'cs' ? SEO.cs : SEO.en)} />
      <Header />
      <main>
        <Services />
      </main>
      <Footer />
    </>
  );
}
