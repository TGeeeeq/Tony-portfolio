import React, { useEffect, useMemo, useRef, useState } from 'react';

const MOVES = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];

// Warnsdorff's rule: always jump to the square with the fewest onward moves
function knightsTour(start = [1, 0]) {
  const seen = new Set([start.join()]);
  const path = [start];
  const free = ([x, y]) => x >= 0 && y >= 0 && x < 8 && y < 8 && !seen.has(`${x},${y}`);
  const next = ([x, y]) => MOVES.map(([dx, dy]) => [x + dx, y + dy]).filter(free);
  while (path.length < 64) {
    const opts = next(path[path.length - 1]);
    if (!opts.length) break;
    opts.sort((a, b) => next(a).length - next(b).length);
    path.push(opts[0]);
    seen.add(opts[0].join());
  }
  return path;
}

// The knight leaves a trail of new growth: chess × algorithm × meadow
export default function KnightsTour() {
  const tour = useMemo(() => knightsTour(), []);
  const [step, setStep] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStep(tour.length - 1);
      return;
    }
    let id = null;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) {
        id = setInterval(() => setStep((s) => (s >= tour.length + 5 ? 0 : s + 1)), 520);
      }
    });
    io.observe(el);
    return () => { io.disconnect(); clearInterval(id); };
  }, [tour.length]);

  const shown = Math.min(step, tour.length - 1);
  const order = useMemo(() => {
    const m = new Map();
    tour.forEach((p, i) => m.set(p.join(), i));
    return m;
  }, [tour]);
  const [kx, ky] = tour[shown];
  const pts = tour.slice(0, shown + 1).map(([x, y]) => `${x * 12.5 + 6.25},${(7 - y) * 12.5 + 6.25}`).join(' ');

  return (
    <div ref={ref} className="relative w-full max-w-[330px] aspect-square rounded-[5px] overflow-hidden border border-[#e6ece6]/20" aria-hidden="true">
      <div className="grid grid-cols-8 grid-rows-8 absolute inset-0">
        {Array.from({ length: 64 }, (_, i) => {
          const x = i % 8, y = 7 - Math.floor(i / 8);
          const v = order.get(`${x},${y}`);
          const visited = v <= shown;
          const age = visited ? (shown - v) / 64 : 1;
          const light = (x + y) % 2 === 1;
          return (
            <div
              key={i}
              className="kt-cell"
              style={{
                backgroundColor: visited
                  ? `rgba(255,107,74,${(0.42 - age * 0.3).toFixed(3)})`
                  : light ? 'rgba(230,236,230,0.09)' : 'transparent',
              }}
            />
          );
        })}
      </div>
      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
        <polyline points={pts} fill="none" stroke="#e6ece6" strokeOpacity="0.55" strokeWidth="0.5" strokeLinejoin="round" />
      </svg>
      <div
        className="kt-knight absolute left-0 top-0 w-[12.5%] h-[12.5%] flex items-center justify-center"
        style={{ transform: `translate(${kx * 100}%, ${(7 - ky) * 100}%)` }}
      >
        <span className="glyph text-white text-[22px] sm:text-[26px] ">♞</span>
      </div>
      <div className="absolute bottom-2 right-2 text-[13px] tabular-nums text-[#e6ece6] bg-[#0b0f0e]/80 px-1.5 rounded">
        {String(shown + 1).padStart(2, '0')}/64
      </div>
    </div>
  );
}

