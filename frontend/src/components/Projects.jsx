import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, SEAM } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import SectionHead from './SectionHead';

function Links({ p, t }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-7">
      {p.website && <a className="link" href={p.website} target="_blank" rel="noreferrer">{t.projects.visit} <ArrowUpRight size={17} aria-hidden="true" /></a>}
      {p.instagramUrl && <a className="link" href={p.instagramUrl} target="_blank" rel="noreferrer" aria-label={`${p.name}, ${t.projects.ig}`}>{p.instagram.replace(/^@?/, '@')}</a>}
    </div>
  );
}

function Plate({ p, ratio }) {
  const inner = <img src={p.shot} alt="" width={1500} height={900} loading="lazy" decoding="async" />;
  if (!p.shot) {
    return (
      <div className="plate !grid place-items-center" style={{ aspectRatio: ratio, background: '#cfdcb4' }}>
        <img src={p.logo} alt="" loading="lazy" decoding="async" className="!w-[46%] !h-auto aspect-square rounded-full !object-center" style={{ clipPath: 'circle(47.5% at 50% 50%)' }} />
      </div>
    );
  }
  return <a className="plate" href={p.website} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true" style={{ aspectRatio: ratio }}>{inner}</a>;
}

function Meta({ p, lang }) {
  return <p className="small soft">{p.status[lang]}, {p.year.split(' ')[0]}</p>;
}

export default function Projects() {
  const { t, lang } = useLang();
  const [first, ...rest] = [PROJECTS[0], PROJECTS[2], PROJECTS[1]];
  return (
    <section id="projects" className="band on-paper" data-tone="paper">
      <div className="wrap">
        <SectionHead label={t.projects.kicker} glyph="♘" move="2. Nc3 Nc6" />
        <h2 className="h1 reveal">{t.projects.title}</h2>

        <article className="mt-12 md:mt-16 reveal">
          <Plate p={first} ratio="1500 / 760" />
          <div className="mt-7 grid lg:grid-cols-12 gap-x-14 gap-y-5">
            <div className="lg:col-span-5">
              <h3 className="h2">{first.name}</h3>
              <div className="mt-3"><Meta p={first} lang={lang} /></div>
            </div>
            <div className="lg:col-span-7">
              <p className="h3">{first.tagline[lang]}</p>
              <p className="soft mt-4 max-w-[38em]">{first.description[lang]}</p>
              <Links p={first} t={t} />
            </div>
          </div>
        </article>

        <div className="mt-20 md:mt-28 grid md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-20">
          {rest.map((p) => (
            <article key={p.id} className="reveal">
              <Plate p={p} ratio="1500 / 900" />
              <h3 className="h3 !text-[clamp(1.6rem,2.4vw,2.2rem)] mt-7">{p.name}</h3>
              <div className="mt-2"><Meta p={p} lang={lang} /></div>
              <p className="mt-5 font-[430] max-w-[32em]">{p.tagline[lang]}</p>
              <p className="soft mt-3 max-w-[34em]">{p.description[lang]}</p>
              <Links p={p} t={t} />
            </article>
          ))}
        </div>

        <div className="mt-16 rule pt-3">
          <Link to="/sluzby" className="link">{(SEAM[lang] || SEAM.cs).moreWork} <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
