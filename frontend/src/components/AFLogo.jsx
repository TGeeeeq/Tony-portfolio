import React from 'react';

const GOLD = '#e8b04a';
const A = 'M187 261 199 283H471L478 261ZM704 12Q709 12 709 6Q709 0 704 0Q675 0 644 2Q614 4 585 4Q553 4 530 2Q506 0 477 0Q473 0 473 6Q473 12 477 12Q526 12 537 28Q548 43 526 89L311 536L343 584L148 132Q122 71 145 42Q168 12 231 12Q236 12 236 6Q236 0 231 0Q201 0 176 2Q151 4 113 4Q76 4 54 2Q31 0 -1 0Q-5 0 -5 6Q-5 12 -1 12Q26 12 46 22Q66 33 84 61Q103 89 125 141L338 632Q339 635 345 636Q351 636 352 632L592 137Q616 88 634 60Q651 33 668 22Q685 12 704 12Z';
const F = 'M39 0Q37 0 37 6Q37 12 39 12Q76 12 94 17Q111 22 118 37Q124 52 124 81V544Q124 573 118 588Q112 602 94 608Q77 613 43 613Q40 613 40 619Q40 625 43 625H451Q461 625 461 616L463 490Q463 487 458 486Q452 486 451 489Q444 544 412 572Q380 601 328 601H277Q233 601 218 589Q203 577 203 543V85Q203 55 211 40Q219 24 244 18Q270 12 320 12Q322 12 322 6Q322 0 320 0Q287 0 248 1Q210 2 162 2Q128 2 96 1Q64 0 39 0ZM401 218Q401 261 375 282Q349 302 292 302H165V325H295Q350 325 375 343Q400 361 400 397Q400 399 406 399Q412 399 412 397Q412 366 412 349Q411 332 411 313Q411 290 412 267Q413 244 413 218Q413 216 407 216Q401 216 401 218Z';

// The animated AF monogram, the same mark other sites use from
// /logo/af-logo.svg. The dark disc keeps its colours readable on the light
// half of the page. Each ring is its own svg so the browser can spin it on
// the compositor, without repainting.
export default function AFLogo({ size = 40, className = '' }) {
  return (
    <span className={`af-logo ${className}`} style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" stroke={GOLD}>
        <circle cx="50" cy="50" r="50" fill="#0b0f0e" stroke="none" />
        <circle cx="40" cy="50" r="22" strokeOpacity="0.7" strokeWidth="0.7" />
        <circle cx="60" cy="50" r="22" strokeOpacity="0.7" strokeWidth="0.7" />
        <g stroke="none" transform="translate(27.2 63.2) scale(0.042 -0.042)">
          <path d={A} fill={GOLD} />
          <path d={F} fill="#f1e9d8" transform="translate(523 0)" />
        </g>
      </svg>
      <svg className="ring-slow" viewBox="0 0 100 100" fill="none" stroke={GOLD}>
        <circle cx="50" cy="50" r="46" strokeOpacity="0.35" strokeWidth="0.6" strokeDasharray="2 4" />
      </svg>
      <svg className="ring-rev" viewBox="0 0 100 100" fill="none" stroke={GOLD}>
        <circle cx="50" cy="50" r="40" strokeOpacity="0.55" strokeWidth="0.5" />
        <circle cx="50" cy="22" r="1.6" fill={GOLD} stroke="none" />
      </svg>
    </span>
  );
}
