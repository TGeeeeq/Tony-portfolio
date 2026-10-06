import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { TRANSLATIONS } from '../mock';

const LanguageContext = createContext(null);

const EXTRA = ['ru', 'es'];

export const bare = (p) => (p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p);
export const slash = (p) => (p.endsWith('/') ? p : `${p}/`);

export const isEnPath = (p) => {
  const b = bare(p);
  return b === '/en' || b.startsWith('/en/');
};

export const isHomePath = (p) => ['/', '/en'].includes(bare(p));

export function toCsPath(p) {
  const b = bare(p);
  if (!isEnPath(b)) return b;
  const rest = b.slice(3) || '/';
  return rest === '/services' ? '/sluzby' : rest;
}

export function toEnPath(csPath) {
  const b = bare(csPath);
  if (b === '/') return '/en';
  if (b === '/sluzby') return '/en/services';
  return `/en${b}`;
}

export function LanguageProvider({ children }) {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();
  const [extra, setExtra] = useState(null);
  const onEn = isEnPath(pathname);
  const lang = onEn ? 'en' : extra || 'cs';

  useEffect(() => {
    try {
      const stored = localStorage.getItem('af.lang');
      if (EXTRA.includes(stored) && !isEnPath(window.location.pathname)) setExtra(stored);
    } catch { /* storage blocked */ }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('af.lang', lang); } catch { /* ignore */ }
  }, [lang]);

  const setLang = useCallback(
    (code) => {
      const cs = toCsPath(pathname);
      if (code === 'en') {
        setExtra(null);
        if (!onEn) navigate(slash(toEnPath(cs)) + search + hash);
        return;
      }
      setExtra(EXTRA.includes(code) ? code : null);
      if (onEn) navigate(slash(cs) + search + hash);
    },
    [pathname, search, hash, onEn, navigate]
  );

  const path = useCallback((csPath) => slash(lang === 'en' ? toEnPath(csPath) : bare(csPath)), [lang]);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.cs;
  return (
    <LanguageContext.Provider value={{ lang, setLang, t, path }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
