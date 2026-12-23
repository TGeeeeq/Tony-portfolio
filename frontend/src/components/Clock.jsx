import React, { useEffect, useState } from 'react';
import { stardate } from '../lib/stardate';

// UTC clock; a tap switches it to stardate
export default function Clock({ label, ...rest }) {
  const [star, setStar] = useState(false);
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <button type="button" onClick={() => setStar((v) => !v)} aria-label={label} aria-pressed={star} title="Captain’s log" className="tabular-nums min-h-[44px]" {...rest}>
      {star ? `Stardate ${stardate(now, 2)}` : `${now.toISOString().slice(11, 19)} UTC`}
    </button>
  );
}
