import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLang, toCsPath, toEnPath, slash } from '../contexts/LanguageContext';

const SITE = 'https://www.antoninfigueroa.cz';

const DEFAULTS = {
  cs: {
    title: 'Antonín Figueroa — weby pro neziskovky, spolky a malé podniky',
    description:
      'Tvořím a spravuji weby pro neziskovky, spolky a malé podniky. Vývojář, spolutvůrce Nech mě růst a ochránce přírody. Cena vždy po domluvě.',
    locale: 'cs_CZ',
  },
  en: {
    title: 'Antonín Figueroa — websites for nonprofits, clubs and small businesses',
    description:
      'I build and maintain websites for nonprofits, clubs and small businesses. Developer, co-creator of Nech mě růst and nature conservationist. Price always by agreement.',
    locale: 'en_US',
  },
};

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href, hreflang) {
  const sel = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(sel);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    if (hreflang) el.setAttribute('hreflang', hreflang);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export default function Seo({ title, description, noindex = false, jsonLd }) {
  const { pathname } = useLocation();
  const { lang } = useLang();

  useEffect(() => {
    const copy = lang === 'cs' ? DEFAULTS.cs : DEFAULTS.en;
    const t = title || copy.title;
    const d = description || copy.description;
    const cs = toCsPath(pathname);
    const csUrl = SITE + slash(cs);
    const enUrl = SITE + slash(toEnPath(cs));
    const self = lang === 'en' ? enUrl : csUrl;

    document.title = t;
    setMeta('name', 'description', d);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
    setMeta('property', 'og:title', t);
    setMeta('property', 'og:description', d);
    setMeta('property', 'og:url', self);
    setMeta('property', 'og:locale', lang === 'en' ? DEFAULTS.en.locale : DEFAULTS.cs.locale);
    setMeta('name', 'twitter:title', t);
    setMeta('name', 'twitter:description', d);
    setLink('canonical', self);
    if (!noindex) {
      setLink('alternate', csUrl, 'cs');
      setLink('alternate', enUrl, 'en');
      setLink('alternate', csUrl, 'x-default');
    }
  }, [pathname, lang, title, description, noindex]);

  useEffect(() => {
    let el = document.head.querySelector('script[data-seo-ld]');
    if (!jsonLd) { el?.remove(); return undefined; }
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.setAttribute('data-seo-ld', '');
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(jsonLd);
    return () => el?.remove();
  }, [jsonLd]);

  return null;
}
