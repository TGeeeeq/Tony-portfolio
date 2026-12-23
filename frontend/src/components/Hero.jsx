import React, { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { useLang } from '../contexts/LanguageContext';
import { SEAM } from '../mock';
import { onFx } from '../lib/fx';
import { stardate } from '../lib/stardate';
import Starbug from './Starbug';

const TILT = 0.12;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (t) => { const x = clamp(t, 0, 1); return x * x * (3 - 2 * x); };

function Clock({ label, ...rest }) {
  const [star, setStar] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <button type="button" onClick={() => setStar((v) => !v)} aria-label={label} title="Captain’s log" className="tabular-nums min-h-[44px]" {...rest}>
      {star ? `Stardate ${stardate(now, 2)}` : `${now.toISOString().slice(11, 19)} UTC`}
    </button>
  );
}

// The same copy is laid out twice, once per world; the seam decides which
// one you see. Only the living copy is exposed to assistive tech.
function Copy({ twin, go }) {
  const { t, lang } = useLang();
  const s = SEAM[lang] || SEAM.cs;
  const Title = twin ? 'p' : 'h1';
  const tab = twin ? { tabIndex: -1 } : {};
  return (
    <>
      <div className="hero-copy">
        <div className="wrap">
          <Title key={lang} className="h-hero">{t.hero.title}</Title>
          <p className="lead mt-6 md:mt-7">{t.hero.subtitle}</p>
          <div className="mt-7 md:mt-9 flex flex-wrap gap-2 sm:gap-3">
            <button type="button" className="btn btn-solid" onClick={() => go('projects')} {...tab}>{t.hero.cta1}</button>
            <button type="button" className="btn btn-line" onClick={() => go('contact')} {...tab}>{t.hero.cta2}</button>
          </div>
        </div>
      </div>
      <div className="hero-meta">
        <div className="wrap">
          <span className="pl-[52px] md:pl-[64px]">{twin ? '' : s.living}</span>
          {twin && (
            <span className="flex items-center gap-x-5 flex-wrap justify-end">
              <span className="hidden md:inline"><Clock label={s.clock} tabIndex={-1} /></span>
              <span>{s.twin}</span>
            </span>
          )}
        </div>
      </div>
    </>
  );
}

// The two worlds use different cuts of the typeface, so the twin title could
// wrap elsewhere. Read the line breaks of the living one and force them.
function syncTitle(root) {
  const from = root.querySelector('.side-day .h-hero');
  const to = root.querySelector('.side-twin .h-hero');
  const node = from?.firstChild;
  if (!node || !to) return;
  const range = document.createRange();
  const lines = [];
  let top = null;
  for (const m of node.data.matchAll(/\S+/g)) {
    range.setStart(node, m.index);
    range.setEnd(node, m.index + m[0].length);
    const y = range.getBoundingClientRect().top;
    if (top === null || Math.abs(y - top) > 8) { lines.push(m[0]); top = y; } else lines[lines.length - 1] += ` ${m[0]}`;
  }
  to.style.whiteSpace = 'pre';
  to.firstChild.data = lines.join('\n');
}

export default function Hero() {
  const { lang } = useLang();
  const s = SEAM[lang] || SEAM.cs;
  const hero = useRef(null);
  const stage = useRef(null);
  const canvas = useRef(null);
  const grip = useRef(null);
  const boxes = useRef({});

  useEffect(() => {
    const root = document.documentElement;
    const el = stage.current;
    const header = document.getElementById('site-header');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let world = null, raf = 0, dead = false, visible = true, last = 0, slow = 0, frames = 0, lastSx = null;
    let W = 1, H = 1;
    const home = () => (W / H < 0.8 ? 0.56 : 0.66);
    let aim = null, seam = 1.25, drag = null, start = 0;

    const progress = () => {
      const r = hero.current.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - H), 0, 1);
    };

    const layout = () => {
      const p = progress();
      const out = ease(p / 0.55);
      const sx = (seam * (1 - out) - 0.3 * out) * W;
      const so = (TILT * H) / 2;
      const copy = 1 - ease(p / 0.22);
      const roots = ease((p - 0.55) / 0.25);
      el.style.setProperty('--sx', `${sx.toFixed(1)}px`);
      el.style.setProperty('--so', `${so.toFixed(1)}px`);
      el.style.setProperty('--copy', copy.toFixed(3));
      el.style.setProperty('--roots', roots.toFixed(3));
      el.classList.toggle('no-copy', copy < 0.02);
      el.classList.toggle('no-roots', roots < 0.02);
      if (header && sx !== lastSx) header.style.setProperty('--hx', `${(sx + so).toFixed(1)}px`);
      lastSx = sx;
      grip.current?.setAttribute('aria-valuenow', Math.round(seam * 100));
      return { p, sx };
    };

    const frame = (now) => {
      raf = 0;
      if (dead) return;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      if (world && last && !document.hidden && frames++ > 20) {
        slow = slow * 0.95 + (now - last) * 0.05;
        if (frames > 80 && slow > 30) { frames = 0; slow = 0; world.lowerQuality(); }
      }
      last = now;
      const goal = aim ?? home();
      if (world) {
        if (!start) start = now;
        const intro = reduce ? 1 : ease((now - start) / 1700);
        const sway = reduce || drag || aim !== null ? 0 : Math.sin((now - start) / 2600) * 0.008;
        const to = 1.25 + (goal + sway - 1.25) * intro;
        seam += (to - seam) * (drag ? 0.5 : intro < 1 ? 1 : 1 - Math.exp(-dt * 6));
        if (reduce) seam = goal;
      }
      const { p, sx } = layout();
      if (world) {
        world.state.seam = sx / W;
        world.state.dive = ease((p - 0.12) / 0.85);
        world.render(reduce ? 4 : now / 1000, dt);
        if (p < 0.24) {
          world.rects().forEach((r) => {
            const b = boxes.current[r.name];
            if (b) b.style.cssText = `transform:translate(${r.x.toFixed(1)}px,${r.y.toFixed(1)}px);width:${r.w.toFixed(1)}px;height:${r.h.toFixed(1)}px`;
          });
        }
      }
      if (visible && world && !reduce) raf = requestAnimationFrame(frame);
    };
    const kick = () => { if (!raf && !dead) raf = requestAnimationFrame(frame); };

    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      if (w === W && h === H) return;
      W = w; H = h;
      world?.resize(W, H);
      layout();
      kick();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    layout();

    const onScroll = () => { if (visible) { layout(); kick(); } };
    window.addEventListener('scroll', onScroll, { passive: true });

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      root.classList.toggle('at-hero', visible);
      if (visible) { last = 0; kick(); } else { cancelAnimationFrame(raf); raf = 0; }
    });
    io.observe(hero.current);

    const setAim = (v) => { aim = clamp(v, 0.04, 0.96); kick(); };
    const onDown = (e) => {
      if (e.button || !world || progress() > 0.2) return;
      const onGrip = grip.current.contains(e.target);
      if (!onGrip && e.target.closest('a, button')) return;
      if (!onGrip && e.pointerType === 'mouse' && Math.abs(e.clientX - seam * W) > 60) return;
      drag = { x: e.clientX, from: seam, live: onGrip, id: e.pointerId };
      if (onGrip) { el.setPointerCapture(e.pointerId); el.classList.add('is-dragging'); }
    };
    const onMove = (e) => {
      if (world && e.pointerType === 'mouse' && !reduce) {
        world.state.px = (e.clientX / W) * 2 - 1;
        world.state.py = (e.clientY / H) * 2 - 1;
      }
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x;
      if (!drag.live && Math.abs(dx) > 8) { drag.live = true; el.setPointerCapture(e.pointerId); el.classList.add('is-dragging'); }
      if (drag.live) setAim(drag.from + dx / W);
    };
    const onUp = () => { drag = null; el.classList.remove('is-dragging'); };
    const onKey = (e) => {
      const step = { ArrowLeft: -0.05, ArrowRight: 0.05, Home: -1, End: 1 }[e.key];
      if (step === undefined || !world) return;
      e.preventDefault();
      e.stopPropagation();
      setAim((aim ?? home()) + step);
    };
    const g = grip.current;
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);
    g.addEventListener('keydown', onKey);

    let redTm;
    const offFx = onFx(({ type }) => {
      if (!world) return;
      if (type === 'nox') world.state.night = 1;
      if (type === 'lumos') world.state.night = 0;
      if (type === 'redalert') { world.state.red = 1; clearTimeout(redTm); redTm = setTimeout(() => { world.state.red = 0; kick(); }, 9000); }
      kick();
    });

    const fail = () => {
      if (dead) return;
      el.style.setProperty('--still', 'url(/media/hero-still.webp)');
      el.classList.add('is-still');
      seam = 1.25;
      layout();
    };
    const boot = async () => {
      try {
        const { createWorld } = await import('../three/world');
        if (dead) return;
        const w = await createWorld(canvas.current, { small: W < 820, tall: W / H < 0.8, still: reduce });
        await w.ready;
        if (dead) { w.dispose(); return; }
        world = w;
        world.resize(W, H);
        el.classList.add('is-live');
        kick();
      } catch { fail(); }
    };
    const idle = window.requestIdleCallback ? requestIdleCallback(boot, { timeout: 900 }) : setTimeout(boot, 200);
    const onLost = (e) => { e.preventDefault(); world = null; el.classList.remove('is-live'); fail(); };
    const cv = canvas.current;
    cv.addEventListener('webglcontextlost', onLost);

    return () => {
      dead = true;
      if (window.cancelIdleCallback) cancelIdleCallback(idle); else clearTimeout(idle);
      clearTimeout(redTm);
      cancelAnimationFrame(raf);
      cv.removeEventListener('webglcontextlost', onLost);
      ro.disconnect();
      io.disconnect();
      offFx();
      window.removeEventListener('scroll', onScroll);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerup', onUp);
      el.removeEventListener('pointercancel', onUp);
      g.removeEventListener('keydown', onKey);
      root.classList.remove('at-hero');
      world?.dispose();
    };
  }, []);

  useEffect(() => {
    const el = stage.current;
    const sync = () => syncTitle(el);
    sync();
    document.fonts?.ready.then(sync);
    document.fonts?.addEventListener?.('loadingdone', sync);
    window.addEventListener('resize', sync);
    return () => {
      document.fonts?.removeEventListener?.('loadingdone', sync);
      window.removeEventListener('resize', sync);
    };
  }, [lang]);

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="top" ref={hero} className="hero" data-tone="seam">
      <div ref={stage} className="stage no-roots">
        <canvas ref={canvas} aria-hidden="true" />
        <div className="side side-day"><Copy go={go} /></div>
        <div className="side side-twin" aria-hidden="true">
          {Object.keys(s.herd).map((k) => (
            <div key={k} className="detect" ref={(n) => { boxes.current[k] = n; }} style={{ width: 0, height: 0, visibility: 'hidden' }}>
              <i /><i /><i /><i /><span>{s.herd[k]}</span>
            </div>
          ))}
          <Copy twin go={go} />
          <Starbug />
        </div>
        <div className="seam-line" aria-hidden="true" />
        <div className="hero-roots on-carbon !bg-transparent">
          <div className="wrap">
            <p className="h1">{s.roots}</p>
            <p className="lead mt-6">{s.rootsText}</p>
          </div>
        </div>
        <button ref={grip} type="button" className="seam-grip" role="slider" aria-label={s.drag} aria-valuemin={4} aria-valuemax={96} aria-valuenow={66}>
          <MoveHorizontal size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
