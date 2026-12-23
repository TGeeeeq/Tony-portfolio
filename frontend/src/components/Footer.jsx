import React, { useMemo } from 'react';
import AFLogo from './AFLogo';
import { useLang } from '../contexts/LanguageContext';
import Clock from './Clock';
import { CONTACT, SEAM, UI_EXTRAS } from '../mock';

// Marauder's-map footsteps wandering towards Louka
function Footsteps() {
  const { steps, d } = useMemo(() => {
    const f = (x) => 40 + Math.sin(x / 140) * 16;
    const out = [];
    for (let i = 0; i < 18; i++) {
      const x = 40 + i * 46;
      const slope = (Math.cos(x / 140) * 16) / 140;
      const ang = (Math.atan(slope) * 180) / Math.PI + 90;
      const side = i % 2 ? 6 : -6;
      out.push({ x, y: f(x) + side, ang, delay: i * 0.3 });
    }
    const pts = Array.from({ length: 45 }, (_, i) => `${20 + i * 20},${f(20 + i * 20).toFixed(1)}`);
    return { steps: out, d: `M${pts.join(' L')}` };
  }, []);
  return (
    <svg viewBox="0 0 900 80" className="w-full h-16 md:h-20" aria-hidden="true">
      <path d={d} fill="none" stroke="#e6ece6" strokeOpacity="0.18" strokeDasharray="2 7" />
      {steps.map((s, i) => (
        <g key={i} className="footstep" style={{ animationDelay: `${s.delay}s` }} transform={`translate(${s.x} ${s.y}) rotate(${s.ang})`}>
          <ellipse cx="0" cy="-3" rx="3.6" ry="6" fill="#e6ece6" fillOpacity="0.8" />
          <ellipse cx="0" cy="6" rx="2.6" ry="3" fill="#e6ece6" fillOpacity="0.8" />
        </g>
      ))}
    </svg>
  );
}

const MODELS = [
  ['Realistic Animated Donkey, WildMesh_3D', 'https://sketchfab.com/3d-models/2b4086035df94d9e88fd0f18d34b3872'],
  ['Cow, Josué Boisvert', 'https://sketchfab.com/3d-models/99d333e3b4e4470a8d7d38436489c001'],
  ['Sheep, kenchoo', 'https://sketchfab.com/3d-models/08b05ae799d947f1a68c49b2d661eb53'],
];

export default function Footer() {
  const { t, lang } = useLang();
  const ux = UI_EXTRAS[lang] || UI_EXTRAS.cs;
  const s = SEAM[lang] || SEAM.cs;
  return (
    <footer className="on-carbon pb-24 min-[1400px]:pb-10" data-tone="carbon">
      <div className="wrap">
        <div className="rule pt-10 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-6 flex items-start gap-5">
            <AFLogo size={64} />
            <p className="h3 max-w-[14em]">{t.footer.tagline}</p>
          </div>
          <div className="md:col-span-3 small">
            <p className="soft">{t.contact.kicker}</p>
            <a className="link" href={`mailto:${CONTACT.email}`}>E-mail</a><br />
            <a className="link" href={CONTACT.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
          </div>
          <div className="md:col-span-3 small">
            <p className="soft">{s.where}</p>
            <p className="mt-2.5 tabular-nums">49°47′41.668″ N<br />15°23′25.923″ E<br />Louka</p>
            <Clock label={s.clock} />
          </div>
        </div>
        <div className="mt-8 opacity-70"><Footsteps /></div>
        <div className="mt-4 flex justify-between flex-wrap gap-x-10 gap-y-3 text-[14px] soft">
          <span>© {new Date().getFullYear()} Antonín Figueroa. {t.footer.rights}</span>
          <span>{ux.hint}</span>
        </div>
        <p className="mt-3 text-[13px] soft">
          {s.models}: {MODELS.map(([n, u], i) => <React.Fragment key={u}>{i ? '; ' : ''}<a className="underline underline-offset-2" href={u} target="_blank" rel="noreferrer">{n}</a></React.Fragment>)} (<a className="underline underline-offset-2" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>)
        </p>
      </div>
    </footer>
  );
}
