import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Portfolio from './components/Portfolio';
import CookieConsent from './components/CookieConsent';
import { whenQuiet } from './lib/quiet';
import './lib/early';
// Vedlejší routy načítáme líně, ať homepage nestahuje jejich kód
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const BlogListPage = lazy(() => import('./components/BlogListPage'));
const BlogPostPage = lazy(() => import('./components/BlogPostPage'));
// Volitelné: když se nestáhne, web musí běžet dál
const Extras = lazy(() => import('./components/Extras').catch(() => ({ default: () => null })));
const NotFound = lazy(() => import('./components/NotFound'));

// Při každé změně URL se stránka vyroluje nahoru
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

// Scroll-reveal; restartuje se při každé navigaci
function useReveal() {
  const { pathname } = useLocation();
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => el.classList.remove('in'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
}

// A single tilted cut sweeps across between routes (not on first load)
function RouteWipe() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return undefined; }
    setN((x) => x + 1);
    const id = setTimeout(() => setN(0), 900);
    return () => clearTimeout(id);
  }, [pathname]);
  return n ? <div key={n} className="route-wipe" aria-hidden="true" /> : null;
}

// Small passive eggs: tab title when you leave, a note for curious devs
function useLittleEggs() {
  useEffect(() => {
    const title = document.title;
    const onVis = () => {
      document.title = document.hidden ? '🛸 Come back, smeghead! — A.F.' : title;
    };
    document.addEventListener('visibilitychange', onVis);
    // eslint-disable-next-line no-console
    console.log(
      '%c HOLLY OS 6000 %c Hey, fellow developer 👋  Press ` (backtick) or tap >_ and type help. Smoke me a kipper.',
      'background:#c93d25;color:#fff;font-weight:bold;padding:4px 8px;border-radius:4px',
      'color:inherit'
    );
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);
}

function Shell({ children }) {
  useReveal();
  return children;
}

function Layout() {
  useLittleEggs();
  const [quiet, setQuiet] = useState(false);
  useEffect(() => whenQuiet(() => setQuiet(true)), []);
  return (
    <div className="App relative">
      <div id="page">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Shell><Portfolio /></Shell>} />
            <Route path="/sluzby" element={<Shell><ServicesPage /></Shell>} />
            <Route path="/services" element={<Shell><ServicesPage /></Shell>} />
            <Route path="/blog" element={<Shell><BlogListPage /></Shell>} />
            <Route path="/blog/:slug" element={<Shell><BlogPostPage /></Shell>} />
            <Route path="*" element={<Shell><NotFound /></Shell>} />
          </Routes>
        </Suspense>
      </div>
      <CookieConsent />
      {quiet && <Suspense fallback={null}><Extras /></Suspense>}
      <RouteWipe />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout />
      </BrowserRouter>
    </LanguageProvider>
  );
}

export default App;
