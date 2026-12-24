import React, { useEffect, useRef } from 'react';
import { ASSETS } from '../mock';

// The portrait gets the same treatment as the meadow: photo on the living
// side, a dot scan of the very same pixels on the digital side.
export default function TwinPortrait({ alt }) {
  const box = useRef(null);
  const cv = useRef(null);
  const img = useRef(null);

  useEffect(() => {
    const el = box.current, c = cv.current, im = img.current;
    const draw = () => {
      if (!im.naturalWidth) return;
      const size = el.clientWidth;
      if (!size) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const step = Math.max(4.2, size / 120);
      const n = Math.ceil(size / step);
      const s = document.createElement('canvas');
      s.width = s.height = n;
      const sc = s.getContext('2d', { willReadFrequently: true });
      sc.drawImage(im, 0, 0, n, n);
      const px = sc.getImageData(0, 0, n, n).data;
      c.width = c.height = Math.round(size * dpr);
      const g = c.getContext('2d');
      g.scale(dpr, dpr);
      g.fillStyle = '#0b0f0e';
      g.fillRect(0, 0, size, size);
      for (let y = 0; y < n; y++) {
        for (let x = 0; x < n; x++) {
          const i = (y * n + x) * 4;
          const l = (px[i] * 0.3 + px[i + 1] * 0.59 + px[i + 2] * 0.11) / 255;
          const warm = px[i] - px[i + 2] > 62 && l < 0.86;
          const r = step * 0.5 * Math.pow(l, 0.8) * 0.92;
          g.fillStyle = warm ? '#ffb39c' : `rgba(214,228,218,${0.35 + l * 0.55})`;
          g.beginPath();
          g.arc((x + 0.5) * step, (y + 0.5) * step, Math.max(0.35, r), 0, 6.283);
          g.fill();
        }
      }
    };
    if (im.complete) draw();
    im.addEventListener('load', draw);
    const ro = new ResizeObserver(draw);
    ro.observe(el);

    const set = (v) => el.style.setProperty('--cut', `${Math.min(94, Math.max(6, v)).toFixed(1)}%`);
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
    };
    el.addEventListener('pointermove', onMove);
    return () => { im.removeEventListener('load', draw); el.removeEventListener('pointermove', onMove); ro.disconnect(); };
  }, []);

  return (
    <div ref={box} className="twin-photo">
      <img ref={img} src={ASSETS.photo} srcSet={`/media/tf-660.webp 660w, ${ASSETS.photo} 900w`} sizes="(min-width: 1024px) 46vw, 92vw" alt={alt} width={900} height={900} loading="lazy" decoding="async" draggable={false} />
      <canvas ref={cv} aria-hidden="true" />
      <div className="cut" aria-hidden="true" />
    </div>
  );
}
