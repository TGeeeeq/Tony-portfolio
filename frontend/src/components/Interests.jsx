import React, { useState } from 'react';
import { CABINET, INTERESTS, UI_EXTRAS } from '../mock';
import { useLang } from '../contexts/LanguageContext';
import { fx } from '../lib/fx';
import { riddim, sfx } from '../lib/riddim';
import { dealCards } from '../lib/commands';
import SectionHead from './SectionHead';
import KnightsTour from './KnightsTour';
import VinylPlayer from './VinylPlayer';

const Chip = ({ children, ...p }) => <button type="button" className="chip-btn" {...p}>{children}</button>;

const MUSIC = ['ska', 'reggae'];

const SPELLS = [
  ['Lumos', () => fx('lumos')],
  ['Nox', () => fx('nox')],
  ['Wingardium Leviosa', () => fx('leviosa')],
  ['Expelliarmus', () => fx('expelliarmus')],
];

function Poker({ again, hands }) {
  const [deal, setDeal] = useState(() => ({ ...dealCards(), n: 0 }));
  return (
    <>
      <div className="flex gap-1.5 sm:gap-2.5" key={deal.n}>
        {deal.hand.map((c, i) => (
          <div key={i} style={{ '--i': i }} className={`card-face ${'♥♦'.includes(c.s) ? 'red' : ''}`}>
            <span>{c.r}<br /><span className="glyph">{c.s}</span></span>
            <span aria-hidden="true">{c.r}<br /><span className="glyph">{c.s}</span></span>
          </div>
        ))}
      </div>
      <p aria-live="polite">{hands[deal.rank]}</p>
      <Chip onClick={() => setDeal((d) => ({ ...dealCards(), n: d.n + 1 }))}>{again}</Chip>
    </>
  );
}

function RedDwarf({ c }) {
  const [q, setQ] = useState(-1);
  return (
    <>
      <p className="h3 sharp text-center max-w-[20em] min-h-[4.8em] flex items-center" aria-live="polite">{q < 0 ? c[0] : c[3][q % c[3].length]}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <Chip onClick={() => setQ((v) => v + 1)}>{c[1]}</Chip>
        <Chip onClick={() => { fx('redalert'); sfx('alert'); }}>{c[2]}</Chip>
      </div>
    </>
  );
}

function Stage({ id, lang }) {
  const c = (CABINET[lang] || CABINET.cs)[id];
  const night = (on) => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setTimeout(() => fx(on ? 'nox' : 'lumos'), 700);
  };
  const Note = <p className="soft text-center max-w-[26em]">{c[0]}</p>;
  switch (id) {
    case 'nature':
      return (
        <>
          <p className="h3 sharp text-center max-w-[16em]">{c[0]}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <Chip onClick={() => night(true)}>{c[1]}</Chip>
            <Chip onClick={() => night(false)}>{c[2]}</Chip>
          </div>
        </>
      );
    case 'code':
      return (
        <>
          <p className="mono text-[clamp(1.1rem,3vw,1.6rem)]">guest@louka:~$ help<span className="term-caret">_</span></p>
          {Note}
          <Chip onClick={() => fx('terminal')}>{c[1]}</Chip>
        </>
      );
    case 'chess': return <><KnightsTour />{Note}</>;
    case 'poker': return <><Poker again={c[1]} hands={c[2]} />{Note}</>;
    case 'games':
      return (
        <>
          <img src="/media/loukarun-logo.png" alt="Louka Run" loading="lazy" className="w-36 h-36 object-contain rounded-[18%]" />
          {Note}
          <div className="flex flex-wrap justify-center gap-2">
            <a className="chip-btn inline-flex items-center" href="https://www.nechmerust.org/loukarun" target="_blank" rel="noreferrer">{c[1]}</a>
            <Chip onClick={() => fx('konami')}>{c[2]}: ↑↑↓↓←→←→BA</Chip>
          </div>
        </>
      );
    case 'hp':
      return (
        <>
          <div className="flex flex-wrap justify-center gap-2.5 max-w-[26em]">{SPELLS.map(([n, f]) => <Chip key={n} onClick={f}>{n}</Chip>)}</div>
          {Note}
        </>
      );
    case 'rd': return <RedDwarf c={c} />;
    default: return <><VinylPlayer lang={lang} />{Note}</>;
  }
}

// The things I love, as a list where every line is playable
export default function Interests() {
  const { lang } = useLang();
  const ux = UI_EXTRAS[lang] || UI_EXTRAS.cs;
  const [on, setOn] = useState('chess');
  return (
    <section id="interests" className="band" style={{ background: 'var(--paper-2)', '--line': 'rgba(19,26,21,0.18)', '--soft': 'rgba(19,26,21,0.72)' }} data-tone="paper">
      <div className="wrap">
        <SectionHead label={ux.interests} glyph="♗" move="3. Bc4 Bc5" />
        <div className="grid lg:grid-cols-12 gap-x-14 gap-y-10 items-start">
          <ul className="lg:col-span-5 reveal">
            {INTERESTS.map((it) => (
              <li key={it.id}>
                <button type="button" className={`pick ${on === it.id ? 'is-on' : ''}`} aria-pressed={on === it.id} aria-controls="cabinet" onClick={() => {
                  if (MUSIC.includes(on) && !MUSIC.includes(it.id)) riddim.stop();
                  setOn(it.id);
                  if (window.innerWidth < 1024) setTimeout(() => document.getElementById('cabinet')?.scrollIntoView({ behavior: 'auto', block: 'center' }), 60);
                }}>
                  {it[lang] || it.cs}
                </button>
              </li>
            ))}
          </ul>
          <div id="cabinet" className="lg:col-span-7 cabinet on-carbon lg:sticky lg:top-24 w-full" key={on}>
            <Stage id={on} lang={lang} />
          </div>
        </div>
      </div>
    </section>
  );
}
