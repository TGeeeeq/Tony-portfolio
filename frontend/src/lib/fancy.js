import { useEffect, useState } from 'react';
import { onFx } from './fx';

const KEY = 'af.fancy';

export const setFancy = (on) => {
  try { localStorage.setItem(KEY, on ? '1' : '0'); } catch { /* storage blocked */ }
  window.dispatchEvent(new CustomEvent('af-fx', { detail: { type: on ? 'fancy' : 'plain' } }));
};

export function useFancy() {
  const [fancy, setState] = useState(false);
  useEffect(() => {
    try { if (localStorage.getItem(KEY) === '1') setState(true); } catch { /* storage blocked */ }
    return onFx(({ type }) => {
      if (type === 'fancy') setState(true);
      if (type === 'plain') setState(false);
    });
  }, []);
  return fancy;
}
