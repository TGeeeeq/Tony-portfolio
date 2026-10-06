import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

// Rasta-stripe wipe between routes (not on first load)
export default function RouteWipe() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setN((x) => x + 1);
    const id = setTimeout(() => setN(0), 1100);
    return () => clearTimeout(id);
  }, [pathname]);
  if (!n) return null;
  return (
    <div key={n} className="route-wipe" aria-hidden="true">
      <span className="bg-[#e4483c]" />
      <span className="bg-[#e8b04a]" />
      <span className="bg-[#86c35a]" />
    </div>
  );
}

