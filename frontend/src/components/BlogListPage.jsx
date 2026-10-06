import React from 'react';
import Header from './Header';
import BlogList from './BlogList';
import Footer from './Footer';
import Seo from './Seo';
import { useLang } from '../contexts/LanguageContext';

const SEO = {
  cs: { title: 'Zápisky — blog Antonína Figueroa', description: 'Pomalé poznámky o nástrojích, životě se zvířaty a spojení přírody s kódem.' },
  en: { title: 'Notes — blog by Antonín Figueroa', description: 'Slow notes on tools, life with animals and joining nature with code.' },
};

export default function BlogListPage() {
  const { lang } = useLang();
  return (
    <>
      <Seo {...(lang === 'cs' ? SEO.cs : SEO.en)} />
      <Header />
      <main>
        <BlogList />
      </main>
      <Footer />
    </>
  );
}
