import React, { useEffect, useState } from 'react';
import { onFx } from '../lib/fx';

const LINES = [
  'HOLLY OS 6000 — JMC MINING SHIP RED DWARF',
  'mounting /roots ………… ok',
  'linking mycelium network ………… ok',
  'tuning riddim to 152 bpm ………… ok',
  'shuffling deck · setting up board ………… ok',
  'welcome aboard, smeghead ✦',
];

// Red Dwarf boot screen that irises open onto the page. Runs on demand:
// type "reboot" in the terminal.
export default function BootIntro() {
  const [phase, setPhase] = useState('done');
  const [n, setN] = useState(0);

  useEffect(() => onFx(({ type }) => { if (type === 'boot') { setN(0); setPhase('boot'); } }), []);

  useEffect(() => {
    if (phase === 'boot') {
      const id = setInterval(() => setN((x) => x + 1), 260);
      const t = setTimeout(() => setPhase('open'), 2300);
      return () => { clearInterval(id); clearTimeout(t); };
    }
    if (phase === 'open') {
      const t = setTimeout(() => setPhase('done'), 900);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [phase]);

  if (phase === 'done') return null;
  return (
    <div className={`boot fixed inset-0 z-[120] ${phase === 'open' ? 'boot-open' : ''}`} onClick={() => setPhase('done')} aria-hidden="true">
      <div className="boot-inner absolute inset-0 bg-[#030806] flex items-center justify-center px-6">
        <div className="w-full max-w-md mono text-[11px] md:text-[12.5px] leading-relaxed text-[#9ae66e]">
          {LINES.slice(0, n).map((l, i) => (
            <div key={i} className={i === LINES.length - 1 ? 'text-[#e8b04a] mt-2' : ''}>{'> '}{l}</div>
          ))}
          <div className="mt-5 h-[3px] w-full bg-[#f1e9d8]/10 rounded overflow-hidden">
            <div className="h-full rasta-line boot-bar" />
          </div>
        </div>
      </div>
    </div>
  );
}
