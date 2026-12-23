import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES_TEASER } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import SectionHead from './SectionHead';

export default function ServicesTeaser() {
  const { t, lang } = useLang();
  const st = SERVICES_TEASER[lang];
  const p = t.pricing;
  const rows = [
    [p.services['sprava-webu'], p.kindPausal],
    [p.services['tvorba-webu'], p.kindProject],
    [p.services['technicke-prace'], p.kindHourly],
  ];
  return (
    <section id="services" className="band on-paper" data-tone="paper">
      <div className="wrap">
        <SectionHead label={st.kicker} glyph="♕" move="4. Qh5 Nf6" />
        <div className="grid lg:grid-cols-12 gap-x-14 gap-y-12">
          <div className="lg:col-span-5 reveal">
            <h2 className="h2">{st.title}</h2>
            <p className="lead mt-6">{st.subtitle}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/sluzby" className="btn btn-solid">{st.cta}</Link>
              <span className="small soft">{p.freeConsult}</span>
            </div>
          </div>
          <div className="lg:col-span-7 reveal">
            {rows.map(([s, kind]) => (
              <div key={s.title} className="rule py-6 grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-1">
                <h3 className="h3">{s.title}</h3>
                <span className="small soft sm:pt-1.5">{kind}</span>
                <p className="soft max-w-[34em]">{s.description}</p>
              </div>
            ))}
            {st.paymentNote && <p className="rule pt-6 small soft max-w-[44em]">{st.paymentNote}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
