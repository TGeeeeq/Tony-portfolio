import React, { lazy, Suspense, useEffect, useState } from 'react';
import { fx, onFx } from '../lib/fx';
import { useFancy } from '../lib/fancy';

const Starbug = lazy(() => import('./Starbug'));

export default function LazyStarbug() {
  const fancy = useFancy();
  const [summoned, setSummoned] = useState(false);

  useEffect(
    () => onFx(({ type, replay }) => {
      if (type === 'starbug' && !replay) {
        setSummoned(true);
        setTimeout(() => fx('starbug', { replay: true }), 120);
      }
    }),
    []
  );

  if (!fancy && !summoned) return null;
  return (
    <Suspense fallback={null}>
      <Starbug />
    </Suspense>
  );
}
