import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AFLogo from './AFLogo';
import { useLang } from '../contexts/LanguageContext';
import { SEAM } from '../mock';
import { fx } from '../lib/fx';
import { goTo } from '../lib/goto';

const LANGS = [
  { code: 'cs', label: 'CZ', name: 'Čeština' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'es', label: 'ES', name: 'Español' },
];

export default function Header() {
  const { lang, setLang, t } = useLang();
  const s = SEAM[lang] || SEAM.cs;
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const ref = useRef(null);
  const menuBtn = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();
  const onHome = location.pathname === '/';

  // The bar takes the tone of whatever section is underneath it. Over the hero
  // ("seam") Hero.jsx drives --hx itself, so the two halves follow the cut.
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      let tone = 'paper';
      document.querySelectorAll('[data-tone]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top <= 34 && r.bottom > 34 && r.left <= 0) tone = el.dataset.tone;
      });
      setSolid(tone !== 'seam');
      if (tone !== 'seam') ref.current?.style.setProperty('--hx', tone === 'carbon' ? '-20px' : '200vw');
    };
    const ask = () => { if (!raf) raf = requestAnimationFrame(read); };
    read();
    const late = setTimeout(read, 400);
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => { clearTimeout(late); cancelAnimationFrame(raf); window.removeEventListener('scroll', ask); window.removeEventListener('resize', ask); };
  }, [location.pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const root = document.documentElement;
    const app = document.getElementById('root');
    const back = menuBtn.current;
    root.style.overflow = 'hidden';
    app.inert = true;
    window.addEventListener('keydown', onKey);
    return () => {
      root.style.overflow = '';
      app.inert = false;
      window.removeEventListener('keydown', onKey);
      back?.focus({ preventScroll: true });
    };
  }, [open]);

  const items = [
    { id: 'about', label: t.nav.about, section: 'about' },
    { id: 'mission', label: t.nav.mission, section: 'mission' },
    { id: 'projects', label: t.nav.projects, section: 'projects' },
    { id: 'services', label: t.nav.services, to: '/sluzby' },
    { id: 'blog', label: t.nav.blog, to: '/blog' },
    { id: 'contact', label: t.nav.contact, section: 'contact' },
  ];

  const handleNav = (item) => {
    setOpen(false);
    if (item.to) { navigate(item.to); return; }
    const jump = () => goTo(item.section);
    if (onHome) setTimeout(jump, 20);
    else { navigate('/'); setTimeout(jump, 160); }
  };

  const goHome = (e) => {
    if (e?.detail === 3) fx('terminal');
    if (onHome) window.scrollTo({ top: 0, behavior: 'auto' });
    else navigate('/');
  };

  const langs = (tab) => LANGS.map((l) => (
    <button key={l.code} type="button" onClick={() => setLang(l.code)} aria-label={l.name} aria-pressed={lang === l.code} className={`lang-btn ${lang === l.code ? 'is-on' : ''}`} {...tab}>
      {l.label}
    </button>
  ));

  const bar = (twin) => {
    const tab = twin ? { tabIndex: -1 } : {};
    return (
      <div className={`bar ${twin ? 'bar-twin' : 'bar-day'}`} aria-hidden={twin || undefined}>
        <div className="wrap">
          <button type="button" onClick={goHome} className="brand" aria-label={`Antonín Figueroa, ${s.home}`} {...tab}>
            <AFLogo size={42} />
            <span>Antonín Figueroa</span>
          </button>
          <nav className="hidden lg:flex items-center" aria-label={twin ? undefined : s.menu}>
            {items.map((it) => (
              <button key={it.id} type="button" onClick={() => handleNav(it)} className={`nav-link ${it.to && location.pathname.startsWith(it.to) ? 'is-on' : ''}`} {...tab}>
                {it.label}
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-1">
            <div className="hidden sm:flex items-center">{langs(tab)}</div>
            <button ref={twin ? undefined : menuBtn} type="button" className="lg:hidden w-11 h-11 -mr-2 grid place-items-center" onClick={() => setOpen(true)} aria-label={s.menu} aria-expanded={open} {...tab}>
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <header id="site-header" ref={ref} className={`site-header ${solid ? 'solid' : ''}`}>
        {bar(false)}
        {bar(true)}
      </header>
      {open && createPortal(
        <div className="fixed inset-0 z-[98] on-carbon flex flex-col overflow-y-auto" role="dialog" aria-modal="true" aria-label={s.menu}>
          <div className="wrap w-full flex items-center justify-between h-[68px] shrink-0">
            <span className="brand"><AFLogo size={42} /> Antonín Figueroa</span>
            <button type="button" autoFocus onClick={() => setOpen(false)} aria-label={s.close} className="w-11 h-11 -mr-2 grid place-items-center"><X size={22} /></button>
          </div>
          <nav className="wrap w-full flex-1 flex flex-col justify-center py-8">
            {items.map((it) => (
              <button key={it.id} type="button" onClick={() => handleNav(it)} className="text-left py-2.5 sharp text-[2.1rem] leading-tight tracking-[-0.035em]">
                {it.label}
              </button>
            ))}
          </nav>
          <div className="wrap w-full pb-8 flex gap-2 -ml-2">{langs({})}</div>
        </div>,
        document.body
      )}
    </>
  );
}
