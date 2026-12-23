import React from 'react';
import { useLang } from '../contexts/LanguageContext';
import { SEAM } from '../mock';
import SectionHead from './SectionHead';
import TwinPortrait from './TwinPortrait';

export default function About() {
  const { t, lang } = useLang();
  const [nature, code] = t.mission.title.split('\n');
  const [p1, p2, p3] = t.mission.pillars;
  return (
    <>
      <section id="about" className="band on-paper" data-tone="paper">
        <div className="wrap">
          <SectionHead label={t.about.kicker} glyph="♙" move="1. e4 e5" />
          <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12 items-center">
            <div className="lg:col-span-6 reveal"><TwinPortrait alt={(SEAM[lang] || SEAM.cs).portrait} /></div>
            <div className="lg:col-span-6 reveal">
              <h2 className="h2">{t.about.title}</h2>
              <p className="lead mt-8">{t.about.p1}</p>
              <p className="lead mt-5">{t.about.p2}</p>
              <p className="h3 mt-9 max-w-[24em]">{t.about.p3}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="mission" className="split" data-tone="paper" aria-label={t.mission.kicker}>
        <div className="split-half split-day">
          <h2 className="h2 reveal">{nature}</h2>
          <div className="mt-12 md:mt-20 grid sm:grid-cols-2 gap-10 reveal">
            {[p1, p2].map((p) => (
              <div key={p.title} className="rule pt-4">
                <h3 className="h3">{p.title}</h3>
                <p className="soft mt-3 max-w-[22em]">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="split-half on-carbon" data-tone="carbon">
          <h2 className="h2 reveal">{code}</h2>
          <div className="mt-12 md:mt-20 grid sm:grid-cols-2 gap-10 reveal">
            <div className="rule pt-4">
              <h3 className="h3">{p3.title}</h3>
              <p className="soft mt-3 max-w-[22em]">{p3.text}</p>
            </div>
            <p className="rule pt-4 soft max-w-[26em]">{t.mission.body}</p>
          </div>
        </div>
      </section>
    </>
  );
}
