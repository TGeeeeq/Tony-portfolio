import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Starbug from './Starbug';
import { UI_EXTRAS } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import { fx } from '../lib/fx';

export default function NotFound() {
  const { lang } = useLang();
  const ux = UI_EXTRAS[lang] || UI_EXTRAS.cs;
  return (
    <>
      <Header />
      <main>
        <section className="on-carbon relative min-h-[92svh] pt-32 pb-20 overflow-hidden" data-tone="carbon">
          <Starbug />
          <div className="pointer-events-none absolute right-[-12vw] top-[16%] w-[44vw] aspect-square rounded-full bg-[#d8452c]" aria-hidden="true" />
          <div className="wrap relative">
            <p className="sharp glitch-text text-[30vw] md:text-[17rem] leading-[0.85] tracking-[-0.07em] font-[350] select-none" aria-hidden="true">404</p>
            <p className="small mt-8">{ux.nfKicker}</p>
            <h1 className="h2 mt-3">{ux.nfTitle}</h1>
            <p className="lead mt-6">{ux.nfText}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/" className="btn bg-[#e6ece6] text-[#0b0f0e] hover:bg-white">{ux.nfBack}</Link>
              <button type="button" onClick={() => fx('terminal')} className="btn btn-line">{ux.term}</button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
