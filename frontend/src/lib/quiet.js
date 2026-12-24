const SIGNS = ['pointerdown', 'pointermove', 'touchstart', 'wheel', 'keydown', 'scroll'];

// Run cb once the visitor does something, or a moment after the page has
// loaded, whichever comes first. Returns a cancel function.
export function whenQuiet(cb, delay = 1200) {
  let tm = 0;
  const off = () => {
    clearTimeout(tm);
    window.removeEventListener('load', arm);
    SIGNS.forEach((s) => window.removeEventListener(s, go));
  };
  const go = () => { off(); cb(); };
  function arm() { tm = setTimeout(go, delay); }
  SIGNS.forEach((s) => window.addEventListener(s, go, { passive: true }));
  if (document.readyState === 'complete') arm();
  else window.addEventListener('load', arm);
  return off;
}
